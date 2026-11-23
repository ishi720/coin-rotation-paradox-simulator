# コイン回転のパラドックス シミュレーター

内側のコインのまわりを、同じ大きさのコインがすべらずに1周すると何回転するかを見せるページです。
内側のコインの枚数（1〜12枚）を変えると、回転数がどう変わるかを確かめられます。

回転数 ＝ 2 ＋ くぼみの数 ÷ 3
（くぼみ＝転がるコインが内側のコイン2枚に同時にふれる場所。内側のコインが1枚なら0）

## 動かし方

```sh
npm install
npm run dev      # 開発用サーバー（http://localhost:5173）
npm run build    # dist/ に公開用ファイルを作る
npm run preview  # build したものを確認する
```

## ファイル構成

```
src/
  App.svelte            画面全体と再生の状態（枚数・速さ・再生中か・進んだ距離）
  app.css               方眼ノートの背景、色、ボタンの共通スタイル
  lib/
    geometry.js         コインの並び、中心の通り道、くぼみ、回転数の計算
    renderer.js         キャンバスへの描画（コイン、点線、残像、くぼみ）
    Controls.svelte     枚数・速さ・一時停止・リセットのボタン
    CoinStage.svelte    キャンバスと左上の回転数
    Notes.svelte        答え、計算式、表
    Fraction.svelte     縦書きの分数
    Rotations.svelte    回転数を整数か分数で表示
  assets/
    bird-gold.webp      転がるコインの絵（金色）
    bird-silver.webp    内側のコインの絵（銀色）
```
