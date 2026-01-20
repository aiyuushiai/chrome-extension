# タイトルURLコピー Chrome拡張機能

WEBサイトのタイトルとURLを同時にコピーできる便利なChrome拡張機能です。

## 機能

- 📋 現在のタブのタイトルとURLを取得
- 🎨 6種類のコピー形式に対応
  - タイトル + URL
  - URL + タイトル
  - Markdown形式 `[タイトル](URL)`
  - HTML形式 `<a href="URL">タイトル</a>`
  - タイトルのみ
  - URLのみ
- 👀 コピー前のプレビュー表示
- 🔄 情報の更新機能
- ✨ シンプルで使いやすいUI

## インストール方法

1. Chromeブラウザで `chrome://extensions/` を開く
2. 右上の「デベロッパーモード」を有効にする
3. 「パッケージ化されていない拡張機能を読み込む」をクリック
4. このフォルダを選択

## 使用方法

1. コピーしたいWEBサイトを開く
2. 拡張機能のアイコンをクリック
3. コピー形式を選択（デフォルト: タイトル + URL）
4. 「コピー」ボタンをクリック
5. クリップボードにコピーされます！

## コピー形式の例

### タイトル + URL
```
Google
https://www.google.com
```

### Markdown形式
```
[Google](https://www.google.com)
```

### HTML形式
```html
<a href="https://www.google.com">Google</a>
```

## ファイル構造

```
タイトルURLコピー/
├── manifest.json      # 拡張機能の設定ファイル
├── popup.html         # ポップアップUI
├── popup.js           # ポップアップのロジック
├── popup.css          # ポップアップのスタイル
├── icons/             # アイコンファイル
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md          # このファイル
└── .gitignore         # Git除外設定
```

## 開発

### 必要な権限

- `tabs`: 現在のタブ情報を取得
- `clipboardWrite`: クリップボードに書き込み
- `activeTab`: アクティブなタブへのアクセス

## ライセンス

MIT License
