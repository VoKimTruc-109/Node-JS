
const express = require("express");
const path = require("path");

const bookRoutes = require("./routes/bookRoutes");
const logger = require("./middlewares/logger");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// Cấu hình Pug
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Đọc dữ liệu từ biểu mẫu POST
app.use(express.urlencoded({ extended: true }));

// Cấu hình thư mục CSS, hình ảnh tĩnh
app.use(express.static(path.join(__dirname, "public")));

// Middleware ghi nhật ký
app.use(logger);

// Trang chủ chuyển đến danh sách sách
app.get("/", (req, res) => {
    res.redirect("/books");
});

// Định tuyến quản lý sách
app.use("/books", bookRoutes);

// Xử lý trang không tồn tại
app.use(notFound);  

// Xử lý lỗi
app.use(errorHandler);

// Khởi động máy chủ
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server đang chạy tại cổng ${PORT}`);
});
