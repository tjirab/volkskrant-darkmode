let currentSettings = {
  enabled: true,
  theme: 'black',
  followSystem: false
};

const applySettings = (settings) => {
  currentSettings = settings;
  const html = document.documentElement;
  
  let shouldBeDark = settings.enabled;
  if (settings.followSystem) {
    shouldBeDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  if (shouldBeDark) {
    html.classList.add('vk-dark-mode');
    if (settings.theme === 'slate') {
      html.classList.remove('vk-theme-black');
      html.classList.add('vk-theme-slate');
    } else {
      html.classList.remove('vk-theme-slate');
      html.classList.add('vk-theme-black');
    }
  } else {
    html.classList.remove('vk-dark-mode', 'vk-theme-black', 'vk-theme-slate');
  }
};

// Initial load
chrome.storage.local.get(['enabled', 'theme', 'followSystem'], (result) => {
  const settings = {
    enabled: result.enabled !== undefined ? result.enabled : true,
    theme: result.theme !== undefined ? result.theme : 'black',
    followSystem: result.followSystem !== undefined ? result.followSystem : false
  };
  applySettings(settings);
});

// Listen for updates from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message && message.type === 'UPDATE_SETTINGS' && message.settings) {
    applySettings(message.settings);
  }
});

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (currentSettings.followSystem) {
    applySettings(currentSettings);
  }
});
