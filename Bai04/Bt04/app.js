
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sử dụng file CSS
app.use(express.static(path.join(__dirname, 'public')));

// Trang chủ
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Ứng dụng tính điểm trung bình'
    });
});

// Xử lý form tính điểm
app.post('/calculate', (req, res, next) => {
    try {
        const { fullName, regularScore, midtermScore, finalScore } = req.body;

        // Kiểm tra họ tên
        if (!fullName || !fullName.trim()) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm trung bình',
                error: 'Vui lòng nhập họ và tên.'
            });
        }

// Kiểm tra các trường điểm có được nhập đầy đủ không
const rawScores = [regularScore, midtermScore, finalScore];

if (rawScores.some(score =>
    typeof score !== 'string' || score.trim() === ''
)) {
    return res.status(400).render('index', {
        title: 'Ứng dụng tính điểm trung bình',
        error: 'Vui lòng nhập đầy đủ các điểm số.',
        fullName: fullName.trim()
    });
}

// Chuyển điểm sang số
const tx = Number(regularScore);
const gk = Number(midtermScore);
const ck = Number(finalScore);

        // Kiểm tra điểm hợp lệ
        const scores = [tx, gk, ck];

        if (
            scores.some(score => !Number.isFinite(score)) ||
            scores.some(score => score < 0 || score > 10)
        ) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm trung bình',
                error: 'Điểm phải là số từ 0 đến 10.',
                fullName: fullName.trim()
            });
        }

        // Tính điểm trung bình theo trọng số
        const average = tx * 0.2 + gk * 0.3 + ck * 0.5;
        const roundedAverage = Number(average.toFixed(2));

        // Xếp loại học lực
        let classification;

        if (average >= 8) {
            classification = 'Giỏi';
        } else if (average >= 6.5) {
            classification = 'Khá';
        } else if (average >= 5) {
            classification = 'Trung bình';
        } else if (average >= 3.5) {
            classification = 'Yếu';
        } else {
            classification = 'Kém';
        }

        res.render('result', {
            title: 'Kết quả học tập',
            fullName: fullName.trim(),
            tx,
            gk,
            ck,
            average: roundedAverage,
            classification
        });

    } catch (error) {
        next(error);
    }
});

// Middleware xử lý trang không tồn tại
app.use((req, res, next) => {
    res.status(404).render('result', {
        title: 'Không tìm thấy trang',
        error: 'Trang bạn truy cập không tồn tại.'
    });
});

// Middleware xử lý lỗi chung
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).render('result', {
        title: 'Lỗi hệ thống',
        error: 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.'
    });
});

// Khởi động máy chủ
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
