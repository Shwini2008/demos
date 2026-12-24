(function () {
  'use strict';

  var U = 'https://images.unsplash.com/photo-';
  var Q = '?w=700&q=70&auto=format&fit=crop';

  var PRODUCTS = [
    { id: 'p1', name: 'سماعات رأس لاسلكية', cat: 'electronics', price: 2850, old: 3400, rating: 4.8, reviews: 124, tag: 'الأكثر مبيعًا', img: U + '1505740420928-5e560c06d30e' + Q },
    { id: 'p2', name: 'كاميرا فورية ميني', cat: 'electronics', price: 4200, old: 0, rating: 4.6, reviews: 68, tag: '', img: U + '1526170375885-4d8ecf77b99f' + Q },
    { id: 'p3', name: 'ساعة يد بسوار جلد', cat: 'accessories', price: 3100, old: 0, rating: 4.7, reviews: 92, tag: '', img: U + '1523275335684-37898b6baf30' + Q },
    { id: 'p4', name: 'مصباح مكتب معدني', cat: 'home', price: 890, old: 1100, rating: 4.5, reviews: 41, tag: 'خصم', img: U + '1507473885765-e6ed057f782c' + Q },
    { id: 'p5', name: 'مصباح أرضي بقماش كتان', cat: 'home', price: 1450, old: 0, rating: 4.4, reviews: 27, tag: '', img: U + '1513506003901-1e6a229e2d15' + Q },
    { id: 'p6', name: 'كرسي قماش بقوائم خشب', cat: 'home', price: 3900, old: 4600, rating: 4.6, reviews: 33, tag: 'خصم', img: U + '1586023492125-27b2c045efd7' + Q },
    { id: 'p7', name: 'طقم مفرش سرير قطن', cat: 'home', price: 1250, old: 0, rating: 4.3, reviews: 19, tag: 'جديد', img: U + '1616486338812-3dadae4b4ace' + Q },
    { id: 'p8', name: 'عطر شرقي ٥٠ مل', cat: 'care', price: 2100, old: 0, rating: 4.9, reviews: 210, tag: 'الأعلى تقييمًا', img: U + '1541643600914-78b084683601' + Q },
    { id: 'p9', name: 'نظارة شمس عدسة مستقطبة', cat: 'accessories', price: 1350, old: 0, rating: 4.5, reviews: 57, tag: '', img: U + '1572635196237-14b3f281503f' + Q },
    { id: 'p10', name: 'كريم مرطب بزيت الأرغان', cat: 'care', price: 640, old: 780, rating: 4.4, reviews: 88, tag: 'خصم', img: U + '1556228453-efd6c1ff04f6' + Q },
    { id: 'p11', name: 'حقيبة ظهر مقاومة للماء', cat: 'bags', price: 1750, old: 0, rating: 4.7, reviews: 143, tag: '', img: U + '1553062407-98eeb64c6a62' + Q },
    { id: 'p12', name: 'حقيبة كتف جلد طبيعي', cat: 'bags', price: 2300, old: 0, rating: 4.2, reviews: 21, tag: '', img: U + '1526947425960-945c6e72858f' + Q },
    { id: 'p13', name: 'تيشيرت قطن ثقيل', cat: 'accessories', price: 480, old: 0, rating: 4.6, reviews: 76, tag: 'جديد', img: U + '1521572163474-6864f9cf17ab' + Q }
  ];

  var CAT_LABEL = {
    electronics: 'إلكترونيات',
    home: 'منزل',
    care: 'عناية',
    bags: 'حقائب',
    accessories: 'إكسسوارات'
  };

  var state = { cat: 'all', q: '', sort: 'featured' };
  var cart = loadCart();

  var grid = document.getElementById('grid');
  var chips = document.getElementById('chips');
  var searchInput = document.getElementById('q');
  var sortSelect = document.getElementById('sort');
  var resultCount = document.getElementById('resultCount');
  var emptyMsg = document.getElementById('empty');
  var cartCount = document.getElementById('cartCount');
  var drawerCount = document.getElementById('drawerCount');
  var cartItems = document.getElementById('cartItems');
  var subtotalEl = document.getElementById('subtotal');
  var shippingEl = document.getElementById('shipping');
  var totalEl = document.getElementById('total');
  var drawer = document.getElementById('drawer');
  var overlay = document.getElementById('overlay');
  var cartOpenBtn = document.getElementById('cartOpen');
  var cartCloseBtn = document.getElementById('cartClose');
  var checkoutBtn = document.getElementById('checkout');
  var drawerNote = document.getElementById('drawerNote');

  function num(n) {
    return n.toLocaleString('ar-EG');
  }

  function money(n) {
    return num(n) + ' جنيه';
  }

  function stars(rating) {
    var full = Math.floor(rating);
    var half = rating - full >= 0.5;
    var out = '';
    for (var i = 0; i < 5; i++) {
      if (i < full) out += '★';
      else if (i === full && half) out += '⯨';
      else out += '☆';
    }
    return out;
  }

  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  /* ---------- catalog ---------- */

  function visibleProducts() {
    var q = state.q.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      var catOk = state.cat === 'all' || p.cat === state.cat;
      var qOk = !q || p.name.toLowerCase().indexOf(q) !== -1 || CAT_LABEL[p.cat].indexOf(q) !== -1;
      return catOk && qOk;
    });

    if (state.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === 'rating') list.sort(function (a, b) { return b.rating - a.rating; });

    return list;
  }

  function renderGrid() {
    var list = visibleProducts();
    grid.innerHTML = '';

    list.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'card';
      card.innerHTML =
        '<div class="card-media">' +
          (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
        '</div>' +
        '<div class="card-body">' +
          '<span class="cat-label">' + CAT_LABEL[p.cat] + '</span>' +
          '<h3 class="card-title">' + p.name + '</h3>' +
          '<div class="rating"><span class="stars" aria-hidden="true">' + stars(p.rating) + '</span>' +
            '<span>' + p.rating.toLocaleString('ar-EG') + ' (' + num(p.reviews) + ')</span></div>' +
          '<div class="card-foot">' +
            '<span class="price">' + money(p.price) + (p.old ? '<s>' + num(p.old) + '</s>' : '') + '</span>' +
            '<button class="add" type="button" data-id="' + p.id + '">أضف للسلة</button>' +
          '</div>' +
        '</div>';
      grid.appendChild(card);
    });

    resultCount.textContent = num(list.length);
    emptyMsg.hidden = list.length !== 0;
    syncAddButtons();
  }

  grid.addEventListener('click', function (event) {
    var btn = event.target.closest('.add');
    if (!btn) return;
    addToCart(btn.getAttribute('data-id'));
  });

  function syncAddButtons() {
    Array.prototype.forEach.call(grid.querySelectorAll('.add'), function (btn) {
      var inCart = cart.some(function (line) { return line.id === btn.getAttribute('data-id'); });
      btn.classList.toggle('is-added', inCart);
      btn.textContent = inCart ? 'في السلة ✓' : 'أضف للسلة';
    });
  }

  chips.addEventListener('click', function (event) {
    var chip = event.target.closest('.chip');
    if (!chip) return;
    state.cat = chip.getAttribute('data-cat');
    Array.prototype.forEach.call(chips.querySelectorAll('.chip'), function (c) {
      var active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderGrid();
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.q = searchInput.value;
      renderGrid();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      renderGrid();
    });
  }

  /* ---------- cart ---------- */

  function loadCart() {
    try {
      var raw = localStorage.getItem('mizan-cart');
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (line) {
        return line && typeof line.id === 'string' && typeof line.qty === 'number' && line.qty > 0;
      });
    } catch (err) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('mizan-cart', JSON.stringify(cart));
    } catch (err) {
      /* التخزين مش متاح — السلة تفضل في الذاكرة */
    }
  }

  function addToCart(id) {
    var product = findProduct(id);
    if (!product) return;
    var line = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id) line = cart[i];
    }
    if (line) line.qty += 1;
    else cart.push({ id: id, qty: 1 });
    saveCart();
    renderCart();
    openDrawer();
  }

  function changeQty(id, delta) {
    cart = cart.map(function (line) {
      if (line.id === id) return { id: id, qty: line.qty + delta };
      return line;
    }).filter(function (line) { return line.qty > 0; });
    saveCart();
    renderCart();
  }

  function removeLine(id) {
    cart = cart.filter(function (line) { return line.id !== id; });
    saveCart();
    renderCart();
  }

  function cartTotals() {
    var count = 0;
    var subtotal = 0;
    cart.forEach(function (line) {
      var p = findProduct(line.id);
      if (!p) return;
      count += line.qty;
      subtotal += p.price * line.qty;
    });
    var shipping = subtotal === 0 ? 0 : (subtotal >= 1500 ? 0 : 60);
    return { count: count, subtotal: subtotal, shipping: shipping, total: subtotal + shipping };
  }

  function renderCart() {
    var totals = cartTotals();
    cartCount.textContent = num(totals.count);
    drawerCount.textContent = '(' + num(totals.count) + ')';
    subtotalEl.textContent = money(totals.subtotal);
    shippingEl.textContent = totals.subtotal === 0 ? '—' : (totals.shipping === 0 ? 'مجاني' : money(totals.shipping));
    totalEl.textContent = money(totals.total);
    checkoutBtn.disabled = totals.count === 0;
    checkoutBtn.style.opacity = totals.count === 0 ? '.5' : '1';

    cartItems.innerHTML = '';

    if (!cart.length) {
      var p = document.createElement('p');
      p.className = 'cart-empty';
      p.textContent = 'السلة فاضية. ابدأ من المنتجات اللي فوق.';
      cartItems.appendChild(p);
      syncAddButtons();
      return;
    }

    cart.forEach(function (line) {
      var product = findProduct(line.id);
      if (!product) return;
      var row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML =
        '<img src="' + product.img + '" alt="' + product.name + '">' +
        '<div>' +
          '<div class="ci-name">' + product.name + '</div>' +
          '<div class="ci-price">' + money(product.price) + '</div>' +
          '<div class="qty">' +
            '<button type="button" data-act="dec" data-id="' + product.id + '" aria-label="قلل الكمية">−</button>' +
            '<span>' + num(line.qty) + '</span>' +
            '<button type="button" data-act="inc" data-id="' + product.id + '" aria-label="زود الكمية">+</button>' +
          '</div>' +
        '</div>' +
        '<button class="ci-remove" type="button" data-act="rm" data-id="' + product.id + '">شيل</button>';
      cartItems.appendChild(row);
    });

    syncAddButtons();
  }

  cartItems.addEventListener('click', function (event) {
    var btn = event.target.closest('button[data-act]');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    var act = btn.getAttribute('data-act');
    if (act === 'inc') changeQty(id, 1);
    else if (act === 'dec') changeQty(id, -1);
    else if (act === 'rm') removeLine(id);
  });

  /* ---------- drawer ---------- */

  function openDrawer() {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    requestAnimationFrame(function () { overlay.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(function () {
      if (!drawer.classList.contains('is-open')) overlay.hidden = true;
    }, 260);
  }

  cartOpenBtn.addEventListener('click', openDrawer);
  cartCloseBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
  });

  checkoutBtn.addEventListener('click', function () {
    var totals = cartTotals();
    if (totals.count === 0) return;
    drawerNote.textContent = 'ده متجر تجريبي — مفيش دفع حقيقي. إجمالي سلتك ' + money(totals.total) + '.';
    drawerNote.style.color = '#0f6f5c';
  });

  renderGrid();
  renderCart();
})();
