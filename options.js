// Show status message
function showStatus(message, isError = false) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = message;
  statusEl.className = `status ${isError ? 'error' : 'success'}`;
  statusEl.style.display = 'block';

  // Hide after 3 seconds
  setTimeout(() => {
    statusEl.style.display = 'none';
  }, 3000);
}

// Load saved settings
async function loadSettings() {
  const { notionApiKey, notionDatabaseId } = await chrome.storage.sync.get([
    'notionApiKey',
    'notionDatabaseId'
  ]);

  if (notionApiKey) {
    document.getElementById('api-key').value = notionApiKey;
  }
  if (notionDatabaseId) {
    document.getElementById('database-id').value = notionDatabaseId;
  }
}

// Save settings
async function saveSettings(e) {
  e.preventDefault();

  const apiKey = document.getElementById('api-key').value.trim();
  const databaseId = document.getElementById('database-id').value.trim();

  if (!apiKey) {
    showStatus('Please enter your Notion API key', true);
    return;
  }

  if (!databaseId) {
    showStatus('Please enter your Database ID', true);
    return;
  }

  // Clean up database ID (remove hyphens if pasted with them)
  const cleanDatabaseId = databaseId.replace(/-/g, '');

  if (cleanDatabaseId.length !== 32) {
    showStatus('Database ID should be 32 characters', true);
    return;
  }

  try {
    await chrome.storage.sync.set({
      notionApiKey: apiKey,
      notionDatabaseId: cleanDatabaseId
    });
    showStatus('Settings saved successfully!');
  } catch (error) {
    showStatus(`Error saving settings: ${error.message}`, true);
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  document.getElementById('settings-form').addEventListener('submit', saveSettings);
});
