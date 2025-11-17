const X_URL = 'https://x.com';

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: X_URL });
});
