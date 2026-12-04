
const express = require('express');
const path = require('path');

const app = express();

// Cấu hình EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Mã truy cập quản trị giả lập
const ADMIN_CODE = '123456';

// Biến đếm số lượng yêu cầu
let requestCount = 0;

// Middleware 1: Ghi nhật ký và đếm yêu cầu
app.use((req, res, next) => {
    requestCount++;

    const time = new Date().toLocaleString('vi-VN');

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
});

// Middleware 2: Kiểm tra mã truy cập trang quản trị
function checkAdmin(req, res, next) {
    const code = req.query.code;

    if (code === ADMIN_CODE) {
        return next();
    }

    return res.status(403).render('error', {
        status: 403,
        message: 'Bạn không có quyền truy cập trang quản trị!'
    });
}

// Trang chủ
app.get('/', (req, res) => {
    res.status(200).render('index');
});

// Trang tin tức
app.get('/news', (req, res) => {
    res.status(200).render('news');
});

// Trang quản trị
app.get('/admin', checkAdmin, (req, res) => {
    res.status(200).render('admin');
});

// Trang thống kê
app.get('/stats', (req, res) => {
    res.status(200).render('stats', {
        count: requestCount
    });
});

// Xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).render('error', {
        status: 404,
        message: 'Trang bạn tìm kiếm không tồn tại!'
    });
});

// Khởi chạy server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server đang chạy tại cổng ${PORT}`);
});
