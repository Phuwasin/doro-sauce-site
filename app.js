/*
  Small renderer for the prototype. You normally do NOT need to edit this file.
  It fills the layout in index.html with the text from content.js
  and handles the language buttons and the (fake) store search.
*/
(function () {
  var C = window.DORO_CONTENT;
  var tpl = document.getElementById('page-template');
  var app = document.getElementById('app');
  var state = { lang: 'en', searched: false };

  // BEGIN VALS (values the layout can use, e.g. {{t.hero.title}})
  function buildVals(C, lang, act) {
    var t = C[lang] || C.en;
    var stars = function (n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); };
    return {
      t: t,
      taste: t.what.taste.map(function (x) {
        return { label: x.label, pct: (x.score / 5 * 100) + '%', scoreText: x.score + ' / 5' };
      }),
      reviews: t.reviews.items.map(function (r) {
        return Object.assign({}, r, { stars: stars(r.rating) });
      }),
      ratingPct: (t.what.rating / 5 * 100) + '%',
      ratingText: t.what.rating.toFixed(1),
      regularHeatPct: (t.what.regularHeat / 5 * 100) + '%',
      regularHeatText: t.what.regularHeat + ' / 5',
      spicyHeatPct: (t.what.spicyHeat / 5 * 100) + '%',
      spicyHeatText: t.what.spicyHeat + ' / 5',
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
      search: function () { state.searched = true; draw(); }
    });
    var frag = document.createDocumentFragment();
    render(tpl.content.childNodes, vals, frag);
    app.replaceChildren(frag);
    document.documentElement.lang = state.lang;
  }
  draw();
})();
