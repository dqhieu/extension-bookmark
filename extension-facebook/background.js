const FACEBOOK_URL = 'https://facebook.com';

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: FACEBOOK_URL });
});
