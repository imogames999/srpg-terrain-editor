# SRPG 地形エディタ

SRPG Studio 用のマップチップと配置表を作る、ブラウザで動く地形エディタです。
マス目に陸・海・川・橋（木・石）・道・荒れ地・森・深い森・段差・高台・スロープ・山を塗り、
マスの中をスプレー（砂地・土・草地・花畑・砂浜・浅瀬）で細かく塗り分けると、
海岸線・川岸・崖・山脈をつないだ仕上がりの絵を描き、
16／32／48px のマップチップ画像と配置表、またはマップ全体の一枚絵（PNG）を zip で書き出します。

SRPG Studio の開発元・販売元とは関係のない、個人制作の非公式ツールです。

対応言語：日本語・English・简体中文・繁體中文・한국어（画面右上の「言語」で切り替え。最初はブラウザの言語に合わせます）

Available in English, Simplified Chinese, Traditional Chinese and Korean — switch with “Language” at the top right.

## 使い方

`index.html` をブラウザで開くだけで動きます。インストールやサーバーは要りません。
塗った内容はブラウザ内に自動で保存されます。

1. 左の道具で地形を塗る
2. 「仕上がり」で完成の絵を確認する
3. 「SRPG Studio 用に書き出す」で zip を保存する
4. zip 内の `readme_ja.txt`（言語ごとに `readme_en.txt` など）の手順で SRPG Studio に取り込む

## 公開のしかた（GitHub Pages の例）

1. GitHub で新しいリポジトリを作り、このフォルダの 4 つのファイルをそのまま置く
2. リポジトリの Settings → Pages で、公開元に main ブランチの / (root) を選ぶ
3. 表示された URL（`https://ユーザー名.github.io/リポジトリ名/`）を開く

`index.html` は 1 つのファイルで完結していて、外部のサーバーやライブラリを読み込みません。
ほかの静的ホスティング（Netlify、Cloudflare Pages、自分のサイトなど）でも同じように置くだけで動きます。

## ライセンス

- このツールは、以下のオープンソースソフトウェアを含んでいます。
  著作権表示とライセンス文は `THIRD_PARTY_LICENSES.txt` と、エディタ上部の「ライセンス」ボタンで確認できます。
  - dual-grid-tileset-lab（MIT License, Copyright (c) 2026 kumi0708）
  - JSZip（MIT License を選択）と、JSZip に同梱の pako・lie・immediate・setimmediate（いずれも MIT License）
- 配布するときは `LICENSE` と `THIRD_PARTY_LICENSES.txt` を必ず一緒に置いてください（MIT License の条件です）。

### 外部の画像素材を含んでいません

- このエディタの中に、外部から持ってきた画像は1枚も入っていません。配布ファイルに画像データは埋め込まれていません。
- 草地・海・崖・山・森・雪などのチップは、すべてプログラムがその場で描いています。ドット絵を一点ずつ計算して作る方式です。
- そのため、他人の絵を学習させたり取り込んだりした部分はありません。

### このエディタ自体のライセンス

MIT License（Copyright (c) 2026 imoGames）です。全文は `LICENSE` を見てください。

### 書き出したマップチップ画像の利用条件

書き出したマップチップ画像（チップシート・水面・草地・完成図）は、ゲームなどの作品に、商用・非商用を問わず自由に使用・改変できます。クレジット表記は任意です。
