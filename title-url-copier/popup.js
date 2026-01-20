// タイトルURLコピー拡張機能のメインスクリプト

// DOM要素の取得
const pageTitleEl = document.getElementById('pageTitle');
const pageUrlEl = document.getElementById('pageUrl');
const formatSelect = document.getElementById('formatSelect');
const previewEl = document.getElementById('preview');
const copyBtn = document.getElementById('copyBtn');
const refreshBtn = document.getElementById('refreshBtn');
const statusEl = document.getElementById('status');

let currentTitle = '';
let currentUrl = '';

// ページ情報の取得
async function getCurrentTabInfo() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab) {
      currentTitle = tab.title || 'タイトルなし';
      currentUrl = tab.url || '';
      updateDisplay();
      updatePreview();
    }
  } catch (error) {
    console.error('タブ情報の取得に失敗しました:', error);
    showStatus('エラー: タブ情報を取得できませんでした', 'error');
  }
}

// 表示の更新
function updateDisplay() {
  pageTitleEl.textContent = currentTitle;
  pageUrlEl.textContent = currentUrl;
  
  // URLが長い場合は省略表示
  if (currentUrl.length > 50) {
    pageUrlEl.title = currentUrl;
    pageUrlEl.textContent = currentUrl.substring(0, 47) + '...';
  }
}

// フォーマットに応じたテキスト生成
function formatText(format) {
  switch (format) {
    case 'title-url':
      return `${currentTitle}\n${currentUrl}`;
    case 'url-title':
      return `${currentUrl}\n${currentTitle}`;
    case 'markdown':
      return `[${currentTitle}](${currentUrl})`;
    case 'html':
      return `<a href="${currentUrl}">${currentTitle}</a>`;
    case 'title-only':
      return currentTitle;
    case 'url-only':
      return currentUrl;
    default:
      return `${currentTitle}\n${currentUrl}`;
  }
}

// プレビューの更新
function updatePreview() {
  const format = formatSelect.value;
  const formattedText = formatText(format);
  previewEl.textContent = formattedText;
  
  // 長い場合は省略
  if (formattedText.length > 100) {
    previewEl.textContent = formattedText.substring(0, 97) + '...';
    previewEl.title = formattedText;
  } else {
    previewEl.title = formattedText;
  }
}

// クリップボードにコピー
async function copyToClipboard() {
  try {
    const format = formatSelect.value;
    const textToCopy = formatText(format);
    
    await navigator.clipboard.writeText(textToCopy);
    showStatus('✅ コピーしました！', 'success');
    
    // ボタンの一時的な視覚的フィードバック
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.classList.remove('copied');
    }, 1000);
  } catch (error) {
    console.error('コピーに失敗しました:', error);
    showStatus('❌ コピーに失敗しました', 'error');
  }
}

// ステータスメッセージの表示
function showStatus(message, type = 'info') {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
  statusEl.style.display = 'block';
  
  if (type === 'success') {
    setTimeout(() => {
      statusEl.style.display = 'none';
    }, 2000);
  }
}

// イベントリスナー
formatSelect.addEventListener('change', updatePreview);
copyBtn.addEventListener('click', copyToClipboard);
refreshBtn.addEventListener('click', () => {
  getCurrentTabInfo();
  showStatus('🔄 情報を更新しました', 'info');
  setTimeout(() => {
    statusEl.style.display = 'none';
  }, 1500);
});

// 初期化
getCurrentTabInfo();
