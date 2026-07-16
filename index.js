const express = require('express');
const hbs = require('hbs');
const app = express();
const PORT = 3000;

// 1. Sozlamalar va Middleware
app.set('view engine', 'hbs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true })); // Formalardan keladigan ma'lumotlarni o'qish uchun
hbs.registerPartials(__dirname + '/views/partials'); // Partials ro'yxatdan o'tkazish

// 2. Vaqtincha ma'lumotlar bazasi (In-memory database)
let books = [
    { id: 1, title: "O'tkan kunlar", author: "Abdulla Qodiriy", year: 1925, available: true },
    { id: 2, title: "Dunyoning ishlari", author: "O'tkir Hoshimov", year: 1982, available: false },
    { id: 3, title: "Yulduzli tunlar", author: "Pirimqul Qodirov", year: 1979, available: true }
];

// 3. Shaxsiy Logger Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} so'rovi: ${req.url}`);
    next();
});

// 4. GET Routes (Sahifalarni ko'rsatish)
app.get('/', (req, res) => {
    res.render('index', { 
        title: "Kutubxona Bosh Sahifasi", 
        books: books 
    });
});

app.get('/add-book', (req, res) => {
    res.render('add-book', { title: "Yangi kitob qo'shish" });
});

// 5. POST Route (Yangi kitob qo'shish)
app.post('/books/add', (req, res) => {
    const { title, author, year } = req.body;
    
    if (title && author && year) {
        const newBook = {
            id: books.length + 1,
            title,
            author,
            year: parseInt(year),
            available: true
        };
        books.push(newBook);
        res.redirect('/'); // Bosh sahifaga qaytarish
    } else {
        res.send("Xatolik: Barcha maydonlarni to'ldiring!");
    }
});

// 6. Serverni ishga tushirish[cite: 4]
app.listen(PORT, () => {
    console.log(`E-Kutubxona serveri http://localhost:${PORT} manzilida faol...`);
});
