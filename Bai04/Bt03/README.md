# BÀI 4 – BT03: EXPRESS MIDDLEWARE

## I. THỰC HIỆN CHƯƠNG TRÌNH TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Giới thiệu bài tập

Xây dựng ứng dụng web sử dụng Node.js và Express Framework để tìm hiểu và thực hành Middleware.

Các chức năng chính:
- Sử dụng Middleware toàn cục để ghi nhận thông tin mỗi yêu cầu gửi đến máy chủ.
- Hiển thị thời gian truy cập, phương thức HTTP và đường dẫn được yêu cầu.
- Đếm tổng số lượt truy cập.
- Xây dựng chức năng bảo vệ trang quản trị bằng mã truy cập.
- Xây dựng trang thống kê số lượt truy cập.
- Xử lý các đường dẫn không tồn tại bằng trang thông báo lỗi 404.

### 2. Cấu trúc thư mục

```text
Bt03/
│
├── app.js
├── package.json
├── package-lock.json
├── README.md
│
├── views/
│   ├── index.ejs
│   ├── news.ejs
│   ├── admin.ejs
│   ├── stats.ejs
│   └── error.ejs
│
└── images/
    ├── Trang-chu.png
    ├── Trang-tin-tuc.png
    ├── Admin-bao-loi-403.png
    ├── Admin-truy-cap-thanh-cong.png
    ├── Trang-thong-ke.png
    └── Trang-loi-404.png
```

### 3. Các bước thực hiện

**Bước 1: Mở thư mục bài tập**

Mở Visual Studio Code hoặc PowerShell, di chuyển đến thư mục Bt03:

```powershell
cd "D:\vkt\CD-CNTT18A\Bài 4\Bt03"
```

**Bước 2: Cài đặt các thư viện cần thiết**

Thực hiện lệnh:

```bash
npm install
```

Lệnh này cài đặt các thư viện được khai báo trong `package.json` để ứng dụng có thể hoạt động.

**Bước 3: Khởi chạy ứng dụng**

Thực hiện lệnh:

```bash
node app.js
```

Khi máy chủ khởi động thành công, kết quả hiển thị trong cửa sổ Terminal:

```text
Server đang chạy tại cổng 3000
```

**Bước 4: Truy cập ứng dụng**

Mở trình duyệt và truy cập địa chỉ:

```text
http://localhost:3000
```

### 4. Kiểm tra các chức năng

Sau khi khởi chạy máy chủ, tiến hành kiểm tra lần lượt các đường dẫn sau:

| STT | Đường dẫn | Chức năng | Kết quả mong đợi |
|---|---|---|---|
| 1 | `http://localhost:3000/` | Trang chủ | HTTP 200 |
| 2 | `http://localhost:3000/news` | Trang tin tức | HTTP 200 |
| 3 | `http://localhost:3000/admin` | Truy cập quản trị không có mã | HTTP 403 |
| 4 | `http://localhost:3000/admin?code=123456` | Truy cập quản trị với mã hợp lệ | HTTP 200 |
| 5 | `http://localhost:3000/stats` | Trang thống kê lượt truy cập | HTTP 200 |
| 6 | `http://localhost:3000/abc` | Kiểm tra đường dẫn không tồn tại | HTTP 404 |

**Kết quả kiểm tra từng chức năng:**

**4.1. Trang chủ**

Truy cập `http://localhost:3000/`.

![Trang chủ](images/Trang-chu.png)

Kết quả: Trang chủ hiển thị thành công.

**4.2. Trang tin tức**

Truy cập `http://localhost:3000/news`.

![Trang tin tức](images/Trang-tin-tuc.png)

Kết quả: Trang tin tức hiển thị thành công.

**4.3. Kiểm tra bảo vệ trang quản trị – lỗi 403**

Truy cập `http://localhost:3000/admin` khi chưa cung cấp mã truy cập.

![Admin lỗi 403](images/Admin-bao-loi-403.png)

Kết quả: Hệ thống từ chối truy cập và trả về mã HTTP 403.

**4.4. Kiểm tra bảo vệ trang quản trị – truy cập thành công**

Truy cập `http://localhost:3000/admin?code=123456`.

![Admin truy cập thành công](images/Admin-truy-cap-thanh-cong.png)

Kết quả: Người dùng nhập đúng mã truy cập và được phép vào trang quản trị.

**4.5. Trang thống kê**

Truy cập `http://localhost:3000/stats`.

![Trang thống kê](images/Trang-thong-ke.png)

Kết quả: Trang thống kê hiển thị số lượt truy cập được ghi nhận bởi Middleware.

**4.6. Kiểm tra đường dẫn không tồn tại – lỗi 404**

Truy cập `http://localhost:3000/abc`.

![Trang lỗi 404](images/Trang-loi-404.png)

Kết quả: Hệ thống hiển thị trang thông báo lỗi 404 khi người dùng truy cập đường dẫn không tồn tại.

### 5. Kết quả chạy trên máy cá nhân

Sau khi thực hiện các bước trên, ứng dụng hoạt động thành công trên localhost.

Các chức năng đã kiểm tra:
- Trang chủ hoạt động bình thường.
- Trang tin tức hoạt động bình thường.
- Middleware ghi nhận thời gian, phương thức HTTP và đường dẫn truy cập.
- Chức năng bảo vệ trang quản trị hoạt động đúng.
- Mã truy cập không hợp lệ bị từ chối với HTTP 403.
- Mã truy cập hợp lệ được chấp nhận với HTTP 200.
- Trang thống kê hiển thị số lượt truy cập.
- Đường dẫn không tồn tại trả về HTTP 404.

**Kết luận phần I:** Hoàn thành các yêu cầu thực hành Express Middleware trên máy tính cá nhân.

---

## II. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST (RENDER)

### 1. Giới thiệu

Sử dụng dịch vụ Render để triển khai ứng dụng Node.js lên môi trường Internet bằng gói Free.

Mã nguồn được lưu trữ trên GitHub và Render kết nối trực tiếp với repository để lấy mã nguồn, cài đặt thư viện và khởi chạy ứng dụng.

### 2. Đưa mã nguồn lên GitHub

Repository GitHub:

https://github.com/VoKimTruc-109/Node-JS

Thư mục chứa bài tập:

```text
Node-JS/
└── Bai04/
    └── Bt03/
        ├── app.js
        ├── package.json
        ├── package-lock.json
        ├── README.md
        ├── views/
        └── images/
```

Các lệnh sử dụng để cập nhật mã nguồn:

```bash
git add .gitignore Bai04/Bt03
git commit -m "Add Bai04 Bt03 Express Middleware"
git push origin main
```

Trong đó:
- `git add`: Đưa các tập tin cần cập nhật vào vùng chuẩn bị commit.
- `git commit`: Lưu lại nội dung thay đổi.
- `git push`: Đẩy mã nguồn lên GitHub.

### 3. Tạo Web Service trên Render

Truy cập trang web:

https://render.com/

Đăng nhập Render bằng tài khoản phù hợp và thực hiện các bước:

**Bước 1: Tạo dịch vụ mới**

- Chọn **New**.
- Chọn **Web Service**.
- Kết nối tài khoản GitHub.
- Chọn repository `VoKimTruc-109/Node-JS`.

**Bước 2: Cấu hình dịch vụ**

Nhập các thông tin:

| Thuộc tính | Giá trị |
|---|---|
| Name | `bt03-express-middleware` |
| Language | Node |
| Branch | `main` |
| Root Directory | `Bai04/Bt03` |
| Build Command | `npm install` |
| Start Command | `node app.js` |
| Instance Type | Free |

**Lưu ý:** Root Directory phải là `Bai04/Bt03` vì tập tin `app.js` và `package.json` của bài tập nằm trong thư mục này.

**Bước 3: Triển khai ứng dụng**

- Chọn gói Free.
- Nhấn **Deploy Web Service**.
- Chờ Render tải mã nguồn từ GitHub.
- Render tự động cài đặt các thư viện bằng lệnh `npm install`.
- Sau khi cài đặt hoàn tất, Render chạy ứng dụng bằng lệnh `node app.js`.

Ứng dụng cần sử dụng biến môi trường `process.env.PORT` để nhận cổng do Render cung cấp.

### 4. Kiểm tra ứng dụng sau khi triển khai

Sau khi Render thông báo triển khai thành công, truy cập đường dẫn ứng dụng được Render cấp.

**Đường link ứng dụng đã triển khai:**

`[CẬP NHẬT LINK RENDER CỦA BT03 SAU KHI DEPLOY THÀNH CÔNG]`

Tiến hành kiểm tra các chức năng trên ứng dụng trực tuyến:

| STT | Đường dẫn | Chức năng kiểm tra |
|---|---|---|
| 1 | `/` | Trang chủ |
| 2 | `/news` | Trang tin tức |
| 3 | `/admin` | Kiểm tra lỗi 403 |
| 4 | `/admin?code=123456` | Kiểm tra truy cập quản trị |
| 5 | `/stats` | Trang thống kê |
| 6 | `/abc` | Kiểm tra lỗi 404 |

**Hình ảnh minh chứng triển khai trên Render:**

- Ảnh 1: Giao diện cấu hình Web Service trên Render.
- Ảnh 2: Quá trình Build và Deploy thành công.
- Ảnh 3: Giao diện ứng dụng sau khi triển khai.
- Ảnh 4: Logs hiển thị các yêu cầu truy cập.

*Bổ sung ảnh chụp thực tế sau khi triển khai thành công.*

### 5. Kết quả triển khai

Sau khi triển khai thành công trên Render:
- Ứng dụng có thể truy cập thông qua đường dẫn Internet.
- Render lấy mã nguồn trực tiếp từ GitHub.
- Các thư viện được cài đặt tự động.
- Máy chủ Node.js được khởi chạy trên môi trường Free Host.
- Có thể kiểm tra các chức năng của ứng dụng thông qua trình duyệt.

**Kết luận phần II:** Hoàn thành triển khai ứng dụng Express Middleware lên nền tảng Render bằng gói Free sau khi xác nhận đường dẫn hoạt động.

---

## III. KẾT LUẬN

Qua bài thực hành, em đã:
- Hiểu cách xây dựng ứng dụng web bằng Node.js và Express Framework.
- Biết cách sử dụng Middleware để xử lý các yêu cầu HTTP.
- Thực hành ghi nhận thời gian, phương thức và đường dẫn truy cập.
- Xây dựng chức năng kiểm tra quyền truy cập trang quản trị.
- Biết cách xử lý lỗi HTTP 403 và HTTP 404.
- Biết cách quản lý mã nguồn bằng Git và GitHub.
- Thực hành triển khai ứng dụng Node.js lên Render bằng gói Free.

**Bài tập Bt03 – Express Middleware hoàn thành phần thực hành trên localhost. Phần triển khai trực tuyến được xác nhận sau khi ứng dụng Render hoạt động thành công.**
