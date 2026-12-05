# BÀI TẬP 05 – XÂY DỰNG ỨNG DỤNG QUẢN LÝ SÁCH BẰNG EXPRESS



## 1. Giới thiệu



Xây dựng ứng dụng quản lý sách sử dụng Node.js và Express Framework. Ứng dụng cho phép người dùng thực hiện các thao tác quản lý sách, tìm kiếm, kiểm tra dữ liệu đầu vào và xử lý lỗi.



**Công nghệ sử dụng:**

- Node.js

- Express.js

- Pug Template Engine

- HTML, CSS

- JavaScript

- Git và GitHub

- Render (triển khai ứng dụng)



## 2. Các chức năng chính



- Hiển thị danh sách sách.

- Thêm sách mới.

- Xem thông tin chi tiết sách.

- Chỉnh sửa thông tin sách.

- Xóa sách và xác nhận trước khi xóa.

- Tìm kiếm sách theo mã, tên sách và tên tác giả.

- Kiểm tra và xác thực dữ liệu nhập.

- Ghi nhận các lượt truy cập bằng Logger Middleware.

- Xử lý lỗi 404 và 500.

- Cải tiến giao diện và chức năng tìm kiếm trên điện thoại.



## 3. Cấu trúc mã nguồn



Ứng dụng được tổ chức theo mô hình MVC kết hợp Middleware và Routes.



```text

Bt05/

│

├── controllers/

│   └── bookController.js

│

├── models/

│   └── bookModel.js

│

├── routes/

│   └── bookRoutes.js

│

├── middlewares/

│   ├── errorHandler.js

│   ├── logger.js

│   └── notFound.js

│

├── views/

│   ├── books/

│   │   ├── create.pug

│   │   ├── detail.pug

│   │   ├── edit.pug

│   │   └── index.pug

│   ├── layouts/

│   │   └── main.pug

│   └── error.pug

│

├── public/

│   └── css/

│       └── style.css

│

├── images/

│   ├── TN1/

│   ├── TN2/

│   └── TN3/

│

├── app.js

├── package.json

├── package-lock.json

└── README.md

```



## 4. PHẦN I – TRIỂN KHAI VÀ KIỂM THỬ TRÊN MÁY CÁ NHÂN (LOCALHOST)



### 4.1. Kiểm tra phiên bản Node.js và npm



Mở Terminal tại thư mục dự án và thực hiện:



```bash

node -v

npm -v

```



### 4.2. Cài đặt các thư viện



```bash

npm install

```



### 4.3. Khởi chạy ứng dụng



```bash

node app.js

```



Mở trình duyệt và truy cập:



http://localhost:3000/books



### 4.4. Kết quả chạy ứng dụng trên localhost



**Giao diện danh sách sách:**



![Giao diện danh sách sách](images/Giao-dien.png)



**Thêm sách mới:**



![Thêm sách](images/Them-sach.png)



**Kết quả sau khi thêm sách:**



![Sách đã được thêm](images/Sach-da-duoc-them.png)



**Xem chi tiết sách:**



![Chi tiết sách](images/Chi-tiet.png)



**Chỉnh sửa thông tin sách:**



![Chỉnh sửa sách](images/Chinh-sua.png)



**Kết quả sau khi cập nhật:**



![Sách được cập nhật](images/Sach-duoc-cap-nhat.png)



**Xác nhận xóa sách:**



![Xác nhận xóa](images/Xac-nhan-xoa.png)



**Kết quả sau khi xóa:**



![Đã xóa sách](images/Da-duoc-xoa.png)



### 4.5. Kiểm thử chức năng tìm kiếm



**Tìm kiếm theo mã sách:**



![Tìm kiếm theo mã](images/Tim-kiem-theo-ma.png)



**Tìm kiếm theo tên sách:**



![Tìm kiếm theo tên](images/Tim-kiem-theo-ten.png)



**Tìm kiếm theo tên tác giả:**



![Tìm kiếm theo tên tác giả](images/Tim-kiem-theo-ten-TG.png)



### 4.6. Kiểm thử Middleware và xử lý lỗi



**Ghi nhận các lượt truy cập:**



![Logger Middleware](images/Ghi-nhan-cac-luot-truy-cap.png)



**Kiểm tra lỗi 404:**



![Lỗi 404](images/Trang-loi-404.png)



**Kiểm tra lỗi 500:**



![Lỗi 500](images/Trang-loi-500.png)



## 5. KIỂM THỬ VỚI CÁC TRƯỜNG HỢP TN1, TN2, TN3



### 5.1. Trường hợp kiểm thử TN1



Thực hiện kiểm thử các chức năng quản lý sách và tìm kiếm, bao gồm:

- Hiển thị danh sách sách.

- Thêm sách.

- Chỉnh sửa thông tin sách.

- Xóa sách.

- Tìm kiếm sách.

- Kiểm tra thông báo lỗi khi nhập dữ liệu không hợp lệ.



**Danh sách sách:**



![Danh sách TN1](images/TN1/Danh-sach.jpg)



**Thêm sách:**



![Thêm sách TN1](images/TN1/Them-sach.jpg)



**Chỉnh sửa sách:**



![Chỉnh sửa TN1](images/TN1/Chinh-sua.jpg)



**Xóa sách:**



![Xóa sách TN1](images/TN1/Xoa.jpg)



**Kiểm thử tìm kiếm:**



![Tìm kiếm TN1](images/TN1/Tim-kiem.1.jpg)



![Tìm kiếm TN1 lần 2](images/TN1/Tim-kiem.2.jpg)



![Tìm kiếm TN1 lần 3](images/TN1/Tim-kiem.3.jpg)



![Tìm kiếm TN1 lần 4](images/TN1/Tim-kiem.4.jpg)



**Kiểm tra thông báo lỗi:**



![Báo lỗi TN1](images/TN1/Bao-loi.1.jpg)



![Báo lỗi TN1 lần 2](images/TN1/Bao-loi.2.jpg)



![Báo lỗi TN1 lần 3](images/TN1/Bao-loi.3.jpg)



### 5.2. Trường hợp kiểm thử TN2



Tiếp tục kiểm thử các chức năng thêm, xem chi tiết, chỉnh sửa, xóa, tìm kiếm và xác thực dữ liệu.



**Thêm sách:**



![Thêm sách TN2](images/TN2/Them-sach.jpg)



**Xem chi tiết:**



![Chi tiết TN2](images/TN2/Chi-tiet.jpg)



**Chỉnh sửa:**



![Chỉnh sửa TN2](images/TN2/Chinh-sua.jpg)



**Xóa sách:**



![Xóa sách TN2](images/TN2/Xoa.jpg)



**Tìm kiếm:**



![Tìm kiếm TN2](images/TN2/Tim-kiem.1.jpg)



![Tìm kiếm TN2 lần 2](images/TN2/Tim-kiem.2.jpg)



![Tìm kiếm TN2 lần 3](images/TN2/Tim-kiem.3.jpg)



![Tìm kiếm TN2 lần 4](images/TN2/Tim-kiem.4.jpg)



**Kiểm tra thông báo lỗi:**



![Báo lỗi TN2](images/TN2/Bao-loi.1.jpg)



![Báo lỗi TN2 lần 2](images/TN2/Bao-loi.2.jpg)



![Báo lỗi TN2 lần 3](images/TN2/Bao-loi.3.jpg)



### 5.3. Trường hợp kiểm thử TN3



Kiểm thử thêm sách, xem chi tiết, xóa sách, tìm kiếm và xử lý dữ liệu không hợp lệ.



**Thêm sách:**



![Thêm sách TN3](images/TN3/Them-sach.jpg)



**Xem chi tiết:**



![Chi tiết TN3](images/TN3/Chi-tiet.jpg)



**Xóa sách:**



![Xóa sách TN3](images/TN3/Xoa.jpg)



**Tìm kiếm:**



![Tìm kiếm TN3](images/TN3/Tim-kiem.1.jpg)



![Tìm kiếm TN3 lần 2](images/TN3/Tim-kiem.2.jpg)



![Tìm kiếm TN3 lần 3](images/TN3/Tim-kiem.3.jpg)



![Tìm kiếm TN3 lần 4](images/TN3/Tim-kiem.4.jpg)



**Kiểm tra thông báo lỗi:**



![Báo lỗi TN3](images/TN3/Bao-loi.1.jpg)



![Báo lỗi TN3 lần 2](images/TN3/Bao-loi.2.jpg)



![Báo lỗi TN3 lần 3](images/TN3/Bao-loi.3.jpg)



## 6. CẢI TIẾN GIAO DIỆN VÀ CHỨC NĂNG TÌM KIẾM TRÊN ĐIỆN THOẠI



### 6.1. Giao diện trước khi cải tiến



![Trước khi cải tiến 1](images/Truoc-khi-cai-tien.1.jpg)



![Trước khi cải tiến 2](images/Truoc-khi-cai-tien.2.jpg)



### 6.2. Giao diện sau khi cải tiến



![Sau khi cải tiến 1](images/Sau-khi-cai-tien.1.jpg)



![Sau khi cải tiến 2](images/Sau-khi-cai-tien.2.jpg)



### 6.3. Kết quả cải tiến



- Cải thiện cách hiển thị giao diện trên màn hình điện thoại.

- Bố trí nội dung và các thành phần giao diện phù hợp hơn với màn hình nhỏ.

- Cải thiện khu vực tìm kiếm để thuận tiện khi sử dụng trên điện thoại.

- Hỗ trợ hiển thị nội dung tìm kiếm rõ ràng hơn.



## 7. PHẦN II – TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST



### 7.1. Đưa mã nguồn lên GitHub



Thực hiện các lệnh Git tại thư mục gốc repository:



```bash

git add .

git commit -m "Hoan thanh bai tap 05"

git push origin main

```



Repository GitHub:



https://github.com/VoKimTruc-109/Node-JS



Thư mục bài tập Bt05:



https://github.com/VoKimTruc-109/Node-JS/tree/main/Bai04/Bt05



### 7.2. Cấu hình triển khai trên Render



Ứng dụng được triển khai bằng dịch vụ Render với gói Free.



| Thuộc tính | Giá trị |

|---|---|

| Service Name | Bt05 |

| Runtime | Node |

| Branch | main |

| Root Directory | Bai04/Bt05 |

| Build Command | npm install |

| Start Command | node app.js |

| Instance Type | Free |



### 7.3. Kết quả triển khai thành công



**Ảnh triển khai thành công trên Render:**



![Triển khai Render thành công](images/Trien-khai-tren-Render-thanh-cong.png)



**Danh sách sách trên Render:**



![Danh sách sách trên Render](images/danh-sach-tren-Render.png)



**Tìm kiếm theo mã sách trên Render:**



![Tìm kiếm theo mã trên Render](images/tim-kiem-theo-ma-tren-Render.png)



**Tìm kiếm theo tên sách trên Render:**



![Tìm kiếm theo tên sách trên Render](images/tim-kiem-ten-sach-tren-Render.png)



**Tìm kiếm theo tên tác giả trên Render:**



![Tìm kiếm theo tên tác giả trên Render](images/tim-kiem-ten-TG-tren-Render.png)



### 7.4. Đường link ứng dụng đã triển khai



- Trang quản lý sách: https://bt05-dckw.onrender.com/books

- Trang chủ ứng dụng: https://bt05-dckw.onrender.com



Ứng dụng đã được triển khai thành công trên Render và có thể truy cập thông qua đường link trên.



**Lưu ý:** Với gói Free, dịch vụ Render có thể tự động chuyển sang trạng thái ngủ khi không có hoạt động trong một khoảng thời gian. Lần truy cập tiếp theo có thể cần chờ dịch vụ khởi động lại.



## 8. KẾT LUẬN



Qua bài tập này, em đã thực hành xây dựng ứng dụng quản lý sách bằng Express Framework theo mô hình MVC.



Các nội dung đã thực hiện:

- Tổ chức mã nguồn theo mô hình MVC.

- Sử dụng Pug để xây dựng giao diện.

- Xây dựng các chức năng CRUD.

- Xử lý tìm kiếm và kiểm tra dữ liệu đầu vào.

- Sử dụng Middleware để ghi nhận lượt truy cập và xử lý lỗi.

- Kiểm thử ứng dụng với các trường hợp TN1, TN2 và TN3.

- Cải tiến giao diện và chức năng tìm kiếm trên điện thoại.

- Đưa mã nguồn lên GitHub và triển khai ứng dụng trên Render.



**Kết quả:** Hoàn thành ứng dụng quản lý sách và triển khai thành công trên môi trường hosting miễn phí Render.
















