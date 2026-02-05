import { Link } from 'react-router-dom'
import { Home, Plus, BarChart3, Target } from 'lucide-react'

function Navigation() {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">💰</span>
            </div>
            <span className="hidden sm:inline font-bold text-lg text-gray-800">ExpenseTracker</span>
          </Link>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link
              to="/"
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition"
            >
              <Home size={20} />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <Link
              to="/add"
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Add Expense</span>
            </Link>

            <Link
              to="/analytics"
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition"
            >
              <BarChart3 size={20} />
              <span className="hidden sm:inline">Analytics</span>
            </Link>

            <Link
              to="/budget"
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition"
            >
              <Target size={20} />
              <span className="hidden sm:inline">Budget</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
