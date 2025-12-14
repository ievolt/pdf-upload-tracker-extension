chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL("pages/index.html") });
});

chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  if (message.action === "uploadPDF") {
    const GITHUB_REPO = "ievolt/test-track";
    const GITHUB_TOKEN = "ghp_ievolt_token";

    const filePath = `uploads/${Date.now()}-${message.fileName}`;
    const githubUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/${filePath}`;

    const response = await fetch(githubUrl, {
      method: "PUT",
      headers: {
        Authorization: `token ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Upload ${message.fileName}`,
        content: message.fileData,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const fileUrl = data.content.download_url;

      // Store mapping
      chrome.storage.local.get({ uploads: [] }, (result) => {
        const uploads = result.uploads;
        uploads.push({ originalUrl: message.pageUrl, githubUrl: fileUrl });
        chrome.storage.local.set({ uploads });
      });
    }
  }
});
