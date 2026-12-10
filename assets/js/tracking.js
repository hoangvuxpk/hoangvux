/* =========================================================
   META PIXEL — theo dõi quảng cáo Facebook
   Chỉ cần sửa 1 dòng: điền Pixel ID của bạn vào FB_PIXEL_ID.
   (Lấy ở Events Manager → chọn Pixel → dãy số 15–16 chữ số.)
   ========================================================= */
var FB_PIXEL_ID = '1542772421395473';

(function () {
  // Chưa điền Pixel ID thì không chạy gì cả
  if (!/^\d{10,20}$/.test(FB_PIXEL_ID)) return;

  /* ---- Mã gốc Meta Pixel ---- */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', FB_PIXEL_ID);
  fbq('track', 'PageView');

  /* ---- Contact: khách bấm Zalo, Messenger, gọi điện, vào nhóm Zalo ----
     Các link trên web được main.js điền sau khi tải trang, nên kiểm tra
     địa chỉ link ngay lúc khách bấm. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var kenh = null;
    if (href.indexOf('tel:') === 0) kenh = 'Goi dien';
    else if (href.indexOf('zalo.me/g/') !== -1) kenh = 'Nhom Zalo';
    else if (href.indexOf('zalo.me') !== -1) kenh = 'Zalo';
    else if (href.indexOf('m.me') !== -1) kenh = 'Messenger';
    if (kenh) fbq('track', 'Contact', { content_name: kenh });
  }, true);

  /* ---- Search: khách tìm kiếm sản phẩm ---- */
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.classList || !form.classList.contains('search')) return;
    var input = form.querySelector('input[name]');
    fbq('track', 'Search', { search_string: input ? input.value : '' });
  }, true);

  /* ---- ViewContent: khách xem trang chi tiết sản phẩm ---- */
  if (/san-pham(\.html)?$/.test(location.pathname)) {
    var ma = new URLSearchParams(location.search).get('ma');
    fbq('track', 'ViewContent', {
      content_ids: ma ? [ma] : [],
      content_type: 'product'
    });
  }
})();
