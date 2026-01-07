

const mockBooks = [
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0-7432-7356-5',
    category: 'Fiction',
    status: 'available',
    publishedYear: 1925,
    pages: 180,
    rating: 4.2,
    price: 12.99,
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0-06-112008-4',
    category: 'Fiction',
    status: 'borrowed',
    publishedYear: 1960,
    pages: 281,
    rating: 4.8,
    price: 9.99,
    createdAt: '2024-01-16T14:20:00Z'
  }
];

let books = [...mockBooks];
let nextId = 3;

export const bookService = {
  async getBooks(page = 1, limit = 10, search = '', category = '', status = '') {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
                            book.author.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = !category || book.category === category;
        const matchesStatus = !status || book.status === status;
        return matchesSearch && matchesCategory && matchesStatus;
      });

      const total = filteredBooks.length;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      
      return {
        books: filteredBooks.slice(startIndex, endIndex),
        total,
        totalPages: Math.ceil(total / limit),
        currentPage: page
      };
    } catch (error) {
      console.error('Error fetching books:', error);
      throw error;
    }
  },

  async getBookById(id) {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      return books.find(book => book.id === parseInt(id));
    } catch (error) {
      console.error('Error fetching book:', error);
      throw error;
    }
  },

  async createBook(bookData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      const newBook = {
        ...bookData,
        id: nextId++,
        createdAt: new Date().toISOString(),
        price: bookData.price !== undefined ? parseFloat(bookData.price) : undefined
      };
      books.unshift(newBook);
      return newBook;
    } catch (error) {
      console.error('Error creating book:', error);
      throw error;
    }
  },

  async updateBook(id, bookData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const index = books.findIndex(book => book.id === parseInt(id));
      if (index !== -1) {
        const updated = { ...books[index], ...bookData };
        if (bookData.price !== undefined) {
          updated.price = bookData.price !== undefined ? parseFloat(bookData.price) : updated.price;
        }
        books[index] = updated;
        return books[index];
      }
      throw new Error('Book not found');
    } catch (error) {
      console.error('Error updating book:', error);
      throw error;
    }
  },

  async deleteBook(id) {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const index = books.findIndex(book => book.id === parseInt(id));
      if (index !== -1) {
        books.splice(index, 1);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error deleting book:', error);
      throw error;
    }
  }
};