/*
  Small renderer for the prototype. You normally do NOT need to edit this file.
  It fills the layout in index.html with the text from content.js
  and handles the language buttons and the (fake) store search.
*/
(function () {
  var C = window.DORO_CONTENT;
  var tpl = document.getElementById('page-template');
  var app = document.getElementById('app');
  var state = { lang: 'en', searched: false, modal: null };

  // BEGIN VALS (values the layout can use, e.g. {{t.hero.title}})
  function buildVals(C, lang, act) {
    var t = C[lang] || C.en;
    var stars = function (n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); };
    // Radar chart geometry (SVG viewBox 0 0 360 300, centre 180,150, scale 0–5)
    function radar(list) {
      var cx = 180, cy = 150, R = 90, n = list.length, fmt = function (v) { return v.toFixed(1); };
      var pt = function (i, v) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / n;
        return { x: cx + Math.cos(a) * R * v / 5, y: cy + Math.sin(a) * R * v / 5 };
      };
      var ring = function (v) { return list.map(function (_, i) { var p = pt(i, v); return fmt(p.x) + ',' + fmt(p.y); }).join(' '); };
      return {
        rings: [1, 2, 3, 4, 5].map(function (v) { return { points: ring(v) }; }),
        axes: list.map(function (x, i) {
          var end = pt(i, 5), lab = pt(i, 6.1), dot = pt(i, x.score);
          var dx = lab.x - cx;
          return {
            x2: fmt(end.x), y2: fmt(end.y), lx: fmt(lab.x), ly: fmt(lab.y - 4), vy: fmt(lab.y + 12),
            anchor: Math.abs(dx) < 8 ? 'middle' : (dx > 0 ? 'start' : 'end'),
            cx: fmt(dot.x), cy: fmt(dot.y), label: x.label, value: x.score
          };
        }),
        shape: list.map(function (x, i) { var p = pt(i, x.score); return fmt(p.x) + ',' + fmt(p.y); }).join(' '),
        aria: list.map(function (x) { return x.label + ' ' + x.score; }).join(', ')
      };
    }
    var P = t.pairing;
    var worldCards = P.world.map(function (w, i) {
      return { img: w.img, label: w.country, name: w.name, desc: w.desc, open: function () { act.open('world', i); } };
    });
    var recipeCards = P.recipes.map(function (r, i) {
      return { img: r.img, label: r.time, name: r.title, desc: r.desc, open: function () { act.open('recipe', i); } };
    });
    var modal = null;
    if (act.modal) {
      var m = act.modal.kind === 'world' ? P.world[act.modal.i] : P.recipes[act.modal.i];
      modal = act.modal.kind === 'world'
        ? { img: m.img, label: m.country + ' · ' + m.time, name: m.name, desc: m.desc + ' ' + m.tip, ingredients: m.ingredients, steps: m.steps }
        : { img: m.img, label: m.time, name: m.title, desc: m.desc, ingredients: m.ingredients, steps: m.steps };
    }
    return {
      t: t,
      worldCards: worldCards,
      recipeCards: recipeCards,
      modal: modal,
      closeModal: act.closeModal,
      stop: function (e) { e.stopPropagation(); },
      taste: t.what.taste.map(function (x) {
        return { label: x.label, pct: (x.score / 5 * 100) + '%', scoreText: x.score + ' / 5' };
      }),
      reviews: t.reviews.items.map(function (r) {
        return Object.assign({}, r, { stars: stars(r.rating) });
      }),
      radar: radar(t.what.taste),
      ratingPct: (t.what.rating / 5 * 100) + '%',
      ratingText: t.what.rating.toFixed(1),
      enBg: lang === 'en' ? '#5C3A24' : 'transparent',
      enFg: lang === 'en' ? '#FFFFFF' : '#5C3A24',
      jaBg: lang === 'ja' ? '#5C3A24' : 'transparent',
      jaFg: lang === 'ja' ? '#FFFFFF' : '#5C3A24',
      enPressed: lang === 'en' ? 'true' : 'false',
      jaPressed: lang === 'ja' ? 'true' : 'false',
      thBg: lang === 'th' ? '#5C3A24' : 'transparent',
      thFg: lang === 'th' ? '#FFFFFF' : '#5C3A24',
      thPressed: lang === 'th' ? 'true' : 'false',
      showThai: !!(C.settings && C.settings.showThai),
      searched: act.searched,
      setEn: act.setEn,
      setJa: act.setJa,
      setTh: act.setTh,
      search: act.search
    };
  }
  // END VALS

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  function get(scope, path) {
    path = path.replace(/[{}]/g, '').trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  function fill(str, scope) {
    return str.replace(HOLE, function (m, p) { var v = get(scope, p); return v == null ? '' : String(v); });
  }
  function render(nodes, scope, parent) {
    Array.prototype.forEach.call(nodes, function (n) {
      if (n.nodeType === 3) { parent.appendChild(document.createTextNode(fill(n.nodeValue, scope))); return; }
      if (n.nodeType !== 1) return;
      var tag = n.localName;
      if (tag === 'sc-for') {
        var list = get(scope, n.getAttribute('list')) || [];
        var as = n.getAttribute('as');
        list.forEach(function (item, i) {
          var s = Object.create(scope); s[as] = item; s.$index = i;
          render(n.childNodes, s, parent);
        });
        return;
      }
      if (tag === 'sc-if') { if (get(scope, n.getAttribute('value'))) render(n.childNodes, scope, parent); return; }
      var el = document.createElementNS(n.namespaceURI, tag);
      Array.prototype.forEach.call(n.attributes, function (a) {
        if (/^hint-/.test(a.name)) return;
        if (/^on/i.test(a.name)) {
          var fn = get(scope, a.value);
          if (typeof fn === 'function') el.addEventListener(a.name.slice(2).toLowerCase(), fn);
          return;
        }
        el.setAttribute(a.name, fill(a.value, scope));
      });
      render(n.childNodes, scope, el);
      parent.appendChild(el);
    });
  }

  function draw() {
    var vals = buildVals(C, state.lang, {
      searched: state.searched,
      setEn: function () { state.lang = 'en'; draw(); },
      setJa: function () { state.lang = 'ja'; draw(); },
      setTh: function () { state.lang = 'th'; draw(); },
      search: function () { state.searched = true; draw(); },
      modal: state.modal,
      open: function (kind, i) { state.modal = { kind: kind, i: i }; state.lastFocus = document.activeElement; draw(); var b = document.getElementById('modal-close'); if (b) b.focus(); },
      closeModal: function () { state.modal = null; draw(); }
    });
    var frag = document.createDocumentFragment();
    render(tpl.content.childNodes, vals, frag);
    app.replaceChildren(frag);
    document.documentElement.lang = state.lang;
    document.body.style.overflow = state.modal ? 'hidden' : '';
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.modal) { state.modal = null; draw(); }
  });
  draw();
})();
