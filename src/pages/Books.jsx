// src/pages/Books.jsx
import { useState, useMemo } from 'react';
import { PlusIcon, FunnelIcon } from '@heroicons/react/24/outline';
import BookTable from '../components/books/BookTable';
import BookForm from '../components/books/BookForm';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import useBooks from '../hooks/useBooks';
import { CATEGORIES } from '../utils/constants.js';

const Books = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const { books = [], addBook, updateBook, deleteBook } = useBooks();
  const [formLoading, setFormLoading] = useState(false);

  // local filter state (useBooks doesn't provide filters)
  const [filters, setLocalFilters] = useState({ search: '', category: '', status: '' });
  const setFilter = (partial) => setLocalFilters(prev => ({ ...prev, ...partial }));
  const loading = false;

  // apply filters locally
  const filteredBooks = useMemo(() => {
    return books.filter(b => {
      const matchesSearch = !filters.search || `${b.title} ${b.author}`.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = !filters.category || b.category === filters.category;
      const matchesStatus = !filters.status || b.status === filters.status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [books, filters]);

  // Count books by status for stats (from filtered set)
  const availableCount = filteredBooks.filter(b => b.status === 'available').length;
  const borrowedCount = filteredBooks.filter(b => b.status === 'borrowed').length;
  // compute average and subtotal only from books that have a valid price > 0
  const pricedValues = filteredBooks
    .map((b) => parseFloat(b.price))
    .filter((n) => !Number.isNaN(n) && n >= 0);

  const subtotalValue = pricedValues.length > 0 ? pricedValues.reduce((sum, v) => sum + v, 0) : 0;
  const avgPriceValue = pricedValues.length > 0 ? subtotalValue / pricedValues.length : null;

  const formatCurrency = (v) => new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(v);

  const handleEditBook = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCreateBook = async (bookData) => {
    setFormLoading(true);
    try {
      await addBook(bookData);
      setShowForm(false);
      setEditingBook(null);
    } catch (error) {
      console.error('Failed to create book:', error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateBook = async (bookData) => {
    setFormLoading(true);
    try {
      await updateBook({ ...editingBook, ...bookData });
      setShowForm(false);
      setEditingBook(null);
    } catch (error) {
      console.error('Failed to update book:', error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      try {
        await deleteBook(id);
      } catch (error) {
        console.error('Failed to delete book:', error);
        alert('Failed to delete book. Please try again.');
      }
    }
  };

  const handleStatusChange = (book) => {
    // Toggle status locally and open the form for quick edit
    const newStatus = book.status === 'available' ? 'borrowed' : 'available';
    setEditingBook({ ...book, status: newStatus });
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  const handleFormSuccess = () => {
    handleFormClose();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Books</h1>
          <p className="text-gray-600 mt-1">Manage your library book inventory</p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FunnelIcon className="w-5 h-5 mr-2" />
            Filters
          </Button>

          <Button
            size="lg"
            onClick={() => {
              setEditingBook(null);
              setShowForm(true);
            }}
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            Add Book
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <Card className="mb-8">
          <Card.Body>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Search by title or author..."
                value={filters.search || ''}
                onChange={(e) => setFilter({ search: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              <select
                value={filters.category || ''}
                onChange={(e) => setFilter({ category: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={filters.status || ''}
                onChange={(e) => setFilter({ status: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Status</option>
                <option value="available">Available</option>
                <option value="borrowed">Borrowed</option>
                <option value="reserved">Reserved</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <Card shadow="md" className="text-center py-6">
          <p className="text-sm font-medium text-gray-600">Total Books</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{books.length}</p>
        </Card>

        <Card shadow="md" className="text-center py-6">
          <p className="text-sm font-medium text-gray-600">Available</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{availableCount}</p>
        </Card>

        <Card shadow="md" className="text-center py-6">
          <p className="text-sm font-medium text-gray-600">Borrowed</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">{borrowedCount}</p>
        </Card>

        <Card shadow="md" className="text-center py-6">
          <p className="text-sm font-medium text-gray-600">Average Price</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{avgPriceValue !== null ? formatCurrency(avgPriceValue) : '—'}</p>
        </Card>

        <Card shadow="md" className="text-center py-6">
          <p className="text-sm font-medium text-gray-600">Subtotal Price</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{pricedValues.length > 0 ? formatCurrency(subtotalValue) : '—'}</p>
        </Card>
      </div>

      {/* Book List */}
      <Card shadow="lg">
        <Card.Header className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Book Inventory</h2>
          <span className="text-sm text-gray-500">
            {loading ? 'Loading...' : `${books.length} book${books.length !== 1 ? 's' : ''}`}
          </span>
        </Card.Header>

        <Card.Body className="pt-0">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-500">Loading books...</p>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-24 h-24 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No books found</p>
              <p className="text-gray-400 mt-2">Start by adding your first book!</p>
            </div>
          ) : (
            <BookTable
              books={filteredBooks}
              onEditBook={handleEditBook}
              onDeleteBook={handleDeleteBook}
              onStatusChange={handleStatusChange}
            />
          )}
        </Card.Body>
      </Card>

      {/* Add/Edit Book Modal */}
      {showForm && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={handleFormClose}
        >
          <div 
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <BookForm
              book={editingBook}
              onSubmit={editingBook ? handleUpdateBook : handleCreateBook}
              onCancel={handleFormClose}
              loading={formLoading}
              onSuccess={handleFormSuccess}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Books;