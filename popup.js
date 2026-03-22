const API_ENDPOINT = "https://serv.amazingmarvin.com/api/addTask";

function formatDateTime(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}` +
    ` - ${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
}

function showStatus(message, type) {
  const el = document.getElementById("status");
  el.textContent = message;
  el.className = `status ${type}`;
}

async function getApiKey() {
  return new Promise((resolve) => {
    chrome.storage.sync.get("apiKey", (result) => resolve(result.apiKey || ""));
  });
}

function openOptions() {
  if (chrome.runtime.openOptionsPage) {
    chrome.runtime.openOptionsPage();
  } else {
    window.open(chrome.runtime.getURL("options.html"));
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const apiKey = await getApiKey();

  if (!apiKey) {
    document.getElementById("main-ui").style.display = "none";
    document.getElementById("no-key-ui").style.display = "block";
    document.getElementById("btn-options").addEventListener("click", openOptions);
    document.getElementById("link-settings").addEventListener("click", openOptions);
    return;
  }

  document.getElementById("link-settings").addEventListener("click", openOptions);

  // Get current tab info
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const pageTitle = tab.title || "Untitled";
  const pageUrl = tab.url || "";
  const taskTitle = `${pageTitle} - ${formatDateTime(new Date())}`;

  document.getElementById("page-title").textContent = taskTitle;
  document.getElementById("page-url").textContent = pageUrl;

  const saveBtn = document.getElementById("btn-save");

  saveBtn.addEventListener("click", async () => {
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving…";

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Token": apiKey,
        },
        body: JSON.stringify({
          title: taskTitle,
          parentId: "unassigned",
          note: pageUrl,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`API error ${response.status}: ${text}`);
      }

      showStatus("Saved to Marvin Inbox!", "success");
      saveBtn.textContent = "Saved!";
    } catch (err) {
      showStatus(err.message || "Failed to save. Check your API key.", "error");
      saveBtn.disabled = false;
      saveBtn.textContent = "Save to Inbox";
    }
  });
});
