const THREADS_URL = 'https://threads.net';

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: THREADS_URL });
});
