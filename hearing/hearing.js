/* 春日井中央 不動産サイト ヒアリングシート（サイトに載せる文章の材料をいただく）
   質問データは A案・B案で共通。plans で表示する案を、req で「必須」とする案を指定する。
   回答はブラウザに自動保存し、テキストファイルでダウンロードできる。 */

var AB = ['A', 'B'];

var SECTIONS = [
  {
    id: 'basic', title: '会社・店舗の情報', en: 'COMPANY',
    plans: AB,
    questions: [
      { id: 'yago', plans: AB, req: AB, type: 'radio',
        q: 'ホームページに載せる屋号（店舗名）を教えてください。',
        where: '全ページのヘッダー・フッター、会社概要',
        options: ['ハウスドゥ 春日井中央', '新しい屋号（下に記入）'],
        fields: [{ k: 'name', label: '新しい屋号（ふりがな）', ph: '例：春日井中央不動産（かすがいちゅうおうふどうさん）' }] },
      { id: 'tagline', plans: ['A'], req: ['A'], type: 'radio', other: true,
        q: 'ロゴの横に添える肩書きを選んでください。',
        where: '全ページのヘッダー',
        options: ['春日井市の不動産売買・買取（現在のワイヤーフレームの表記）', '家・不動産買取専門店（チラシと同じ表記）'] },
      { id: 'license', plans: AB, req: AB, type: 'text',
        q: '宅地建物取引業の免許番号を教えてください。',
        where: '全ページのフッター、会社概要',
        ph: '例：愛知県知事（1）第12345号' },
      { id: 'rep', plans: AB, req: AB, type: 'text',
        q: '代表者の役職とお名前（ふりがな）を教えてください。',
        where: { A: '会社概要、代表あいさつ', B: '会社概要' },
        ph: '例：代表取締役 山田 太郎（やまだ たろう）' },
      { id: 'established', plans: AB, req: ['A'], type: 'text',
        q: '会社の設立年月を教えてください。',
        where: { A: '会社概要、トップの実績欄', B: '会社概要' },
        ph: '例：2015年4月' },
      { id: 'assoc', plans: AB, req: ['A'], type: 'check', other: true,
        q: '加入している団体をすべて選んでください。',
        where: '会社概要',
        options: ['（公社）愛知県宅地建物取引業協会', '（公社）全国宅地建物取引業保証協会', '（公社）全日本不動産協会', '（公社）不動産保証協会'] },
      { id: 'business', plans: AB, req: AB, type: 'check', other: true,
        q: '会社概要の「事業内容」に載せるものをすべて選んでください。',
        where: '会社概要',
        options: ['不動産売買の仲介', '不動産の買取', 'リフォーム', '賃貸の仲介', '賃貸物件の管理'] },
      { id: 'tel', plans: AB, req: AB, type: 'radio',
        q: '電話番号・営業時間・定休日は、次の内容で載せてよいですか？',
        where: '全ページのヘッダー・フッター、お問い合わせ',
        now: 'フリーダイヤル 0120-686-232／TEL 0568-29-5515／FAX 0568-29-5525／営業時間 9:00〜19:00／定休日 火曜日・水曜日',
        options: ['このままでよい', '変更がある（下に記入）'],
        fields: [{ k: 'change', label: '変更後の内容', ph: '例：フリーダイヤルは載せない／定休日は水曜日のみ' }] },
      { id: 'area', plans: AB, req: AB, type: 'check', other: true,
        q: '「対応エリア」に載せる地域を選んでください。',
        where: 'トップの「対応エリア」、会社概要',
        now: '春日井市全域、瀬戸市',
        options: ['春日井市・瀬戸市のみでよい', '小牧市', '尾張旭市', '名古屋市守山区', '名古屋市北区', '多治見市', '江南市'] },
      { id: 'access', plans: AB, req: AB, type: 'fields',
        q: '店舗までの行き方と駐車場の台数を教えてください。',
        where: '会社案内（アクセス）',
        fields: [
          { k: 'route', label: '最寄駅・バス停からの行き方', ph: '例：JR中央本線「神領」駅から車で約8分／名鉄バス「篠木」停留所から徒歩3分' },
          { k: 'parking', label: '駐車場の台数', ph: '例：5台' }
        ] },
      { id: 'line', plans: AB, req: [], type: 'text',
        q: 'LINE公式アカウントがあれば、URLを教えてください。',
        where: { A: 'トップ、お問い合わせ、お知らせ・コラム', B: 'トップ、お問い合わせ' },
        ph: '例：https://lin.ee/xxxxxxx',
        hint: 'ない場合は空欄で構いません（LINEの案内を外します）。' }
    ]
  },
  {
    id: 'brand', title: 'キャッチコピー・会社の強み', en: 'MESSAGE',
    plans: ['A'],
    lead: 'いただいた内容をもとに、文章は制作側で作成してご確認いただきます。',
    questions: [
      { id: 'catch', plans: ['A'], req: ['A'], type: 'radio', other: true,
        q: 'トップページのキャッチコピーを選んでください。',
        where: 'トップ（メインビジュアル）',
        options: ['春日井の家・不動産、買取も仲介も。地元の私たちにご相談ください。', '春日井の家・土地のことなら、地元の私たちに。', '売る・買う・相続まで。春日井の不動産をまるごとご相談ください。', '春日井で、住まいの「売る」「買う」をていねいに。', '制作側にお任せする'] },
      { id: 'reasons', plans: ['A'], req: ['A'], type: 'check', other: true,
        q: '「当社が選ばれる理由」として、買取のほかに近いものを2つ選んでください。',
        where: 'トップ・会社案内（当社が選ばれる3つの理由）',
        hint: 'チラシで打ち出している「自社で買い取れる（家・不動産買取専門店）」は、理由の1つとして入れる想定です。',
        options: ['春日井市の相場・学区・街の情報に詳しい', '買取保証・リースバックなど、売り方の選択肢が多い', '住宅ローン・資金計画から相談できる', 'リフォームまでまとめて相談できる', '相続・空き家の相談に強い', '購入・売却後もフォローしている', 'スタッフが地元出身・地元在住', '土日も営業している'],
        fields: [{ k: 'episode', label: '選んだ理由の具体例・数字', ph: '例：買取は年間30件以上／お客様から「説明がわかりやすい」とよく言われる', area: true }] },
      { id: 'message', plans: ['A'], req: ['A'], type: 'fields',
        q: '代表あいさつの材料として、次の質問にお答えください（箇条書きで構いません）。',
        where: 'トップ・会社案内（代表あいさつ）',
        fields: [
          { k: 'start', label: '不動産の仕事を始めたきっかけ', area: true },
          { k: 'area', label: '春日井で営業している理由・地域への想い', area: true },
          { k: 'policy', label: 'お客様と接するときに大切にしていること', area: true },
          { k: 'career', label: '経歴（業界の経験年数など）', ph: '例：地元の不動産会社で10年勤務、2015年に独立' },
          { k: 'license', label: '保有資格', ph: '例：宅地建物取引士、ファイナンシャルプランナー2級' },
          { k: 'etc', label: '出身地・趣味など（任意）', ph: '例：春日井市出身、休日は少年野球のコーチ' }
        ],
        hint: '300字程度のあいさつ文を制作側で作成します。' },
      { id: 'staff', plans: ['A'], req: [], type: 'sets', count: 4, setLabel: 'スタッフ',
        q: 'スタッフ紹介に載せる方を教えてください（代表を含め最大4名）。',
        where: '会社案内（スタッフ紹介）',
        fields: [
          { k: 'role', label: '役職・担当', ph: '例：営業／事務' },
          { k: 'name', label: 'お名前（ふりがな）', ph: '例：鈴木 花子（すずき はなこ）' },
          { k: 'license', label: '資格', ph: '例：宅地建物取引士' },
          { k: 'word', label: 'ひとこと', ph: '例：子育て世代のマイホーム探しが得意です' }
        ] },
      { id: 'recruit', plans: ['A'], req: [], type: 'text',
        q: 'スタッフを募集している場合は、募集職種を教えてください。',
        where: '会社案内（採用情報）',
        ph: '例：不動産営業、事務（パート可）',
        hint: '募集していない場合は空欄で構いません（採用欄を外します）。' }
    ]
  },
  {
    id: 'sell', title: '売却・買取のページ', en: 'SELL',
    plans: ['A'],
    questions: [
      { id: 'compare', plans: ['A'], req: ['A'], type: 'fields',
        q: '「仲介」と「買取」を比べる表に載せる目安を教えてください。',
        where: '売却・買取（比較表）、トップ',
        fields: [
          { k: 'price', label: '買取価格の目安（相場の何割程度）', ph: '例：7〜8割程度／載せない' },
          { k: 'period', label: '仲介で売れるまでの期間の目安', ph: '例：3〜6ヶ月程度' },
          { k: 'fast', label: '買取で現金化できる最短の日数', ph: '例：最短7日' }
        ],
        hint: '仲介手数料が不要・現状のまま引渡し・荷物の処分が不要などは、チラシの内容で記載済みです。載せたくない項目は「載せない」とご記入ください。' },
      { id: 'hoshoCond', plans: ['A'], req: [], type: 'fields',
        q: '買取保証・リースバックについて、載せてよい条件を教えてください。',
        where: '売却・買取（4つの売り方の説明）',
        fields: [
          { k: 'hosho', label: '買取保証の条件', ph: '例：販売開始から3ヶ月で売れなければ、査定時に決めた価格で買取', area: true },
          { k: 'lease', label: 'リースバックの条件', ph: '例：家賃は買取価格をもとに相談、将来の買い戻しも相談可', area: true }
        ],
        hint: '空欄の場合は「条件はご相談ください」と記載します。' },
      { id: 'faq2', plans: ['A'], req: ['A'], type: 'radio', other: true, sub: 'よくある質問の回答（選ぶだけで、制作側で文章にします。「査定は無料？」「荷物は？」「必ず売る必要は？」はチラシの内容で記載済みです）',
        q: 'よくある質問「住宅ローンが残っていても売却できますか？」への回答は？',
        where: '売却・買取（よくある質問）',
        options: ['できる（売却代金で残りのローンを返済する。足りない場合もご相談ください）'] },
      { id: 'faq3', plans: ['A'], req: ['A'], type: 'radio', other: true,
        q: 'よくある質問「売却活動中も住み続けられますか？」への回答は？',
        where: '売却・買取（よくある質問）',
        options: ['住み続けられる（見学の日時はご都合に合わせて調整）'] }
    ]
  },
  {
    id: 'akiya', title: '空き家・相続', en: 'INHERITANCE',
    plans: AB,
    questions: [
      { id: 'expert', plans: AB, req: [], type: 'text',
        q: '相続の相談で連携している司法書士・税理士などがいて、名前を載せてよい場合は事務所名を教えてください。',
        where: { A: '空き家・相続のご相談', B: '売却・買取（空き家・相続の欄）' },
        ph: '例：〇〇司法書士事務所、〇〇税理士事務所',
        hint: '連携先がない・載せない場合は空欄で構いません。' },
      { id: 'akiyaMenu', plans: ['A'], req: ['A'], type: 'check', other: true,
        q: '空き家について、買取のほかに対応できることをすべて選んでください。',
        where: '空き家・相続のご相談（解決方法）',
        options: ['仲介での売却', '解体・更地にしての売却（解体業者の手配）', '空き家の管理', '賃貸での活用のご提案'] },
      { id: 'akiyaCase', plans: ['A'], req: ['A'], type: 'sets', count: 2, setLabel: '事例',
        q: '空き家・相続の解決事例を2件教えてください。',
        where: '空き家・相続のご相談（解決事例）',
        fields: [
          { k: 'place', label: '地域・物件', ph: '例：春日井市〇〇町／築40年の一戸建て' },
          { k: 'before', label: 'ご相談の内容（お悩み）', ph: '例：空き家のまま5年、荷物も多く手つかずだった' },
          { k: 'after', label: '解決方法・結果', ph: '例：現況のまま当社で買取。相談から1ヶ月で現金化' }
        ],
        hint: 'お客様が特定されない書き方にします。' }
    ]
  },
  {
    id: 'buy', title: '購入ガイドのページ', en: 'BUY',
    plans: AB,
    questions: [
      { id: 'shohiyo', plans: AB, req: [], type: 'text',
        q: '購入時の諸費用の目安（物件価格の約何％か）を教えてください。',
        where: '購入ガイド（資金計画と諸費用）',
        ph: '例：物件価格の6〜10％程度',
        hint: '載せない場合は空欄で構いません。' },
      { id: 'rate', plans: AB, req: AB, type: 'radio',
        q: '返済例の表に使う金利を教えてください。',
        where: '購入ガイド（返済例）',
        now: '資料「返済例」の変動金利 2.475％ で計算しています。',
        options: ['下に記入した金融機関・金利で計算する', '制作側で、公開時点の一般的な変動金利で計算してよい'],
        fields: [{ k: 'bank', label: '金融機関名・金利・時点', ph: '例：〇〇銀行 変動金利 0.775％（2026年11月時点）' }] },
      { id: 'prescreen', plans: AB, req: AB, type: 'radio',
        q: '「住宅ローンの事前審査（無料）」の案内を載せてよいですか？',
        where: '購入ガイド（住宅ローン）',
        options: ['載せてよい（無料で対応している）', '載せない'] },
      { id: 'deposit', plans: AB, req: AB, type: 'radio',
        q: '「契約から決済までの流れ」の、申込金の額と審査期間はこのままでよいですか？',
        where: '購入ガイド（契約から決済まで）',
        now: '「申込金 10万円（手付金の一部に充当）」「住宅ローンの審査 3週間程度」',
        options: ['このままでよい', '金額・期間は載せない', '修正がある（下に記入）'],
        fields: [{ k: 'fix', label: '修正内容', ph: '例：申込金は5万円' }] }
    ]
  },
  {
    id: 'results', title: '実績・お客様の声', en: 'RESULTS',
    plans: ['A'],
    questions: [
      { id: 'count', plans: ['A'], req: ['A'], type: 'fields',
        q: 'トップと実績ページに載せる件数を教えてください。',
        where: 'トップ・実績・お客様の声（実績の数字）',
        fields: [
          { k: 'sell', label: '売却（仲介）の件数', ph: '例：120件' },
          { k: 'buyback', label: '買取の件数', ph: '例：80件' },
          { k: 'buy', label: '購入サポートの件数', ph: '例：150件' },
          { k: 'span', label: '集計の期間', ph: '例：創業から累計／2025年の1年間' }
        ],
        hint: '件数を載せない場合は「載せない」とご記入ください。' },
      { id: 'cases', plans: ['A'], req: ['A'], type: 'radio',
        q: '取引実績として載せる事例を教えてください。',
        where: '実績・お客様の声（取引実績）、トップ',
        options: ['現在のサイトの「契約済となりました」「買い取りました」のお知らせから、制作側でまとめてよい', '下に記入した事例を載せる'],
        fields: [{ k: 'list', label: '載せる事例（地域・種別・時期）', ph: '例：春日井市上条町 中古戸建 2026年10月 成約', area: true }] },
      { id: 'voice', plans: ['A'], req: [], type: 'sets', count: 3, setLabel: 'お客様の声',
        q: '掲載の了承をいただいているお客様の声を教えてください（最大3件）。',
        where: '実績・お客様の声（お客様の声）',
        fields: [
          { k: 'who', label: 'お客様（地域・年代）', ph: '例：春日井市 50代' },
          { k: 'kind', label: 'ご依頼の内容', ph: '例：売却／買取／購入' },
          { k: 'body', label: 'いただいた言葉（アンケートの文面など）', area: true }
        ],
        hint: 'アンケート用紙の写真・スキャンを送っていただく形でも構いません。お名前はイニシャル・年代のみの表記にします。' }
    ]
  }
];

/* ---- 描画 ---- */

var PLAN = document.body.getAttribute('data-plan');
var STORE = 'kasugai-hearing-' + PLAN;
var form = document.getElementById('hs-form');

function inPlan(item) { return !item.plans || item.plans.indexOf(PLAN) !== -1; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function optText(o) { return typeof o === 'string' ? o : o.t; }

function fieldHtml(name, f) {
  var input = f.area
    ? '<textarea class="hs-input" name="' + name + '" placeholder="' + esc(f.ph || '') + '"></textarea>'
    : '<input class="hs-input" type="text" name="' + name + '" placeholder="' + esc(f.ph || '') + '">';
  return '<label class="hs-field"><span>' + esc(f.label) + '</span>' + input + '</label>';
}

function bodyHtml(q) {
  var h = '';
  if (q.type === 'radio' || q.type === 'check') {
    var t = q.type === 'radio' ? 'radio' : 'checkbox';
    h += '<div class="hs-opts">';
    q.options.filter(inPlan).forEach(function (o) {
      h += '<label><input type="' + t + '" name="' + q.id + '" value="' + esc(optText(o)) + '"><span>' + esc(optText(o)) + '</span></label>';
    });
    if (q.other) h += '<label><input type="' + t + '" name="' + q.id + '" value="その他"><span>その他（下に記入）</span></label>';
    h += '</div>';
    if (q.other) h += '<div class="hs-other"><input class="hs-input" type="text" name="' + q.id + '__other" placeholder="その他の内容"></div>';
    if (q.fields) h += '<div style="margin-top:12px">' + q.fields.map(function (f) { return fieldHtml(q.id + '__' + f.k, f); }).join('') + '</div>';
  } else if (q.type === 'text') {
    h += '<input class="hs-input" type="text" name="' + q.id + '" placeholder="' + esc(q.ph || '') + '">';
  } else if (q.type === 'fields') {
    h += q.fields.map(function (f) { return fieldHtml(q.id + '__' + f.k, f); }).join('');
  } else if (q.type === 'sets') {
    for (var i = 1; i <= q.count; i++) {
      h += '<div class="hs-set"><p class="hs-set__ttl">' + esc(q.setLabel) + ' ' + i + '</p>' +
        q.fields.map(function (f) { return fieldHtml(q.id + '__' + i + '__' + f.k, f); }).join('') + '</div>';
    }
  }
  return h;
}

var visible = [];
(function render() {
  var no = 0, html = '', toc = [];
  SECTIONS.filter(inPlan).forEach(function (s, si) {
    var qs = s.questions.filter(inPlan);
    toc.push('<a href="#sec-' + s.id + '">' + esc(s.title) + '</a>');
    html += '<section class="swell-block-fullWide' + (si % 2 ? '' : ' -bg-thin') + '" id="sec-' + s.id + '"><div class="swell-block-fullWide__inner l-article post_content">';
    html += '<h2 class="is-style-section_ttl has-text-align-left">' + esc(s.title) + '<small>' + s.en + '</small></h2>';
    if (s.lead) html += '<p>' + esc(s.lead) + '</p>';
    html += '<div>';
    qs.forEach(function (q) {
      no++;
      visible.push({ q: q, no: no, sec: s.title });
      var req = q.req && q.req.indexOf(PLAN) !== -1;
      if (q.sub) html += '<p class="hs-set__ttl" style="margin-top:28px">' + esc(q.sub) + '</p>';
      html += '<div class="hs-q" id="q-' + q.id + '" data-q="' + q.id + '">' +
        '<div class="hs-q__head"><span class="hs-q__no">Q' + no + '</span><span class="hs-q__title">' + esc(q.q) + '</span>' +
        '<span class="hs-badge ' + (req ? '-req">公開前に必要' : '-opt">わかれば') + '</span></div>' +
        '<p class="hs-q__where">' + esc(typeof q.where === 'string' ? q.where : q.where[PLAN]) + '</p>' +
        (q.now ? '<p class="hs-q__now">' + esc(q.now) + '</p>' : '') +
        '<div class="hs-q__body">' + bodyHtml(q) + '</div>' +
        (q.hint ? '<p class="hs-q__hint">' + esc(q.hint) + '</p>' : '') +
        '</div>';
    });
    html += '</div></div></section>';
  });
  form.innerHTML = html;
  document.getElementById('hs-toc').innerHTML = toc.join('');
  document.getElementById('hs-total').textContent = no;
})();

/* ---- 保存・復元 ---- */

function collect() {
  var data = {};
  Array.prototype.forEach.call(form.elements, function (el) {
    if (!el.name) return;
    if (el.type === 'radio') { if (el.checked) data[el.name] = el.value; }
    else if (el.type === 'checkbox') { if (el.checked) (data[el.name] = data[el.name] || []).push(el.value); }
    else if (el.value.trim()) data[el.name] = el.value;
  });
  return data;
}

function restore(data) {
  Array.prototype.forEach.call(form.elements, function (el) {
    if (!el.name || !(el.name in data)) return;
    var v = data[el.name];
    if (el.type === 'radio') el.checked = v === el.value;
    else if (el.type === 'checkbox') el.checked = Array.isArray(v) && v.indexOf(el.value) !== -1;
    else el.value = v;
  });
}

function answered(q, data) {
  return Object.keys(data).some(function (k) { return k === q.id || k.indexOf(q.id + '__') === 0; });
}

function update() {
  var data = collect(), done = 0;
  visible.forEach(function (v) { if (answered(v.q, data)) done++; });
  document.getElementById('hs-done').textContent = done;
  document.getElementById('hs-bar').style.width = (visible.length ? done / visible.length * 100 : 0) + '%';
  try { localStorage.setItem(STORE, JSON.stringify(data)); document.getElementById('hs-saved').textContent = 'この端末に自動保存しました'; } catch (e) { /* 保存できない環境では何もしない */ }
}

try { var saved = localStorage.getItem(STORE); if (saved) restore(JSON.parse(saved)); } catch (e) { /* 復元できなくても入力はできる */ }
form.addEventListener('input', update);
form.addEventListener('change', update);
update();

/* ---- テキストで書き出す ---- */

function answerText(q, data) {
  var lines = [];
  var v = data[q.id];
  if (v) lines.push(Array.isArray(v) ? v.join('／') : v);
  if (data[q.id + '__other']) lines.push('その他：' + data[q.id + '__other']);
  var fields = q.fields || [];
  if (q.type === 'sets') {
    for (var i = 1; i <= q.count; i++) {
      var set = fields.filter(function (f) { return data[q.id + '__' + i + '__' + f.k]; })
        .map(function (f) { return '  ' + f.label + '：' + data[q.id + '__' + i + '__' + f.k]; });
      if (set.length) lines.push('【' + q.setLabel + ' ' + i + '】\n' + set.join('\n'));
    }
  } else {
    fields.forEach(function (f) { if (data[q.id + '__' + f.k]) lines.push(f.label + '：' + data[q.id + '__' + f.k]); });
  }
  return lines.length ? lines.join('\n') : '（未回答）';
}

function exportText() {
  var data = collect(), out = [], sec = '';
  out.push('春日井中央 不動産サイト ヒアリングシート（' + document.title.split('｜')[0] + '）回答');
  out.push('書き出し日時：' + new Date().toLocaleString('ja-JP'));
  visible.forEach(function (v) {
    if (v.sec !== sec) { sec = v.sec; out.push('', '■ ' + sec); }
    out.push('', 'Q' + v.no + '. ' + v.q.q, answerText(v.q, data));
  });
  return out.join('\n') + '\n';
}

document.getElementById('hs-download').addEventListener('click', function () {
  var blob = new Blob([exportText()], { type: 'text/plain;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ヒアリングシート回答_' + PLAN + '案.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
});
document.getElementById('hs-print').addEventListener('click', function () { window.print(); });
document.getElementById('hs-clear').addEventListener('click', function () {
  if (!confirm('入力した回答をすべて消去します。よろしいですか？')) return;
  form.reset();
  try { localStorage.removeItem(STORE); } catch (e) { /* 何もしない */ }
  update();
});
