// apiClient.js
import axios from 'axios';

// Cấu hình base URL
export const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

// Token lưu sau login
let authToken = null;

// Tạo Axios client
const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

// Hàm tạo header Authorization nếu có token
function authHeader() {
  return authToken ? { Authorization: `Bearer ${authToken}` } : {};
}

// ---------- General users ----------

// Task 1: Get all books
export async function getAllBooks() {
  const res = await client.get('/books');
  return res.data;
}

// Task 2: Get book by ISBN
export async function getBookByISBN(isbn) {
  const res = await client.get(`/isbn/${encodeURIComponent(isbn)}`);
  return res.data;
}

// Task 3: Get all books by Author
export async function getBooksByAuthor(author) {
  const res = await client.get(`/author/${encodeURIComponent(author)}`);
  return res.data;
}

// Task 4: Get all books by Title
export async function getBooksByTitle(title) {
  const res = await client.get(`/title/${encodeURIComponent(title)}`);
  return res.data;
}

// Task 5: Get book review
export async function getBookReview(isbn) {
  const res = await client.get(`/review/${encodeURIComponent(isbn)}`);
  return res.data;
}

// ---------- Register & Login ----------

// Task 6: Register new user
export async function registerUser(username, password) {
  const res = await client.post('/register', { username, password });
  return res.data;
}

// Task 7: Login as registered user
export async function loginUser(username, password) {
  const res = await client.post('/login', { username, password });
  if (res.data && res.data.token) {
    authToken = res.data.token;
  }
  return res.data;
}

// ---------- Registered user actions ----------

// Task 8: Add or modify a book review
export async function addOrModifyReview(isbn, reviewText, username) {
  const res = await client.put(
    `/review/${encodeURIComponent(isbn)}`,
    { review: reviewText, username }, // username cần server biết để lưu review
    { headers: authHeader() }
  );
  return res.data;
}

// Task 9: Delete book review added by user
export async function deleteReview(isbn, username) {
  const res = await client.delete(`/review/${encodeURIComponent(isbn)}/${username}`, {
    headers: authHeader()
  });
  return res.data;
}

// ---------- Task 10..13: Different styles ----------

// Task 10: Get all books – async callback style
export function getAllBooksAsyncCallback(callback) {
  (async () => {
    try {
      const data = await getAllBooks();
      callback(null, data);
    } catch (err) {
      callback(err);
    }
  })();
}

// Task 11: Search by ISBN – Using Promises
export function searchByISBN_Promises(isbn) {
  return client.get(`/isbn/${encodeURIComponent(isbn)}`)
    .then(res => res.data);
}

// Task 12: Search by Author – Using async/await
export async function searchByAuthor(author) {
  return await getBooksByAuthor(author);
}

// Task 13: Search by Title – Using async/await
export async function searchByTitle(title) {
  return await getBooksByTitle(title);
}
