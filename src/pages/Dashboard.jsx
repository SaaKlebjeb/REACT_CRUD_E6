
import Card from '../components/ui/Card'
import useBooks from '../hooks/useBooks'

export default function Dashboard() {
  const { books = [] } = useBooks()
  const totalBooks = books.length
  const availableBooks = books.filter(b => b.status === 'available').length

  return (
    <div
      style={{ padding: '1rem' }}
      className="min-h-screen bg-gray-50"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Dashboard
      </h2>

      <div
        style={{
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        }}
        className="w-full"
      >

        <Card>
          <Card.Header>
            <h3 className="text-lg font-medium">Project Overview</h3>
          </Card.Header>
          <Card.Body>
            <p className="text-sm text-gray-700 mb-3">
              This React CRUD project is a lightweight book-management demo built with reusable components.
              It demonstrates a simple client-side architecture: components, hooks, services, and utilities.
              Use the Books page to add, edit, and remove entries; the UI persists in the mock service.
            </p>
            <p className="text-sm text-gray-600">
              Key features: component-driven UI, a custom `useBooks` hook, a mock service layer,
              and basic client-side filtering and formatting (prices, subtotals, and stats).
            </p>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header>
            <h3 className="text-lg font-medium">Library Summary</h3>
          </Card.Header>
          <Card.Body>
            <p className="text-sm text-gray-700 mb-2">Quick metrics about your collection:</p>
            <ul className="text-sm text-gray-800 space-y-1">
              <li><strong>Total books:</strong> {totalBooks}</li>
              <li><strong>Available:</strong> {availableBooks}</li>
              <li><strong>Managed with:</strong> `useBooks` hook + `bookService` mock</li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">Tip: Add a few books on the Books page to see these metrics update.</p>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
