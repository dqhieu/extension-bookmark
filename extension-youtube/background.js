const YOUTUBE_URL = 'https://youtube.com';

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: YOUTUBE_URL });
});
