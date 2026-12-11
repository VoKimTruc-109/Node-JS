
const Task = require('../models/Task');

// 1. Lấy danh sách công việc và lọc công việc
const getTasks = async (req, res) => {
  try {
    const { status, priority } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (priority) {
      filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi lấy danh sách công việc',
      error: error.message,
    });
  }
};

// 2. Xem chi tiết một công việc
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xem công việc',
      error: error.message,
    });
  }
};

// 3. Thêm công việc mới
const createTask = async (req, res) => {
  try {
    const { title, description, deadline, priority, status } = req.body;

    if (
      !title?.trim() ||
      !description?.trim() ||
      !deadline ||
      !priority
    ) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ tiêu đề, mô tả, thời hạn và mức độ ưu tiên',
      });
    }

    const task = await Task.create({
      title,
      description,
      deadline,
      priority,
      status,
    });

    return res.status(201).json({
      success: true,
      message: 'Thêm công việc thành công',
      data: task,
    });
  } catch (error) {
    if (
      error.name === 'ValidationError' ||
      error.name === 'CastError'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu công việc không hợp lệ',
        error: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi thêm công việc',
      error: error.message,
    });
  }
};


// 4. Cập nhật công việc
const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
        strict: 'throw',
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc cần cập nhật',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: task,
    });
  } catch (error) {
    if (
      error.name === 'CastError' ||
      error.name === 'ValidationError' ||
      error.name === 'StrictModeError'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu cập nhật không hợp lệ',
        error: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi cập nhật công việc',
      error: error.message,
    });
  }
};


// 5. Xóa công việc
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc cần xóa',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công',
      data: task,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xóa công việc',
      error: error.message,
    });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
