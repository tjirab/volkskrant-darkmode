document.addEventListener('DOMContentLoaded', () => {
  const followSystemCheckbox = document.getElementById('followSystem');
  const enabledCheckbox = document.getElementById('enabled');
  const themeSelect = document.getElementById('theme');
  const manualSettingDiv = document.getElementById('manual-setting');

  // Load saved settings
  chrome.storage.local.get(['enabled', 'theme', 'followSystem'], (result) => {
    if (result.followSystem !== undefined) {
      followSystemCheckbox.checked = result.followSystem;
      manualSettingDiv.style.opacity = result.followSystem ? '0.5' : '1';
      enabledCheckbox.disabled = result.followSystem;
    }
    if (result.enabled !== undefined) {
      enabledCheckbox.checked = result.enabled;
    }
    if (result.theme !== undefined) {
      themeSelect.value = result.theme;
    }
  });

  // Save settings when changed
  const saveSettings = () => {
    const isFollowSystem = followSystemCheckbox.checked;
    manualSettingDiv.style.opacity = isFollowSystem ? '0.5' : '1';
    enabledCheckbox.disabled = isFollowSystem;

    const settings = {
      enabled: enabledCheckbox.checked,
      theme: themeSelect.value,
      followSystem: isFollowSystem
    };
    
    chrome.storage.local.set(settings, () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          chrome.tabs.sendMessage(tabs[0].id, { type: 'UPDATE_SETTINGS', settings });
        }
      });
    });
  };

  followSystemCheckbox.addEventListener('change', saveSettings);
  enabledCheckbox.addEventListener('change', saveSettings);
  themeSelect.addEventListener('change', saveSettings);
});
