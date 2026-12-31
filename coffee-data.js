// 産地は国・地域単位。labelX / labelY は引き出し線の終点。
const origins = {
  mexico: {"name": "メキシコ", "en": "Mexico", "lon": -96.5, "lat": 15.9, "labelX": 151, "labelY": 104,
    "farms": [
      {"region": "オアハカ", "type": "農園", "jp": "フィンカ・チェリン", "name": "Finca Chelín", "varieties": ["プルマ・イダルゴ", "ピンクブルボン", "ゲイシャ", "ティピカ"], "source": "https://rawmaterial.coffee/mexico-finca-chel%C3%ADn"}
    ],
    "taste": "花の香りと熟した果実", "story": "オアハカの山あいでは、同じ農園で育つ異なる品種を飲み比べる楽しみがあります。"},
  guatemala: {"name": "グアテマラ", "en": "Guatemala", "lon": -91.9, "lat": 15.5, "labelX": 148, "labelY": 130,
    "farms": [
      {"region": "ウエウエテナンゴ", "type": "農園", "jp": "エル・インヘルト", "name": "El Injerto", "varieties": ["パカマラ"], "source": "https://georgehowellcoffee.com/products/el-injerto-pacamara-red-guatemala"},
      {"region": "アティトラン", "type": "農園", "jp": "セイラン", "name": "Finca Ceylan", "varieties": ["ブルボン", "ティピカ", "ムンドノーボ"], "source": "https://thecaptainscoffee.com/products/guatemala-ceylan-organic-rfa-smbc"}], "altitude": "1,500–1,700m", "harvest": "12月–3月", "taste": "ジャスミンのような花香、紅茶のような上品な余韻、豊かなコク", "story": "中央高地の朝靄に包まれた、花のような一杯。火山性の土壌が育んだ、優雅で複雑な個性。"},
  salvador: {"name": "エルサルバドル", "en": "El Salvador", "lon": -88.5, "lat": 13.5, "labelX": 143, "labelY": 153,
    "farms": [
      {"region": "ウスルタン", "type": "農園", "jp": "ロス・ピリネオス", "name": "Los Pirineos", "varieties": ["パカマラ", "パカス", "ブルボン", "テキシック"], "source": "https://www.belco.fr/en/fermes/cafe/pirineos"}
    ],
    "taste": "黒糖と赤い果実", "story": "同じ山の斜面で育つパカスと大粒のパカマラ。粒の形にも個性が表れます。"},
  honduras: {"name": "ホンジュラス", "en": "Honduras", "lon": -88.0, "lat": 14.2, "labelX": 218, "labelY": 82,
    "farms": [
      {"region": "マルカラ", "type": "農園", "jp": "エル・プエンテ", "name": "El Puente", "varieties": ["カトゥアイ", "ゲイシャ"], "source": "https://en.philocoffea.com/collections/new-arrivals/products/473-honduras-el-puente-catuai", "geshaSource": "https://v-hub.vollers.com/store/listings/7655"}
    ],
    "taste": "プラムとミルクチョコレート", "story": "マリサベルとモイセスの手がける農園から、果実の甘さがふくらむ一杯が届きます。"},
  nicaragua: {"name": "ニカラグア", "en": "Nicaragua", "lon": -85.9, "lat": 13.0, "labelX": 234, "labelY": 107,
    "farms": [
      {"region": "マタガルパ", "type": "農園", "jp": "ロス・プラセレス", "name": "Los Placeres", "varieties": ["ジャバ", "エチオサル", "パカマラ", "ブルボン", "カトゥーラ", "カトゥアイ"], "source": "https://www.laminita.com/farms-mills/placeres"}
    ],
    "taste": "ナッツとやわらかな果実味", "story": "ミエリッヒ家が育てる数々の品種。細長いジャバと大粒のパカマラを見比べてみてください。"},
  costarica: {"name": "コスタリカ", "en": "Costa Rica", "lon": -84.2, "lat": 10.0, "labelX": 235, "labelY": 131,
    "farms": [
      {"region": "セントラルバレー", "type": "精製所", "jp": "ラス・ラハス", "name": "Las Lajas", "varieties": ["カトゥアイ", "カトゥーラ"], "source": "https://interamericancoffee.de/wp-content/uploads/2024/08/170323_CR_Las-Lajas_Perla-Negra.pdf#page=1"},
      {"region": "トゥリアルバ", "type": "農園", "jp": "アキアレス", "name": "Aquiares", "varieties": ["セントロアメリカーノ H1"], "source": "https://www.allycoffee.com/coffees/aquiares_centroamericano-anaerobic-natural/"}
    ],
    "taste": "ベリーと蜜の甘み", "story": "チャコン夫妻の小さな精製所では、乾燥の工夫でコーヒーチェリーの甘さを引き出します。"},
  panama: {"name": "パナマ", "en": "Panama", "lon": -82.4, "lat": 8.8, "labelX": 156, "labelY": 181,
    "farms": [
      {"region": "ボケテ", "type": "農園", "jp": "ラ・エスメラルダ", "name": "Hacienda La Esmeralda", "varieties": ["ゲイシャ", "ラウリーナ", "パカマラ", "SL34"], "source": "https://scap-panama.com/haciendaesmeralda/"}
    ],
    "taste": "ジャスミンとベルガモット", "story": "ボケテの高地から広まったゲイシャ。湯を注いだ瞬間に立ちのぼる花の香りが魅力です。"},
  jamaica: {"name": "ジャマイカ", "en": "Jamaica", "lon": -76.7, "lat": 18.0, "labelX": 275, "labelY": 174,
    "farms": [
      {"region": "ブルーマウンテン", "type": "農園", "jp": "クリフトン・マウント", "name": "Clifton Mount Estate", "varieties": ["ティピカ"], "source": "https://rampagecoffee.com/pages/about-our-coffee"}
    ],
    "taste": "穏やかな酸味と丸い甘さ", "story": "ブルーマウンテンの山肌に広がる農園。冷めていくにつれ、やさしい甘さが残ります。"},
  colombia: {"name": "コロンビア", "en": "Colombia", "lon": -77.3, "lat": 1.2, "labelX": 265, "labelY": 201,
    "farms": [
      {"region": "ナリーニョ", "type": "農園", "jp": "エル・オブラヘ", "name": "El Obraje", "varieties": ["カトゥーラ", "カスティージョ", "ゲイシャ"], "source": "https://elobraje.com/preguntas-frecuentes/", "geshaSource": "https://elobraje.com/"},
      {"region": "ウイラ", "type": "農園", "jp": "エル・ディビソ", "name": "El Diviso", "varieties": ["オンブリゴン"], "source": "https://www.touton-specialty-coffee.com/en/p11552"},
      {"region": "サンタンデール", "type": "農園", "jp": "メサ・デ・サントス", "name": "Mesa de los Santos (Hacienda El Roble)", "varieties": ["カトゥーラ", "ティピカ", "ゲイシャ", "カスティージョ"], "source": "https://www.nationalzoo.si.edu/migratory-birds/certified-coffee-farms/cafe-mesa-de-los-santos-hacienda-el-roble"}], "altitude": "1,800m以上", "harvest": "4月–6月", "taste": "キャラメルの甘み、繊細な酸味、赤い果実の風味", "story": "アンデスの霧に育まれた、しなやかな甘さ。標高が生む濃密な味わいは、ブレンドに深みを与えます。"},
  ecuador: {"name": "エクアドル", "en": "Ecuador", "lon": -78.6, "lat": 0.0, "labelX": 158, "labelY": 207,
    "farms": [
      {"region": "ピチンチャ", "type": "農園", "jp": "クルス・ロマ", "name": "Cruz Loma", "varieties": ["シドラ"], "source": "https://boldbeancoffee.com/pages/ecuador-galo-morales-natural-sidra"}
    ],
    "taste": "ジャスミンとイチゴ", "story": "アンデスの西斜面で育ったシドラ。花の香りに続いて果実のような酸味が広がります。"},
  peru: {"name": "ペルー", "en": "Peru", "lon": -78.8, "lat": -5.7, "labelX": 183, "labelY": 232,
    "farms": [
      {"region": "カハマルカ", "type": "組合", "jp": "セドロス・カフェ", "name": "Cedros Café", "varieties": ["カティモール", "カトゥーラ", "ティピカ", "パチェ"], "source": "https://shop.list-beisler.coffee/media/catalog/product/SFTP/downloads/EU/1688_Peru_Cajamarca_Infosheet.pdf#page=2"},
      {"region": "カハマルカ（クテルボ、サン・イグナシオ）", "type": "生産者企業", "jp": "フィンカ・エル・モリト", "name": "Finca El Morito", "varieties": ["ゲイシャ"], "source": "https://fincaelmorito.com/wp-content/uploads/2024/06/TECHNICAL-SPECIFICATIONS-SUPREME-GEISHA.pdf#page=1"}
    ],
    "taste": "カカオと柑橘", "story": "ペルー北部の山々に点在する小さな農園。その収穫を組合が取りまとめています。"},
  bolivia: {"name": "ボリビア", "en": "Bolivia", "lon": -67.6, "lat": -15.8, "labelX": 213, "labelY": 266,
    "farms": [
      {"region": "カラナビ", "type": "農園", "jp": "ラス・アラシータス", "name": "Las Alasitas", "varieties": ["ゲイシャ"], "source": "https://melbournecoffeemerchants.com.au/coffee/alasitas-gesha-washed-experimental/"}
    ],
    "taste": "白い花とみずみずしい果実", "story": "アンデスの斜面で育つゲイシャ。パナマの豆と並べると、香りの違いを楽しめます。"},
  brazil: {"name": "ブラジル", "en": "Brazil", "lon": -46.8, "lat": -21.7, "labelX": 332, "labelY": 265,
    "farms": [
      {"region": "モジアナ", "type": "農園", "jp": "ライーニャ", "name": "Fazenda Rainha", "varieties": ["イエローブルボン"], "source": "https://assets.ongebrand.nl/docs/9d71cac9-6f42-43a2-b525-41333efe17ee.pdf#page=1"},
      {"region": "セラード", "type": "農園", "jp": "ダテーラ", "name": "Daterra", "varieties": ["イエローアラモサ"], "source": "https://www.untoldcoffeelab.com/products/brazil-daterra-yellow-aramosa-natural-anaerobic-bv31"}], "altitude": "1,000–1,200m", "harvest": "5月–9月", "taste": "ナッツのような温かみ、チョコレートの余韻、低酸味", "story": "南の大地の太陽をいっぱいに浴びた、やさしい苦味。マイブレンドの土台として、誰にでも寄り添う味わい。"},
  yemen: {"name": "イエメン", "en": "Yemen", "lon": 43.7, "lat": 15.1, "labelX": 512, "labelY": 108,
    "farms": [
      {"region": "ハラーズ", "type": "生産者", "jp": "エマド・カエド", "name": "Emad Qaed", "varieties": ["ジャアディ", "アデイニ", "ダワイリ"], "source": "https://mahaseelcoffee.ae/en/collections/specialty-coffee/products/soil-yemen-aqiq-haraaz"}
    ],
    "taste": "ドライフルーツとスパイス", "story": "ハラーズの山村で育てられてきたコーヒー。地域に伝わる呼び名が豆の袋にも残っています。"},
  ethiopia: {"name": "エチオピア", "en": "Ethiopia", "lon": 38.2, "lat": 6.16, "labelX": 515, "labelY": 158,
    "farms": [
      {"region": "イルガチェフェ（イェガチェフェ）", "type": "精製所", "jp": "コンガ", "name": "Konga", "varieties": ["エチオピア在来種群"], "source": "https://www.allycoffee.com/coffees/yirgacheffe-konga-washed/"},
      {"region": "ベンチ・マジ", "type": "農園", "jp": "ゲシャビレッジ", "name": "Gesha Village", "varieties": ["ゲイシャ1931", "ゴリゲシャ"], "source": "https://www.geshavillage.com/the-village/"},
      {"region": "グジ シャキッソ", "type": "農園", "jp": "タデGG", "name": "Tade GG", "varieties": ["74110", "74112"], "source": "https://www.allycoffee.com/coffees/guji-shakiso-organic-natural/"}], "altitude": "1,800–2,200m", "harvest": "10月–1月", "taste": "ベリーの甘酸っぱさ、花の香り、紅茶のような軽やかな口当たり", "story": "コーヒーの故郷。高原の風が運ぶ、果実と花の記憶。ブレンドの華やかなトップノートに。"},
  kenya: {"name": "ケニア", "en": "Kenya", "lon": 36.95, "lat": -0.42, "labelX": 526, "labelY": 199,
    "farms": [
      {"region": "ニエリ", "type": "精製所", "jp": "ガチャタ", "name": "Gachatha", "varieties": ["SL28", "ルイル11", "バティアン"], "source": "https://cooperativecoffeeroasters.com/blogs/sourcing-partners/gachatha-ab"}], "altitude": "1,700–1,800m", "harvest": "10月–12月", "taste": "ブラックカラントのような明るい酸味、ジューシーな果実感、ワインのような余韻", "story": "ニエリのアバーデア山地にあるガチャタ精製所に、周辺の農家が摘んだチェリーが集まります。"},
  rwanda: {"name": "ルワンダ", "en": "Rwanda", "lon": 29.7, "lat": -2.6, "labelX": 411, "labelY": 180,
    "farms": [
      {"region": "フイエ", "type": "精製所", "jp": "フイエ・マウンテン", "name": "Huye Mountain", "varieties": ["ブルボン"], "source": "https://thebarn.pro/products/huye-mountain-washed"}
    ],
    "taste": "クランベリーとミルクチョコレート", "story": "フイエの丘で育つブルボン。果実の酸味のあとに、なめらかな甘さが残ります。"},
  burundi: {"name": "ブルンジ", "en": "Burundi", "lon": 29.6, "lat": -3.0, "labelX": 413, "labelY": 223,
    "farms": [
      {"region": "カヤンザ", "type": "精製所", "jp": "ヘザ", "name": "Long Miles · Heza", "varieties": ["ブルボン"], "source": "https://www.list-beisler.coffee/media/pdf/BUR_FW_Scr15_Long_Miles_Coffee_Natural_Kibira_POSTCARD.pdf#page=2"}
    ],
    "taste": "赤い果実と紅茶", "story": "丘ごとに収穫された実がヘザの精製所に集まります。隣国ルワンダとの飲み比べも楽しめます。"},
  tanzania: {"name": "タンザニア", "en": "Tanzania", "lon": 35.7, "lat": -3.4, "labelX": 515, "labelY": 242,
    "farms": [
      {"region": "カラトゥ", "type": "農園", "jp": "アカシア・ヒルズ", "name": "Acacia Hills", "varieties": ["ケント", "ゲイシャ"], "source": "https://sucafina.com/apac/offerings/acacia-hills-kent-experimental-fw", "geshaSource": "https://sucafina.com/emea/offerings/acacia-hills-geisha-fw"}
    ],
    "taste": "柑橘とほのかな花香", "story": "ンゴロンゴロの外輪山に近い農園。ケントの明るい酸味が余韻を引き締めます。"},
  india: {"name": "インド", "en": "India", "lon": 75.7, "lat": 13.3, "labelX": 586, "labelY": 122,
    "farms": [
      {"region": "カルナータカ", "type": "農園", "jp": "ラトナギリ", "name": "Ratnagiri Estate", "varieties": ["SLN6"], "source": "https://sucafina.com/apac/offerings/ratnagiri-estate-fw"}
    ],
    "taste": "黒糖とミルクチョコレート", "story": "二つの小川が流れる農園で育った豆。口当たりはクリーミーで、穏やかな酸味が続きます。"},
  thailand: {"name": "タイ", "en": "Thailand", "lon": 99.3, "lat": 18.9, "labelX": 603, "labelY": 94,
    "farms": [
      {"region": "チェンマイ", "type": "生産地域", "jp": "ドイサケットの生産者", "name": "Doi Saket", "varieties": ["ティピカ"], "source": "https://www.coffeeworks.co.th/product/thai-doi-saket/"}
    ],
    "taste": "軽やかな果実味と甘み", "story": "タイ北部の古くからの産地には、今もティピカの木が残っています。"},
  vietnam: {"name": "ベトナム", "en": "Vietnam", "lon": 108.4, "lat": 12.0, "labelX": 678, "labelY": 136,
    "farms": [
      {"region": "ラムドン", "type": "生産者グループ", "jp": "ザンヤ", "name": "Zanya", "varieties": ["カティモール", "ブルボン", "ティピカ", "カトゥーラ"], "source": "https://accesso.zanyacoffee.com/supernatural"}
    ],
    "taste": "熟した果実とカカオ", "story": "ダラット近郊の高原で、コホ族の小規模農家とともにコーヒーを作っています。"},
  indonesia: {"name": "インドネシア", "en": "Indonesia", "lon": 107.6, "lat": -7.2, "labelX": 624, "labelY": 268,
    "farms": [
      {"region": "西ジャワ", "type": "農園・精製所", "jp": "ジャバ・フリンサ", "name": "Java Frinsa Estate", "varieties": ["シガラルウタン", "ティピカ", "アンドゥンサリ", "ボルボル"], "source": "https://green.flocoffee.id/en/processor/java-frinsa-estate/"},
      {"region": "スマトラ島 アチェ州ガヨ", "type": "農園", "jp": "アヴァタラ", "name": "Avatara Gayo", "varieties": [], "source": "https://hanaroastery.com/products/avatara-gayo"}
    ],
    "taste": "スパイスと厚みのある甘さ", "story": "バンドン南部の高地で、自家農園と近隣農家のチェリーを精製しています。"},
  png: {"name": "パプアニューギニア", "en": "Papua New Guinea", "lon": 145.8, "lat": -6.5, "labelX": 712, "labelY": 172,
    "farms": [
      {"region": "東部山岳州", "type": "農園", "jp": "バロイダ", "name": "Baroida Estate", "varieties": ["アルーシャ", "ブルボン", "ムンドノーボ", "ティピカ"], "source": "https://localeespresso.com.au/product/baroida-estate-png-washed/"}
    ],
    "taste": "柑橘とカラメル", "story": "ラマリ川の谷に広がる農園。いくつもの品種が一杯の中で重なります。"},
  hawaii: {"name": "ハワイ", "en": "Hawaii, USA", "lon": -155.9, "lat": 19.5, "labelX": 62, "labelY": 77,
    "farms": [
      {"region": "ハワイ島コナ", "type": "農園", "jp": "グリーンウェル", "name": "Greenwell Farms", "varieties": ["コナ・ティピカ"], "source": "https://www.greenwellfarms.com/products/kona-typica-pos"},
      {"region": "ハワイ島コナ", "type": "農園", "jp": "ハワイアン・クイーン", "name": "Hawaiian Queen", "varieties": ["コナ・ティピカ"], "source": "https://coffeedrippd.com/r/chadlou-s-coffee-roasters/hawaiian-queen-kona-washed-typica"}
    ],
    "taste": "ローストナッツと穏やかな甘さ", "story": "グアテマラから海を渡ったティピカが、コナの斜面に根づきました。"}
};

// 焙煎後の重量比。20gで試せる配合例
const blendPlans = [
  {
    id: 'house', name: 'ハウスブレンド', roast: '中煎り',
    parts: { brazil: 50, colombia: 30, guatemala: 20 },
    note: 'ブラジルのナッツ感を土台に、コロンビアの甘みとグアテマラの軽い酸味を重ねます。朝のトーストに。'
  },
  {
    id: 'mocha-java', name: 'モカ・ジャバ', roast: '中煎り',
    parts: { yemen: 50, indonesia: 50 },
    note: 'イエメンのドライフルーツを思わせる香りに、西ジャワの厚みを合わせます。冷めてからの甘い余韻も楽しめます。'
  },
  {
    id: 'fruity', name: 'フルーティーブレンド', roast: '浅煎り',
    parts: { ethiopia: 60, colombia: 30, kenya: 10 },
    note: 'エチオピアの花の香りを主役に、ケニアを少量加えてベリーのような酸味を引き立てます。ペーパードリップで。'
  },
  {
    id: 'au-lait', name: 'カフェオレブレンド', roast: '中深煎り',
    parts: { brazil: 60, indonesia: 30, guatemala: 10 },
    note: 'ブラジルのチョコレート感にインドネシアのコクを加えます。濃いめに抽出し、同量の温めたミルクと合わせて。'
  }
];


function recipe(plan) {
  return Object.entries(plan.parts).map(([key, percent]) =>
    `${origins[key].name} ${percent}%（${percent / 5}g）`
  );
}
