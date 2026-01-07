import React from 'react';
import PropTypes from 'prop-types';

class BookRowWithPublicClassField extends React.Component {
  static propTypes = {
    book: PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired,
      status: PropTypes.string,
      price: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    }).isRequired,

    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onStatusChange: PropTypes.func.isRequired,
  };

  render() {
    const { book, onEdit, onDelete, onStatusChange } = this.props;
    const formatCurrency = (v) => {
      const n = Number(v);
      if (Number.isNaN(n)) return '';
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n);
    };

    return (
      <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
        
        {/* Book Info */}
        <div className="flex flex-col min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {book.title}
          </h3>
          <p className="text-sm text-gray-500">
            {book.author}
          </p>
          {book.price !== undefined && book.price !== null && (
            <p className="text-sm text-gray-700 mt-1">Price: {formatCurrency(book.price)}</p>
          )}
          {book.status && (
            <span className="mt-1 inline-block w-fit px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700">
              {book.status}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(book)}
            className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Edit
          </button>

          <button
            onClick={() => onStatusChange(book)}
            className="px-3 py-1.5 text-sm rounded-lg border border-blue-300 text-blue-700 hover:bg-blue-50 transition"
          >
            Status
          </button>

          <button
            onClick={() => onDelete(book.id)}
            className="px-3 py-1.5 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    );
  }
}

export default BookRowWithPublicClassField;

BookRowWithPublicClassField.defaultProps = {
  onEdit: () => {},
  onDelete: () => {},
  onStatusChange: () => {}
};
