# BÀI 4 – EXPRESS FRAMEWORK

## Thông tin bài tập

- **Môn học:** Node.js
- **Bài thực hành:** Bài 4 – Express Framework
- **Repository GitHub:** https://github.com/VoKimTruc-109/Node-JS
- **Thư mục bài tập:** `Bai04/Bt02`
- **Ngôn ngữ:** JavaScript
- **Framework:** Express.js
- **Template Engine:** EJS

---

# PHẦN 1. THỰC HIỆN VÀ CHẠY ỨNG DỤNG TRÊN LOCALHOST

## 1.1. Mô tả chức năng

Xây dựng ứng dụng quản lý và hiển thị danh sách sản phẩm bằng Express Framework.

Các chức năng chính:

- Hiển thị danh sách ít nhất 10 sản phẩm.
- Xem thông tin chi tiết sản phẩm theo ID.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo mức giá tối đa.
- Xử lý trường hợp không tìm thấy sản phẩm hoặc không có kết quả phù hợp.

Mỗi sản phẩm gồm các thông tin: ID, tên sản phẩm, giá và danh mục.

## 1.2. Cấu trúc thư mục

```text
Bt02/
│
├── app.js
├── package.json
├── package-lock.json
│
├── data/
│   └── products.js
│
├── views/
│   ├── products.ejs
│   ├── detail.ejs
│   ├── search.ejs
│   └── error.ejs
│
```

## 1.3. Các lệnh thực hiện

**Bước 1: Mở thư mục dự án**

Mở Visual Studio Code, mở thư mục `Bt02` chứa file `app.js` và `package.json`.

**Bước 2: Cài đặt các thư viện**

Mở Terminal trong Visual Studio Code và thực hiện:

![cài đặt thư viện](images/cai-dat-thu-vien.png)

Lệnh này cài đặt các thư viện được khai báo trong `package.json`.

**Bước 3: Khởi chạy ứng dụng**

![lệnh chạy ứng dụng](images/lenh-chay-ung-dung.png)

Sau khi chạy thành công, Terminal hiển thị thông báo server đang hoạt động tại cổng tương ứng.

**Bước 4: Truy cập ứng dụng**

Mở trình duyệt và truy cập:

http://localhost:3000

## 1.4. Kiểm tra các chức năng

| STT | Đường dẫn | Chức năng |
|---|---|---|
| 1 | `http://localhost:3000/products` | Hiển thị danh sách sản phẩm |
| 2 | `http://localhost:3000/products/1` | Xem chi tiết sản phẩm ID 1 |
| 3 | `http://localhost:3000/search?name=áo` | Tìm kiếm sản phẩm theo tên |
| 4 | `http://localhost:3000/filter?maxPrice=300000` | Lọc sản phẩm theo giá tối đa |
| 5 | `http://localhost:3000/products/999` | Kiểm tra trường hợp không tìm thấy sản phẩm |

## 1.5. Hình ảnh quá trình thực hiện trên localhost

**Hình 1: Kết quả hiển thị danh sách sản phẩm**

![Danh sách sản phẩm](images/danh-sach-sp.png)

**Hình 2: Kết quả xem chi tiết sản phẩm**

![Chi tiết sản phẩm](images/chi-tiet-sp.png)

**Hình 3: Kết quả tìm kiếm sản phẩm theo tên**

![Tìm kiếm sản phẩm](images/tim-kiem-sp-theo-ten.png)

**Hình 4: Kết quả lọc sản phẩm theo giá**

![Lọc giá sản phẩm](images/loc-sp-theo-gia-toi-da.png)

**Hình 5: Kết quả trường hợp không tìm thấy sản phẩm**

![Không tìm thấy sản phẩm](images/khong-tim-thay-sp.png)

# PHẦN 2. TRIỂN KHAI ỨNG DỤNG LÊN FREE HOST RENDER

## 2.1. Giới thiệu nền tảng triển khai

Sử dụng nền tảng **Render** để triển khai ứng dụng Node.js/Express lên Internet với gói Free.

Website triển khai:  https://bt02-express.onrender.com

Repository GitHub:  https://github.com/VoKimTruc-109/Node-JS

## 2.2. Chuẩn bị trước khi triển khai

Đảm bảo ứng dụng có file `package.json` với lệnh khởi chạy:

```json
"scripts": {
  "start": "node app.js"
}
```

Trong file `app.js`, cấu hình cổng server để tương thích với Render:

```javascript
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server đang chạy tại cổng ${PORT}`);
});
```

Sau đó lưu các thay đổi và đẩy mã nguồn lên GitHub.

## 2.3. Các bước triển khai trên Render

**Bước 1: Truy cập Render**

Truy cập trang web:

https://render.com

Đăng nhập bằng tài khoản GitHub.

**Bước 2: Tạo Web Service**

- Chọn New.
- Chọn Web Service.
- Kết nối tài khoản GitHub.
- Chọn repository `VoKimTruc-109/Node-JS`.

**Bước 3: Cấu hình Web Service**

Thiết lập các thông tin:

| Nội dung | Giá trị |
|---|---|
| Name | `Bt02-Express` |
| Branch | `main` |
| Language | `Node` |
| Root Directory | `Bai04/Bt02` |
| Build Command | `npm install` |
| Start Command | `node app.js` |
| Instance Type | `Free` |

**Bước 4: Triển khai ứng dụng**

Nhấn nút Deploy Web Service để Render tự động cài đặt thư viện và khởi chạy ứng dụng.

Chờ quá trình triển khai hoàn tất. Khi dịch vụ hiển thị trạng thái Live, ứng dụng đã được triển khai thành công.

## 2.4. Hình ảnh triển khai trên Render

**Hình 6: Kết quả triển khai thành công – trạng thái Live**

![Triển khai thành công](images/tao-link-thanh-cong.png)

## 2.5. Kết quả triển khai

Địa chỉ website:

**https://bt02-express.onrender.com**

Các đường dẫn kiểm tra:

- Danh sách sản phẩm: https://bt02-express.onrender.com/products

![Danh sách sản phẩm](images/danh-sach-tren-link.png)

- Chi tiết sản phẩm: https://bt02-express.onrender.com/products/2

![Chi tiết sản phẩm](images/chi-tiet-sp-tren-link.png)

- Tìm kiếm sản phẩm: https://bt02-express.onrender.com/search?name=túi

![Tìm kiếm sản phẩm](images/tim-kiem-sp-tren-link.png)

- Lọc sản phẩm theo giá: https://bt02-express.onrender.com/filter?maxPrice=400000

![Lọc sản phẩm theo giá](images/loc-sp-theo-gia-tren-link.png)

- Trường hợp không tìm thấy sản phẩm: https://bt02-express.onrender.com/products/11

![Không tìm thấy sản phẩm](images/khong-tim-thay-sp-tren-link.png)

# KẾT LUẬN

Các chức năng đã thực hiện gồm:

- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá.
- Xử lý trường hợp không tìm thấy dữ liệu.
- Chạy ứng dụng trên môi trường Localhost.
- Triển khai ứng dụng lên nền tảng Render bằng gói Free.
