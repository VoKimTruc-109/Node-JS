
module.exports = (err, req, res, next) => {
    console.error("LỖI ỨNG DỤNG:", err.stack || err);

    res.status(err.status || 500).render("error", {
        title: "Đã xảy ra lỗi",
        message: err.status === 404
            ? "Không tìm thấy trang bạn yêu cầu!"
            : "Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau!"
    });
};
