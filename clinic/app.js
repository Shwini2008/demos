(function () {
  'use strict';

  /* ---------- الوضع الليلي / النهاري ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var stored = null;
  try { stored = localStorage.getItem('denta-theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
  if (toggle) {
    toggle.setAttribute('aria-label', theme === 'dark' ? 'تحويل للوضع النهاري' : 'تحويل للوضع الليلي');
    toggle.addEventListener('click', function () {
      theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      toggle.setAttribute('aria-label', theme === 'dark' ? 'تحويل للوضع النهاري' : 'تحويل للوضع الليلي');
      try { localStorage.setItem('denta-theme', theme); } catch (e) {}
    });
  }

  /* ---------- نموذج الحجز ---------- */
  var WA_NUMBER = '201009876543';
  var form = document.getElementById('bookForm');
  var errorBox = document.getElementById('formError');

  function showError(msg) {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.hidden = false;
  }
  function clearError() {
    if (!errorBox) return;
    errorBox.hidden = true;
    errorBox.textContent = '';
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearError();

      var name = form.name.value.trim();
      var phone = form.phone.value.replace(/[\s-]/g, '');
      var service = form.service.value;
      var day = form.day.value;
      var slot = form.slot.value;
      var note = form.note.value.trim();

      if (name.length < 3) {
        showError('اكتب الاسم بالكامل، ٣ حروف على الأقل.');
        form.name.focus();
        return;
      }
      if (!/^01[0-9]{9}$/.test(phone)) {
        showError('رقم الموبايل لازم يبدأ بـ 01 ويكون ١١ رقم.');
        form.phone.focus();
        return;
      }
      if (!service) {
        showError('اختار الخدمة اللي محتاجها.');
        form.service.focus();
        return;
      }
      if (!day || !slot) {
        showError('اختار اليوم والوقت المفضل.');
        return;
      }

      var lines = [
        'حجز كشف — DENTA',
        'الاسم: ' + name,
        'الموبايل: ' + phone,
        'الخدمة: ' + service,
        'اليوم المفضل: ' + day,
        'الوقت المفضل: ' + slot
      ];
      if (note) lines.push('ملاحظات: ' + note);

      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });

    form.addEventListener('input', clearError);
  }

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
