/* 春日井中央 不動産サイト ヒアリングシート（サイトに載せる文章の材料をいただく）
   質問データは hearing-data.js。回答はブラウザに自動保存し、テキストファイルでダウンロードできる。
   A案では、質問から掲載箇所のワイヤーフレームへ移動でき、?page=08 でページごとに絞り込める。 */

/* ---- 描画 ---- */

var PLAN = document.body.getAttribute('data-plan');
var STORE = 'kasugai-hearing-' + PLAN;
var form = document.getElementById('hs-form');

/* ワイヤーフレームはA案のみ。?page=08 のときは、そのページに関係する質問だけを表示する */
var WF_DIR = '../wireframes/';
var PAGE = PLAN === 'A' ? (/[?&]page=(\d\d)/.exec(location.search) || [])[1] : null;
if (PAGE && !WF_PAGES[PAGE]) PAGE = null;

function inPlan(item) { return !item.plans || item.plans.indexOf(PLAN) !== -1; }
function onPage(q) { return !PAGE || (q.wf || []).some(function (w) { return w.slice(0, 2) === PAGE; }); }
function wfHref(w) { var f = WF_PAGES[w.slice(0, 2)].file; return WF_DIR + f + (f.indexOf('#') === -1 ? w.slice(2) : ''); }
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

function wfHtml(q) {
  if (PLAN !== 'A' || !q.wf) return '';
  return '<p class="hs-q__wf hs-noprint">' + q.wf.map(function (w) {
    return '<a href="' + wfHref(w) + '">' + esc(WF_PARTS[w] || WF_PAGES[w.slice(0, 2)].name) + '</a>';
  }).join('') + '</p>';
}

/* ページから探す（A案のみ）と、絞り込み中の案内 */
function pageNavHtml() {
  var links = ['<a href="?"' + (PAGE ? '' : ' class="-current"') + '>すべて</a>'];
  Object.keys(WF_PAGES).sort().forEach(function (p) {
    var n = questionsForPage(PLAN, p).length;
    if (n) links.push('<a href="?page=' + p + '"' + (p === PAGE ? ' class="-current"' : '') + '>' + esc(WF_PAGES[p].name) + '（' + n + '）</a>');
  });
  return links.join('');
}

function filterHtml(count) {
  var p = WF_PAGES[PAGE];
  return '<p><strong>「' + esc(p.name) + '」</strong>に関係する質問だけを表示しています（' + count + '問）。</p>' +
    '<p class="hs-filter__links"><a href="' + WF_DIR + p.file + '">このページのワイヤーフレームを見る</a><a href="?">すべての質問を表示する</a></p>';
}

var visible = [];
(function render() {
  var no = 0, html = '', toc = [], shown = 0;
  SECTIONS.filter(inPlan).forEach(function (s, si) {
    var qs = s.questions.filter(inPlan);
    var hide = !qs.some(onPage) ? ' hs-hide' : '';
    if (!hide) toc.push('<a href="#sec-' + s.id + '">' + esc(s.title) + '</a>');
    html += '<section class="swell-block-fullWide' + (si % 2 ? '' : ' -bg-thin') + hide + '" id="sec-' + s.id + '"><div class="swell-block-fullWide__inner l-article post_content">';
    html += '<h2 class="is-style-section_ttl has-text-align-left">' + esc(s.title) + '<small>' + s.en + '</small></h2>';
    if (s.lead) html += '<p>' + esc(s.lead) + '</p>';
    html += '<div>';
    qs.forEach(function (q) {
      no++;
      visible.push({ q: q, no: no, sec: s.title });
      var req = q.req && q.req.indexOf(PLAN) !== -1;
      var qHide = onPage(q) ? '' : ' hs-hide';
      if (!qHide) shown++;
      if (q.sub) html += '<p class="hs-set__ttl' + qHide + '" style="margin-top:28px">' + esc(q.sub) + '</p>';
      html += '<div class="hs-q' + qHide + '" id="q-' + q.id + '" data-q="' + q.id + '">' +
        '<div class="hs-q__head"><span class="hs-q__no">Q' + no + '</span><span class="hs-q__title">' + esc(q.q) + '</span>' +
        '<span class="hs-badge ' + (req ? '-req">公開前に必要' : '-opt">わかれば') + '</span></div>' +
        '<p class="hs-q__where">' + esc(typeof q.where === 'string' ? q.where : q.where[PLAN]) + '</p>' +
        wfHtml(q) +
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
  var pages = document.getElementById('hs-pages'), filter = document.getElementById('hs-filter');
  if (pages) pages.innerHTML = pageNavHtml();
  if (filter && PAGE) { filter.innerHTML = filterHtml(shown); filter.hidden = false; }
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
