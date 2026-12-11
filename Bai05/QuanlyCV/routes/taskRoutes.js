const express = require('express');

const router = express.Router();

const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

// GET: Lấy danh sách công việc
// GET: Lọc công việc theo trạng thái hoặc mức độ ưu tiên
router.get('/', getTasks);

// GET: Xem chi tiết một công việc theo ID
router.get('/:id', getTaskById);

// POST: Thêm công việc mới
router.post('/', createTask);

// PUT: Cập nhật công việc theo ID
router.put('/:id', updateTask);

// DELETE: Xóa công việc theo ID
router.delete('/:id', deleteTask);

module.exports = router;