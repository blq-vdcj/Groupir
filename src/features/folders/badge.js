(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const {
    UI: UI_ICONS,
    FOLDER_COLORS,
    VECTOR_ICON_MAP,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;

  function contrastTextForHex(hex) {
    const m = String(hex || '').match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
    if (!m) return '#ffffff';
    const toLin = (c) => {
      const s = parseInt(c, 16) / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    const lum = 0.2126 * toLin(m[1]) + 0.7152 * toLin(m[2]) + 0.0722 * toLin(m[3]);
    return (1.05 / (lum + 0.05)) >= 4.5 ? '#ffffff' : '#1f1f1f';
  }

  function folderInitial(name) {
    const trimmed = String(name || '').trim();
    if (!trimmed) return 'F';
    return (Array.from(trimmed)[0] || 'F').toUpperCase();
  }

  // Notion-style folder badge: supports Filled / Soft / Outline x Auto Initial / Vector SVG / Emoji
  function buildFolderBadge(folder, depth = 0, size = 'sm') {
    const iconVal = sanitizeIconValue(folder.icon || '');
    const color = sanitizeHexColor(folder.color, FOLDER_COLORS[0].hex);
    const styleMode = sanitizeBadgeStyle(folder.badgeStyle, 'filled');
    const isLarge = size === 'lg';
    const svgSize = isLarge ? 18 : 12;

    const isSvg = iconVal.startsWith('svg:') && VECTOR_ICON_MAP.has(iconVal.slice(4));
    const isCustomEmoji = Boolean(iconVal && !isSvg);

    // Subfolders with no custom icon and default filled style render as crisp tinted folder icon
    if (depth > 0 && !iconVal && !isLarge && styleMode === 'filled') {
      return el(
        'span',
        {
          className: 'rgi-sub-folder-icon',
          style: { color },
          attrs: { 'aria-hidden': 'true' },
        },
        [svgIcon(UI_ICONS.folder, 15)]
      );
    }

    const badgeClass = isLarge ? 'rgi-folder-preview-badge' : 'rgi-folder-badge';
    const inlineStyle = {};

    if (isCustomEmoji) {
      if (styleMode === 'filled') {
        inlineStyle.backgroundColor = `${color}28`;
        inlineStyle.border = `1px solid ${color}55`;
      } else if (styleMode === 'soft') {
        inlineStyle.backgroundColor = `${color}1a`;
        inlineStyle.border = '1px solid transparent';
      } else {
        inlineStyle.backgroundColor = 'transparent';
        inlineStyle.border = `1.5px solid ${color}`;
      }
    } else if (styleMode === 'soft') {
      inlineStyle.backgroundColor = `${color}22`;
      inlineStyle.color = color;
      inlineStyle.border = `1px solid ${color}40`;
    } else if (styleMode === 'outline') {
      inlineStyle.backgroundColor = 'transparent';
      inlineStyle.color = color;
      inlineStyle.border = `1.5px solid ${color}`;
    } else {
      inlineStyle.backgroundColor = color;
      inlineStyle.color = contrastTextForHex(color);
      inlineStyle.border = '1px solid transparent';
    }

    const children = [];
    let extraClass = '';
    if (isSvg) {
      children.push(svgIcon(VECTOR_ICON_MAP.get(iconVal.slice(4)), svgSize));
    } else if (isCustomEmoji) {
      extraClass = isLarge ? ' rgi-folder-preview-emoji' : ' rgi-folder-badge-emoji';
      children.push(iconVal);
    } else if (depth > 0) {
      children.push(svgIcon(UI_ICONS.folder, svgSize));
    } else {
      children.push(folderInitial(folder.name));
    }

    return el(
      'span',
      {
        className: `${badgeClass}${extraClass}`,
        style: inlineStyle,
        attrs: { 'aria-hidden': 'true' },
      },
      children
    );
  }

  root.folders = Object.assign(root.folders || {}, {
    folderInitial,
    buildFolderBadge,
  });
})();
