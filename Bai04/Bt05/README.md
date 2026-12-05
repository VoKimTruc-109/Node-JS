# BÀI TẬP 05 – XÂY DỰNG ỨNG DỤNG QUẢN LÝ SÁCH BẰNG EXPRESS

## 1. Giới thiệu

Ứng dụng quản lý sách được xây dựng bằng Node.js và Express.js theo mô hình MVC (Model – View – Controller), sử dụng Pug để xây dựng giao diện.

Ứng dụng hỗ trợ quản lý thông tin sách, tìm kiếm, kiểm tra dữ liệu đầu vào, ghi nhận nhật ký truy cập và xử lý lỗi.

**Công nghệ sử dụng:**
- Node.js
- Express.js
- Pug
- HTML, CSS
- Git và GitHub
- Render (Free Web Service)

## 2. Các chức năng chính

- Hiển thị danh sách sách.
- Thêm sách mới.
- Xem thông tin chi tiết sách.
- Cập nhật thông tin sách.
- Xóa sách và xác nhận trước khi xóa.
- Tìm kiếm sách theo mã sách, tên sách hoặc tên tác giả.
- Kiểm tra dữ liệu đầu vào:
  - Không để trống thông tin.
  - Không cho phép trùng mã sách.
  - Năm xuất bản phải là số nguyên hợp lệ và không vượt quá năm hiện tại.
  - Số lượng phải là số nguyên không âm.
- Ghi nhận nhật ký truy cập bằng middleware.
- Xử lý lỗi 404 và lỗi 500.

## 3. Tổ chức mã nguồn theo mô hình MVC

```text
Bt05/
├── app.js
├── package.json
├── package-lock.json
├── controllers/
│   └── bookController.js
├── models/
│   └── bookModel.js
├── routes/
│   └── bookRoutes.js
├── middlewares/
│   ├── logger.js
│   ├── notFound.js
│   └── errorHandler.js
├── views/
│   ├── layouts/
│   │   └── main.pug
│   ├── books/
│   │   ├── index.pug
│   │   ├── detail.pug
│   │   ├── create.pug
│   │   └── edit.pug
│   └── error.pug
├── public/
│   └── css/
│       └── style.css
└── images/
```

## PHẦN I. CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Chuẩn bị môi trường

Cài đặt Node.js và kiểm tra phiên bản:

```bash
node -v
npm -v
```

### 2. Khởi tạo và cài đặt thư viện

Mở Terminal tại thư mục dự án Bt05.

Cài đặt các thư viện theo cấu hình trong package.json:

```bash
npm install
```

### 3. Khởi động ứng dụng

Chạy lệnh:

```bash
node app.js
```

Khi máy chủ khởi động thành công, Terminal hiển thị:

```text
Server đang chạy tại cổng 3000
```

### 4. Truy cập ứng dụng

Mở trình duyệt tại địa chỉ:

http://localhost:3000/books

### 5. Hình ảnh chạy ứng dụng và kết quả

#### 5.1. Giao diện danh sách sách

![Giao diện quản lý sách](images/Giao-dien.png)

#### 5.2. Thêm sách mới

![Form thêm sách](images/Them-sach.png)

![Sách đã được thêm](images/Sach-da-duoc-them.png)

#### 5.3. Xem chi tiết sách

![Chi tiết sách](images/Chi-tiet.png)

#### 5.4. Cập nhật thông tin sách

![Form chỉnh sửa sách](images/Chinh-sua.png)

![Sách đã được cập nhật](images/Sach-duoc-cap-nhat.png)

#### 5.5. Xóa sách

![Xác nhận xóa sách](images/Xac-nhan-xoa.png)

![Sách đã được xóa](images/Da-duoc-xoa.png)

#### 5.6. Tìm kiếm sách

Tìm kiếm theo mã sách:

![Tìm kiếm theo mã](images/Tim-kiem-theo-ma.png)

Tìm kiếm theo tên sách:

![Tìm kiếm theo tên](images/Tim-kiem-theo-ten.png)

Tìm kiếm theo tên tác giả:

![Tìm kiếm theo tác giả](images/Tim-kiem-theo-ten-TG.png)

#### 5.7. Ghi nhận nhật ký truy cập

![Ghi nhận các lượt truy cập](images/Ghi-nhan-cac-luot-truy-cap.png)

#### 5.8. Kiểm tra xử lý lỗi

Trang lỗi 404:

![Trang lỗi 404](images/Trang-loi-404.png)

Trang lỗi 500:

![Trang lỗi 500](images/Trang-loi-500.png)

### 6. Kiểm thử với người dùng

Ứng dụng được chia sẻ cho 3 người dùng thử nghiệm để kiểm tra các chức năng quản lý sách.

Các nội dung được kiểm tra gồm:
- Hiển thị danh sách sách.
- Thêm sách.
- Xem chi tiết.
- Chỉnh sửa thông tin.
- Xóa sách.
- Tìm kiếm sách.
- Kiểm tra các trường hợp dữ liệu không hợp lệ.

Minh chứng kiểm thử:

**Người thử nghiệm 1 – TN1**

- ## Danh sách

![Danh sách](images/TN1/Danh-sach.jpg)

- ## Thêm sách

![Thêm sách](images/TN1/Them-sach.jpg)

- ## Báo lỗi 1: Trùng mã sách

![Báo lỗi](images/TN1/Bao-loi.1.jpg)

- ## Báo lỗi 2: Năm xuất bản không hợp lệ

![Báo lỗi](images/TN1/Bao-loi.2.jpg)

- ## Báo lỗi 3: Số lượng là số nguyên KHÔNG âm

![Báo lỗi](images/TN1/Bao-loi.3.jpg)

- ## Cập nhật sách

![Cập nhật](images/TN1/Chinh-sua.jpg)

- ## Tìm kiếm sách theo mã

![Tìm kiếm](images/TN1/Tim-kiem.1.jpg)

 ## Tìm kiếm sách theo tên sách

![Tìm kiếm](images/TN1/Tim-kiem.2.jpg)

 ## Tìm kiếm sách theo tên tác giả

![Tìm kiếm](images/TN1/Tim-kiem.3.jpg)

- ## Tìm kiếm sách không hợp lệ

![Tìm kiếm](images/TN1/Tim-kiem.4.jpg)

## Xác nhận xóa 

![Xóa](images/TN1/Xoa.jpg)

**Người thử nghiệm 2 – TN2**

- ## Thêm sách

![Thêm sách](images/TN2/Them-sach.jpg)

- ## Báo lỗi 1: Trùng mã sách

![Báo lỗi](images/TN2/Bao-loi.1.jpg)

- ## Báo lỗi 2: Năm xuất bản không hợp lệ

![Báo lỗi](images/TN2/Bao-loi.2.jpg)

- ## Báo lỗi 3: Số lượng là số nguyên KHÔNG âm

![Báo lỗi](images/TN2/Bao-loi.3.jpg)

- ## Cập nhật sách

![Cập nhật](images/TN2/Chinh-sua.jpg)

- ## Chi tiết

![Chi tiết](images/TN2/Chi-tiet.jpg)

- ## Tìm kiếm sách theo mã

![Tìm kiếm](images/TN2/Tim-kiem.1.jpg)

 ## Tìm kiếm sách theo tên sách

![Tìm kiếm](images/TN2/Tim-kiem.2.jpg)

 ## Tìm kiếm sách theo tên tác giả

![Tìm kiếm](images/TN2/Tim-kiem.3.jpg)

- ## Tìm kiếm sách không hợp lệ

![Tìm kiếm](images/TN2/Tim-kiem.4.jpg)

## Xác nhận xóa 

![Xóa](images/TN2/Xoa.jpg)

**Người thử nghiệm 3 – TN3**

- ## Thêm sách

![Thêm sách](images/TN3/Them-sach.jpg)

- ## Báo lỗi 1: Trùng mã sách

![Báo lỗi](images/TN3/Bao-loi.1.jpg)

- ## Báo lỗi 2: Năm xuất bản không hợp lệ

![Báo lỗi](images/TN3/Bao-loi.2.jpg)

- ## Báo lỗi 3: Số lượng là số nguyên KHÔNG âm

![Báo lỗi](images/TN3/Bao-loi.3.jpg)

- ## Chi tiết

![Chi tiết](images/TN3/Chi-tiet.jpg)

- ## Tìm kiếm sách theo mã

![Tìm kiếm](images/TN3/Tim-kiem.1.jpg)

 ## Tìm kiếm sách theo tên sách

![Tìm kiếm](images/TN3/Tim-kiem.2.jpg)

 ## Tìm kiếm sách theo tên tác giả

![Tìm kiếm](images/TN3/Tim-kiem.3.jpg)

- ## Tìm kiếm sách không hợp lệ

![Tìm kiếm](images/TN3/Tim-kiem.4.jpg)

## Xác nhận xóa 

![Xóa](images/TN3/Xoa.jpg)

### 7. Kết quả và cải tiến sau kiểm thử

Sau khi nhận phản hồi từ người dùng thử nghiệm, ứng dụng được cải tiến:

- Điều chỉnh giao diện để dễ sử dụng hơn trên màn hình điện thoại.
- Cải thiện cách hiển thị danh sách sách trên thiết bị có màn hình nhỏ.
- Giữ lại từ khóa trong ô tìm kiếm sau khi gửi yêu cầu tìm kiếm.

Kết quả: Các chức năng chính đã được kiểm tra thành công trên localhost.

## Trước cải tiến của giao diện trên đt và ô tìm kiếm 

![Trước cải tiến](images/Truoc-khi-cai-tien.1.jpg)

![Trước cải tiến](images/Truoc-khi-cai-tien.2.jpg)

## Sau cải tiến của giao diện trên đt và ô tìm kiếm 

![Sau cải tiến](images/Sau-khi-cai-tien.1.jpg)

![Sau cải tiến](images/Sau--cai-tien.2.jpg)

## PHẦN II. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST (RENDER)

### 1. Đưa mã nguồn lên GitHub

Repository GitHub:  https://github.com/VoKimTruc-109/Node-JS

Thư mục dự án:  https://github.com/VoKimTruc-109/Node-JS/tree/main/Bai04/Bt05

Các lệnh Git sử dụng:

```bash
git add .
git commit -m "Add Bt05 book management Express MVC"
git push origin main
```

### 2. Tạo Web Service trên Render

Các bước triển khai:

1. Truy cập https://render.com/
2. Đăng nhập và kết nối tài khoản GitHub.
3. Chọn New → Web Service.
4. Chọn repository `VoKimTruc-109/Node-JS`.
5. Chọn nhánh `main`.
6. Cấu hình dịch vụ như sau:

| Cấu hình | Giá trị |
|---|---|
| Name | Bt05 |
| Runtime | Node |
| Branch | main |
| Root Directory | Bai04/Bt05 |
| Build Command | npm install |
| Start Command | node app.js |
| Instance Type | Free |

7. Chọn Create Web Service để bắt đầu triển khai.
8. Chờ Render cài đặt thư viện và khởi động ứng dụng.
9. Kiểm tra trạng thái triển khai là Live.

### 3. Địa chỉ ứng dụng đã triển khai thành công

![Triển khai trên Render thành công](images/Trien-khai-tren-Render-thanh-cong.png)

**Link ứng dụng:**  https://bt05-dckw.onrender.com

Có thể truy cập trực tiếp trang quản lý sách:  https://bt05-dckw.onrender.com/books

### 4. Kiểm tra ứng dụng sau triển khai

Các chức năng đã được kiểm tra trên website Render:

- Hiển thị danh sách.

![Hiển thị danh sách sách](images/danh-sach-tren-Render.png)

- Tìm kiếm theo mã sách.

![Tìm kiếm theo mã sách](images/tim-kiem-theo-ma-tren-Render.png)

- Tìm kiếm theo tên sách.

![Tìm kiếm theo tên sách](images/tim-kiem-theo-ten-sach-tren-Render.png)

- Tìm kiếm theo tên tác giả.

![Tìm kiếm theo tên tác giả](images/tim-kiem-theo-ten-TG-tren-Render.png)

Kết quả: Ứng dụng đã triển khai thành công trên Render với trạng thái **Live** và các chức năng tìm kiếm hoạt động bình thường.

### 5. Lưu ý về gói Free

Render Free có thể tự động tạm dừng dịch vụ khi không có hoạt động trong một khoảng thời gian. Khi truy cập lại, ứng dụng có thể cần thời gian khởi động trước khi hiển thị.

---

## Kết luận

Thông qua bài tập này, em đã thực hành xây dựng ứng dụng quản lý sách bằng Express.js theo mô hình MVC, sử dụng Pug để xây dựng giao diện, triển khai các chức năng CRUD, tìm kiếm, kiểm tra dữ liệu, middleware ghi nhật ký và xử lý lỗi.

Ngoài ra, em đã thực hiện kiểm thử ứng dụng trên máy cá nhân, tiếp nhận phản hồi từ người dùng và cải tiến giao diện, sau đó triển khai ứng dụng lên nền tảng Render Free.
