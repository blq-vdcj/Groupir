(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, showToast, log } = root.dom;
  const sel = root.selectors;

  const MAX_BRIEF_CHARS = 24000;
  const MAX_EXCHANGE_TURNS = 6;
  const PENDING_GH_TTL_MS = 5 * 60 * 1000;

  function truncateClean(text, limit) {
    const clean = String(text || '').trim();
    if (clean.length <= limit) return clean;
    return `${clean.slice(0, Math.max(0, limit - 24)).trim()}\n… [truncated]`;
  }

  function buildContinuationBrief({ title, url, folderPath, githubLink, turns }) {
    const lines = [
      '# Continued Conversation Context (Forked via Groupir)',
      '',
      `- **Previous chat:** ${title || 'Untitled conversation'}`,
    ];
    if (folderPath) lines.push(`- **Folder:** ${folderPath}`);
    if (githubLink?.repoUrl) {
      const branchNote = githubLink.branch ? ` (branch: \`${githubLink.branch}\`)` : '';
      lines.push(`- **Linked repository:** ${githubLink.repoUrl}${branchNote}`);
    }
    if (url) lines.push(`- **Source URL:** ${url}`);
    lines.push(`- **Original length:** ${turns.length} messages`);
    lines.push('');

    const firstUser = turns.find((t) => t.role === 'user');
    const recentSlice = turns.slice(-MAX_EXCHANGE_TURNS);
    const includeFirstSeparately = firstUser && !recentSlice.includes(firstUser);

    if (includeFirstSeparately) {
      lines.push('## Initial Goal');
      lines.push(truncateClean(firstUser.markdown, 2500));
      lines.push('');
    }

    lines.push('## Recent Context');
    let budget = MAX_BRIEF_CHARS - lines.join('\n').length - 400;
    const perTurnCap = Math.max(1200, Math.floor(budget / Math.max(1, recentSlice.length)));

    for (const turn of recentSlice) {
      const roleHeading = turn.role === 'user' ? '### User' : '### Gemini';
      const body = truncateClean(turn.markdown, perTurnCap);
      lines.push(roleHeading);
      lines.push(body);
      lines.push('');
      budget -= body.length + roleHeading.length + 4;
      if (budget <= 0) break;
    }

    lines.push('---');
    lines.push(
      'Please absorb this context and reply with a concise 2-line acknowledgment confirming you are ready to continue from where we left off.'
    );
    return lines.join('\n');
  }

  class ForkChatFeature {
    constructor() {
      this.mounted = false;
      this.isForking = false;
      this.pendingGithubLink = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'ForkChatFeature initialized');
    }

    onRouteChange() {
      this._checkPendingGithubLink();
    }

    async _checkPendingGithubLink() {
      const pending = this.pendingGithubLink;
      if (!pending) return;
      if (Date.now() - pending.createdAt > PENDING_GH_TTL_MS) {
        this.pendingGithubLink = null;
        return;
      }
      const curInfo = sel.getCurrentConversationInfo();
      if (!curInfo || curInfo.id === pending.sourceConvId) return;
      this.pendingGithubLink = null;
      const ghStore = root.features?.githubRefresh?.store;
      if (ghStore && typeof ghStore.setChatLink === 'function') {
        ghStore.setChatLink(curInfo.id, {
          repoUrl: pending.repoUrl,
          branch: pending.branch || '',
        });
        await ghStore.save?.();
        root.features?.handoff?.scheduleSync?.();
        log('debug', 'Carried over GitHub repo link to forked chat:', curInfo.id);
      }
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'f'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.forkCurrentChat();
        }
      }
    }

    async forkCurrentChat() {
      if (this.isForking || !sel.isGeminiAppPage()) return;
      const turns = sel.extractConversationTurns();
      if (turns.length === 0) {
        showToast('Open a Gemini conversation with at least one message to fork it.', 'info');
        return;
      }

      this.isForking = true;
      try {
        const curInfo = sel.getCurrentConversationInfo();
        const title = sel.getActiveChatTitle(turns);
        const foldersApi = root.features?.folders;
        const folder =
          curInfo && foldersApi?.isEnabled?.()
            ? foldersApi.getFolderInfoForConversation(curInfo.id)
            : null;
        const folderPath = folder ? foldersApi.getFolderPathLabel(folder.folderId) : '';
        const githubLink = root.features?.githubRefresh?.getLinkForCurrentChat?.() || null;

        const brief = buildContinuationBrief({
          title,
          url: window.location.href,
          folderPath,
          githubLink,
          turns,
        });

        if (githubLink?.repoUrl) {
          this.pendingGithubLink = {
            sourceConvId: curInfo ? curInfo.id : null,
            repoUrl: githubLink.repoUrl,
            branch: githubLink.branch || '',
            createdAt: Date.now(),
          };
        }

        if (folder && foldersApi?.startNewChatInFolder) {
          await foldersApi.startNewChatInFolder(folder.folderId);
        } else {
          const newChatBtn = sel.findNewChatButton();
          if (newChatBtn) {
            newChatBtn.click();
          } else {
            showToast('Could not locate Gemini "New chat" button.', 'error');
            return;
          }
        }

        const prevUrl = window.location.href;
        await waitFor(
          () => window.location.href !== prevUrl || sel.extractConversationTurns().length === 0,
          { timeoutMs: 3500, intervalMs: 120 }
        );
        await sleep(300);

        const filled = sel.fillPromptEditor(brief);
        if (filled) {
          const folderNote = folder ? ` in "${folder.folderName}"` : '';
          showToast(
            `Forked into a fresh chat${folderNote} — press Enter to continue.`,
            'success',
            4500
          );
        } else {
          showToast('New chat opened, but could not pre-fill the prompt box.', 'error');
        }
      } finally {
        this.isForking = false;
      }
    }
  }

  root.features = root.features || {};
  root.features.forkChat = new ForkChatFeature();
})();
