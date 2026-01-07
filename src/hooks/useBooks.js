import { useState, useEffect } from 'react';
import { bookService } from '../services/bookService';

export default function useBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await bookService.getBooks();
        // support both { books, total... } and array responses
        const list = Array.isArray(res) ? res : (res.books || []);
        if (mounted) setBooks(list);
      } catch (err) {
        console.error('Failed to load books:', err);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  async function addBook(data) {
    const created = await bookService.createBook(data);
    setBooks(prev => [created, ...prev]);
    return created;
  }

  async function updateBook(data) {
    // data should include `id`
    const id = data.id;
    const updated = await bookService.updateBook(id, data);
    setBooks(prev => prev.map(b => (b.id === updated.id ? updated : b)));
    return updated;
  }

  async function deleteBook(id) {
    await bookService.deleteBook(id);
    setBooks(prev => prev.filter(b => b.id !== id));
    return true;
  }

  return { books, addBook, updateBook, deleteBook };
}