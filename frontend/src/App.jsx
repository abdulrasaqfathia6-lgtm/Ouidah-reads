
import { useEffect, useState } from 'react';

const MEMBER_ID = 1;

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadBooks = () => {
    fetch('http://127.0.0.1:8000/api/books/')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load books');
        }
        return response.json();
      })
      .then(data => {
        setBooks(data.books);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load books. Please try again.');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const borrowBook = (bookId) => {
    setMessage('');

    fetch('http://127.0.0.1:8000/api/borrowings/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        member_id: MEMBER_ID,
        book_id: bookId
      })
    })
      .then(response => response.json().then(data => ({
        status: response.status,
        data
      })))
      .then(result => {
        setMessage(result.data.message);
        loadBooks();
      })
      .catch(() => {
        setMessage('Something went wrong. Please try again.');
      });
  };

  return (
    <div>
      <h1>Ouidah Reads Library</h1>
      <h2>Our Books</h2>

      {loading && <p>Loading books...</p>}

      {error && <p>{error}</p>}

      {message && <p>{message}</p>}

      {!loading && !error && books.length === 0 && (
        <p>No books available yet.</p>
      )}

      {books.map(book => (
        <div key={book.id}>
          <h3>{book.title}</h3>
          <p>Author: {book.author}</p>

          <p>
            Status: {book.available ? 'Available' : 'On loan'}
          </p>

          {book.available && (
            <button onClick={() => borrowBook(book.id)}>
              Borrow
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
