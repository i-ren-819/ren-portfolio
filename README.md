# REN — Web Designer Portfolio

ホームページ制作の営業用ポートフォリオ一式。すべて静的HTML/CSS（依存なし）で、`index.html` をブラウザで開くだけで動きます。

本体は「実績一覧」のみのシンプル構成（青系）。短い自己紹介＋制作実績グリッド＋問い合わせだけで、料金表や自分語りセクションは置かない方針。実績カードは `works-data.js` から自動生成されるので、**HTMLを触らずに追加できる**。旧カンプ（`designs/01_portfolio.png`）はv1時代のもの。

## 実績の追加方法

1. サイト一式を `works/<slug>/` に置く（外部URLの実案件ならスキップ）
2. `bash tools/add-work.sh <slug>` を実行 → サムネイルが自動生成され、貼り付け用のコードが表示される
3. 表示されたエントリを [works-data.js](works-data.js) の `WORKS` 配列の**先頭**に追加（新しい順に表示・番号と件数は自動）

実案件は `demo: false` にすると「デモ」タグが付かない。

## 構成

```
portfolio/
├── index.html          ← ポートフォリオ本体（ここが入口）
├── style.css
├── works/
│   ├── cafe/           ← デモ① cafe fuwari（カフェ）
│   ├── nail/           ← デモ② nail atelier miel（ネイルサロン）
│   └── flower/         ← デモ③ hana to kurashi（花と暮らしの店）
├── assets/img/         ← gpt-image-2 で生成した写真素材（JPEG圧縮済み）
└── designs/            ← gpt-image-2 で生成したデザインカンプ（制作の元・.gitignore対象でリポジトリには含まれない）
```

## 制作フロー（営業トークにも使える）

1. gpt-image-2 でデザインカンプを生成（`designs/` に保管）
2. カンプを忠実にHTML/CSSでコーディング
3. 写真素材も gpt-image-2 で生成 → JPEG圧縮して配置

## メモ

- 架空の店舗名・住所・価格です。実案件に流用するときは差し替えること
- Webフォント（Google Fonts）を使用しているため、オフラインでは書体が代替になります
- 問い合わせ導線は `mailto:i.ren18819@gmail.com`
