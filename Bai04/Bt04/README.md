# BÀI 4 - BT04: ỨNG DỤNG TÍNH ĐIỂM TRUNG BÌNH



## 1. Giới thiệu



Xây dựng ứng dụng tính điểm trung bình học tập bằng **Node.js, Express Framework và Pug Template Engine**.



Ứng dụng cho phép người dùng nhập họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ. Hệ thống tiếp nhận dữ liệu bằng phương thức POST, tính điểm trung bình theo trọng số và hiển thị kết quả xếp loại.



### Công nghệ sử dụng



- Node.js

- Express Framework

- Pug Template Engine

- HTML, CSS

- Render (Free Hosting)

- Git và GitHub



### Công thức tính điểm



Điểm trung bình được tính theo công thức:



```javascript

const average = tx * 0.2 + gk * 0.3 + ck * 0.5;

```



Trong đó:



- Điểm thường xuyên: 20%.

- Điểm giữa kỳ: 30%.

- Điểm cuối kỳ: 50%.



---



# PHẦN 1. THỰC HIỆN VÀ KIỂM TRA TRÊN MÁY CÁ NHÂN (LOCALHOST)



## 1.1. Cấu trúc thư mục dự án



```text

Bt04/

│

├── app.js

├── package.json

├── package-lock.json

│

├── public/

│   └── style.css

│

├── views/

│   ├── index.pug

│   └── result.pug

│

└── README.md

```



## 1.2. Các lệnh thực hiện



**Bước 1: Mở thư mục dự án bằng PowerShell**



```powershell

cd "D:\\vkt\\CD-CNTT18A\\Node-JS\\Bai04\\Bt04"

```



**Bước 2: Cài đặt các thư viện cần thiết**



```powershell

npm install

```



**Bước 3: Khởi chạy ứng dụng**



```powershell

npm start

```



Nếu sử dụng lệnh chạy trực tiếp:



```powershell

node app.js

```



**Bước 4: Truy cập ứng dụng trên trình duyệt**



http://localhost:3000



## 1.3. Kiểm tra giao diện nhập điểm



Người dùng nhập các thông tin:



- Họ và tên.

- Điểm thường xuyên.

- Điểm giữa kỳ.

- Điểm cuối kỳ.



Sau khi nhập đầy đủ thông tin, nhấn nút tính điểm để gửi dữ liệu đến máy chủ bằng phương thức POST.



![Giao diện nhập điểm](images/Nhap-diem.png)



## 1.4. Kiểm tra kết quả tính điểm



Thử nghiệm với dữ liệu:



| Nội dung | Điểm |

|---|---:|

| Điểm thường xuyên | 6 |

| Điểm giữa kỳ | 7 |

| Điểm cuối kỳ | 8 |



Kết quả tính toán:



```text

Điểm trung bình = 6 × 20% + 7 × 30% + 8 × 50%

&#x20;               = 7.3

```



Kết quả hiển thị:



- Họ tên: Theo thông tin đã nhập.

- Điểm trung bình: 7.3.

- Xếp loại: Khá.



![Kết quả tính điểm](images/KQ-DTB.png)



## 1.5. Kiểm tra dữ liệu đầu vào



Ứng dụng kiểm tra dữ liệu trước khi tính điểm:



- Không cho phép bỏ trống họ tên.

- Không cho phép bỏ trống các trường điểm.

- Điểm phải là số hợp lệ.

- Điểm phải nằm trong khoảng từ 0 đến 10.



Một số trường hợp kiểm tra:



**Trường hợp 1: Để trống họ tên**



![Kiểm tra dữ liệu trống](images/Kiem-tra-du-lieu-dau-vao.1.png)



**Trường hợp 2: Nhập điểm không hợp lệ, lớn hơn 10**



![Kiểm tra điểm không hợp lệ](images/Kiem-tra-du-lieu-dau-vao.2.png)



**Trường hợp 3: Nhập điểm không hợp lệ, nhỏ hơn 0**



![Kiểm tra điểm không hợp lệ](images/Kiem-tra-du-lieu-dau-vao.3.png)



**Trường hợp 4: Để trống thông tin điểm**



![Kiểm tra dữ liệu trống](images/Kiem-tra-du-lieu-dau-vao.4.png)



## 1.6. Xử lý lỗi bằng Middleware



Ứng dụng sử dụng Middleware để xử lý các trường hợp lỗi.



**Middleware 404:** Xử lý khi người dùng truy cập đường dẫn không tồn tại.



**Middleware 500:** Xử lý lỗi phát sinh trong quá trình xử lý trên máy chủ.



![Middleware xử lý lỗi 404 và 500](images/Middleware-xu-ly-loi.png)



**Kiểm tra lỗi 404**



Truy cập đường dẫn không tồn tại:  http://localhost:3000/abcxyz



Hệ thống hiển thị thông báo không tìm thấy trang.



![Kiểm tra lỗi 404](images/Trang-loi-404.png)



**Kiểm tra lỗi 500**



Sử dụng route kiểm tra lỗi tạm thời để kích hoạt Middleware 500. Sau khi kiểm tra thành công, route thử nghiệm đã được xóa khỏi ứng dụng.



![Kiểm tra lỗi 500](images/Trang-loi-500.png)



---



# PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOSTING (RENDER)



## 2.1. Đưa mã nguồn lên GitHub



Sử dụng Git để quản lý và đưa mã nguồn dự án lên GitHub.



Các lệnh thực hiện:



```powershell

git add .

git commit -m "Complete Bt04 Express grade calculator"

git push origin main

```



Repository GitHub:  https://github.com/VoKimTruc-109/Node-JS/tree/main/Bai04/Bt04



## 2.2. Tạo Web Service trên Render



Truy cập trang web:  https://render.com



Các bước triển khai:



1\. Đăng nhập Render bằng tài khoản GitHub.

2\. Chọn **New + → Web Service**.

3\. Kết nối repository `VoKimTruc-109/Node-JS`.

4\. Chọn nhánh triển khai `main`.

5\. Cấu hình thông tin dịch vụ như sau:



| Thuộc tính | Giá trị |

|---|---|

| Name | Bt04 |

| Language | Node |

| Branch | main |

| Root Directory | Bai04/Bt04 |

| Build Command | npm install |

| Start Command | node app.js |

| Instance Type | Free |



6\. Chọn gói Free và nhấn **Deploy Web Service**.

7\. Chờ Render cài đặt thư viện và khởi chạy ứng dụng.



## Triển khai Render thành công



![Render](images/tao-Render-thanh-cong.png)



## 2.3. Kiểm tra quá trình triển khai



Sau khi triển khai, kiểm tra Logs để xác nhận ứng dụng khởi chạy thành công.



Render hiển thị trạng thái dịch vụ hoạt động (**Live**) khi quá trình triển khai hoàn tất.



![Render Logs](images/Render-Logs.png)



## 2.4. Kiểm tra ứng dụng trên Render



**Đường link ứng dụng đã triển khai thành công:**



https://bt04-vpe7.onrender.com



Giao diện nhập điểm trên Render:



![Giao diện nhập điểm trên Render](images/Nhap-diem-tren-Render.png)



Kết quả tính điểm trên Render:



![Kết quả tính điểm trên Render](images/KQ-DTB-tren-Render.png)



## 2.5. Cập nhật ứng dụng thông qua GitHub



Để kiểm tra khả năng tự động triển khai, cập nhật nội dung trang kết quả với thông tin phiên bản:



```text

Phiên bản 1.1 - Cập nhật ứng dụng

```



Sau đó thực hiện:



```powershell

git add .

git commit -m "Update Bt04 result page version 1.1"

git push origin main

```



Render tự động nhận thay đổi từ GitHub và triển khai phiên bản mới.



![Render tự động triển khai phiên bản cập nhật](images/Render-Events.png)



Sau khi triển khai hoàn tất, truy cập lại ứng dụng để kiểm tra nội dung phiên bản mới.



---



# 3. KẾT LUẬN



Các chức năng đã thực hiện:



- Xây dựng giao diện nhập thông tin bằng Pug.

- Tiếp nhận dữ liệu bằng phương thức POST.

- Tính điểm trung bình theo trọng số 20%, 30%, 50%.

- Hiển thị điểm trung bình và xếp loại.

- Kiểm tra dữ liệu đầu vào.

- Xử lý lỗi 404 và 500 bằng Middleware.

- Đưa mã nguồn lên GitHub.

- Triển khai ứng dụng thành công trên Render với gói Free.

- Kiểm tra cập nhật ứng dụng tự động thông qua GitHub.





