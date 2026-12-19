/* =====================================================================
   متجر بن جدعان | أكواد JS المخصصة (ملف واحد)
   1) الرقم الضريبي وتوثيق التجارة في الفوتر
   2) بطاقة إمكان في صفحة المنتج + تصحيح رقم التوثيق
   3) المعرض: تحريك تلقائي على الجوال
   4) الفوتر: أكورديون «صفحات مهمة» على الجوال
   5) الأسئلة الشائعة: أكورديون
   6) أيقونة الموقع في الفوتر
   7) اختيار تاريخ وفترة التوصيل في صفحة المنتج
   ===================================================================== */


/* ===================== 1) الرقم الضريبي وتوثيق المتجر ===================== */
(function () {
  var records = [
    { label: 'الرقم الضريبي', number: '100261182121427', logo: '' },
    { label: 'شهادة توثيق التجارة الإلكترونية', number: '0000343969', logo: '' }
  ];

  function addStoreCredentials() {
    var footer = document.querySelector('footer, [role="contentinfo"]');
    var blockId = 'maraa-store-credentials';
    if (!footer || document.getElementById(blockId)) return;

    var block = document.createElement('section');
    block.id = blockId;
    block.dir = 'rtl';
    block.setAttribute('aria-label', 'الرقم الضريبي وتوثيق المتجر');
    block.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));' +
      'gap:16px 32px;width:100%;max-width:780px;box-sizing:border-box;margin-inline:auto;padding:20px 12px;text-align:center';

    records.forEach(function (r) {
      var item = document.createElement('div');
      item.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px';
      if (r.logo) {
        var img = document.createElement('img');
        img.src = r.logo; img.alt = ''; img.width = 42; img.height = 42; img.style.objectFit = 'contain';
        item.appendChild(img);
      }
      var details = document.createElement('div');
      var title = document.createElement('div');
      title.textContent = r.label;
      var value = document.createElement('bdi');
      value.dir = 'ltr'; value.textContent = r.number;
      value.style.cssText = 'display:block;font-weight:600';
      details.appendChild(title); details.appendChild(value);
      item.appendChild(details);
      block.appendChild(item);
    });

    var copyright = Array.prototype.slice.call(footer.querySelectorAll('p, small, span, div')).filter(function (e) {
      return e.childElementCount === 0 && /جميع الحقوق|كافة الحقوق|حقوق النشر|©/.test(e.textContent);
    })[0];
    if (copyright) { var row = copyright.closest('p') || copyright; row.parentNode.insertBefore(block, row); }
    else footer.insertBefore(block, footer.firstChild);
  }

  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addStoreCredentials, { once: true });
  else addStoreCredentials();
})();


/* ===================== 2) بطاقة إمكان + تصحيح رقم التوثيق في الفوتر ===================== */
(function () {
  function addEmkanCard() {
    if (!/^\/products\/[^/]+\/?$/.test(location.pathname)) return;
    if (document.getElementById('ekal-emkan-card')) return;
    var anchor = document.querySelector('.tabby-product-widget') ||
      document.querySelector('tamara-widget.tamara-product-widget');
    if (!anchor) return;

    var card = document.createElement('div');
    card.id = 'ekal-emkan-card';
    card.dir = 'rtl';
    card.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:15px;padding:16px;' +
      'border:1px solid #d9d9d9;border-radius:14px;background:#fff;color:#222;font-size:15px;line-height:1.65';
    card.innerHTML =
      '<div>قسّم مشترياتك مع إمكان عند توفر الخيار في صفحة الدفع.<br>' +
      '<a href="https://www.emkanfinance.com.sa/" target="_blank" rel="noopener" style="color:#237354;font-weight:700">لمعرفة المزيد</a></div>' +
      '<img src="https://media.zid.store/static/emkan_bnpl.svg" alt="إمكان" style="width:96px;max-width:30%;height:auto">';
    anchor.parentNode.insertBefore(card, anchor.nextSibling);
  }

  function updateStoreVerification() {
    var certificateUrl = 'https://eauthenticate.saudibusiness.gov.sa/certificate-details/';
    var oldNumber = '000343969', newNumber = '0000343969';
    var footer = document.querySelector('footer, [role="contentinfo"]');
    var link = footer && footer.querySelector('a[href="' + certificateUrl + oldNumber + '"]');
    var label = link && link.querySelector('div');
    if (!label || label.textContent.trim() !== oldNumber) return;
    label.textContent = newNumber;
    link.href = certificateUrl + newNumber;
  }

  function init() { updateStoreVerification(); addEmkanCard(); }
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();


/* ===================== 3) المعرض (e60a…): تحريك تلقائي على الجوال ===================== */
(function () {
  var sel = '[section-id="e60a714f-65ee-4f73-a6b1-c8d5dc55e6f4"] .hmln_gg_grid';
  function init() {
    var grid = document.querySelector(sel);
    if (!grid || window.innerWidth > 767) return;
    var dir = getComputedStyle(grid).direction === 'rtl' ? -1 : 1;
    var paused = false, resumeTimer;
    function step() {
      if (paused || window.innerWidth > 767) return;
      var item = grid.querySelector('.hmln_gg_item');
      if (!item) return;
      var move = item.offsetWidth + 12;
      var atEnd = Math.abs(grid.scrollLeft) + grid.clientWidth >= grid.scrollWidth - 5;
      if (atEnd) grid.scrollTo({ left: 0, behavior: 'smooth' });
      else grid.scrollBy({ left: move * dir, behavior: 'smooth' });
    }
    function pause() { paused = true; clearTimeout(resumeTimer); }
    function resume() { clearTimeout(resumeTimer); resumeTimer = setTimeout(function () { paused = false; }, 4000); }
    grid.addEventListener('touchstart', pause, { passive: true });
    grid.addEventListener('touchend', resume, { passive: true });
    grid.addEventListener('pointerdown', pause);
    grid.addEventListener('pointerup', resume);
    setInterval(step, 3000);
  }
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


/* ===================== 4) الفوتر على الجوال: أكورديون «صفحات مهمة» ===================== */
(function () {
  function initFooterAcc() {
    var f = document.getElementById('footer');
    if (!f) return;
    f.querySelectorAll('h3').forEach(function (h) {
      if (h.textContent.trim() !== 'صفحات مهمة') return;
      var box = h.parentElement;
      if (box.classList.contains('mr-acc')) return;
      box.classList.add('mr-acc');
      h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-expanded', 'false');
      function toggle() {
        if (window.innerWidth > 767) return;
        var open = box.classList.toggle('is-open');
        h.setAttribute('aria-expanded', open);
      }
      h.addEventListener('click', toggle);
      h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  }
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFooterAcc); else initFooterAcc();
})();


/* ===================== 5) الأسئلة الشائعة: القسم كامل أكورديون ===================== */
(function () {
  function initFaqAcc() {
    var s = document.querySelector('[section-id="5d86496b-65d7-4f24-a863-a0048264a9fc"]');
    if (!s || s.classList.contains('mr-faq')) return;
    var h = s.querySelector('.hmln_faq_header');
    if (!h) return;
    s.classList.add('mr-faq');
    h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-expanded', 'false');
    function toggle() { var open = s.classList.toggle('is-open'); h.setAttribute('aria-expanded', open); }
    h.addEventListener('click', toggle);
    h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  }
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFaqAcc); else initFaqAcc();
})();


/* ===================== 6) أيقونة الموقع في الفوتر ===================== */
(function () {
  var MAP_URL = 'https://www.google.com/maps?q=26.435722,50.094833';
  function addLocIcon() {
    var f = document.getElementById('footer');
    if (!f) return;
    var cols = f.querySelectorAll('.theme-container > .grid > div');
    var col = cols[cols.length - 1];
    var ul = col && col.querySelector('ul');
    if (!ul || ul.querySelector('.mr-loc')) return;
    var li = document.createElement('li');
    li.innerHTML =
      '<a href="' + MAP_URL + '" target="_blank" rel="noopener" aria-label="موقعنا" ' +
      'class="mr-loc text-foreground shrink-0 flex items-center justify-center size-9 rounded-full transition-colors hover:opacity-70">' +
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">' +
      '<path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>' +
      '<path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/>' +
      '</svg></a>';
    ul.appendChild(li);
  }
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addLocIcon); else addLocIcon();
})();


/* ===================== 7) اختيار تاريخ وفترة التوصيل =====================
 * - كل الأوقات بتوقيت الرياض، لا بتوقيت جهاز الزائر.
 * - فترتان: 10:00 إلى 16:00، و16:00 إلى 21:00.
 * - الفترة لا تُختار لليوم نفسه في آخر ساعتين منها (الأولى تُغلق 14:00).
 * - آخر طلب لليوم 18:00، بعدها يُغلق اليوم.
 * - 5 أيام سريعة + زر «تاريخ آخر» يفتح تقويماً حتى MAX_DAYS_AHEAD يوماً.
 * - زر الإضافة للسلة والشراء الآن معطلان حتى يُختار يوم وفترة.
 * - مهم: لكي يصل الموعد مع الطلب يجب أن يكون للمنتج حقل مخصص في زد
 *   (تاريخ التوصيل + فترة التوصيل). الكود يكتب الاختيار فيهما ويخفيهما.
 * للتجربة: ?bj_now=2026-12-17T15:00 في رابط المنتج (وقت الرياض)
 */
(function (root) {
  'use strict';

  var CONFIG = {
    TIMEZONE: 'Asia/Riyadh',
    TZ_FALLBACK_OFFSET_MIN: 180,

    WINDOWS: [
      { id: 'w1', title: 'الفترة الأولى', label: 'من 10 صباحاً إلى 4 عصراً', start: '10:00', end: '16:00', optionMatch: ['10', '4'] },
      { id: 'w2', title: 'الفترة الثانية', label: 'من 4 عصراً إلى 9 مساءً', start: '16:00', end: '21:00', optionMatch: ['4', '9'] }
    ],
    LAST_HOURS_BLOCKED: 2,
    DAILY_CUTOFF: '18:00',
    QUICK_DAYS: 5,           // عدد أزرار الأيام السريعة
    MAX_DAYS_AHEAD: 90,      // أبعد تاريخ يمكن حجزه من التقويم (90 يوماً = 3 أشهر تقريباً)
    OFF_WEEKDAYS: [],        // أيام بلا توصيل: 0 الأحد ... 5 الجمعة، 6 السبت. مثال: [5]
    OFF_DATES: [],           // تواريخ بعينها بلا توصيل. مثال: ['2027-03-20']
    DATE_LOCALE: 'ar-u-ca-gregory-nu-latn',
    DATE_VALUE_FORMAT: 'YYYY-MM-DD',

    NOW_OVERRIDE: null,
    RECHECK_EVERY_MS: 30000,

    SELECTORS: {
      productPagePath: /\/products\/[^\/]+\/?$/,
      form: '#product-form, form[data-add-to-cart-form], form.product-form, form[action*="cart"]',
      addToCart: '[data-add-to-cart-form], .add-to-cart, #add-to-cart, .btn-add-to-cart, button[name="add-to-cart"]',
      buyNow: '[data-buy-now-form], .buy-now, #buy-now, .btn-buy-now',
      quickPay: '.apple-pay-quick-checkout, [id*="apple-pay"], [class*="apple-pay"]',
      // حقل التاريخ المخصص من زد. ضع هنا محدده بعد إضافته للمنتج
      dateField: 'input[type="date"], .custom-input-fields input[name*="date" i], input[placeholder*="تاريخ"]',
      // حقل الفترة المخصص من زد (قائمة أو نص)
      windowField: '.custom-input-fields select, .custom-input-fields input[placeholder*="فترة"], input[placeholder*="فترة"]',
      fieldWrapper: '.form-group, .custom-field, .custom-input-field, .mb-3',
      // مكان الأزرار: قبل مجموعة «الكمية». اكتب محدداً هنا فقط إن أردت مكاناً آخر
      mountBefore: '',
      qtyInput: 'input[name="quantity"], input[name*="quantity"], input.quantity, [data-quantity-input], input[type="number"]',
      qtyLabels: ['الكمية', 'Quantity']
    },
    HIDE_ORIGINAL_FIELDS: true,

    TEXT: {
      heading: 'اختر موعد التوصيل',
      dayLabel: 'اليوم',
      windowLabel: 'الفترة',
      today: 'اليوم', tomorrow: 'غداً', afterTomorrow: 'بعد غد',
      otherDate: 'تاريخ آخر', fromCalendar: 'من التقويم',
      todayClosed: 'انتهى وقت طلبات اليوم، أقرب توصيل {day}',
      offDay: 'لا يوجد توصيل في هذا اليوم',
      windowPassed: 'انتهى وقتها اليوم',
      closed: 'مغلق',
      selectionExpired: 'انتهى وقت الفترة التي اخترتها، اختر فترة أخرى',
      needSelection: 'اختر يوم التوصيل والفترة أولاً',
      summary: 'التوصيل: {day}، {window}',
      testMode: 'وضع التجربة: الوقت المحاكى {time} بتوقيت الرياض',
      prevMonth: 'الشهر السابق', nextMonth: 'الشهر التالي',
      weekdays: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
    }
  };

  if (root && root.BJ_DELIVERY_CONFIG) mergeInto(CONFIG, root.BJ_DELIVERY_CONFIG);

  /* ---------- منطق الوقت ---------- */
  function toMin(hhmm) { var p = String(hhmm).split(':'); return (+p[0]) * 60 + (+(p[1] || 0)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoFromUTC(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function utc(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +(p[2] || 1))); }
  function addDays(iso, n) { var d = utc(iso); d.setUTCDate(d.getUTCDate() + n); return isoFromUTC(d); }
  function weekday(iso) { return utc(iso).getUTCDay(); }
  function monthOf(iso) { return iso.slice(0, 7); }
  function addMonths(ym, n) { var p = ym.split('-'); var d = new Date(Date.UTC(+p[0], +p[1] - 1 + n, 1)); return isoFromUTC(d).slice(0, 7); }

  function nowInRiyadh(cfg, overrideStr) {
    var o = overrideStr || cfg.NOW_OVERRIDE;
    if (o) {
      var m = String(o).match(/^(\d{4}-\d{2}-\d{2})[T ](\d{1,2}):(\d{2})/);
      if (m) return { date: m[1], minutes: (+m[2]) * 60 + (+m[3]), isOverride: true };
    }
    var now = new Date();
    try {
      var parts = {};
      new Intl.DateTimeFormat('en-GB', { timeZone: cfg.TIMEZONE, year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now).forEach(function (x) { parts[x.type] = x.value; });
      return { date: parts.year + '-' + parts.month + '-' + parts.day, minutes: (+parts.hour % 24) * 60 + (+parts.minute), isOverride: false };
    } catch (e) {
      var s = new Date(now.getTime() + cfg.TZ_FALLBACK_OFFSET_MIN * 60000);
      return { date: isoFromUTC(s), minutes: s.getUTCHours() * 60 + s.getUTCMinutes(), isOverride: false };
    }
  }

  function windowOpenToday(w, minutes, cfg) {
    return minutes < Math.min(toMin(w.end) - cfg.LAST_HOURS_BLOCKED * 60, toMin(cfg.DAILY_CUTOFF));
  }

  function computeDays(now, cfg, count) {
    count = count || cfg.MAX_DAYS_AHEAD;
    var days = [], todayClosed = false, todayReason = null;
    for (var i = 0; i < count; i++) {
      var iso = addDays(now.date, i);
      var off = cfg.OFF_WEEKDAYS.indexOf(weekday(iso)) !== -1 || (cfg.OFF_DATES || []).indexOf(iso) !== -1;
      var windows = cfg.WINDOWS.map(function (w) {
        var available = !off && (i > 0 || windowOpenToday(w, now.minutes, cfg));
        return { id: w.id, title: w.title, label: w.label, available: available, reason: available ? null : (off ? 'off' : 'passed') };
      });
      var open = windows.some(function (w) { return w.available; });
      if (i === 0 && !open) { todayClosed = true; todayReason = off ? 'off' : 'cutoff'; }
      days.push({ iso: iso, offset: i, off: off, open: open, windows: windows });
    }
    var firstOpen = null;
    for (var j = 0; j < days.length; j++) if (days[j].open) { firstOpen = days[j]; break; }
    return { days: days, todayClosed: todayClosed, todayReason: todayReason, firstOpen: firstOpen };
  }

  function findDay(state, iso) { for (var i = 0; i < state.days.length; i++) if (state.days[i].iso === iso) return state.days[i]; return null; }
  function isValidSelection(state, dayIso, windowId) {
    var d = dayIso && windowId && findDay(state, dayIso);
    if (!d) return false;
    for (var k = 0; k < d.windows.length; k++) if (d.windows[k].id === windowId) return d.windows[k].available;
    return false;
  }

  function fmt(iso, opts, cfg) { opts.timeZone = 'UTC'; return new Intl.DateTimeFormat(cfg.DATE_LOCALE, opts).format(utc(iso)); }
  function dayName(day, cfg) {
    if (day.offset === 0) return cfg.TEXT.today;
    if (day.offset === 1) return cfg.TEXT.tomorrow;
    if (day.offset === 2) return cfg.TEXT.afterTomorrow;
    return fmt(day.iso, { weekday: 'long' }, cfg);
  }
  function dayDate(day, cfg) { return fmt(day.iso, { day: 'numeric', month: 'long' }, cfg); }
  function fullDate(day, cfg) { return fmt(day.iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }, cfg); }
  function formatValue(iso, f) { var p = iso.split('-'); return f.replace('YYYY', p[0]).replace('MM', p[1]).replace('DD', p[2]); }

  var Logic = { CONFIG: CONFIG, nowInRiyadh: nowInRiyadh, computeDays: computeDays, isValidSelection: isValidSelection,
                windowOpenToday: windowOpenToday, addDays: addDays };
  if (typeof module === 'object' && module.exports) module.exports = Logic;
  if (typeof document === 'undefined') return;

  /* ---------- التنسيق (جوال + كمبيوتر) ---------- */
  var STYLE = [
    '#bj-delivery-picker{display:block!important;position:relative;width:100%!important;max-width:100%;flex:0 0 100%!important;grid-column:1/-1!important;',
    'height:auto!important;clear:both;float:none;z-index:1;box-sizing:border-box}',
    '.bj-dp{--bj-accent:#B81D23;--bj-accent-ink:#fff;--bj-text:#1d1d1d;--bj-muted:#9a9a9a;--bj-line:#e6e1dc;--bj-soft:#faf7f5;--bj-radius:14px;',
    'direction:rtl;font-family:inherit;color:var(--bj-text);margin:16px 0 22px!important;padding:16px;background:#fff;border:1px solid var(--bj-line);border-radius:18px}',
    '.bj-dp *{box-sizing:border-box;font-family:inherit}',
    '.bj-dp p{margin:0}',
    '.bj-dp__title{font-size:16px;font-weight:700;margin:0 0 12px!important}',
    '.bj-dp__label{font-size:13px;color:#666;margin:14px 0 8px!important}',
    '.bj-dp__label:first-of-type{margin-top:0!important}',
    '.bj-dp__days{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;margin:0 -2px;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}',
    '.bj-dp__days::-webkit-scrollbar{display:none}',
    '.bj-dp__day,.bj-dp__win,.bj-dp__cal button{appearance:none;-webkit-appearance:none;border:1.5px solid var(--bj-line);background:#fff;color:inherit;',
    'border-radius:var(--bj-radius);cursor:pointer;text-align:center;line-height:1.35;transition:border-color .15s,background .15s,color .15s;margin:0}',
    '.bj-dp__day{flex:0 0 auto;min-width:82px;padding:10px 10px;scroll-snap-align:start}',
    '.bj-dp__day b{display:block;font-size:14px;font-weight:700}',
    '.bj-dp__day small{display:block;font-size:12px;opacity:.8;margin-top:3px;white-space:nowrap}',
    '.bj-dp__day--other{border-style:dashed}',
    '.bj-dp__wins{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.bj-dp__win{padding:12px 8px;min-width:0}',
    '.bj-dp__win b{display:block;font-size:13px;font-weight:700}',
    '.bj-dp__win span{display:block;font-size:13px;margin-top:4px}',
    '.bj-dp__win small{display:block;font-size:11px;margin-top:4px}',
    '.bj-dp__day:hover:not([disabled]),.bj-dp__win:hover:not([disabled]),.bj-dp__cal button:hover:not([disabled]){border-color:var(--bj-accent)}',
    '.bj-dp [aria-checked="true"],.bj-dp [aria-pressed="true"]{background:var(--bj-accent)!important;border-color:var(--bj-accent)!important;color:var(--bj-accent-ink)!important}',
    '.bj-dp button[disabled]{background:var(--bj-soft);color:var(--bj-muted);border-color:var(--bj-line);cursor:not-allowed}',
    '.bj-dp button:focus-visible{outline:2px solid var(--bj-accent);outline-offset:2px}',
    '.bj-dp__cal{margin-top:10px;padding:12px;border:1px solid var(--bj-line);border-radius:var(--bj-radius);background:var(--bj-soft)}',
    '.bj-dp__cal[hidden]{display:none!important}',
    '.bj-dp__calhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}',
    '.bj-dp__calhead strong{font-size:14px}',
    '.bj-dp__calhead button{width:34px;height:34px;padding:0;font-size:18px;border-radius:10px}',
    '.bj-dp__grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}',
    '.bj-dp__wd{font-size:11px;color:#777;text-align:center;padding:2px 0}',
    '.bj-dp__grid button{height:38px;padding:0;font-size:13px;border-radius:10px;border-width:1px}',
    '.bj-dp__note{font-size:13px;color:var(--bj-accent);margin-top:10px!important;min-height:1em}',
    '.bj-dp__summary{font-size:13px;font-weight:600;margin-top:8px!important}',
    '.bj-dp__test{font-size:12px;color:#7a5b00;margin-bottom:8px!important}',
    '.bj-dp--shake{animation:bjShake .35s}',
    '@keyframes bjShake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
    '.bj-blocked{opacity:.5!important;cursor:not-allowed!important}',
    '.bj-quickpay-hidden,.bj-hidden-field{display:none!important}',
    '@media (max-width:767px){.bj-dp{padding:14px 12px;border-radius:16px}.bj-dp__day{min-width:76px;padding:9px 8px}',
    '.bj-dp__win{padding:10px 6px}.bj-dp__win span{font-size:12px}.bj-dp__grid button{height:36px}}',
    '@media (min-width:992px){.bj-dp__days{flex-wrap:wrap;overflow:visible}}'
  ].join('');

  var S = CONFIG.SELECTORS, T = CONFIG.TEXT;
  var override = (function () { try { return new URLSearchParams(location.search).get('bj_now'); } catch (e) { return null; } })();
  var state = null, sel = { day: null, win: null }, el = {}, calOpen = false, calMonth = null;

  function $(s, ctx) { if (!s) return null; try { return (ctx || document).querySelector(s); } catch (e) { return null; } }
  function $$(s, ctx) { if (!s) return []; try { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); } catch (e) { return []; } }
  function fill(str, map) { return str.replace(/\{(\w+)\}/g, function (_, k) { return map[k] != null ? map[k] : ''; }); }
  function btn(cls, html) { var b = document.createElement('button'); b.type = 'button'; if (cls) b.className = cls; if (html) b.innerHTML = html; return b; }

  function isProductPage() { return S.productPagePath.test(location.pathname) || !!(root.productObj && root.productObj.selected_product); }

  // مكان الأزرار: قبل حقل التاريخ المخصص، أو قبل مجموعة «الكمية» (خارج صندوقها)
  function findMount() {
    var df = $(S.dateField);
    if (df) return df.closest(S.fieldWrapper) || df;
    if (S.mountBefore) { var m = $(S.mountBefore); if (m) return m; }
    var lbl = $$('label, span, p, div, h3, h4').filter(function (e) {
      return e.children.length === 0 && S.qtyLabels.indexOf(e.textContent.trim()) !== -1;
    })[0];
    if (lbl) {
      var g = lbl;
      while (g.parentElement && g.parentElement !== document.body && !$(S.qtyInput, g.parentElement)) g = g.parentElement;
      return (g.parentElement && g.parentElement !== document.body) ? g.parentElement : lbl;
    }
    var q = $(S.qtyInput);
    return q ? (q.closest(S.fieldWrapper) || q.parentElement) : null;
  }

  function build() {
    if (!document.getElementById('bj-dp-style')) {
      var st = document.createElement('style'); st.id = 'bj-dp-style'; st.textContent = STYLE; document.head.appendChild(st);
    }
    var wrap = document.createElement('div');
    wrap.className = 'bj-dp'; wrap.id = 'bj-delivery-picker';
    wrap.innerHTML =
      '<p class="bj-dp__test" hidden></p><p class="bj-dp__title"></p>' +
      '<p class="bj-dp__label bj-dp__label--day"></p><div class="bj-dp__days" role="radiogroup"></div>' +
      '<div class="bj-dp__cal" hidden></div>' +
      '<p class="bj-dp__label bj-dp__label--win"></p><div class="bj-dp__wins" role="radiogroup"></div>' +
      '<p class="bj-dp__note" aria-live="polite"></p><p class="bj-dp__summary" hidden></p>';
    ['test', 'days', 'cal', 'wins', 'note', 'summary'].forEach(function (k) { el[k] = wrap.querySelector('.bj-dp__' + k); });
    el.root = wrap;
    wrap.querySelector('.bj-dp__title').textContent = T.heading;
    wrap.querySelector('.bj-dp__label--day').textContent = T.dayLabel;
    wrap.querySelector('.bj-dp__label--win').textContent = T.windowLabel;
    el.days.setAttribute('aria-label', T.dayLabel); el.wins.setAttribute('aria-label', T.windowLabel);

    var anchor = findMount();
    if (!anchor || !anchor.parentNode) return false;
    anchor.parentNode.insertBefore(wrap, anchor);
    return true;
  }

  function chooseDay(iso) { sel.day = iso; if (sel.win && !isValidSelection(state, sel.day, sel.win)) sel.win = null; }

  function render() {
    var now = nowInRiyadh(CONFIG, override);
    state = computeDays(now, CONFIG);

    if (now.isOverride) {
      el.test.hidden = false;
      el.test.textContent = fill(T.testMode, { time: now.date + ' ' + pad(Math.floor(now.minutes / 60)) + ':' + pad(now.minutes % 60) });
    }

    var expired = false;
    if (sel.day && sel.win && !isValidSelection(state, sel.day, sel.win)) { sel.win = null; expired = true; }
    var cur = sel.day && findDay(state, sel.day);
    if (!cur || !cur.open) sel.day = state.firstOpen ? state.firstOpen.iso : null;
    var day = sel.day ? findDay(state, sel.day) : null;
    if (!calMonth) calMonth = monthOf(sel.day || now.date);

    // الأيام السريعة + تاريخ آخر
    el.days.innerHTML = '';
    state.days.slice(0, CONFIG.QUICK_DAYS).forEach(function (d) {
      var b = btn('bj-dp__day', '<b></b><small></small>');
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(d.iso === sel.day));
      b.disabled = !d.open;
      b.querySelector('b').textContent = dayName(d, CONFIG);
      b.querySelector('small').textContent = (!d.open && d.offset === 0 && !d.off) ? T.closed : dayDate(d, CONFIG);
      b.addEventListener('click', function () { if (!d.open) return; chooseDay(d.iso); calOpen = false; render(); });
      el.days.appendChild(b);
    });
    var far = day && day.offset >= CONFIG.QUICK_DAYS;
    var ob = btn('bj-dp__day bj-dp__day--other', '<b></b><small></small>');
    ob.setAttribute('aria-pressed', String(!!far || calOpen));
    ob.setAttribute('aria-expanded', String(calOpen));
    ob.querySelector('b').textContent = far ? dayName(day, CONFIG) : T.otherDate;
    ob.querySelector('small').textContent = far ? dayDate(day, CONFIG) : T.fromCalendar;
    ob.addEventListener('click', function () { calOpen = !calOpen; if (calOpen) calMonth = monthOf(sel.day || now.date); render(); });
    el.days.appendChild(ob);

    renderCalendar();

    // الفترات
    el.wins.innerHTML = '';
    (day ? day.windows : []).forEach(function (w) {
      var b = btn('bj-dp__win', '<b></b><span></span>' + (w.available ? '' : '<small></small>'));
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(w.id === sel.win));
      b.disabled = !w.available;
      b.querySelector('b').textContent = w.title;
      b.querySelector('span').textContent = w.label;
      if (!w.available) b.querySelector('small').textContent = w.reason === 'off' ? T.offDay : T.windowPassed;
      b.addEventListener('click', function () { if (!w.available) return; sel.win = w.id; render(); });
      el.wins.appendChild(b);
    });

    var note = '';
    if (expired) note = T.selectionExpired;
    else if (state.todayClosed && state.todayReason === 'cutoff' && state.firstOpen && sel.day === state.firstOpen.iso) {
      note = fill(T.todayClosed, { day: state.firstOpen.offset === 1 ? T.tomorrow : dayName(state.firstOpen, CONFIG) });
    }
    el.note.textContent = note;

    var valid = isValidSelection(state, sel.day, sel.win);
    if (valid) {
      var wObj = day.windows.filter(function (w) { return w.id === sel.win; })[0];
      el.summary.hidden = false;
      el.summary.textContent = fill(T.summary, { day: fullDate(day, CONFIG), window: wObj.label });
    } else el.summary.hidden = true;

    writeFields(valid ? day : null, valid ? sel.win : null);
    enforce(valid);
  }

  function renderCalendar() {
    el.cal.hidden = !calOpen;
    el.cal.innerHTML = '';
    if (!calOpen) return;
    var first = monthOf(state.days[0].iso), last = monthOf(state.days[state.days.length - 1].iso);
    if (calMonth < first) calMonth = first;
    if (calMonth > last) calMonth = last;

    var head = document.createElement('div'); head.className = 'bj-dp__calhead';
    var next = btn('', '&#8249;'), prev = btn('', '&#8250;'); // RTL: السابق يمين
    prev.setAttribute('aria-label', T.prevMonth); next.setAttribute('aria-label', T.nextMonth);
    prev.disabled = calMonth <= first; next.disabled = calMonth >= last;
    prev.addEventListener('click', function () { calMonth = addMonths(calMonth, -1); renderCalendar(); });
    next.addEventListener('click', function () { calMonth = addMonths(calMonth, 1); renderCalendar(); });
    var title = document.createElement('strong');
    title.textContent = fmt(calMonth + '-01', { month: 'long', year: 'numeric' }, CONFIG);
    head.appendChild(prev); head.appendChild(title); head.appendChild(next);
    el.cal.appendChild(head);

    var grid = document.createElement('div'); grid.className = 'bj-dp__grid';
    T.weekdays.forEach(function (w) { var s = document.createElement('span'); s.className = 'bj-dp__wd'; s.textContent = w; grid.appendChild(s); });
    var start = utc(calMonth + '-01'), lead = start.getUTCDay();
    var dim = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
    for (var i = 0; i < lead; i++) grid.appendChild(document.createElement('span'));
    for (var n = 1; n <= dim; n++) {
      (function (iso, num) {
        var d = findDay(state, iso);
        var b = btn('', String(num));
        b.disabled = !d || !d.open;
        b.setAttribute('aria-pressed', String(iso === sel.day));
        if (d) b.setAttribute('aria-label', fullDate(d, CONFIG));
        b.addEventListener('click', function () { if (!d || !d.open) return; chooseDay(iso); calOpen = false; render(); });
        grid.appendChild(b);
      })(calMonth + '-' + pad(n), n);
    }
    el.cal.appendChild(grid);
  }

  /* ---------- الكتابة في حقول زد المخصصة (هي التي تصل مع الطلب) ---------- */
  function setNativeValue(input, value) {
    var proto = input.tagName === 'SELECT' ? HTMLSelectElement.prototype : input.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) desc.set.call(input, value); else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function writeFields(day, winId) {
    var df = $(S.dateField);
    if (df) {
      var v = day ? (df.type === 'date' ? day.iso : formatValue(day.iso, CONFIG.DATE_VALUE_FORMAT)) : '';
      if (df.value !== v) setNativeValue(df, v);
      hideOriginal(df);
    }
    var wf = $(S.windowField);
    if (wf && wf !== df) {
      var w = CONFIG.WINDOWS.filter(function (x) { return x.id === winId; })[0];
      if (wf.tagName === 'SELECT') {
        var target = '';
        if (w) $$('option', wf).some(function (o) {
          var t = (o.textContent || '') + ' ' + o.value;
          if (w.optionMatch.every(function (k) { return t.indexOf(k) !== -1; })) { target = o.value; return true; }
          return false;
        });
        if (wf.value !== target) setNativeValue(wf, target);
      } else {
        var tv = w ? w.title + ' ' + w.label : '';
        if (wf.value !== tv) setNativeValue(wf, tv);
      }
      hideOriginal(wf);
    }
  }
  function hideOriginal(field) {
    if (!CONFIG.HIDE_ORIGINAL_FIELDS) return;
    var box = field.closest(S.fieldWrapper) || field;
    if (box.contains(el.root)) box = field;
    box.classList.add('bj-hidden-field');
  }

  /* ---------- تعطيل الإضافة للسلة ---------- */
  var currentValid = false;
  function enforce(valid) {
    currentValid = valid;
    $$(S.addToCart + ',' + S.buyNow).forEach(function (b) {
      if (b.tagName === 'FORM' || el.root.contains(b)) return;
      if (!valid) {
        if (!b.disabled) { b.disabled = true; b.setAttribute('data-bj-disabled', '1'); }
        b.classList.add('bj-blocked'); b.setAttribute('aria-disabled', 'true');
      } else {
        if (b.getAttribute('data-bj-disabled')) { b.disabled = false; b.removeAttribute('data-bj-disabled'); }
        b.classList.remove('bj-blocked'); b.removeAttribute('aria-disabled');
      }
    });
    $$(S.quickPay).forEach(function (q) { q.classList.toggle('bj-quickpay-hidden', !valid); });
  }
  function nudge() {
    if (!el.note.textContent) el.note.textContent = T.needSelection;
    el.root.classList.remove('bj-dp--shake'); void el.root.offsetWidth; el.root.classList.add('bj-dp--shake');
    el.root.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function guard(e) {
    if (currentValid) return;
    var t = e.target;
    if (t.closest && t.closest('#bj-delivery-picker')) return;
    var hit = e.type === 'submit' ? (t.matches && t.matches(S.form)) : (t.closest && t.closest(S.addToCart + ',' + S.buyNow + ',' + S.quickPay));
    if (!hit) return;
    e.preventDefault(); e.stopImmediatePropagation(); nudge();
  }

  /* ---------- التشغيل ---------- */
  function start() {
    if (!isProductPage()) return;
    var tries = 0;
    (function tryMount() {
      if (!findMount() && tries++ < 20) return setTimeout(tryMount, 500);
      if (!build()) { if (root.console) console.warn('[bj-delivery] لم أجد مكاناً للأزرار: اكتب SELECTORS.mountBefore'); return; }
      render();
      document.addEventListener('click', guard, true);
      document.addEventListener('submit', guard, true);
      setInterval(render, CONFIG.RECHECK_EVERY_MS);

      var prev = root.productOptionsChanged;
      root.productOptionsChanged = function () {
        var r = typeof prev === 'function' ? prev.apply(this, arguments) : undefined;
        setTimeout(function () { writeFields(currentValid ? findDay(state, sel.day) : null, currentValid ? sel.win : null); enforce(currentValid); }, 0);
        return r;
      };
      var mo = new MutationObserver(function () { enforce(currentValid); });
      $$(S.addToCart + ',' + S.buyNow).forEach(function (b) { if (b.tagName !== 'FORM') mo.observe(b, { attributes: true, attributeFilter: ['disabled'] }); });
      new MutationObserver(function () { $$(S.quickPay).forEach(function (q) { q.classList.toggle('bj-quickpay-hidden', !currentValid); }); })
        .observe(document.body, { childList: true, subtree: true });
    })();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  function mergeInto(a, b) {
    Object.keys(b).forEach(function (k) {
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && !(b[k] instanceof RegExp) && a[k] && typeof a[k] === 'object') mergeInto(a[k], b[k]);
      else a[k] = b[k];
    });
  }

  root.BJDelivery = Logic;
})(typeof window !== 'undefined' ? window : globalThis);
