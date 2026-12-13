# SRPG 地形エディタ

SRPG Studio 用のマップチップと配置表を作る、ブラウザで動く地形エディタです。
マス目に陸・海・川・橋（木・石）・道・荒れ地・森・深い森・段差・高台・山を塗ると、
海岸線・川岸・崖・山脈をつないだ仕上がりの絵を描き、
16／32／48px のマップチップ画像と配置表を zip で書き出します。

SRPG Studio の開発元・販売元とは関係のない、個人制作の非公式ツールです。

## 使い方

`index.html` をブラウザで開くだけで動きます。インストールやサーバーは要りません。
塗った内容はブラウザ内に自動で保存されます。

1. 左の道具で地形を塗る
2. 「仕上がり」で完成の絵を確認する
3. 「SRPG Studio 用に書き出す」で zip を保存する
4. zip 内の `readme_ja.txt` の手順で SRPG Studio に取り込む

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
- 地形チップの絵柄は、このツールのために新しく描いたものです。

### このエディタ自体のライセンス

MIT License（Copyright (c) 2026 imoGames）です。全文は `LICENSE` を見てください。

### 書き出したマップチップ画像の利用条件

書き出したマップチップ画像（チップシート・水面・草地・完成図）は、ゲームなどの作品に、商用・非商用を問わず自由に使用・改変できます。クレジット表記は任意です。
