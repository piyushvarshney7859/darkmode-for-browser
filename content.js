const blacklist = ["youtube.com", "netflix.com"];

function isBlacklisted() {
  return blacklist.some(site => window.location.hostname.includes(site));
}

chrome.storage.sync.get(["enabled"], (data) => {
  const enabled = data.enabled ?? true;

  if (enabled && !isBlacklisted()) {
    document.documentElement.classList.add("dark-mode-pro");
  }
});