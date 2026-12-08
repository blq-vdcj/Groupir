'use strict';

// Chrome Manifest V3 service worker entrypoint (loads shared background modules)
importScripts('github-poller.js', 'gist-sync.js', 'usage-refresh.js');
