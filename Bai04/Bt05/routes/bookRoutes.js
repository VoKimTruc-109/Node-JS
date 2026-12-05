
const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");

// Hiển thị danh sách và tìm kiếm sách
router.get("/", bookController.getAllBooks);

// Hiển thị form thêm sách
router.get("/new", bookController.showCreateForm);

// Xử lý thêm sách
router.post("/", bookController.createBook);

// Xem chi tiết sách
router.get("/:id", bookController.getBookDetail);

// Hiển thị form sửa sách
router.get("/:id/edit", bookController.showEditForm);

// Xử lý cập nhật sách
router.post("/:id/edit", bookController.updateBook);

// Xử lý xóa sách
router.post("/:id/delete", bookController.deleteBook);

module.exports = router;
