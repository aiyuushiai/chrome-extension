// ポップアップのUI制御

// DOM要素の取得
const toggleSwitch = document.getElementById('toggleSwitch');
const blockedCountEl = document.getElementById('blockedCount');
const resetBtn = document.getElementById('resetBtn');

// 初期状態の読み込み
chrome.storage.sync.get(['enabled', 'blockedCount'], (result) => {
  toggleSwitch.checked = result.enabled !== false;
  blockedCountEl.textContent = result.blockedCount || 0;
});

// トグルスイッチの変更イベント
toggleSwitch.addEventListener('change', () => {
  chrome.runtime.sendMessage({ action: 'toggle' }, (response) => {
    if (response && response.enabled !== undefined) {
      updateUI(response.enabled);
    }
  });
});

// リセットボタンのイベント
resetBtn.addEventListener('click', () => {
  if (confirm('ブロック数をリセットしますか？')) {
    chrome.storage.sync.set({ blockedCount: 0 }, () => {
      blockedCountEl.textContent = '0';
    });
  }
});

// UIの更新
function updateUI(enabled) {
  toggleSwitch.checked = enabled;
  // 必要に応じて追加のUI更新
}

// 定期的に統計を更新（オプション）
setInterval(() => {
  chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
    if (response) {
      blockedCountEl.textContent = response.blockedCount || 0;
    }
  });
}, 1000);
