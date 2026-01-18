// Clean up page title by removing common suffixes
function cleanTitle(title) {
  // YouTube: remove " - YouTube" suffix
  if (title.endsWith(' - YouTube')) {
    return title.slice(0, -10);
  }

  // Medium: remove " | Medium" or similar suffixes
  const suffixPatterns = [
    / \| Medium$/,
    / - Medium$/,
    / \| Dev\.to$/,
    / - Dev\.to$/,
    / \| by .+$/,
    / - .+ \| .+$/, // Common pattern: "Title - Site | Category"
  ];

  for (const pattern of suffixPatterns) {
    if (pattern.test(title)) {
      return title.replace(pattern, '');
    }
  }

  return title;
}

// Create page in Notion via background script (to avoid CORS)
async function createNotionPage(apiKey, databaseId, title, url) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(
      {
        action: 'createNotionPage',
        apiKey,
        databaseId,
        title,
        url
      },
      (response) => {
        if (response.success) {
          resolve(response.data);
        } else {
          reject(new Error(response.error));
        }
      }
    );
  });
}

// Show status message
function showStatus(message, isError = false) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = message;
  statusEl.className = `status ${isError ? 'error' : 'success'}`;
  statusEl.style.display = 'block';
}

// Main initialization
document.addEventListener('DOMContentLoaded', async () => {
  const pageTitleEl = document.getElementById('page-title');
  const pageUrlEl = document.getElementById('page-url');
  const saveBtn = document.getElementById('save-btn');
  const optionsLink = document.getElementById('options-link');

  // Get current tab info
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const pageTitle = cleanTitle(tab.title || 'Untitled');
  const pageUrl = tab.url;

  pageTitleEl.textContent = pageTitle;
  pageUrlEl.textContent = pageUrl;
  pageUrlEl.title = pageUrl; // Show full URL on hover

  // Options link handler
  optionsLink.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.runtime.openOptionsPage();
  });

  // Save button handler
  saveBtn.addEventListener('click', async () => {
    saveBtn.disabled = true;
    saveBtn.textContent = 'Saving...';

    try {
      // Get API settings from storage
      const { notionApiKey, notionDatabaseId } = await chrome.storage.sync.get([
        'notionApiKey',
        'notionDatabaseId'
      ]);

      if (!notionApiKey || !notionDatabaseId) {
        showStatus('Please configure API settings first', true);
        chrome.runtime.openOptionsPage();
        return;
      }

      await createNotionPage(notionApiKey, notionDatabaseId, pageTitle, pageUrl);
      showStatus('Saved to Notion!');
      saveBtn.textContent = 'Saved ✓';
    } catch (error) {
      console.error('Error:', error);
      showStatus(`Error: ${error.message}`, true);
      saveBtn.textContent = 'Save to Notion';
      saveBtn.disabled = false;
    }
  });
});
