# Chrome拡張機能コレクション

このリポジトリには、便利なChrome拡張機能が含まれています。

## 含まれる拡張機能

### 1. 広告ブロック (ad-blocker)

シンプルで効果的な広告ブロック拡張機能です。

**機能:**
- 主要な広告ネットワークのブロック
- オン/オフ切り替え機能
- ブロック数の統計表示

**インストール方法:**
1. Chromeで `chrome://extensions/` を開く
2. 「デベロッパーモード」を有効化
3. 「パッケージ化されていない拡張機能を読み込む」をクリック
4. `ad-blocker` フォルダを選択

詳細は [ad-blocker/README.md](ad-blocker/README.md) を参照してください。

---

### 2. タイトルURLコピー (title-url-copier)

WEBサイトのタイトルとURLを同時にコピーできる拡張機能です。

**機能:**
- 現在のタブのタイトルとURLを取得
- 6種類のコピー形式に対応
  - タイトル + URL
  - URL + タイトル
  - Markdown形式
  - HTML形式
  - タイトルのみ
  - URLのみ
- コピー前のプレビュー表示

**インストール方法:**
1. Chromeで `chrome://extensions/` を開く
2. 「デベロッパーモード」を有効化
3. 「パッケージ化されていない拡張機能を読み込む」をクリック
4. `title-url-copier` フォルダを選択

詳細は [title-url-copier/README.md](title-url-copier/README.md) を参照してください。

## フォルダ構造

```
chrome-extension/
├── ad-blocker/          # 広告ブロック拡張機能
│   ├── manifest.json
│   ├── background.js
│   ├── popup.html
│   ├── popup.js
│   ├── popup.css
│   ├── rules.json
│   └── icons/
├── title-url-copier/    # タイトルURLコピー拡張機能
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.js
│   ├── popup.css
│   └── icons/
└── README.md            # このファイル
```

## ライセンス

MIT License
