// Language list
const languages = [
  "bash", "c", "csharp", "cpp", "clojure", "cobol", "coffeescript",
  "d", "elixir", "erlang", "fsharp", "go", "haskell", "java",
  "javascript", "kotlin", "mysql", "nadesiko", "objective-c", "perl",
  "php", "python", "python3", "r", "ruby", "rust", "scala",
  "scheme", "swift", "typescript", "vb"
];

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "showLanguageModal") {
    showLanguageModal(request.selectedText);
    sendResponse({ success: true });
  }
  return true; // Keep the message channel open for async response
});

// Show language selection modal
function showLanguageModal(selectedText) {
  // Remove existing modal if any
  const existingModal = document.getElementById("paiza-language-modal");
  if (existingModal) {
    existingModal.remove();
  }

  // Create modal overlay
  const overlay = document.createElement("div");
  overlay.id = "paiza-language-modal";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  `;

  // Create modal content
  const modal = document.createElement("div");
  modal.style.cssText = `
    background: white;
    border-radius: 8px;
    padding: 24px;
    max-width: 500px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  `;

  // Create title
  const title = document.createElement("h2");
  title.textContent = "Select Language";
  title.style.cssText = `
    margin: 0 0 16px 0;
    font-size: 20px;
    font-weight: 600;
    color: #333;
  `;

  // Create language grid
  const grid = document.createElement("div");
  grid.style.cssText = `
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
    margin-bottom: 16px;
  `;

  // Create language buttons
  languages.forEach(lang => {
    const button = document.createElement("button");
    button.textContent = lang;
    button.style.cssText = `
      padding: 8px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    `;

    // Hover effect
    button.addEventListener("mouseenter", () => {
      button.style.backgroundColor = "#f5f5f5";
      button.style.borderColor = "#007bff";
    });
    button.addEventListener("mouseleave", () => {
      button.style.backgroundColor = "white";
      button.style.borderColor = "#ddd";
    });

    // Click handler
    button.addEventListener("click", () => {
      handleLanguageSelection(lang, selectedText);
      overlay.remove();
    });

    grid.appendChild(button);
  });

  // Create close button
  const closeButton = document.createElement("button");
  closeButton.textContent = "Close";
  closeButton.style.cssText = `
    width: 100%;
    padding: 10px;
    border: none;
    border-radius: 4px;
    background: #6c757d;
    color: white;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    margin-top: 8px;
  `;
  closeButton.addEventListener("click", () => {
    overlay.remove();
  });

  // Close on overlay click (outside modal)
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.remove();
    }
  });

  // Assemble modal
  modal.appendChild(title);
  modal.appendChild(grid);
  modal.appendChild(closeButton);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
}

// Handle language selection
function handleLanguageSelection(language, selectedText) {
  // Debug message
  console.log("Language selected:", language);
  console.log("Selected text:", selectedText);
  let encodedText = encodeURIComponent(selectedText);
  let url = `https://paiza.io/ja/projects/new?source_code=${encodedText}&language=${language}`;
  window.open(url, "_blank");
}
