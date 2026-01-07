import { useState, useEffect } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { CATEGORIES, STATUSES } from "../../utils/constants";
import PropTypes from "prop-types";

const BookForm = ({
  book = null,
  onSubmit,
  onCancel,
  loading = false,
  title,
}) => {
  const titleText = title || (book ? "Edit Book" : "Add New Book");
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    status: "available",
    publishedYear: "",
    pages: "",
    rating: "",
    price: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setFormData(book);
    } else {
      setFormData({
        title: "",
        author: "",
        isbn: "",
        category: "",
        status: "available",
        publishedYear: "",
        pages: "",
        rating: "",
        price: "",
      });
    }
  }, [book]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.isbn.trim()) newErrors.isbn = "ISBN is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (
      !formData.publishedYear ||
      formData.publishedYear < 1000 ||
      formData.publishedYear > new Date().getFullYear()
    ) {
      newErrors.publishedYear = "Valid year is required";
    }
    if (!formData.pages || formData.pages <= 0)
      newErrors.pages = "Pages must be greater than 0";
    if (formData.rating && (formData.rating < 0 || formData.rating > 5)) {
      newErrors.rating = "Rating must be between 0 and 5";
    }
    if (formData.price && isNaN(parseFloat(formData.price))) {
      newErrors.price = 'Price must be a number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        ...formData,
        publishedYear: formData.publishedYear ? parseInt(formData.publishedYear) : undefined,
        pages: formData.pages ? parseInt(formData.pages) : undefined,
        rating: formData.rating ? parseFloat(formData.rating) : 0,
        price: formData.price ? parseFloat(formData.price) : undefined,
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <div className="px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">{titleText}</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              error={errors.title}
              placeholder="Enter book title"
            />
            <Input
              label="Author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              error={errors.author}
              placeholder="Enter author name"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="ISBN"
              name="isbn"
              value={formData.isbn}
              onChange={handleChange}
              error={errors.isbn}
              placeholder="978-0-123456-78-9"
            />
            <Input
              label="Published Year"
              name="publishedYear"
              type="number"
              value={formData.publishedYear}
              onChange={handleChange}
              error={errors.publishedYear}
              placeholder="2020"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent
    ${errors.category ? "border-red-500" : "border-gray-300"}
  `}>
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category}</p>
              )}
            </div>
            <Input
              label="Pages"
              name="pages"
              type="number"
              value={formData.pages}
              onChange={handleChange}
              error={errors.pages}
              placeholder="250"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                {STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
            <Input
              label="Rating (0-5)"
              name="rating"
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={formData.rating}
              onChange={handleChange}
              error={errors.rating}
              placeholder="4.5"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              error={errors.price}
              placeholder="12.99"
            />
          </div>

          <div className="flex space-x-3 pt-6">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="flex-1">
              {book ? "Update Book" : "Create Book"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onCancel}
              disabled={loading}
              className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
};

export default BookForm;

BookForm.propTypes = {
  book: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title: PropTypes.string,
    author: PropTypes.string,
    isbn: PropTypes.string,
    category: PropTypes.string,
    status: PropTypes.string,
    publishedYear: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    pages: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    rating: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  title: PropTypes.string,
};

BookForm.defaultProps = {
  book: null,
  onCancel: () => {},
  loading: false,
  title: undefined,
};
