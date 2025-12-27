# Post Tool Launcher

Chrome 拡張で、投稿ツールのWebアプリをポップアップで開きます。

## 概要
- 拡張アイコンをクリックすると、指定URLをポップアップで起動します。
- 将来的に選択テキストやページURLを渡せるよう拡張予定です。

## 使い方
1. Chrome の拡張機能管理を開く（`chrome://extensions/`）。
2. 右上の「デベロッパーモード」をオンにする。
3. 「パッケージ化されていない拡張機能を読み込む」をクリック。
4. このリポジトリのフォルダを選択する。
5. ツールバーの拡張アイコンをクリックして起動。

## 設定
`background.js` の `APP_URL` を投稿ツールのURLに変更してください。

```js
const APP_URL = "https://post.example.com/";
```

## ファイル構成
- `manifest.json`: 拡張のメタ情報（Manifest V3）
- `background.js`: ポップアップ起動ロジック

## 権限
- `windows`: ポップアップウィンドウを開くために使用します。

## 動作確認
- Chrome 拡張（Manifest V3）

