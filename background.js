// 広告ブロック拡張機能のバックグラウンドスクリプト

// 拡張機能のインストール時または更新時の処理
chrome.runtime.onInstalled.addListener(() => {
  console.log('広告ブロック拡張機能がインストールされました');
  
  // デフォルト設定を保存
  chrome.storage.sync.set({
    enabled: true,
    blockedCount: 0
  });
});

// タブの更新を監視してブロック数をカウント
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // 必要に応じて追加の処理を実装
  }
});

// メッセージリスナー（popupからの通信用）
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getStats') {
    chrome.storage.sync.get(['blockedCount', 'enabled'], (result) => {
      sendResponse({
        blockedCount: result.blockedCount || 0,
        enabled: result.enabled !== false
      });
    });
    return true; // 非同期レスポンス用
  }
  
  if (request.action === 'toggle') {
    chrome.storage.sync.get(['enabled'], (result) => {
      const newState = !result.enabled;
      chrome.storage.sync.set({ enabled: newState }, () => {
        sendResponse({ enabled: newState });
      });
    });
    return true;
  }
});
