# Folio – Quản lý sản phẩm

Dùng Node.js 22.18+ dòng 22 hoặc 24.12 trở lên. Trong thư mục frontend-framework, chạy `npm ci` nếu chưa cài thư viện, sau đó chạy `npm run dev` để mở cả Vite và JSON Server. Truy cập http://127.0.0.1:5173/products hoặc địa chỉ Vite in ra. Ảnh Picsum cần kết nối Internet.

## Giao diện

Vue Router điều hướng giữa /products, /products/new, /products/:id và /products/:id/edit.
Catalog truyền product qua prop cho ProductCard. Card phát sự kiện remove để mở hộp xác nhận ở App.
Product truyền initial cho ProductForm. Form sao chép dữ liệu, kiểm tra và phát save khi hợp lệ.

## API

JSON Server ghi vào db.json. Axios dùng http://127.0.0.1:3000.

| Phương thức | Đường dẫn | Chức năng |
| --- | --- | --- |
| GET | /products | Danh sách |
| GET | /products/:id | Chi tiết |
| POST | /products | Thêm và tự sinh id |
| PUT | /products/:id | Cập nhật đầy đủ từ form |
| PATCH | /products/:id | Cập nhật một số trường |
| DELETE | /product/:id | Chuyển vào thùng rác, lưu thời điểm xóa vào deletedAt |
| GET | /trash | Sản phẩm đã xóa, mới nhất trước |
| PATCH | /trash/:id/restore | Khôi phục và giữ nguyên ID |
| DELETE | /trash/:id | Xóa vĩnh viễn sản phẩm đang trong thùng rác |

Trang /trash có tìm kiếm, sắp xếp và phân trang. Sản phẩm trong thùng rác được giữ trong db.json đến khi khôi phục hoặc xóa vĩnh viễn. Chạy bằng npm run dev hoặc npm run server để sử dụng các tuyến API tùy chỉnh.

Tên và mô tả là chuỗi có nội dung, giá là số dương, ảnh là URL HTTP hoặc HTTPS. Dữ liệu sai trả về HTTP 422.

## Kiểm tra

- `node --test api.test.js` chạy kiểm thử API trong bộ nhớ.
- `npm run build` tạo bản web trong dist.
- `npm run server` chỉ chạy API khi cần dùng riêng cùng `npm run preview`. Không chạy thêm server khi đã dùng `npm run dev`.
