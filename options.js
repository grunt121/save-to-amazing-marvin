function showStatus(message, type) {
  const el = document.getElementById("status");
  el.textContent = message;
  el.className = `status ${type}`;
  setTimeout(() => {
    el.className = "status";
  }, 3000);
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("api-key");

  // Load saved key
  chrome.storage.sync.get("apiKey", (result) => {
    if (result.apiKey) {
      input.value = result.apiKey;
    }
  });

  document.getElementById("btn-save").addEventListener("click", () => {
    const key = input.value.trim();
    if (!key) {
      showStatus("Please enter an API key.", "error");
      return;
    }
    chrome.storage.sync.set({ apiKey: key }, () => {
      showStatus("API key saved!", "success");
    });
  });

  document.getElementById("btn-clear").addEventListener("click", () => {
    chrome.storage.sync.remove("apiKey", () => {
      input.value = "";
      showStatus("API key cleared.", "success");
    });
  });
});
