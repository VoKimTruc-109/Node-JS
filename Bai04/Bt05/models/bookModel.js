
const books = [
    {
        id: 1,
        code: "S001",
        name: "Đắc Nhân Tâm",
        author: "Dale Carnegie",
        genre: "Kỹ năng sống",
        year: 2020,
        quantity: 15
    },
    {
        id: 2,
        code: "S002",
        name: "Nhà Giả Kim",
        author: "Paulo Coelho",
        genre: "Tiểu thuyết",
        year: 2019,
        quantity: 12
    },
    {
        id: 3,
        code: "S003",
        name: "Tuổi Trẻ Đáng Giá Bao Nhiêu",
        author: "Rosie Nguyễn",
        genre: "Kỹ năng sống",
        year: 2018,
        quantity: 20
    },
    {
        id: 4,
        code: "S004",
        name: "Mắt Biếc",
        author: "Nguyễn Nhật Ánh",
        genre: "Tiểu thuyết",
        year: 2017,
        quantity: 10
    },
    {
        id: 5,
        code: "S005",
        name: "Tôi Tài Giỏi, Bạn Cũng Thế",
        author: "Adam Khoo",
        genre: "Giáo dục",
        year: 2021,
        quantity: 8
    },
    {
        id: 6,
        code: "S006",
        name: "Lập Trình JavaScript Cơ Bản",
        author: "Nguyễn Văn A",
        genre: "Công nghệ",
        year: 2022,
        quantity: 18
    },
    {
        id: 7,
        code: "S007",
        name: "Cho Tôi Xin Một Vé Đi Tuổi Thơ",
        author: "Nguyễn Nhật Ánh",
        genre: "Văn học",
        year: 2019,
        quantity: 14
    },
    {
        id: 8,
        code: "S008",
        name: "Những Người Khốn Khổ",
        author: "Victor Hugo",
        genre: "Văn học",
        year: 2016,
        quantity: 6
    },
    {
        id: 9,
        code: "S009",
        name: "Clean Code",
        author: "Robert C. Martin",
        genre: "Công nghệ",
        year: 2023,
        quantity: 9
    },
    {
        id: 10,
        code: "S010",
        name: "Đi Tìm Lẽ Sống",
        author: "Viktor E. Frankl",
        genre: "Tâm lý",
        year: 2020,
        quantity: 11
    }
];

class BookModel {
    static getAll() {
        return books;
    }

    static getById(id) {
        return books.find(book => book.id === Number(id));
    }

    static search(keyword) {
        const key = keyword.toLowerCase().trim();

        return books.filter(book =>
            book.code.toLowerCase().includes(key) ||
            book.name.toLowerCase().includes(key) ||
            book.author.toLowerCase().includes(key) ||
            book.genre.toLowerCase().includes(key)
        );
    }

    static create(data) {
        const newBook = {
            id: books.length > 0
                ? Math.max(...books.map(book => book.id)) + 1
                : 1,
            ...data
        };

        books.push(newBook);
        return newBook;
    }

    static update(id, data) {
        const book = this.getById(id);

        if (!book) return null;

        Object.assign(book, data);
        return book;
    }

    static delete(id) {
        const index = books.findIndex(
            book => book.id === Number(id)
        );

        if (index === -1) return false;

        books.splice(index, 1);
        return true;
    }
}

module.exports = BookModel;
