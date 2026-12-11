const express = require('express');
const dotenv = require('dotenv');

const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

// Đọc biến môi trường từ file .env
dotenv.config();

// Khởi tạo Express
const app = express();

// Middleware đọc dữ liệu JSON
app.use(express.json());

// Trang kiểm tra server
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Quản lý công việc đang hoạt động',
  });
});

// Khai báo routes quản lý công việc
app.use('/api/tasks', taskRoutes);

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy đường dẫn API',
  });
});

// Kết nối MongoDB rồi khởi chạy server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Không thể khởi chạy server:', error.message);
    process.exit(1);
  }
};

startServer();