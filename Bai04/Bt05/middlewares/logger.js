
module.exports = (req, res, next) => {
    const time = new Date().toLocaleString("vi-VN");

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
};
