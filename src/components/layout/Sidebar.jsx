import { useState } from 'react';
import PropTypes from 'prop-types';

const Sidebar = ({ currentRoute = 'dashboard', onNavigate = () => {} }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { key: 'dashboard', path: 'dashboard', icon: '📊', label: 'Dashboard' },
    { key: 'books', path: 'books', icon: '📚', label: 'Books' }
  ];

  return (
    <aside className={`bg-linear-to-b h-full from-gray-50 to-white border-r border-gray-200 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-6 border-b border-gray-200">
        <div className={`flex items-center space-x-3 ${isCollapsed ? 'justify-center space-x-0' : ''}`}>
          {!isCollapsed && (
            <h2 className="text-xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">BookShelf</h2>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors ml-auto"
          >
            <svg className={`w-5 h-5 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
      </div>

      <nav className="mt-8 px-3 space-y-2">
        {menuItems.map((item) => {
          const isActive = currentRoute === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`group flex items-center w-full text-left p-3 rounded-xl transition-all duration-200 ${
                isActive ? 'bg-linear-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <span className={`mr-4 text-xl shrink-0 ${isCollapsed ? 'mx-auto' : ''}`}>{item.icon}</span>
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;

Sidebar.propTypes = {
  currentRoute: PropTypes.string,
  onNavigate: PropTypes.func
};

Sidebar.defaultProps = {
  currentRoute: 'dashboard',
  onNavigate: () => {}
};