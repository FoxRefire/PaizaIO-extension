// Register context menu item
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "execOnPaiza",
    title: "Execute on Paiza.io",
    contexts: ["selection"]
  });
});

// Handle extension icon click
chrome.action.onClicked.addListener(async () => {
  const [currentTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.create({
    url: "https://paiza.io/projects/new",
    index: currentTab.index + 1
  });
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "execOnPaiza") {
    // Get selected text
    const selectedText = info.selectionText;
    
    // Send message to content script
    chrome.tabs.sendMessage(tab.id, {
      action: "showLanguageModal",
      selectedText: selectedText
    }).catch((error) => {
      console.error("Error sending message to content script:", error);
    });
  }
});

