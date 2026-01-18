// Background service worker - handles Notion API calls to avoid CORS issues

// Get current date in YYYY-MM-DD format
function getCurrentDate() {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

// Create page in Notion
async function createNotionPage(apiKey, databaseId, title, url) {
  const response = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Notion-Version': '2022-06-28'
    },
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties: {
        'Name': {
          title: [
            {
              text: {
                content: title
              }
            }
          ]
        },
        'Link': {
          url: url
        },
        'Date': {
          date: {
            start: getCurrentDate()
          }
        },
        'Status': {
          status: {
            name: 'In progress'
          }
        }
      }
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create Notion page');
  }

  return response.json();
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'createNotionPage') {
    const { apiKey, databaseId, title, url } = request;

    createNotionPage(apiKey, databaseId, title, url)
      .then(result => sendResponse({ success: true, data: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));

    // Return true to indicate we'll send response asynchronously
    return true;
  }
});
