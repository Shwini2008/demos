(function () {
  'use strict';

  /* ---------- الوضع الليلي / النهاري ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var stored = null;
  try { stored = localStorage.getItem('titan-theme'); } catch (e) {}
  var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  var theme = stored || (prefersLight ? 'light' : 'dark');
  root.setAttribute('data-theme', theme);
  if (toggle) {
    toggle.setAttribute('aria-label', theme === 'dark' ? 'تحويل للوضع النهاري' : 'تحويل للوضع الليلي');
    toggle.addEventListener('click', function () {
      theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      toggle.setAttribute('aria-label', theme === 'dark' ? 'تحويل للوضع النهاري' : 'تحويل للوضع الليلي');
      try { localStorage.setItem('titan-theme', theme); } catch (e) {}
    });
  }

  /* ---------- جدول الحصص ---------- */
  var WA = 'https://wa.me/201001234567?text=';
  var days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

  var schedule = {
    'السبت': [
      { t: '٦:٠٠ ص', n: 'حديد وأوزان', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متوسط', s: '٣ أماكن' },
      { t: '٨:٠٠ ص', n: 'HIIT', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'كل المستويات', s: '٥ أماكن' },
      { t: '١٠:٠٠ ص', n: 'يوجا', c: 'ندى فؤاد', d: '٦٠ دقيقة', l: 'مبتدئ', s: '٧ أماكن' },
      { t: '٥:٠٠ م', n: 'بوكس', c: 'عمر شوقي', d: '٦٠ دقيقة', l: 'متوسط', s: 'مكانين' },
      { t: '٧:٠٠ م', n: 'سبينينج', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'كل المستويات', s: 'مكتمل' },
      { t: '٩:٠٠ م', n: 'حديد للمبتدئين', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'مبتدئ', s: '٤ أماكن' }
    ],
    'الأحد': [
      { t: '٦:٣٠ ص', n: 'كروس فيت', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متقدم', s: 'مكانين' },
      { t: '٩:٠٠ ص', n: 'بيلاتس', c: 'ندى فؤاد', d: '٥٠ دقيقة', l: 'كل المستويات', s: '٦ أماكن' },
      { t: '١١:٠٠ ص', n: 'حديد وأوزان', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متوسط', s: '٣ أماكن' },
      { t: '٦:٠٠ م', n: 'HIIT', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'متوسط', s: '٤ أماكن' },
      { t: '٨:٠٠ م', n: 'بوكس', c: 'عمر شوقي', d: '٦٠ دقيقة', l: 'كل المستويات', s: '٨ أماكن' }
    ],
    'الاثنين': [
      { t: '٦:٠٠ ص', n: 'حديد وأوزان', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متوسط', s: '٥ أماكن' },
      { t: '٨:٣٠ ص', n: 'سبينينج', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'كل المستويات', s: '٣ أماكن' },
      { t: '١٢:٠٠ م', n: 'يوجا', c: 'ندى فؤاد', d: '٦٠ دقيقة', l: 'مبتدئ', s: '٩ أماكن' },
      { t: '٥:٣٠ م', n: 'بوكس', c: 'عمر شوقي', d: '٦٠ دقيقة', l: 'متوسط', s: 'مكانين' },
      { t: '٧:٣٠ م', n: 'كروس فيت', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متقدم', s: 'مكتمل' }
    ],
    'الثلاثاء': [
      { t: '٦:٣٠ ص', n: 'HIIT', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'متوسط', s: '٦ أماكن' },
      { t: '٩:٠٠ ص', n: 'بيلاتس', c: 'ندى فؤاد', d: '٥٠ دقيقة', l: 'كل المستويات', s: '٤ أماكن' },
      { t: '١١:٠٠ ص', n: 'حديد وأوزان', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متوسط', s: '٣ أماكن' },
      { t: '٦:٠٠ م', n: 'بوكس', c: 'عمر شوقي', d: '٦٠ دقيقة', l: 'مبتدئ', s: '٧ أماكن' },
      { t: '٩:٠٠ م', n: 'ستريتشنغ', c: 'ندى فؤاد', d: '٤٠ دقيقة', l: 'كل المستويات', s: '١٠ أماكن' }
    ],
    'الأربعاء': [
      { t: '٦:٠٠ ص', n: 'حديد وأوزان', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متوسط', s: 'مكانين' },
      { t: '٨:٠٠ ص', n: 'كروس فيت', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متقدم', s: '٣ أماكن' },
      { t: '١٠:٣٠ ص', n: 'يوجا', c: 'ندى فؤاد', d: '٦٠ دقيقة', l: 'مبتدئ', s: '٨ أماكن' },
      { t: '٥:٠٠ م', n: 'سبينينج', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'كل المستويات', s: '٥ أماكن' },
      { t: '٧:٠٠ م', n: 'HIIT', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'متوسط', s: 'مكتمل' },
      { t: '٩:٠٠ م', n: 'حديد للمبتدئين', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'مبتدئ', s: '٦ أماكن' }
    ],
    'الخميس': [
      { t: '٦:٣٠ ص', n: 'بوكس', c: 'عمر شوقي', d: '٦٠ دقيقة', l: 'متوسط', s: '٤ أماكن' },
      { t: '٩:٠٠ ص', n: 'بيلاتس', c: 'ندى فؤاد', d: '٥٠ دقيقة', l: 'كل المستويات', s: '٥ أماكن' },
      { t: '١١:٠٠ ص', n: 'حديد وأوزان', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متوسط', s: '٣ أماكن' },
      { t: '٦:٠٠ م', n: 'كروس فيت', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متقدم', s: 'مكانين' },
      { t: '٨:٠٠ م', n: 'ستريتشنغ', c: 'ندى فؤاد', d: '٤٠ دقيقة', l: 'كل المستويات', s: '٧ أماكن' }
    ],
    'الجمعة': [
      { t: '١٠:٠٠ ص', n: 'حديد وأوزان', c: 'كريم الديب', d: '٦٠ دقيقة', l: 'متوسط', s: '٦ أماكن' },
      { t: '١٢:٠٠ م', n: 'HIIT', c: 'سلمى منصور', d: '٤٥ دقيقة', l: 'كل المستويات', s: '٤ أماكن' },
      { t: '٣:٠٠ م', n: 'يوجا', c: 'ندى فؤاد', d: '٦٠ دقيقة', l: 'مبتدئ', s: '٩ أماكن' },
      { t: '٥:٣٠ م', n: 'بوكس', c: 'عمر شوقي', d: '٦٠ دقيقة', l: 'متوسط', s: '٣ أماكن' }
    ]
  };

  var tabsBox = document.getElementById('dayTabs');
  var listBox = document.getElementById('schedList');
  var todayName = days[(new Date().getDay() + 1) % 7];

  function waitLink(day, item) {
    var msg = 'عايز أتسجل في قائمة انتظار حصة ' + item.n + ' يوم ' + day + ' الساعة ' + item.t + ' في TITAN';
    return WA + encodeURIComponent(msg);
  }

  function waLink(day, item) {
    var msg = 'عايز أحجز حصة ' + item.n + ' يوم ' + day + ' الساعة ' + item.t + ' في TITAN';
    return WA + encodeURIComponent(msg);
  }

  function renderDay(day) {
    if (!listBox) return;
    var items = schedule[day] || [];
    var html = items.map(function (item) {
      var full = item.s === 'مكتمل';
      var cta = full
        ? '<a class="btn btn-line sched-book" href="' + waitLink(day, item) + '" target="_blank" rel="noopener">قائمة انتظار</a>'
        : '<a class="btn btn-solid sched-book" href="' + waLink(day, item) + '" target="_blank" rel="noopener">احجز</a>';
      return '<div class="sched-row">' +
        '<span class="sched-time">' + item.t + '</span>' +
        '<div class="sched-main"><h4>' + item.n + '</h4><p>' + item.c + ' · ' + item.d + ' · ' + item.l + '</p></div>' +
        '<span class="sched-spots' + (full ? ' full' : '') + '">' + (full ? 'مكتمل' : item.s) + '</span>' +
        cta +
      '</div>';
    }).join('');
    listBox.innerHTML = html;
  }

  if (tabsBox) {
    tabsBox.innerHTML = days.map(function (day) {
      var active = day === todayName;
      return '<button class="day-tab" type="button" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" data-day="' + day + '">' + day + '</button>';
    }).join('');

    tabsBox.addEventListener('click', function (event) {
      var btn = event.target.closest('.day-tab');
      if (!btn) return;
      Array.prototype.forEach.call(tabsBox.querySelectorAll('.day-tab'), function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      renderDay(btn.getAttribute('data-day'));
    });
  }
  renderDay(todayName);

  /* ---------- ظهور العناصر مع التمرير ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- تمييز القسم الحالي ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var targets = navLinks.map(function (link) {
    var el = document.getElementById(link.getAttribute('href').slice(1));
    return el ? { link: link, el: el } : null;
  }).filter(Boolean);

  if ('IntersectionObserver' in window && targets.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        targets.forEach(function (item) {
          item.link.classList.toggle('is-active', item.el === entry.target);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (item) { navIo.observe(item.el); });
  }
})();
