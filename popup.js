// this connect js to htlm
const btn = document.getElementById("toggle");
const status = document.getElementById("status");

chrome.storage.sync.get(["enabled"], (data) => {
  const enabled = data.enabled ?? true;
  status.innerText = enabled ? "ON" : "OFF";
});

btn.addEventListener("click", () => {
  chrome.storage.sync.get(["enabled"], (data) => {
    const newState = !(data.enabled ?? true);

    chrome.storage.sync.set({ enabled: newState }, () => {
      status.innerText = newState ? "ON" : "OFF";

      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.reload(tabs[0].id);
      });
    });
  });
});