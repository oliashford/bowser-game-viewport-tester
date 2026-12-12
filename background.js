chrome.action.onClicked.addListener(tab => chrome.tabs.create({url:chrome.runtime.getURL('preview.html')+'?url='+encodeURIComponent(tab.url||'')}));
