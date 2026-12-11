
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    // Tiêu đề công việc
    title: {
      type: String,
      required: [true, 'Tiêu đề công việc không được để trống'],
      trim: true,
    },

    // Mô tả công việc
    description: {
      type: String,
      required: [true, 'Mô tả công việc không được để trống'],
      trim: true,
    },

    // Thời hạn hoàn thành
    deadline: {
      type: Date,
      required: [true, 'Thời hạn hoàn thành không được để trống'],
    },

    // Mức độ ưu tiên
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Mức độ ưu tiên phải là low, medium hoặc high',
      },
      required: [true, 'Mức độ ưu tiên không được để trống'],
    },

    // Trạng thái công việc
    status: {
      type: String,
      enum: {
        values: ['pending', 'in_progress', 'completed'],
        message: 'Trạng thái phải là pending, in_progress hoặc completed',
      },
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
