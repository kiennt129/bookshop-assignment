// index.js
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import * as api from './apiClient.js';

const argv = yargs(hideBin(process.argv)).command('help','show commands').argv;

async function runExample() {
  console.log('BASE_URL =', api.BASE_URL);
  // ví dụ chạy all books
  try {
    const all = await api.getAllBooks();
    console.log('All books:', JSON.stringify(all, null, 2));
  } catch (e) {
    console.error('Error getAllBooks:', e.message);
  }
}

const cmd = argv._[0];

(async () => {
  try {
    switch (cmd) {
      case 'task1':
        {
          const data = await api.getAllBooks();
          console.log(JSON.stringify(data, null, 2));
        }
        break;
      case 'task2':
        {
          const isbn = argv._[1];
          if (!isbn) return console.error('Usage: node index.js task2 <ISBN>');
          const data = await api.getBookByISBN(isbn);
          console.log(JSON.stringify(data, null, 2));
        }
        break;
      case 'task3':
        {
          const author = argv._[1];
          if (!author) return console.error('Usage: node index.js task3 "<Author Name>"');
          const data = await api.getBooksByAuthor(author);
          console.log(JSON.stringify(data, null, 2));
        }
        break;
      case 'task4':
        {
          const title = argv._[1];
          if (!title) return console.error('Usage: node index.js task4 "<Title>"');
          const data = await api.getBooksByTitle(title);
          console.log(JSON.stringify(data, null, 2));
        }
        break;
      case 'task5':
        {
          const isbn = argv._[1];
          if (!isbn) return console.error('Usage: node index.js task5 <ISBN>');
          const data = await api.getBookReview(isbn);
          console.log(JSON.stringify(data, null, 2));
        }
        break;
      case 'register':
        {
          const username = argv._[1], password = argv._[2];
          if (!username || !password) return console.error('Usage: node index.js register <username> <password>');
          const res = await api.registerUser(username, password);
          console.log(JSON.stringify(res, null, 2));
        }
        break;
      case 'login':
        {
          const username = argv._[1], password = argv._[2];
          if (!username || !password) return console.error('Usage: node index.js login <username> <password>');
          const res = await api.loginUser(username, password);
          console.log('Login response:', JSON.stringify(res, null, 2));
        }
        break;
      case 'addReview':
        {
          const isbn = argv._[1], review = argv._[2];
          if (!isbn || !review) return console.error('Usage: node index.js addReview <ISBN> "<review text>"');
          const res = await api.addOrModifyReview(isbn, review);
          console.log(JSON.stringify(res, null, 2));
        }
        break;
      case 'deleteReview':
        {
          const isbn = argv._[1];
          if (!isbn) return console.error('Usage: node index.js deleteReview <ISBN>');
          const res = await api.deleteReview(isbn);
          console.log(JSON.stringify(res, null, 2));
        }
        break;

      // Task 10: async callback
      case 'task10':
        {
          api.getAllBooksAsyncCallback((err, data) => {
            if (err) { console.error('Callback error:', err.message || err); process.exit(1); }
            console.log(JSON.stringify(data, null, 2));
          });
        }
        break;

      // Task 11: promises
      case 'task11':
        {
          const isbn = argv._[1];
          if (!isbn) return console.error('Usage: node index.js task11 <ISBN>');
          api.searchByISBN_Promises(isbn)
            .then(d => console.log(JSON.stringify(d, null, 2)))
            .catch(e => { console.error('Error:', e.message); process.exit(1); });
        }
        break;

      // Task 12: author (async)
      case 'task12':
        {
          const author = argv._[1];
          if (!author) return console.error('Usage: node index.js task12 "<Author>"');
          const d = await api.searchByAuthor(author);
          console.log(JSON.stringify(d, null, 2));
        }
        break;

      // Task 13: title (async)
      case 'task13':
        {
          const title = argv._[1];
          if (!title) return console.error('Usage: node index.js task13 "<Title>"');
          const d = await api.searchByTitle(title);
          console.log(JSON.stringify(d, null, 2));
        }
        break;

      default:
        console.log('Commands: task1 task2 task3 task4 task5 register login addReview deleteReview task10 task11 task12 task13');
    }
  } catch (e) {
    console.error('Unhandled error:', e.message || e);
  }
})();
