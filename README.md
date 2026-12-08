# 個人ウェブサイト

GitHub Pages で公開する個人サイトです。ビルド不要の HTML / CSS / JavaScript だけで動きます。

## ファイル構成

```
index.html        プロフィール（トップページ）
research.html     研究
works.html        作品
activities.html   活動
assets/style.css  デザイン（色は先頭の :root で変更）
assets/main.js    スマホメニュー・作品の絞り込み
images/           写真や作品画像を置くフォルダ（profile.jpg など）
```

## 公開手順（GitHub Pages）

1. GitHub で新しいリポジトリを作成し、名前を **`ユーザー名.github.io`** にする（Public）。
2. このフォルダの中身をすべてリポジトリのルートにアップロードする
   （ブラウザなら「Add file → Upload files」にドラッグ＆ドロップ）。
3. リポジトリの **Settings → Pages** で
   Source を「Deploy from a branch」、Branch を `main` / `/(root)` にして Save。
4. 1〜2分後、`https://ユーザー名.github.io/` で公開されます。

コマンドで行う場合：

```bash
cd site
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/ユーザー名/ユーザー名.github.io.git
git push -u origin main
```

## 最初に書き換えるところ

- `山田 太郎` / `Taro Yamada` → 自分の名前（4ファイルのヘッダーとフッター）
- `USERNAME` → GitHub のユーザー名
- `images/profile.jpg` → 自分の写真を置く
- `○○` の部分 → 実際の内容

## 項目の追加方法

- **お知らせ**：`index.html` の `<ul class="news">` に `<li>` を1行コピーして上に追加
- **研究テーマ**：`research.html` の `<div class="theme">` ブロックをコピー
- **作品**：`works.html` の `<article class="card">` をコピー。`data-category` を `app` / `game` / `art` から選ぶ
- **活動**：`activities.html` の `<ul class="timeline">` に `<li>` を追加
