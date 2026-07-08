/* ============================================================
   制作実績データ
   新しいサイトを追加するときは、この配列の「先頭」にオブジェクトを
   1つ足すだけ（新しい順に表示されます）。

   thumb: サムネイル画像（assets/img/works/ に入れる。tools/add-work.sh で自動生成可）
   url  : サイトへのリンク（works/内のデモでも外部URLでもOK）
   demo : 架空店舗のデモなら true、実案件なら false
   ============================================================ */
const WORKS = [
  {
    title: "けやき整骨院｜国家資格者による本格施術のサイト",
    category: "整骨院",
    tags: ["デザイン", "HTML / CSS / JS", "レスポンシブ"],
    desc: "落ち着いたティール系のカラーで、医療系ならではの信頼感を重視しました。症状別メニューと保険適用の可否を分けて整理しています。",
    thumb: "assets/img/works/seikotsuin.jpg",
    url: "works/seikotsuin/index.html",
    date: "2026-07",
    demo: true,
  },
  {
    title: "大地建設｜総合建設会社のサイト",
    category: "建設業",
    tags: ["デザイン", "HTML / CSS / JS", "レスポンシブ"],
    desc: "チャコール×アンバーの配色で、堅実さと現場の熱量を表現しました。施工実績・工程・安全への取り組みまで、信頼につながる情報を整理しています。",
    thumb: "assets/img/works/construction.jpg",
    url: "works/construction/index.html",
    date: "2026-07",
    demo: true,
  },
  {
    title: "hana to kurashi｜花と暮らしの店のサイト",
    category: "花屋・雑貨",
    tags: ["デザイン", "HTML / CSS / JS", "レスポンシブ"],
    desc: "雑誌のようなエディトリアルレイアウトで、商品と世界観がまっすぐ伝わることを重視しました。ワークショップやお知らせなど、更新して育てていける構成です。",
    thumb: "assets/img/works/flower.jpg",
    url: "works/flower/index.html",
    date: "2026-07",
    demo: true,
  },
  {
    title: "nail atelier miel｜プライベートネイルサロンのサイト",
    category: "ネイルサロン",
    tags: ["デザイン", "HTML / CSS / JS", "レスポンシブ"],
    desc: "ターゲットのお客さまに合わせて、上品なパステルカラーと明朝体で設計しました。メニュー表や新規向けクーポンを整理し、予約導線を最優先にしています。",
    thumb: "assets/img/works/nail.jpg",
    url: "works/nail/index.html",
    date: "2026-07",
    demo: true,
  },
  {
    title: "cafe fuwari｜隠れ家カフェのサイト",
    category: "カフェ",
    tags: ["デザイン", "HTML / CSS / JS", "レスポンシブ"],
    desc: "手書き風のあしらいと波形のセクション区切りで、お店のあたたかさを表現しました。メニューを主役に、営業時間やアクセスまで迷わずたどり着ける構成にしています。",
    thumb: "assets/img/works/cafe.jpg",
    url: "works/cafe/index.html",
    date: "2026-07",
    demo: true,
  },
];
