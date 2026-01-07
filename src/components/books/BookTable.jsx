import BookRow from './BookRow';
import PropTypes from 'prop-types';

const BookTable = ({ books = [], onEditBook, onDeleteBook, onStatusChange }) => {
  if (!Array.isArray(books) || books.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
          <span className="text-3xl">📚</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No books found</h3>
        <p className="text-gray-500 mb-6">Try adding a book to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {books.map((book) => (
        <BookRow
          key={book.id}
          book={book}
          onEdit={onEditBook}
          onDelete={onDeleteBook}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default BookTable;

BookTable.propTypes = {
  books: PropTypes.arrayOf(PropTypes.object),
  onEditBook: PropTypes.func,
  onDeleteBook: PropTypes.func,
  onStatusChange: PropTypes.func
};

BookTable.defaultProps = {
  books: [],
  onEditBook: () => {},
  onDeleteBook: () => {},
  onStatusChange: () => {}
};