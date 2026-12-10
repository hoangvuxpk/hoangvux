# Hoàng Vũ Accessories — Website catalogue sỉ

Web tĩnh (HTML/CSS/JS thuần), không cần cài đặt hay build. Mở `index.html` là chạy.

## Cấu trúc
```
index.html          Trang chủ
danh-muc.html       Danh mục theo dịp lễ (?dip=tet | qk | tt)
san-pham.html       Chi tiết sản phẩm (?ma=MÃ_SP)
assets/css/style.css
assets/js/data.js   Thông tin cửa hàng (CONFIG) + danh sách sản phẩm (PRODUCTS)
assets/js/main.js   Code hiển thị
assets/img/products/<MÃ_SP>/<MÃ_SP>-01.jpg …   Ảnh sản phẩm (ảnh 01 là ảnh đại diện)
.nojekyll           Để GitHub Pages phục vụ nguyên trạng các file
```

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub (ví dụ `hoang-vu-accessories`), để **Public**.
2. Tải toàn bộ nội dung thư mục này lên **gốc** repository (file `index.html` phải nằm ngay ở gốc, không nằm trong thư mục con).
   - Có hơn 400 file (chủ yếu là ảnh), nên dễ nhất là dùng **GitHub Desktop**: *File → Add local repository* chọn thư mục này → *Publish repository* (bỏ chọn "Keep this code private").
   - Trang web GitHub (*Add file → Upload files*) chỉ nhận tối đa 100 file mỗi lần: kéo các file .html, `.nojekyll`, thư mục `assets/css`, `assets/js` trước, rồi tải ảnh `assets/img/products` thành nhiều đợt.
   - Hoặc dùng Git:
     ```
     git init
     git add .
     git commit -m "Website Hoàng Vũ Accessories"
     git branch -M main
     git remote add origin https://github.com/<tài-khoản>/hoang-vu-accessories.git
     git push -u origin main
     ```
3. Vào **Settings → Pages**, mục *Build and deployment* chọn **Source: Deploy from a branch**, **Branch: main / (root)**, bấm **Save**.
4. Sau 1–2 phút web chạy ở `https://<tài-khoản>.github.io/hoang-vu-accessories/`.

## Sửa thông tin
- Số điện thoại (hiện: 0982 328 602), link Zalo…: sửa khối `CONFIG` ở đầu `assets/js/data.js` (các chỗ còn ghi `[...]` là chưa điền).
- Messenger đang nối với: https://m.me/61597391848312
- Nhóm Zalo: https://zalo.me/g/mxvznlxqvepgaqfa4bv9 (ảnh QR: `assets/img/qr-nhom-zalo.png`)
- Sửa xong, commit lại lên GitHub là web tự cập nhật sau 1–2 phút.
