(function () {
  'use strict';

  var form = document.getElementById('contactForm');
  var err = document.getElementById('contactErr');
  var ok = document.getElementById('contactOk');

  function fail(message, field) {
    if (err) {
      err.textContent = message;
      err.hidden = false;
    }
    if (ok) ok.hidden = true;
    if (field) field.focus();
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (err) err.hidden = true;

      var name = form.cname.value.trim();
      var mail = form.cmail.value.trim();
      var type = form.ctype.value;

      if (name.length < 2) return fail('اكتب اسمك الأول على الأقل.', form.cname);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return fail('الإيميل مش شكله صح.', form.cmail);
      if (!type) return fail('اختار نوع الشغل عشان نعرف نرد بمعلومة مفيدة.', form.ctype);

      if (ok) {
        ok.textContent = 'وصلنا طلبك يا ' + name + ' (' + type + '). هنرد على ' + mail + ' في خلال يوم عمل.';
        ok.hidden = false;
      }
      form.reset();
    });

    form.addEventListener('input', function () {
      if (err) err.hidden = true;
    });
  }

  // ظهور هادي للعناصر عند التمرير
  var revealables = document.querySelectorAll('.work, .pack, .facts li');
  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'opacity .5s ease, transform .5s ease';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    Array.prototype.forEach.call(revealables, function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(14px)';
      io.observe(el);
    });
  }
})();
