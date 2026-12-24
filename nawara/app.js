(function () {
  'use strict';

  var form = document.getElementById('bookingForm');
  var errorBox = document.getElementById('formError');
  var successBox = document.getElementById('formSuccess');
  var successText = document.getElementById('successText');
  var dateInput = document.getElementById('date');

  // لا يمكن اختيار تاريخ فات
  if (dateInput) {
    var today = new Date();
    var iso = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    dateInput.min = iso;
  }

  function showError(message) {
    if (!errorBox) return;
    errorBox.textContent = message;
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
      if (successBox) successBox.hidden = true;

      var name = form.name.value.trim();
      var phone = form.phone.value.replace(/[\s-]/g, '');
      var date = form.date.value;
      var time = form.time.value;
      var guests = form.guests.value;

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
      if (!date) {
        showError('اختار تاريخ الحجز.');
        form.date.focus();
        return;
      }
      if (!time || !guests) {
        showError('اختار الميعاد وعدد الأفراد.');
        return;
      }

      var pretty = new Date(date + 'T00:00:00').toLocaleDateString('ar-EG', {
        weekday: 'long', day: 'numeric', month: 'long'
      });

      if (successText) {
        successText.textContent = 'أهلاً ' + name + '، طلبك لـ ' + guests + ' أفراد يوم ' + pretty + ' الساعة ' + time + ' وصلنا. هنبعتلك تأكيد على ' + phone + ' خلال ٣٠ دقيقة.';
      }
      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
      if (dateInput) dateInput.min = dateInput.min;
    });

    form.addEventListener('input', clearError);
  }

  // تمييز رابط القسم الحالي في الهيدر
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = links
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (item) {
          item.link.style.color = item.el === entry.target ? 'var(--cream)' : '';
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (item) { observer.observe(item.el); });
  }
})();
