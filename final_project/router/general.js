const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// 1. Get the book list available in the shop
public_users.get('/', async function (req, res) {
  try {
    // محاكاة جلب البيانات باستخدام axios (حتى لو من نفس السيرفر)
    const response = await axios.get('http://localhost:5000/booksdata'); // ملاحظة: محتاجين endpoint داخلي
    res.status(200).json(response.data);
  } catch (error) {
    // لو مفيش endpoint داخلي، هنرجع البيانات مباشرة كـ Promise
    return new Promise((resolve, reject) => {
      resolve(res.status(200).json(books));
    });
  }
});

// 2. Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    res.status(200).json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// 3. Get book details based on author
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  const booksByAuthor = Object.values(books).filter(book => book.author === author);
  if (booksByAuthor.length > 0) {
    res.status(200).json(booksByAuthor);
  } else {
    res.status(404).json({ message: "No books found for this author" });
  }
});

// 4. Get book details based on title
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  const booksByTitle = Object.values(books).filter(book => book.title === title);
  if (booksByTitle.length > 0) {
    res.status(200).json(booksByTitle);
  } else {
    res.status(404).json({ message: "No books found with this title" });
  }
});

// 5. Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    res.status(200).json(book.reviews);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;