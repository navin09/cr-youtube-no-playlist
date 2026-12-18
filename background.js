const MENU_ID = "youtube-no-playlist@pushme.in";

chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason !== "install" && reason !== "update") return;

  chrome.contextMenus.create({
    id: MENU_ID,
    title: chrome.i18n.getMessage("menuItemName"),
    contexts: ["link"],
    targetUrlPatterns: [
      "*://www.youtube.com/watch?list=*",
      "*://www.youtube.com/watch?*&list=*"
    ]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID || !info.linkUrl) return;

  const url = new URL(info.linkUrl);
  if (!url.searchParams.has("list")) return;

  url.searchParams.delete("list");
  url.searchParams.delete("index");

  const options = { url: url.href, active: true };
  if (tab?.id != null) options.openerTabId = tab.id;
  chrome.tabs.create(options);
});
