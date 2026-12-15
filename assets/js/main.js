/* Hoàng Vũ Accessories — xử lý giao diện (không cần sửa file này để thêm sản phẩm) */
(function () {
  'use strict';

  /* ---------- Biểu tượng ---------- */
  const ICONS = {
    tree: '<path d="M12 2 5 12h4l-4 6h14l-4-6h4z"/><path d="M12 18v4"/>',
    flower: '<circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="6.2" r="3"/><circle cx="17.6" cy="10.3" r="3"/><circle cx="15.4" cy="16.9" r="3"/><circle cx="8.6" cy="16.9" r="3"/><circle cx="6.4" cy="10.3" r="3"/>',
    star: '<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 6.9L12 17.6 5.7 21l1.5-6.9L2 9.3l7-.8z"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.1C1.3 7.8 3.6 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.4 0 5.7 3.3 4.3 6.9-1.8 4.5-9.3 9.1-9.3 9.1z"/>',
    pumpkin: '<path d="M12 6.5c-5 0-8 3-8 7.2S7 21 12 21s8-3.1 8-7.3-3-7.2-8-7.2z"/><path d="M12 6.5V3h2"/><path d="M9 7.2c-1.2 2.4-1.2 10.6 0 13.4M15 7.2c1.2 2.4 1.2 10.6 0 13.4"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>'
  };
  function icon(name, size, sw) {
    return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + '</svg>';
  }

  /* ---------- Tiện ích ---------- */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const params = new URLSearchParams(location.search);
  const imgLabel = (p, k) => (p.anh[k] && p.anh[k].ten) || ('Ảnh ' + (k + 1));
  // 1 sản phẩm có thể nằm ở nhiều dịp lễ: dip (dịp chính) + dipKhac: ['qk','tt']
  const coDip = (p, k) => p.dip === k || (Array.isArray(p.dipKhac) && p.dipKhac.includes(k));
  const imgPath = (p, i) => 'assets/img/products/' + (p.thuMucAnh || p.ma) + '/' + p.anh[i || 0].file;
  const productUrl = (p) => 'san-pham.html?ma=' + encodeURIComponent(p.ma);
  const catUrl = (key) => 'danh-muc.html?dip=' + key;
  const hasImg = (p) => p.anh && p.anh.length > 0;

  /* ---------- Điền thông tin cửa hàng ---------- */
  function fillConfig() {
    $$('[data-cfg]').forEach((el) => { const v = CONFIG[el.dataset.cfg]; if (v != null) el.textContent = v; });
    $$('[data-href]').forEach((el) => { const v = CONFIG[el.dataset.href]; if (v) el.setAttribute('href', v); });
    $$('[data-tel]').forEach((el) => { el.setAttribute('href', 'tel:' + String(CONFIG.soDienThoai).replace(/[^\d+]/g, '')); });
    $$('.qr-box').forEach((el) => {
      if (CONFIG.anhQrNhomZalo) {
        el.classList.add('has-img');
        el.innerHTML = '<img src="' + esc(CONFIG.anhQrNhomZalo) + '" alt="Mã QR tham gia nhóm Zalo khách sỉ">';
      } else {
        const big = el.classList.contains('qr-lg');
        el.innerHTML = icon('qr', big ? 72 : 40, 1.4) + (big ? '<span>Ảnh mã QR<br>nhóm Zalo</span>' : '');
      }
    });
    const y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Thẻ sản phẩm ---------- */
  function cardHTML(p) {
    const c = CATEGORIES[p.dip];
    const media = hasImg(p)
      ? '<img src="' + imgPath(p) + '" alt="' + esc(p.ten) + '" loading="lazy">'
      : icon(c.icon, 80, 1.1);
    return '<article class="card">' +
      '<a class="card-media" href="' + productUrl(p) + '" style="background:' + c.tint + ';color:' + c.ink + '" aria-label="Xem ' + esc(p.ten) + '">' +
        media +
        '<span class="card-code">' + esc(p.ma) + '</span>' +
        (p.nhan ? '<span class="card-tag">' + esc(p.nhan) + '</span>' : '') +
      '</a>' +
      '<div class="card-body">' +
        '<div><div class="card-cat" style="color:' + c.ink + '">' + esc(c.short) + '</div>' +
        '<a class="card-name" href="' + productUrl(p) + '">' + esc(p.ten) + '</a></div>' +
        '<div class="card-specs">' +
          '<span><span class="muted">Quy cách</span><b>' + esc(p.quyCach || '[SL]/thùng') + '</b></span>' +
          '<span><span class="muted">Tách lẻ</span><b>' + esc(p.tachLe ? p.tachLe.split(',')[0] : 'Liên hệ') + '</b></span>' +
          '<span class="card-min"><span class="muted">Tối thiểu</span><b>' + esc(p.toiThieu || 'Liên hệ') + '</b></span>' +
        '</div>' +
        '<div class="card-price">Giá sỉ: ' + esc(p.gia || 'liên hệ') + '</div>' +
      '</div>' +
    '</article>';
  }
  function renderGrid(el, list) {
    el.innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="empty">Chưa có sản phẩm nào trong mục này.</div>';
  }

  /* ---------- Trang chủ ---------- */
  function initHome() {
    // Số mẫu từng danh mục
    $$('[data-count]').forEach((el) => {
      const n = PRODUCTS.filter((p) => coDip(p, el.dataset.count)).length;
      el.textContent = n + ' mẫu';
    });
    // Hàng mới về + bộ lọc
    const grid = $('#new-grid'), pills = $('#new-pills');
    if (!grid || !pills) return;
    const opts = [['all', 'Tất cả']].concat(Object.keys(CATEGORIES).map((k) => [k, CATEGORIES[k].short]));
    pills.innerHTML = opts.map(([k, l], i) => '<button type="button" class="pill" data-k="' + k + '" aria-pressed="' + (i === 0) + '">' + esc(l) + '</button>').join('');
    function show(k) {
      $$('button', pills).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
      renderGrid(grid, k === 'all' ? PRODUCTS.slice(0, 10) : PRODUCTS.filter((p) => coDip(p, k)).map((p) => Object.assign({}, p, { dip: k })));
      const sa = $('#see-all'); if (sa) sa.href = 'danh-muc.html?dip=' + (k === 'all' ? 'tet' : k);
    }
    pills.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.k); });
    show('all');
  }

  /* ---------- Trang danh mục ---------- */
  function initCategory() {
    const q = (params.get('q') || '').trim();
    let key = params.get('dip');
    if (!CATEGORIES[key] && !q) key = 'tet';
    const c = CATEGORIES[key];
    const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

    let base = q
      ? PRODUCTS.filter((p) => norm(p.ten + ' ' + p.ma).includes(norm(q)))
      : PRODUCTS.filter((p) => coDip(p, key)).map((p) => Object.assign({}, p, { dip: key }));

    // Banner
    const banner = $('#cat-banner');
    if (q) {
      banner.style.background = 'var(--ink)';
      $('#cat-title').textContent = 'Kết quả tìm “' + q + '”';
      $('#cat-crumb').textContent = 'Tìm kiếm';
      $('#cat-chips').innerHTML = '<span>' + base.length + ' sản phẩm</span>';
      $('#cat-icon').innerHTML = '';
      document.title = 'Tìm “' + q + '” — ' + CONFIG.tenCuaHang;
      const s = $('#q'); if (s) s.value = q;
    } else {
      banner.style.background = c.ink;
      $('#cat-title').textContent = 'Decor ' + c.name;
      $('#cat-crumb').textContent = c.name;
      $('#cat-chips').innerHTML = '<span>Đang nhận đơn sỉ</span><span>' + esc(c.date) + '</span>';
      $('#cat-icon').innerHTML = '<span style="color:var(--gold)">' + icon(c.icon, 130, 0.9) + '</span>';
      document.title = 'Decor ' + c.name + ' — ' + CONFIG.tenCuaHang;
    }

    // Menu dịp lễ
    $('#side-nav').innerHTML = Object.keys(CATEGORIES).map((k) => {
      const cc = CATEGORIES[k], on = !q && k === key;
      return '<a href="' + catUrl(k) + '"' + (on ? ' aria-current="page" style="background:' + cc.tint + ';color:' + cc.ink + '"' : '') + '>' + esc(cc.name) + '</a>';
    }).join('');

    // Bộ lọc loại sản phẩm
    const types = Array.from(new Set(base.map((p) => p.loai).filter(Boolean)));
    const fs = $('#type-filter');
    if (types.length > 1) {
      fs.innerHTML = '<legend class="side-title">Loại sản phẩm</legend>' +
        types.map((t) => '<label><input type="checkbox" value="' + esc(t) + '">' + esc(t) + '</label>').join('');
    } else fs.remove();

    const grid = $('#cat-grid'), tableWrap = $('#cat-table'), tbody = $('#cat-tbody');
    let view = 'grid';
    function current() {
      const on = $$('#type-filter input:checked').map((i) => i.value);
      let list = on.length ? base.filter((p) => on.includes(p.loai)) : base.slice();
      const s = $('#sort').value;
      if (s === 'ma') list.sort((a, b) => a.ma.localeCompare(b.ma));
      if (s === 'ten') list.sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));
      return list;
    }
    function render() {
      const list = current();
      $('#count').textContent = list.length + ' mẫu';
      if (view === 'grid') {
        grid.hidden = false; tableWrap.hidden = true;
        renderGrid(grid, list);
      } else {
        grid.hidden = true; tableWrap.hidden = false;
        tbody.innerHTML = list.map((p) => {
          const cc = CATEGORIES[p.dip];
          const th = hasImg(p) ? '<img src="' + imgPath(p) + '" alt="" loading="lazy">' : icon(cc.icon, 28, 1.3);
          return '<tr><td><a class="thumb" href="' + productUrl(p) + '" style="background:' + cc.tint + ';color:' + cc.ink + '" aria-label="Xem ' + esc(p.ten) + '">' + th + '</a></td>' +
            '<td><b>' + esc(p.ma) + '</b></td>' +
            '<td><a href="' + productUrl(p) + '"><b>' + esc(p.ten) + '</b></a></td>' +
            '<td class="muted">' + esc(p.loai || '') + '</td>' +
            '<td>' + esc(p.quyCach || '[SL]/thùng') + '</td>' +
            '<td>' + esc(p.toiThieu || p.tachLe || '[SL] sp') + '</td>' +
            '<td style="font-weight:700;color:var(--accent);white-space:nowrap">' + esc(p.gia || 'Liên hệ') + '</td></tr>';
        }).join('') || '<tr><td colspan="7" class="muted" style="padding:32px;text-align:center">Chưa có sản phẩm nào.</td></tr>';
      }
    }
    fs && fs.addEventListener && fs.addEventListener('change', render);
    $('#sort').addEventListener('change', render);
    $('#view').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      view = b.dataset.v;
      $$('#view button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    });
    render();
  }

  /* ---------- Trang chi tiết sản phẩm ---------- */
  function initProduct() {
    const p = PRODUCTS.find((x) => x.ma === params.get('ma')) || PRODUCTS[0];
    if (!p) {
      document.title = 'Sản phẩm — ' + CONFIG.tenCuaHang;
      $('main').innerHTML = '<section class="container section"><div class="empty">Sản phẩm này hiện không có trên web. <a class="link-underline" href="index.html">Về trang chủ</a></div></section>';
      return;
    }
    const c = CATEGORIES[p.dip];
    document.title = p.ten + ' (' + p.ma + ') — ' + CONFIG.tenCuaHang;
    $('#crumb-cat').textContent = c.name; $('#crumb-cat').href = catUrl(p.dip);
    $('#crumb-name').textContent = p.ten;
    $('#p-badges').innerHTML = '<span class="badge" style="background:' + c.tint + ';color:' + c.ink + '">' + esc(c.name) + '</span>' +
      (p.nhan ? '<span class="badge" style="background:var(--ink);color:#fff">' + esc(p.nhan) + '</span>' : '');
    $('#p-name').textContent = p.ten;
    $('#p-code').textContent = p.ma;
    $('#p-price').innerHTML = p.gia ? esc(p.gia) + ' <small style="font-size:16px;font-weight:600">(giá sỉ)</small>' : 'Giá sỉ: liên hệ';
    $('#p-desc').textContent = p.moTa || '[MÔ TẢ SẢN PHẨM]';

    // Thông số
    const rows = [['Giá sỉ', p.gia], ['Quy cách đóng thùng', p.quyCach], ['Tách lẻ', p.tachLe], ['Số lượng tối thiểu', p.toiThieu], ['Tình trạng', p.tinhTrang]].filter((r) => r[1]);
    if (!rows.length) rows.push(['Báo giá', 'Nhắn Zalo kèm mã sản phẩm']);
    $('#p-specs').innerHTML = rows.map((r) => '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('');

    // Ảnh
    const stage = $('#stage'), thumbs = $('#thumbs'), dl = $('#dl'), label = $('#stage-label');
    if (!hasImg(p)) {
      stage.style.background = c.tint; stage.style.color = c.ink;
      stage.innerHTML = icon(c.icon, 220, 0.7) + '<span class="stage-label">Ảnh sản phẩm đang cập nhật</span>';
      thumbs.remove(); $('#dl-row').remove(); $('#variants-wrap').remove();
    } else {
      let i = 0; const n = p.anh.length;
      const img = $('#stage-img');
      thumbs.innerHTML = p.anh.map((a, k) => '<button type="button" aria-label="' + esc(imgLabel(p, k)) + '" aria-pressed="false" data-i="' + k + '"><img src="' + imgPath(p, k) + '" alt="" loading="lazy"></button>').join('');
      const variants = $('#variants');
      if (n > 1 && p.anh.some((a) => a.ten)) {
        variants.innerHTML = p.anh.slice(1).map((a, k) => '<button type="button" aria-pressed="false" data-i="' + (k + 1) + '">' + esc(a.ten) + '</button>').join('');
      } else $('#variants-wrap').remove();
      const go = (k) => {
        i = (k + n) % n;
        img.src = imgPath(p, i);
        img.alt = p.ten + ' — ' + imgLabel(p, i);
        label.textContent = (p.anh[i].ten ? p.anh[i].ten + ' · ' : 'Ảnh ') + (i + 1) + '/' + n;
        dl.href = imgPath(p, i);
        dl.setAttribute('download', p.anh[i].file);
        $$('button', thumbs).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
        $$('button', variants).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
      };
      if (n < 2) $$('.stage-nav').forEach((b) => b.remove());
      $('.stage-prev') && $('.stage-prev').addEventListener('click', () => go(i - 1));
      $('.stage-next') && $('.stage-next').addEventListener('click', () => go(i + 1));
      thumbs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
      variants.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
      // Vuốt trên điện thoại
      let x0 = null;
      stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
      go(0);
    }

    // Sản phẩm cùng danh mục
    const rel = PRODUCTS.filter((x) => coDip(x, p.dip) && x.ma !== p.ma).slice(0, 4);
    $('#rel-title').textContent = 'Cùng danh mục ' + c.name;
    renderGrid($('#rel-grid'), rel);
    if (!rel.length) $('#related').remove();
  }

  /* ---------- Khởi động ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    fillConfig();
    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'category') initCategory();
    if (page === 'product') initProduct();
  });
})();
