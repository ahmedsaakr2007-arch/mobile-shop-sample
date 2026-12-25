/* Demo shop data and cart. Nothing here sends an order anywhere. */
(function () {
  var P = {
    sand:   {n:'ساندويتش',        cat:'sand',  img:'p-sand.jpg',   d:'صورة ساندويتش على لوح خشب. الاسم والمحتوى تجريبيين.'},
    cookie: {n:'كوكيز شوكولاتة',  cat:'sweet', img:'p-cookie.jpg', d:'صورة كوكيز شوكولاتة على طبق غامق. الاسم والمحتوى تجريبيين.'},
    cup:    {n:'كب كيك',          cat:'sweet', img:'p-cup.jpg',    d:'صورة كب كيك بالكريمة على طبق سيراميك. الاسم والمحتوى تجريبيين.'},
    roll:   {n:'لفائف قرفة',      cat:'sweet', img:'p-roll.jpg',   d:'صورة لفائف قرفة على صينية. الاسم والمحتوى تجريبيين.'},
    juice:  {n:'عصير برتقال',     cat:'drink', img:'p-juice.jpg',  d:'صورة عصير برتقال مع برتقال طازج. الاسم والمحتوى تجريبيين.'},
    tea:    {n:'شاي أخضر',        cat:'drink', img:'p-tea.jpg',    d:'صورة شاي أخضر في فنجان أبيض. الاسم والمحتوى تجريبيين.'}
  };
  var KEY = 'ms_cart';
  function read() { try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function write(lines) { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) {} paintCount(); }
  function count() { return read().reduce(function (s, l) { return s + (l.q || 0); }, 0); }
  function paintCount() {
    var n = count();
    Array.prototype.forEach.call(document.querySelectorAll('[data-cart-count]'), function (el) {
      el.textContent = n > 0 ? 'السلة (' + n + ')' : 'السلة';
      el.classList.toggle('has', n > 0);
    });
  }
  function add(id, q) {
    var lines = read(), hit = null;
    for (var i = 0; i < lines.length; i++) if (lines[i].id === id) hit = lines[i];
    if (hit) hit.q += (q || 1); else lines.push({id: id, q: q || 1});
    write(lines);
  }
  function setQty(id, q) {
    var lines = read().filter(function (l) { return l.id !== id || q > 0; });
    lines.forEach(function (l) { if (l.id === id) l.q = q; });
    write(lines);
  }
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }
  function money() { return ''; }
  window.SHOP = {P: P, read: read, add: add, setQty: setQty, count: count, paintCount: paintCount, toast: toast, money: money};
  document.addEventListener('DOMContentLoaded', paintCount);
  if (document.readyState !== 'loading') paintCount();
})();
