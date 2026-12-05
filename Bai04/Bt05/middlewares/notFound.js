
module.exports = (req, res, next) => {
    const error = new Error("Không tìm thấy trang!");
    error.status = 404;
    next(error);
};
