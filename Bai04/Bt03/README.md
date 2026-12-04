# BÀI 4 – BT03: EXPRESS MIDDLEWARE

# PHẦN I. THỰC HIỆN CHƯƠNG TRÌNH TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1. Giới thiệu bài tập

Xây dựng ứng dụng web sử dụng Node.js và Express Framework để thực hành Express Middleware.

Các chức năng chính:
- Sử dụng Middleware toàn cục để ghi nhận thông tin các yêu cầu gửi đến máy chủ.
- Ghi nhận thời gian truy cập, phương thức HTTP và đường dẫn truy cập.
- Đếm tổng số lượt truy cập.
- Bảo vệ trang quản trị bằng mã truy cập.
- Hiển thị trang thống kê số lượt truy cập.
- Xử lý đường dẫn không tồn tại bằng trang thông báo lỗi 404.

## 2. Môi trường thực hiện

- Hệ điều hành: Windows.
- Ngôn ngữ: JavaScript.
- Môi trường chạy: Node.js.
- Framework: Express.
- Template Engine: EJS.
- Công cụ: Visual Studio Code, PowerShell và trình duyệt web.
- Địa chỉ chạy trên máy cá nhân: `http://localhost:3000`.

## 3. Cấu trúc thư mục chương trình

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
```

## 4. Các lệnh thực hiện trên máy cá nhân

### Bước 1: Mở thư mục bài tập

Mở PowerShell và di chuyển đến thư mục chứa mã nguồn:

```powershell
cd "D:\vkt\CD-CNTT18A\Bài 4\Bt03"
```

### Bước 2: Cài đặt các thư viện

Chạy lệnh:

```powershell
npm.cmd install
```

Lệnh này cài đặt các thư viện được khai báo trong tập tin `package.json`.

### Bước 3: Khởi chạy chương trình

Chạy lệnh:

```powershell
node app.js
```

Khi máy chủ khởi động thành công, Terminal hiển thị:

```text
Server đang chạy tại cổng 3000
```

### Bước 4: Truy cập chương trình

Mở trình duyệt và nhập địa chỉ:  http://localhost:3000

## 5. Kiểm tra các chức năng và kết quả

Sau khi khởi chạy máy chủ, tiến hành kiểm tra từng chức năng bằng trình duyệt.

### 5.1. Kiểm tra trang chủ

Địa chỉ:  http://localhost:3000/

Kết quả: Trang chủ hiển thị thành công.

![Kết quả trang chủ](images/Trang-chu.png)

### 5.2. Kiểm tra trang tin tức

Địa chỉ:  http://localhost:3000/news

Kết quả: Trang tin tức hiển thị thành công.

![Kết quả trang tin tức](images/Trang-tin-tuc.png)

### 5.3. Kiểm tra bảo vệ trang quản trị – lỗi 403

Địa chỉ:  http://localhost:3000/admin

Kết quả: Khi không cung cấp mã truy cập, hệ thống từ chối quyền truy cập và trả về HTTP 403.

![Kết quả lỗi 403](images/Admin-bao-loi-403.png)

### 5.4. Kiểm tra trang quản trị – truy cập thành công

Địa chỉ:  http://localhost:3000/admin?code=123456

Kết quả: Khi nhập đúng mã truy cập `123456`, hệ thống cho phép truy cập trang quản trị.

![Kết quả truy cập Admin thành công](images/Admin-truy-cap-thanh-cong.png)

### 5.5. Kiểm tra trang thống kê

Địa chỉ:  http://localhost:3000/stats

Kết quả: Trang thống kê hiển thị số lượt truy cập được ghi nhận bởi Middleware.

![Kết quả trang thống kê](images/Trang-thong-ke.png)

### 5.6. Kiểm tra đường dẫn không tồn tại – lỗi 404

Địa chỉ:  http://localhost:3000/abc

Kết quả: Khi truy cập đường dẫn không tồn tại, hệ thống hiển thị trang thông báo lỗi HTTP 404.

![Kết quả lỗi 404](images/Trang-loi-404.png)

## 6. Kết quả cuối cùng trên máy cá nhân

Sau khi thực hiện các bước cài đặt, khởi chạy và kiểm tra, chương trình hoạt động thành công trên địa chỉ `http://localhost:3000`.

| STT | Chức năng kiểm tra | Kết quả |
|---|---|---|
| 1 | Trang chủ `/` | HTTP 200 – Thành công |
| 2 | Trang tin tức `/news` | HTTP 200 – Thành công |
| 3 | Trang quản trị `/admin` | HTTP 403 – Từ chối truy cập |
| 4 | Trang quản trị `/admin?code=123456` | HTTP 200 – Truy cập thành công |
| 5 | Trang thống kê `/stats` | HTTP 200 – Thành công |
| 6 | Đường dẫn `/abc` | HTTP 404 – Không tìm thấy |

**Kết luận phần I:** Hoàn thành việc xây dựng, chạy thử và kiểm tra các chức năng của ứng dụng Express Middleware trên máy tính cá nhân.

---

# PHẦN II. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST (RENDER)

## 1. Giới thiệu

Sử dụng nền tảng Render để triển khai ứng dụng Node.js lên Internet bằng gói dịch vụ Free.

Mã nguồn được lưu trữ trên GitHub. Render kết nối với repository để lấy mã nguồn, cài đặt thư viện và khởi chạy ứng dụng trực tuyến.

- Nền tảng triển khai: Render.
- Loại dịch vụ: Web Service.
- Gói sử dụng: Free.
- Repository GitHub: `VoKimTruc-109/Node-JS`.
- Nhánh mã nguồn: `main`.

## 2. Đưa mã nguồn lên GitHub

Repository:

https://github.com/VoKimTruc-109/Node-JS

Thư mục bài tập:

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

Các lệnh sử dụng để cập nhật mã nguồn lên GitHub:

```powershell
git add .gitignore Bai04/Bt03
git commit -m "Add Bai04 Bt03 Express Middleware"
git pull --rebase origin main
git push origin main
```

Ý nghĩa:
- `git add`: Đưa các tập tin thay đổi vào vùng chuẩn bị commit.
- `git commit`: Lưu lại phiên bản thay đổi của mã nguồn.
- `git pull --rebase`: Đồng bộ các thay đổi mới nhất từ GitHub.
- `git push`: Đẩy mã nguồn lên repository GitHub.

Kết quả: Mã nguồn Bt03 được cập nhật thành công lên nhánh `main` của repository.

## 3. Các bước triển khai trên Render

### Bước 1: Truy cập Render

Truy cập:

https://render.com/

Đăng nhập tài khoản Render và chọn chức năng tạo dịch vụ mới:

- Chọn **New**.
- Chọn **Web Service**.
- Kết nối tài khoản GitHub.
- Chọn repository `VoKimTruc-109/Node-JS`.

### Bước 2: Cấu hình Web Service

Thiết lập các thông tin sau:

| Thuộc tính | Giá trị cấu hình |
|---|---|
| Name | `Bt03` |
| Language | Node |
| Branch | `main` |
| Region | Virginia (US East) |
| Root Directory | `Bai04/Bt03` |
| Build Command | `npm install` |
| Start Command | `node app.js` |
| Instance Type | Free – $0/month |

**Giải thích cấu hình:**

- Root Directory `Bai04/Bt03`: Xác định thư mục chứa mã nguồn của bài tập.
- Build Command `npm install`: Cài đặt các thư viện cần thiết.
- Start Command `node app.js`: Khởi chạy máy chủ Node.js.
- Instance Type Free: Sử dụng gói miễn phí của Render.

### Bước 3: Tiến hành Deploy

Sau khi hoàn thành cấu hình:

1. Kiểm tra lại các thông tin đã nhập.
2. Chọn **Deploy Web Service**.
3. Chờ Render tải mã nguồn từ GitHub.
4. Render tự động thực hiện lệnh `npm install`.
5. Render khởi chạy ứng dụng bằng lệnh `node app.js`.
6. Kiểm tra trạng thái triển khai cho đến khi hiển thị **Deploy succeeded** và **Live**.

Ứng dụng sử dụng biến môi trường `process.env.PORT` để nhận cổng do Render cung cấp.

## 4. Kết quả triển khai trên Render

Sau khi triển khai, Render hiển thị các thông tin:

| Nội dung | Kết quả |
|---|---|
| Tên dịch vụ | Bt03 |
| Trạng thái | Deploy succeeded – Live |
| Build | Build successful |
| Lệnh khởi chạy | `node app.js` |
| Cổng máy chủ trong Logs | 10000 |
| Commit triển khai | `4d511e4` |
| Thời gian Deploy | 20 giây |
| Gói dịch vụ | Free |

## 5. Đường link ứng dụng đã triển khai thành công

**Đường dẫn ứng dụng trực tuyến:** https://bt03-f1y7.onrender.com

### Kiểm tra các chức năng trên ứng dụng trực tuyến

| STT | Đường dẫn | Chức năng |
|---|---|---|
| 1 | `/` | Trang chủ |
| 2 | `/news` | Trang tin tức |
| 3 | `/admin` | Kiểm tra lỗi 403 |
| 4 | `/admin?code=123456` | Kiểm tra truy cập trang quản trị |
| 5 | `/stats` | Trang thống kê |
| 6 | `/abc` | Kiểm tra lỗi 404 |

### Hình ảnh minh chứng triển khai trên Render

**1. Triển khai ứng dụng thành công trên Render**

![Triển khai Render thành công](images/tao-Render-thanh-cong.png)

**2. Trang chủ trên Render**

![Trang chủ trên Render](images/Trang-chu-tren-Render.png)

**3. Trang tin tức trên Render**

![Trang tin tức trên Render](images/Trang-tin-tuc-tren-Render.png)

**4. Admin trả về lỗi 403 trên Render**

![Admin lỗi 403 trên Render](images/Admin-loi-403-tren-Render.png)

**5. Admin truy cập thành công trên Render**

![Admin truy cập thành công trên Render](images/Admin-thanh-cong-tren-Render.png)

**6. Trang thống kê trên Render**

![Thống kê trên Render](images/Thong-ke-tren-Render.png)

**7. Trang lỗi 404 trên Render**

![Trang lỗi 404 trên Render](images/Trang-loi-404-tren-Render.png)

### 8. Quan sát Server Logs trên Render

Ảnh dưới đây ghi lại nhật ký hoạt động của máy chủ, bao gồm thời gian, phương thức HTTP và đường dẫn được truy cập.

![Server Logs trên Render](images/Logs-tren-Render.png)

Ảnh dưới đây ghi lại nhật ký hoạt động của máy chủ, bao gồm thời gian, phương thức HTTP và đường dẫn được truy cập.

![Server Logs trên Render](images/Logs-tren-Render.png)

