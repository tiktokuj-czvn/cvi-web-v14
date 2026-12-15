/* CVI konverzní stránka: sdílená logika. Texty a pořadí sekcí bere z window.CVI_SEGMENT.
 * Bez knihoven a bez síťových požadavků. Formulář nic neodesílá (viz odeslat()). */
(function () {
  'use strict';
  var S = window.CVI_SEGMENT;
  if (!S) return;
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(location.search);
  var LS_KEY = 'cvi-lang-' + S.id;
  /* Cesta ke sdíleným assets (stránka v podsložce, např. vi/, má '../assets/') */
  var BASE = S.assetBase || 'assets/';
  /* Klíče kvízu: téma (obrázek, workshopy, mentor) a otázka pro štítek karty */
  var TOPIC = S.topicKey || 'topic', FOR = S.forKey || 'status';

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var lang = params.get('lang');
  if (S.langs.indexOf(lang) < 0) lang = store(LS_KEY);
  if (S.langs.indexOf(lang) < 0) lang = S.defaultLang;

  var state = { step: 0, done: false, submitted: false };
  S.quiz.forEach(function (q) { state[q.id] = null; });
  function quizById(id) { for (var i = 0; i < S.quiz.length; i++) if (S.quiz[i].id === id) return S.quiz[i]; return null; }
  var utm = { utm_source: (params.get('utm_source') || '').slice(0, 80), utm_campaign: (params.get('utm_campaign') || '').slice(0, 80) };

  /* Česká typografie: jednopísmenné předložky a čísla nezůstanou na konci řádku */
  function nb(x) {
    if (typeof x === 'string') return x.replace(/(^|[\s(])([kKsSvVzZoOuUiIaA])\s/g, '$1$2\u00a0').replace(/(\d) (?=[a-zA-ZÀ-ž])/g, '$1\u00a0');
    if (Array.isArray(x)) return x.map(nb);
    if (x && typeof x === 'object') { var o = {}; for (var k in x) o[k] = nb(x[k]); return o; }
    return x;
  }
  if (S.text.cs) S.text.cs = nb(S.text.cs);
  if (S.faq && S.faq.cs) S.faq.cs = nb(S.faq.cs);

  function T() { return S.text[lang]; }
  function t(key) { var v = T()[key]; return v == null ? '' : v; }
  function fill(str, map) { return String(str).replace(/\{(\w+)\}/g, function (_, k) { return map[k] != null ? map[k] : ''; }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, el) { return (el || doc).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(sel)); }

  /* Měření konverze: zatím jen lokální událost, žádný cizí server. Napojit později (např. vlastní analytika). */
  function track(name, data) { try { window.dispatchEvent(new CustomEvent('cvi-track', { detail: { name: name, data: data || {} } })); } catch (e) {} }

  /* ---------- pořadí sekcí podle segmentu ---------- */
  var main = $('#obsah');
  var byId = {};
  $$('[data-section]', main).forEach(function (s) { byId[s.dataset.section] = s; s.remove(); });
  S.sections.forEach(function (id) { if (byId[id]) main.appendChild(byId[id]); });

  if (!S.preview) $$('[data-preview-only]').forEach(function (el) { el.remove(); });
  else root.classList.add('is-preview');

  /* ---------- ikony výhod ---------- */
  var ICON = [
    '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    '<path d="M4 6h16v10H4z"/><path d="M8 20h8M12 16v4"/><path d="M8 10l2 2 4-4"/>',
    '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>',
    '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    '<path d="M4 5h11v8H9l-4 3v-3H4z"/><path d="M15 9h5v8h-1v3l-4-3h-4v-2"/>'
  ];
  function icon(i) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICON[i] + '</svg>'; }

  /* ---------- statické texty ---------- */
  function applyText() {
    root.lang = lang;
    doc.title = t('htmlTitle');
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', t('metaDesc'));
    $$('[data-t]').forEach(function (el) { el.textContent = t(el.dataset.t); });
    $$('[data-t-alt]').forEach(function (el) { el.alt = t(el.dataset.tAlt); });
    $$('[data-privacy]').forEach(function (el) { el.href = el.getAttribute('href').split('#')[0] + '#' + lang; });
    $$('[data-t-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.tAria)); });

    var other = $('#otherAudience');
    if (other && S.otherAudience) { other.textContent = S.otherAudience.label; other.href = S.otherAudience.href; other.lang = S.otherAudience.lang; }

    /* Přepínač jazyka jen u segmentu s víc jazyky */
    var lg = $('.lang');
    if (lg && S.langs.length > 1) lg.innerHTML = S.langs.map(function (l) {
      return '<button type="button" data-lang="' + l + '" aria-pressed="' + (l === lang) + '" lang="' + l + '">' + l.toUpperCase().replace('CS', 'CZ') + '</button>';
    }).join('');
    else if (lg) lg.hidden = true;

    $('#benefits').innerHTML = t('benefits').map(function (b, i) {
      return '<li class="benefit" style="--i:' + i + '"><span class="benefit__ic">' + icon(i) + '</span><span><strong>' + esc(b[0]) + '</strong><small>' + esc(b[1]) + '</small></span></li>';
    }).join('');

    /* Volitelná sekce „proč“: karty problém → jak pomůžeme (jen když ji stránka má) */
    var rs = $('#reasons');
    if (rs && T().reasons) rs.innerHTML = t('reasons').map(function (r, i) {
      return '<li class="reason" data-reveal style="--d:' + (i % 3 * 90) + 'ms"><span class="reason__n" aria-hidden="true">' + (i + 1) + '</span><h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p>' +
        '<p class="reason__help"><strong>' + esc(t('reasonHelp')) + '</strong> ' + esc(r[2]) + '</p></li>';
    }).join('');

    $('#steps').innerHTML = t('steps').map(function (s, i) {
      return '<li class="step" data-step><span class="step__dot">' + (i + 1) + '</span><div><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div></li>';
    }).join('');

    $('#chat').innerHTML = t('chat').map(function (m, i) {
      return '<p class="msg msg--' + m[0] + '" style="--i:' + i + '">' + esc(m[1]) + '</p>';
    }).join('') + '<p class="msg msg--typing" style="--i:4" aria-hidden="true"><span></span><span></span><span></span></p>';

    $('#facts').innerHTML = t('facts').map(function (f, i) {
      return '<div class="fact" data-reveal style="--d:' + (i * 90) + 'ms"><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
    }).join('');

    var imgs = ['skola', 'prace', 'kariera', 'podnikani'];
    $('#gallery').innerHTML = t('gallery').map(function (g, i) {
      return '<figure class="shot" data-reveal="clip" style="--d:' + (i * 110) + 'ms"><img src="' + BASE + 'img/' + imgs[i] + '.jpg" alt="" width="876" height="596" loading="lazy"><figcaption>' + (Array.isArray(g) ? '<strong>' + esc(g[0]) + '</strong><span class="shot__desc">' + esc(g[1]) + '</span>' : esc(g)) + '</figcaption>' +
        (S.preview ? '<span class="shot__todo">Náhled: nahradit fotkou z akce</span>' : '') + '</figure>';
    }).join('');

    var spots = $('#spots');
    if (spots) spots.innerHTML = '<span class="spots__pulse" aria-hidden="true"></span>' + esc(S.spotsLeft == null
      ? fill(t('spots'), { total: S.spotsTotal })
      : fill(t('spotsLeft'), { total: S.spotsTotal, left: S.spotsLeft }));

    var qaHtml = function (q) {
      return '<details class="qa"><summary>' + esc(q[0]) + '<span class="qa__ic" aria-hidden="true"></span></summary><p>' + esc(q[1]) + '</p></details>';
    };
    var faqAll = S.faq[lang], FAQ_SHOW = 3;
    $('#faqList').innerHTML = faqAll.slice(0, FAQ_SHOW).map(qaHtml).join('') +
      (faqAll.length > FAQ_SHOW
        ? '<div class="faq__rest" id="faqRest" hidden>' + faqAll.slice(FAQ_SHOW).map(qaHtml).join('') + '</div>' +
          '<button type="button" class="faq__more" id="faqMore" aria-expanded="false" aria-controls="faqRest">' + esc(fill(t('faqMore'), { n: faqAll.length - FAQ_SHOW })) + '<span class="qa__ic" aria-hidden="true"></span></button>'
        : '');
    var faqMore = $('#faqMore');
    if (faqMore) faqMore.addEventListener('click', function () {
      $('#faqRest').hidden = false; faqMore.remove();
      var first = $('#faqRest summary'); if (first) first.focus();
    });

    if (state.submitted && state.name && S.certFromForm !== false) $('#certName').textContent = state.name;
    observeReveals();
  }

  /* ---------- kvíz ---------- */
  var stage = $('#quizStage');
  function renderQuestion(dir) {
    var q = S.quiz[state.step];
    var html = '<fieldset class="q" data-dir="' + (dir || 'next') + '"><legend class="q__title">' + esc(t('questions')[q.id]) + '</legend><div class="q__opts q__opts--' + q.options.length + '">' +
      q.options.map(function (o, i) {
        var lab = t('options')[o];
        return '<button type="button" class="opt" data-q="' + q.id + '" data-v="' + o + '" aria-pressed="' + (state[q.id] === o) + '" style="--i:' + i + '"><span class="opt__tick" aria-hidden="true"></span><span class="opt__txt"><strong>' + esc(lab[0]) + '</strong><small>' + esc(lab[1]) + '</small></span></button>';
      }).join('') + '</div></fieldset>';
    stage.innerHTML = html;
    $('#quizStep').textContent = fill(t('quizStep'), { n: state.step + 1, m: S.quiz.length });
    $('#quizProgress').style.transform = 'scaleX(' + ((state.step) / S.quiz.length) + ')';
    $('#quizBack').hidden = state.step === 0;
  }

  stage.addEventListener('click', function (e) {
    var b = e.target.closest('.opt'); if (!b || stage.dataset.busy) return;
    state[b.dataset.q] = b.dataset.v;
    $$('.opt', stage).forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    b.classList.add('is-picked');
    track('quiz_answer', { q: b.dataset.q, v: b.dataset.v });
    stage.dataset.busy = '1';
    setTimeout(function () {
      delete stage.dataset.busy;
      if (state.step < S.quiz.length - 1) { state.step++; renderQuestion('next'); focusQuestion(); }
      else showResult(true);
    }, reduce ? 60 : 380);
  });
  $('#quizBack').addEventListener('click', function () { if (state.step > 0) { state.step--; renderQuestion('back'); focusQuestion(); } });
  function focusQuestion() { var f = $('.opt', stage); if (f) f.focus({ preventScroll: true }); }

  function cardHtml() {
    var tp = state[TOPIC] || 'nevim';
    var ws = t('workshops')[tp];
    var extra = T().resExtra && T().resExtra[state[FOR]];
    return '<div class="card__media"><img src="' + BASE + 'img/' + S.topicImage[tp] + '.jpg" alt="" width="876" height="596"><span class="card__free">' + esc(t('resFree')) + '</span></div>' +
      '<div class="card__body">' +
        '<p class="card__eyebrow">' + esc(t('options')[tp][0]) + ' · ' + esc(t('resFor')[state[FOR]] || '') + '</p>' +
        '<h3 class="card__title">' + esc(t('resTitle')) + '</h3>' +
        '<ul class="card__rows">' +
          '<li class="row" style="--i:0"><span class="row__ic">' + icon(1) + '</span><div><strong>' + esc(t('resMentor')) + '</strong><p>' + esc(t('mentorLine')[tp]) + '</p></div></li>' +
          '<li class="row" style="--i:1"><span class="row__ic">' + icon(2) + '</span><div><strong>' + esc(t('resWorkshops')) + '</strong><p class="chips"><span>' + esc(ws[0]) + '</span><span>' + esc(ws[1]) + '</span></p><p class="row__note">' + esc(t('workshopNote')) + '</p></div></li>' +
          '<li class="row" style="--i:2"><span class="row__ic">' + icon(3) + '</span><div><strong>' + esc(t('resCert')) + '</strong><p>' + esc(t('resCertLine')) + '</p></div></li>' +
        '</ul>' +
        '<p class="card__when"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' + esc(t('resWhen')[state.when] || '') + '</p>' +
        (extra ? '<p class="card__extra">' + esc(extra) + '</p>' : '') +
      '</div>' +
      '<svg class="card__path" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 C 120 50, 160 10, 260 18 S 380 8, 400 4"/></svg>';
  }

  function showResult(animate) {
    state.done = true;
    $('#quizProgress').style.transform = 'scaleX(1)';
    $('#quiz').hidden = true;
    var res = $('#result'); res.hidden = false;
    var card = $('#resultCard');
    card.classList.remove('is-built');
    card.innerHTML = cardHtml();
    syncForms();
    track('quiz_done', answers());
    if (animate) {
      var top = $('#kviz').getBoundingClientRect().top + scrollY + (innerWidth < 760 ? 4 : 40);
      scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
      requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.add('is-built'); }); });
      var h = $('#quizTitle'); setTimeout(function () { card.setAttribute('tabindex', '-1'); card.focus({ preventScroll: true }); }, reduce ? 0 : 700);
      void h;
    } else card.classList.add('is-built');
    updateSticky();
  }

  function answers() { var a = {}; S.quiz.forEach(function (q) { a[q.id] = state[q.id] || ''; }); return a; }

  function restartQuiz() {
    state.done = false; state.step = 0;
    $('#result').hidden = true; $('#quiz').hidden = false;
    renderQuestion('back');
    var top = $('#kviz').getBoundingClientRect().top + scrollY;
    scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    focusQuestion();
    syncForms();
  }
  $('#quizRestart').addEventListener('click', restartQuiz);

  /* ---------- formuláře ---------- */
  var tpl = $('#formTpl');
  var forms = [];
  function makeForm(slot, prefix, kind) {
    var frag = tpl.content.cloneNode(true);
    var form = frag.querySelector('form');
    form.dataset.kind = kind;
    $$('[data-id]', form).forEach(function (el) { el.id = prefix + el.dataset.id; });
    $$('[data-for]', form).forEach(function (el) { el.setAttribute('for', prefix + el.dataset.for); });
    $$('[data-err]', form).forEach(function (el) { el.id = prefix + 'err-' + el.dataset.err; el.setAttribute('role', 'alert'); });
    slot.appendChild(frag);
    forms.push(form);
    form.addEventListener('submit', onSubmit);
    form.addEventListener('input', function (e) { var n = e.target.name; if (n) clearErr(form, n === 'topic_select' ? 'topic' : n); });
    $('[data-change]', form).addEventListener('click', restartQuiz);
    return form;
  }

  function fillSelects(form) {
    var age = form.elements.age, cur = age.value;
    /* Rozsah věku: výchozí 15–26, segment ho může zúžit podle odpovědi v kvízu (např. věk dítěte) */
    var rg = S.ageRange || [15, 26];
    if (S.ageByAnswer && state.done && S.ageByAnswer.map[state[S.ageByAnswer.q]]) rg = S.ageByAnswer.map[state[S.ageByAnswer.q]];
    var html = '<option value="">' + esc(t('fAgePick')) + '</option>';
    for (var a = rg[0]; a <= rg[1]; a++) html += '<option value="' + a + '">' + a + '</option>';
    age.innerHTML = html; age.value = (cur >= rg[0] && cur <= rg[1]) ? cur : '';
    var ts = form.elements.topic_select, ct = ts.value || state[TOPIC] || '';
    ts.innerHTML = '<option value="">' + esc(t('fAgePick')) + '</option>' + (quizById(TOPIC) || S.quiz[0]).options.map(function (o) {
      return '<option value="' + o + '">' + esc(t('options')[o][0]) + '</option>';
    }).join('');
    ts.value = ct;
  }

  function syncForms() {
    forms.forEach(function (form) {
      fillSelects(form);
      var el = form.elements;
      el.segment.value = S.id; el.lang.value = lang;
      /* Skrytá pole pro odpovědi kvízu: vyplní se každé, které šablona formuláře má */
      S.quiz.forEach(function (q) { if (el[q.id] && el[q.id].type === 'hidden') el[q.id].value = state[q.id] || ''; });
      ['topic', 'status', 'when'].forEach(function (k) { if (el[k] && el[k].type === 'hidden') el[k].value = state[k] || ''; });
      el.utm_source.value = utm.utm_source; el.utm_campaign.value = utm.utm_campaign;
      if (state.done && state[TOPIC]) el.topic_select.value = state[TOPIC];
      var pre = $('[data-prefill]', form);
      var known = state.done;
      pre.hidden = !known;
      if (known) {
        var o = t('options');
        $('[data-prefill-text]', pre).innerHTML = S.quiz.map(function (q) { return o[state[q.id]] ? o[state[q.id]][0] : ''; }).filter(Boolean).map(function (x) { return '<span class="pill">' + esc(x) + '</span>'; }).join(' ');
      }
      /* Výběr tématu jen tam, kde ho neznáme z kvízu */
      $('[data-topic-field]', form).hidden = known || form.dataset.kind === 'quiz';
    });
  }

  function setErr(form, name, msg) {
    var p = $('[data-err="' + name + '"]', form); if (p) p.textContent = msg;
    var field = name === 'topic' ? form.elements.topic_select : form.elements[name];
    if (field) { field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', p.id); }
  }
  function clearErr(form, name) {
    var p = $('[data-err="' + name + '"]', form); if (p) p.textContent = '';
    var field = name === 'topic' ? form.elements.topic_select : form.elements[name];
    if (field && field.removeAttribute) field.removeAttribute('aria-invalid');
  }

  function onSubmit(e) {
    e.preventDefault();
    var form = e.target, el = form.elements, first = null;
    ['name', 'phone', 'age', 'email', 'topic'].forEach(function (n) { clearErr(form, n); });
    function bad(n, msg, field) { setErr(form, n, msg); if (!first) first = field; }
    var name = el.name.value.trim(), phone = el.phone.value.trim();
    var topic = state.done ? state[TOPIC] : el.topic_select.value;
    if (form.dataset.kind !== 'quiz' && !state.done && !topic) bad('topic', t('errTopic'), el.topic_select);
    if (name.length < 2) bad('name', t('errName'), el.name);
    if ((phone.match(/\d/g) || []).length < 9) bad('phone', t('errPhone'), el.phone);
    if (!el.age.value) bad('age', t('errAge'), el.age);
    var email = el.email.value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad('email', t('errEmail'), el.email);
    if (first) { first.focus(); form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); track('form_error', { form: form.dataset.kind }); return; }

    var payload = {
      segment: S.id, lang: lang, name: name, phone: phone, age: +el.age.value, email: email,
      topic: topic || '', status: state.status || '', when: state.when || '',
      news_consent: el.news.checked, privacy_version: 'gdpr-docasna-2026-12-15', utm_source: utm.utm_source, utm_campaign: utm.utm_campaign,
      form: form.dataset.kind, submitted_at: new Date().toISOString()
    };
    S.quiz.forEach(function (q) { if (payload[q.id] == null || payload[q.id] === '') payload[q.id] = state[q.id] || ''; });
    odeslat(payload);
    state.submitted = true; state.name = name;
    showThanks(form, name, phone);
  }

  /* ===== NAPOJENÍ NA RAYNET (zatím vypnuto) =====
   * Sem patří odeslání přihlášky. Doporučení: POST na VLASTNÍ backend Institutu
   * (např. /api/prihlaska), který teprve na serveru zavolá Raynet CRM API.
   * API klíč Raynetu nikdy nedávat do prohlížeče. Žádné cizí služby (Google Forms apod.) bez schválení a GDPR.
   * Příklad:
   *   return fetch('/api/prihlaska', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
   * Pole v payloadu: segment, lang, name, phone, age, email, topic, status, when, news_consent (souhlas s novinkami, nepovinný), privacy_version, utm_source, utm_campaign, form, submitted_at
   * + odpovědi kvízu podle id otázek segmentu (např. u rodice-vi agegroup).
   */
  function odeslat(payload) {
    track('lead_submit', { segment: payload.segment, topic: payload.topic, form: payload.form });
    return Promise.resolve(payload); // nic se neodesílá
  }

  function showThanks(form, name, phone) {
    state.phone = phone;
    var box = thanksBox();
    forms.forEach(function (f) {
      var clone = box.cloneNode(true);
      f.replaceWith(clone);
      if (f === form) clone.focus({ preventScroll: false });
    });
    forms = [];
    $('#quizRestart').hidden = true;
    var cn = $('#certName'); if (cn && S.certFromForm !== false) cn.textContent = name;
    updateSticky();
  }

  function thanksBox() {
    var name = state.name || '', phone = state.phone || '';
    var box = doc.createElement('div');
    box.className = 'thanks';
    box.setAttribute('role', 'status');
    box.setAttribute('tabindex', '-1');
    box.innerHTML = '<span class="thanks__check" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></span>' +
      '<h3>' + esc(fill(t('okTitle'), { name: name.split(' ')[0] })) + '</h3>' +
      '<p>' + esc(fill(t('okText'), { phone: phone.replace(/ /g, '\u00a0') })) + '</p>' +
      '<a class="btn btn--line" href="#otazky">' + esc(t('okMore')) + '</a>' +
      (S.preview ? '<p class="lead-form__preview">' + esc(t('previewNote')) + '</p>' : '');
    return box;
  }

  /* ---------- přepínání jazyka ---------- */
  doc.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]'); if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang; store(LS_KEY, lang);
    var u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u);
    applyText();
    if (state.done) { $('#resultCard').innerHTML = cardHtml(); $('#resultCard').classList.add('is-built'); }
    else renderQuestion();
    syncForms();
    if (state.submitted) $$('.thanks').forEach(function (x) { x.replaceWith(thanksBox()); });
    var nb = $('[data-lang="' + lang + '"]'); if (nb) nb.focus();
    track('lang', { lang: lang });
  });

  /* ---------- odkrývání při scrollu ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) : null;
  function observeReveals() {
    $$('[data-reveal]:not(.is-in), .phone, .cert').forEach(function (el) { if (io) io.observe(el); else el.classList.add('is-in'); });
  }

  /* Cesta v 5 krocích: linka se kreslí podle scrollu, kroky se rozsvěcují */
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var list = $('#steps'); if (!list) return;
      var r = list.getBoundingClientRect(), vh = innerHeight;
      var p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
      list.style.setProperty('--p', p.toFixed(3));
      $$('[data-step]', list).forEach(function (s) {
        var sr = s.getBoundingClientRect();
        s.classList.toggle('is-on', sr.top < vh * 0.82);
      });
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  /* ---------- lepicí tlačítko na mobilu ---------- */
  var sticky = $('#stickyCta');
  var vis = { hero: true, kviz: false, prihlaska: false };
  function updateSticky() {
    var show = !vis.hero && !vis.kviz && !vis.prihlaska && !state.submitted;
    sticky.classList.toggle('is-on', show);
    sticky.setAttribute('aria-hidden', String(!show));
    sticky.tabIndex = show ? 0 : -1;
    $('span', sticky).textContent = state.done ? t('stickyDone') : t('stickyCta');
    sticky.href = state.done ? '#formSlotQuiz' : '#kviz';
  }
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { vis[en.target.dataset.watch] = en.isIntersecting; });
      updateSticky();
    }, { threshold: 0.12 });
    var hc = $('#heroCta'); hc.dataset.watch = 'hero'; so.observe(hc);
    var qz = $('#kviz'); qz.dataset.watch = 'kviz'; so.observe(qz);
    var ac = $('#formSlotAction'); ac.dataset.watch = 'prihlaska'; so.observe(ac);
  }

  /* Kliknutí na CTA: plynulý posun a fokus na první otázku */
  doc.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#kviz"], a[href="#formSlotQuiz"]'); if (!a) return;
    e.preventDefault();
    var target = $(a.getAttribute('href'));
    var top = target.getBoundingClientRect().top + scrollY - (innerWidth < 760 ? 0 : 24);
    scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    track('cta', { id: a.id || a.className });
    setTimeout(function () { if (!state.done) focusQuestion(); else { var f = $('#formSlotQuiz input[name="name"]'); if (f) f.focus({ preventScroll: true }); } }, reduce ? 0 : 600);
  });

  /* Mikrointerakce: vlnka po kliknutí na tlačítka */
  doc.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.btn, .opt'); if (!b || reduce) return;
    var r = b.getBoundingClientRect(), s = doc.createElement('span');
    s.className = 'ripple'; s.style.left = (e.clientX - r.left) + 'px'; s.style.top = (e.clientY - r.top) + 'px';
    b.appendChild(s); setTimeout(function () { s.remove(); }, 650);
  });

  /* Video v úvodu jen na větších displejích a bez omezení pohybu */
  var hv = $('.hero__video');
  if (hv && !reduce && matchMedia('(min-width: 900px)').matches) {
    hv.src = hv.dataset.src; hv.preload = 'auto';
    hv.play && hv.play().catch(function () {});
  }

  /* ---------- start ---------- */
  makeForm($('#formSlotQuiz'), 'q-', 'quiz');
  makeForm($('#formSlotAction'), 'a-', 'action');
  applyText();
  renderQuestion();
  syncForms();
  updateSticky();
  onScroll();
  requestAnimationFrame(function () { root.classList.add('is-ready'); });
})();
