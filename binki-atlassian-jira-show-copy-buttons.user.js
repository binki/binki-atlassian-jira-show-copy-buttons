// ==UserScript==
// @name binki-atlassian-jira-show-copy-buttons
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-atlassian-jira-show-copy-buttons
// @match https://*.atlassian.net/*
// ==/UserScript==

(async () => {
  const style = document.createElement('style');
  style.textContent = `div[data-testid="issue.common.component.permalink-button.button.copy-link-button-wrapper"] {
    opacity: 1;
    transform: translate(0,0);
  }`;
  document.head.append(style);
})();
