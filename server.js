// server.js
import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

let books = [
  { isbn: '123', title: 'Book One', author: 'Alice', review: 'Good book' },
  { isbn: '456', title: 'Book Two', author: 'Bob', review: 'Nice read' },
  { isbn: '9781449331818', title: 'Learning JavaScript', author: 'Eric Elliott', review: 'Excellent!' }
];

// Task 1: Get all books
app.get('/books', (req, res) => res.json(books));

// Task 2 & 11: Get book by ISBN
app.get('/isbn/:isbn', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

// Task 3 & 12: Get books by Author
app.get('/author/:author', (req, res) => {
  const authorBooks = books.filter(b => b.author === req.params.author);
  res.json(authorBooks);
});

// Task 4 & 13: Get books by Title
app.get('/title/:title', (req, res) => {
  const titleBooks = books.filter(b => b.title === req.params.title);
  res.json(titleBooks);
});

// Task 5: Get book review
app.get('/review/:isbn', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json({ isbn: book.isbn, review: book.review });
});

// Task 6: Register user
let users = [];
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password });
  res.json({ message: 'User registered', username });
});

// Task 7: Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const token = 'dummy-token-' + username;
  res.json({ token });
});

// Task 8: Add/modify review
app.put('/review/:isbn', (req, res) => {
  const { review } = req.body;
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  book.review = review;
  res.json({ message: 'Review added/modified', isbn: book.isbn, review: book.review });
});

// Task 9: Delete review
app.delete('/review/:isbn/:username', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  book.review = '';
  res.json({ message: 'Review deleted', isbn: book.isbn });
});

// Start server
app.listen(5000, () => console.log('Server running on port 5000'));
