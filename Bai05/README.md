# XÂY DỰNG HỆ THỐNG API QUẢN LÝ CÔNG VIỆC

## 1. Giới thiệu đề tài

Xây dựng hệ thống REST API quản lý các công việc hằng ngày bằng Node.js, Express.js và MongoDB.

Mỗi công việc bao gồm các thông tin:
- Tiêu đề công việc (`title`).
- Mô tả công việc (`description`).
- Thời hạn hoàn thành (`deadline`).
- Mức độ ưu tiên (`priority`): `low`, `medium`, `high`.
- Trạng thái công việc (`status`): `pending`, `in_progress`, `completed`.

### Các chức năng chính

| Phương thức | API | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks?status=completed` | Lọc theo trạng thái |
| GET | `/api/tasks?priority=high` | Lọc theo mức độ ưu tiên |

## 2. Công nghệ sử dụng

- Node.js: Môi trường chạy JavaScript.
- Express.js: Xây dựng REST API.
- MongoDB: Hệ quản trị cơ sở dữ liệu NoSQL.
- Mongoose: Kết nối và thao tác với MongoDB.
- dotenv: Quản lý biến môi trường.
- Postman: Kiểm thử các API.
- MongoDB Atlas: Lưu trữ cơ sở dữ liệu trực tuyến.
- Render: Triển khai ứng dụng miễn phí.

## 3. Cấu trúc thư mục dự án

```text
QuanlyCV/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── images/
│   └── Các hình ảnh minh họa
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## PHẦN I. CHẠY CHƯƠNG TRÌNH TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 4. Chuẩn bị môi trường

Cài đặt:
- Node.js và npm.
- MongoDB Server chạy trên máy tính.
- Postman để kiểm thử API.

Kiểm tra phiên bản Node.js và npm:

```powershell
node -v
npm -v
```

## 5. Các bước thực hiện

### Bước 1. Di chuyển vào thư mục dự án

```powershell
cd "C:\CD-CNTT18A\Bài 5\QuanlyCV"
```

### Bước 2. Cài đặt các thư viện cần thiết

```powershell
npm install
```

### Bước 3. Cấu hình kết nối MongoDB

Tạo tập tin `.env` tại thư mục gốc:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/QuanlyCV
```

Trong đó:
- `PORT=3000`: Cổng chạy ứng dụng.
- `MONGODB_URI`: Chuỗi kết nối đến MongoDB cục bộ.
- `QuanlyCV`: Tên cơ sở dữ liệu.

### Bước 4. Khởi chạy chương trình

```powershell
npm start
```

Hoặc:

```powershell
node app.js
```

**Kết quả chạy chương trình:**

- Lệnh chạy chương trình

![Lệnh chạy chương trình](QuanlyCV/images/Lenh-chay-chuong-trinh.png)

- Server chạy trên localhost

![Server chạy trên localhost](QuanlyCV/images/server-chay-tren-localhost.png)

### Bước 5. Kiểm tra cơ sở dữ liệu MongoDB

Cơ sở dữ liệu sử dụng tên `QuanlyCV`, collection lưu trữ công việc là `tasks`.

![MongoDB](QuanlyCV/images/MongoDB.png)

## 6. Kiểm thử API trên localhost bằng Postman

Địa chỉ API gốc:

```text
http://localhost:3000/api/tasks
```

### 6.1. Kiểm thử GET – Lấy danh sách công việc

- Phương thức: GET
- URL: `http://localhost:3000/api/tasks`
- Kết quả mong đợi: HTTP 200 OK.

![GET lấy danh sách công việc](QuanlyCV/images/TT200-lay-dsach-cv.png)

### 6.2. Kiểm thử POST – Thêm công việc

- Phương thức: POST
- URL: `http://localhost:3000/api/tasks`
- Body: Chọn raw → JSON.

Dữ liệu kiểm thử:

```json
{
  "title": "Hoàn thành bài tập API",
  "description": "Xây dựng hệ thống quản lý công việc",
  "deadline": "2026-12-20",
  "priority": "high",
  "status": "pending"
}
```

- Kết quả mong đợi: HTTP 201 Created.

![POST thêm công việc](QuanlyCV/images/TT201-them-cv.png)

### 6.3. Kiểm thử GET – Xem chi tiết công việc

- Phương thức: GET
- URL: `http://localhost:3000/api/tasks/:id`
- Kết quả mong đợi: HTTP 200 OK.

![GET xem chi tiết công việc](QuanlyCV/images/TT200-xem-chi-tiet-cv.png)

### 6.4. Kiểm thử PUT – Cập nhật công việc

- Phương thức: PUT
- URL: `http://localhost:3000/api/tasks/:id`
- Kết quả mong đợi: HTTP 200 OK.

![PUT cập nhật công việc](QuanlyCV/images/TT200-cap-nhat-cv.png)

### 6.5. Kiểm thử DELETE – Xóa công việc

- Phương thức: DELETE
- URL: `http://localhost:3000/api/tasks/:id`
- Kết quả mong đợi: HTTP 200 OK.

![DELETE xóa công việc](QuanlyCV/images/TT200-xoa-cv.png)

### 6.6. Kiểm thử lọc công việc

**Lọc theo trạng thái:**

```text
GET /api/tasks?status=completed
```

![Lọc công việc theo trạng thái](QuanlyCV/images/TT200-loc-cv-DHT.png)

**Lọc theo mức độ ưu tiên:**

```text
GET /api/tasks?priority=high
```

![Lọc công việc theo mức độ ưu tiên](QuanlyCV/images/TT200-loc-cv-UTC.png)

## 7. Kiểm thử các trường hợp lỗi

### 7.1. Lỗi HTTP 400 – Bad Request

Kiểm tra các trường hợp:
- ID công việc không hợp lệ.
- Mức độ ưu tiên không hợp lệ.
- Thiếu thông tin bắt buộc.

**Hình ảnh**

- ID công việc không hợp lệ.

![Lỗi 400 ID không hợp lệ](QuanlyCV/images/TT400-id-cv-KHL.png)

- Mức độ ưu tiên không hợp lệ.

![Lỗi 400 mức độ ưu tiên không hợp lệ](QuanlyCV/images/TT400-muc-do-uu-tien-KHL.png)

- Thiếu thông tin bắt buộc.

![Lỗi 400 thiếu thông tin công việc](QuanlyCV/images/TT400-thieu-tt-cv.png)

### 7.2. Lỗi HTTP 404 – Not Found

Kiểm tra trường hợp không tìm thấy công việc:
- Xem chi tiết công việc không tồn tại.
- Cập nhật công việc không tồn tại.
- Xóa công việc không tồn tại.

**Hình ảnh**

- Xem chi tiết công việc không tồn tại.

![Lỗi 404 không tìm thấy công việc](QuanlyCV/images/TT404-khong-tim-thay-cv.png)

- Cập nhật công việc không tồn tại.

![Lỗi 404 khi cập nhật](QuanlyCV/images/TT404-khong-tim-thay-cv-can-cap-nhat.png)

- Xóa công việc không tồn tại.

![Lỗi 404 khi xóa](QuanlyCV/images/TT404-khong-tim-thay-cv-can-xoa.png)

### 7.3. Lỗi HTTP 500 – Internal Server Error

Giả lập lỗi máy chủ trong các hàm xử lý để kiểm tra khả năng bắt và trả về lỗi của API.

- Lỗi 500 máy chủ giả lập

![Lỗi 500 máy chủ giả lập](QuanlyCV/images/TT500-loi-may-chu-gia-lap.png)

- Lỗi 500 trong createTask

![Lỗi 500 trong createTask](QuanlyCV/images/TT500-loi-gia-lap-trong-ham-createTask.png)

- Lỗi 500 trong getTaskById

![Lỗi 500 trong getTaskById](QuanlyCV/images/TT500-loi-gia-lap-trong-ham-getTaskById.png)

- Lỗi 500 trong updateTask

![Lỗi 500 trong updateTask](QuanlyCV/images/TT500-loi-gia-lap-trong-ham-updateTask.png)

- Lỗi 500 trong deleteTask

![Lỗi 500 trong deleteTask](QuanlyCV/images/TT500-loi-gia-lap-trong-ham-deleteTask.png)

Sau khi kiểm thử, loại bỏ các đoạn mã giả lập lỗi và khôi phục chương trình hoạt động bình thường.

## PHẦN II. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST

## 8. Tạo cơ sở dữ liệu MongoDB Atlas

- Tạo tài khoản MongoDB Atlas.
- Tạo Project có tên `QuanlyCV`.
- Tạo Cluster `QuanlyCV` với gói miễn phí M0.
- Tạo Database User để ứng dụng có quyền truy cập cơ sở dữ liệu.
- Cấu hình Network Access cho phép Render kết nối đến MongoDB Atlas.
- Lấy chuỗi kết nối MongoDB để cấu hình trên Render.

Cơ sở dữ liệu trực tuyến sử dụng tên `QuanlyCV`, collection `tasks`.

## 9. Đưa mã nguồn lên GitHub

Repository:

https://github.com/VoKimTruc-109/Node-JS

Thư mục dự án:

```text
Bai05/QuanlyCV
```

Không đưa các tập tin `.env`, `node_modules` và thông tin mật khẩu lên GitHub.

## 10. Triển khai ứng dụng trên Render

Thực hiện các bước:

1. Đăng nhập Render bằng tài khoản GitHub.
2. Chọn New → Web Service.
3. Kết nối repository `VoKimTruc-109/Node-JS`.
4. Chọn branch `main`.
5. Cấu hình Root Directory:

```text
Bai05/QuanlyCV
```

6. Cấu hình Build Command:

```text
npm install
```

7. Cấu hình Start Command:

```text
node app.js
```

8. Chọn gói dịch vụ Free.
9. Thêm các biến môi trường:

| Key | Value |
|---|---|
| `MONGODB_URI` | Chuỗi kết nối MongoDB Atlas |
| `NODE_ENV` | `production` |

10. Nhấn Deploy web service và chờ Render hoàn tất triển khai.

### Kết quả triển khai

- Tạo Render thành công

![Tạo Render thành công](QuanlyCV/images/Tao-Render-thanh-cong.png)

- Server chạy trên Render

![Server chạy trên Render](QuanlyCV/images/server-chay-tren-Render.png)

## 11. Đường link ứng dụng đã triển khai

**Địa chỉ ứng dụng:**

https://quanlycv-6tg7.onrender.com

**Đường dẫn API:**

| Phương thức | Đường dẫn |
|---|---|
| GET | https://quanlycv-6tg7.onrender.com/api/tasks |
| GET | https://quanlycv-6tg7.onrender.com/api/tasks/:id |
| POST | https://quanlycv-6tg7.onrender.com/api/tasks |
| PUT | https://quanlycv-6tg7.onrender.com/api/tasks/:id |
| DELETE | https://quanlycv-6tg7.onrender.com/api/tasks/:id |
| GET | https://quanlycv-6tg7.onrender.com/api/tasks?status=completed |
| GET | https://quanlycv-6tg7.onrender.com/api/tasks?priority=high |

## 12. Kiểm thử API sau khi triển khai trên Render

### 12.1. Kiểm tra GET – Lấy danh sách công việc

![GET lấy danh sách trên Render](QuanlyCV/images/200-Lay-dsach-lam-viec-tren-Render.png)

### 12.2. Kiểm tra POST – Thêm công việc

![POST thêm công việc trên Render](QuanlyCV/images/201-Themcv-tren-Render.png)

### 12.3. Kiểm tra GET – Xem chi tiết công việc

![GET chi tiết công việc trên Render](QuanlyCV/images/200-Chi-tiet-lam-viec-tren-Render.png)

### 12.4. Kiểm tra PUT – Cập nhật công việc

![PUT cập nhật công việc trên Render](QuanlyCV/images/200-Cap-nhat-cv-tren-Render.png)

### 12.5. Kiểm tra DELETE – Xóa công việc

![DELETE xóa công việc trên Render](QuanlyCV/images/200-Xoa-cv-tren-Render.png)

### 12.6. Kiểm tra danh sách sau khi xóa

![GET kiểm tra danh sách sau khi xóa trên Render](QuanlyCV/images/200-Ktra-dsach-sau-khi-xoa-tren-Render.png)

Kết quả kiểm thử thực tế:
- API GET trả về danh sách công việc thành công.
- API POST thêm công việc thành công với HTTP 201.
- API GET chi tiết trả về thông tin công việc với HTTP 200.
- API PUT cập nhật công việc thành công với HTTP 200.
- API DELETE xóa công việc thành công với HTTP 200.
- Sau khi xóa, API GET trả về `count: 0` và `data: []`.

## 13. Kết luận

Đã xây dựng và triển khai thành công hệ thống REST API quản lý công việc hằng ngày bằng Node.js, Express.js và MongoDB.

Các chức năng thêm, xem danh sách, xem chi tiết, cập nhật, xóa và lọc công việc đã được kiểm thử trên máy cá nhân và trên môi trường Render.

Ứng dụng đã kết nối thành công với MongoDB Atlas và có thể truy cập thông qua đường link triển khai.

**Link ứng dụng:** https://quanlycv-6tg7.onrender.com

**Link GitHub:** https://github.com/VoKimTruc-109/Node-JS

