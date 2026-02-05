import { useState } from 'react'
import { EXPENSE_CATEGORIES } from '../utils/constants'
import { calculateExpensesByCategory, formatCurrency, filterExpensesByMonth, getMonthYear } from '../utils/helpers'
import { AlertCircle, CheckCircle, Zap } from 'lucide-react'

function Budget({ budget, expenses, onUpdateBudget }) {
  const [editingCategory, setEditingCategory] = useState(null)
  const [newLimit, setNewLimit] = useState('')

  const currentMonth = getMonthYear(new Date().toISOString().split('T')[0])
  const currentMonthExpenses = filterExpensesByMonth(expenses, currentMonth)
  const categoryTotals = calculateExpensesByCategory(currentMonthExpenses)

  const handleSetBudget = (categoryId, limit) => {
    if (limit && parseFloat(limit) > 0) {
      onUpdateBudget(categoryId, parseFloat(limit))
      setEditingCategory(null)
      setNewLimit('')
    } else {
      alert('Please enter a valid amount')
    }
  }

  const handleDelete = (categoryId) => {
    const { [categoryId]: _, ...rest } = budget
    const newBudget = { ...rest }
    Object.keys(newBudget).forEach(key => {
      if (!(key in budget)) delete newBudget[key]
    })
    onUpdateBudget(categoryId, undefined)
  }

  const budgetCategories = EXPENSE_CATEGORIES.filter(cat => budget[cat.id])

  const totalBudget = Object.values(budget).reduce((a, b) => a + (b || 0), 0)
  const totalSpent = Object.values(categoryTotals).reduce((a, b) => a + b, 0)
  const budgetPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Budget Management</h1>

      {/* Overall Budget Summary */}
      {budgetCategories.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500 mb-2">Total Budget</p>
            <p className="text-3xl font-bold text-gray-800">{formatCurrency(totalBudget)}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500 mb-2">Spent This Month</p>
            <p className="text-3xl font-bold text-indigo-600">{formatCurrency(totalSpent)}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500 mb-2">Remaining</p>
            <p className={`text-3xl font-bold ${totalSpent > totalBudget ? 'text-red-600' : 'text-green-600'}`}>
              {formatCurrency(Math.max(0, totalBudget - totalSpent))}
            </p>
          </div>
        </div>
      )}

      {/* Add Budget Section */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Add Budget for Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EXPENSE_CATEGORIES
            .filter(cat => !budget[cat.id])
            .map(category => (
              <button
                key={category.id}
                onClick={() => setEditingCategory(category.id)}
                className="p-4 border-2 border-dashed border-indigo-300 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition text-left"
              >
                <span className="text-2xl mr-2">{category.icon}</span>
                <span className="text-gray-700 font-medium">{category.name}</span>
              </button>
            ))}
        </div>
      </div>

      {/* Budget List */}
      {budgetCategories.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Your Budgets</h2>
          {budgetCategories.map(category => {
            const spent = categoryTotals[category.id] || 0
            const limit = budget[category.id]
            const percentage = (spent / limit) * 100
            const isOverBudget = spent > limit

            return (
              <div key={category.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl">{category.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-800">{category.name}</h3>
                      <p className="text-sm text-gray-500">
                        {formatCurrency(spent)} spent of {formatCurrency(limit)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {isOverBudget ? (
                      <AlertCircle className="text-red-500" />
                    ) : (
                      <CheckCircle className="text-green-500" />
                    )}
                    <button
                      onClick={() => {
                        setEditingCategory(category.id)
                        setNewLimit(String(limit))
                      }}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      isOverBudget ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                <p className={`text-sm mt-2 ${isOverBudget ? 'text-red-600' : 'text-gray-600'}`}>
                  {isOverBudget
                    ? `Over budget by ${formatCurrency(spent - limit)}`
                    : `${(100 - percentage).toFixed(1)}% remaining`}
                </p>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <Zap size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg mb-4">No budgets set yet</p>
          <p className="text-gray-400">Create a budget above to track your spending</p>
        </div>
      )}

      {/* Edit Budget Modal */}
      {editingCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Set Budget for {EXPENSE_CATEGORIES.find(c => c.id === editingCategory)?.name}
            </h3>
            <input
              type="number"
              value={newLimit}
              onChange={(e) => setNewLimit(e.target.value)}
              placeholder="Enter budget limit"
              step="0.01"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none mb-4"
              autoFocus
            />
            <div className="flex space-x-4">
              <button
                onClick={() => handleSetBudget(editingCategory, newLimit)}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setEditingCategory(null)
                  setNewLimit('')
                }}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Budget
