const express = require('express');
const app = express();

const products = require('./data/products');

// Cấu hình EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/products');
});

// 1. Hiển thị danh sách sản phẩm
app.get('/products', (req, res) => {
    res.render('products', {
        products: products
    });
});

// 2. Xem chi tiết sản phẩm
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).render('error', {
            message: 'Không tìm thấy sản phẩm!'
        });
    }

    res.render('detail', {
        product: product
    });
});

// 3. Tìm kiếm sản phẩm theo tên
app.get('/search', (req, res) => {
    const name = req.query.name || '';

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );

    res.render('search', {
        products: result,
        keyword: name
    });
});

// 4. Lọc sản phẩm theo giá
app.get('/filter', (req, res) => {
    const maxPrice = Number(req.query.maxPrice);

    if (req.query.maxPrice === undefined ||
        req.query.maxPrice.trim() === '' ||
        !Number.isFinite(maxPrice) ||
        maxPrice < 0) {
        return res.status(400).render('error', {
            message: 'Vui lòng nhập mức giá hợp lệ!'
        });
    }

    const result = products.filter(p => p.price <= maxPrice);

    res.render('search', {
        products: result,
        keyword: `Giá tối đa: ${maxPrice.toLocaleString('vi-VN')} VNĐ`
    });
});

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).render('error', {
        message: 'Trang bạn yêu cầu không tồn tại!'
    });
});

// Khởi chạy server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server đang chạy tại cổng ${PORT}`);
});