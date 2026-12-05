
const BookModel = require("../models/bookModel");

// Hiển thị danh sách và tìm kiếm sách
exports.getAllBooks = (req, res) => {
    const keyword = req.query.q || "";

    const books = keyword
        ? BookModel.search(keyword)
        : BookModel.getAll();

    res.render("books/index", {
        title: "Quản lý sách",
        books,
        search: keyword
    });
};

// Xem chi tiết sách
exports.getBookDetail = (req, res) => {
    const book = BookModel.getById(req.params.id);

    if (!book) {
        return res.status(404).render("books/detail", {
            title: "Không tìm thấy sách",
            book: null
        });
    }

    res.render("books/detail", {
        title: "Chi tiết sách",
        book
    });
};

// Hiển thị form thêm sách
exports.showCreateForm = (req, res) => {
    res.render("books/create", {
        title: "Thêm sách mới",
        error: null,
        book: {}
    });
};

// Xử lý thêm sách
exports.createBook = (req, res) => {
    const { code, name, author, genre, year, quantity } = req.body;

    const currentYear = new Date().getFullYear();
    const publicationYear = Number(year);
    const bookQuantity = Number(quantity);

    if (!code || !name || !author || !genre || !year || quantity === "") {
        return res.status(400).render("books/create", {
            title: "Thêm sách mới",
            error: "Vui lòng nhập đầy đủ thông tin!",
            book: req.body
        });
    }

    if (BookModel.getAll().some(book =>
        book.code.toLowerCase() === code.trim().toLowerCase()
    )) {
        return res.status(400).render("books/create", {
            title: "Thêm sách mới",
            error: "Mã sách đã tồn tại!",
            book: req.body
        });
    }

    if (!Number.isInteger(publicationYear) ||
        publicationYear < 1 ||
        publicationYear > currentYear) {
        return res.status(400).render("books/create", {
            title: "Thêm sách mới",
            error: "Năm xuất bản không hợp lệ!",
            book: req.body
        });
    }

    if (!Number.isInteger(bookQuantity) || bookQuantity < 0) {
        return res.status(400).render("books/create", {
            title: "Thêm sách mới",
            error: "Số lượng phải là số nguyên không âm!",
            book: req.body
        });
    }

    BookModel.create({
        code: code.trim(),
        name: name.trim(),
        author: author.trim(),
        genre: genre.trim(),
        year: publicationYear,
        quantity: bookQuantity
    });

    res.redirect("/books");
};

// Hiển thị form sửa sách
exports.showEditForm = (req, res) => {
    const book = BookModel.getById(req.params.id);

    if (!book) {
        return res.status(404).send("Không tìm thấy sách!");
    }

    res.render("books/edit", {
        title: "Cập nhật sách",
        book,
        error: null
    });
};

// Xử lý cập nhật sách
exports.updateBook = (req, res) => {
    const book = BookModel.getById(req.params.id);

    if (!book) {
        return res.status(404).send("Không tìm thấy sách!");
    }

    const { code, name, author, genre, year, quantity } = req.body;

    const currentYear = new Date().getFullYear();
    const publicationYear = Number(year);
    const bookQuantity = Number(quantity);

    if (!code?.trim() || !name?.trim() ||
        !author?.trim() || !genre?.trim() ||
        !year || quantity === "") {
        return res.status(400).render("books/edit", {
            title: "Cập nhật sách",
            book: { ...book, ...req.body },
            error: "Vui lòng nhập đầy đủ thông tin!"
        });
    }

    if (BookModel.getAll().some(item =>
        item.id !== book.id &&
        item.code.toLowerCase() === code.trim().toLowerCase()
    )) {
        return res.status(400).render("books/edit", {
            title: "Cập nhật sách",
            book: { ...book, ...req.body },
            error: "Mã sách đã tồn tại!"
        });
    }

    if (!Number.isInteger(publicationYear) ||
        publicationYear < 1 ||
        publicationYear > currentYear) {
        return res.status(400).render("books/edit", {
            title: "Cập nhật sách",
            book: { ...book, ...req.body },
            error: "Năm xuất bản không hợp lệ!"
        });
    }

    if (!Number.isInteger(bookQuantity) || bookQuantity < 0) {
        return res.status(400).render("books/edit", {
            title: "Cập nhật sách",
            book: { ...book, ...req.body },
            error: "Số lượng phải là số nguyên không âm!"
        });
    }

    BookModel.update(req.params.id, {
        code: code.trim(),
        name: name.trim(),
        author: author.trim(),
        genre: genre.trim(),
        year: publicationYear,
        quantity: bookQuantity
    });

    res.redirect("/books");
};

// Xử lý xóa sách
exports.deleteBook = (req, res) => {
    const deleted = BookModel.delete(req.params.id);

    if (!deleted) {
        return res.status(404).send("Không tìm thấy sách!");
    }

    res.redirect("/books");
};
