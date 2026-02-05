import { useState } from 'react'
import ExpenseItem from '../components/ExpenseItem'
import { calculateTotalExpenses, formatCurrency, getRecentExpenses } from '../utils/helpers'
import { TrendingUp, Zap } from 'lucide-react'

function Dashboard({ expenses, deleteExpense }) {
  const totalSpent = calculateTotalExpenses(expenses)
  const recentExpenses = getRecentExpenses(expenses, 10)
  const avgExpense = expenses.length > 0 ? totalSpent / expenses.length : 0

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Spent */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-2">Total Spent</p>
              <p className="text-3xl font-bold text-gray-800">{formatCurrency(totalSpent)}</p>
            </div>
            <div className="text-4xl opacity-20">💸</div>
          </div>
        </div>

        {/* Number of Expenses */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-2">Total Expenses</p>
              <p className="text-3xl font-bold text-gray-800">{expenses.length}</p>
            </div>
            <div className="text-4xl opacity-20">📊</div>
          </div>
        </div>

        {/* Average Expense */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-2">Average Expense</p>
              <p className="text-3xl font-bold text-gray-800">{formatCurrency(avgExpense)}</p>
            </div>
            <div className="text-4xl opacity-20">📈</div>
          </div>
        </div>
      </div>

      {/* Recent Expenses */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Recent Expenses</h2>
        </div>

        {recentExpenses.length > 0 ? (
          <div className="p-6 space-y-4">
            {recentExpenses.map(expense => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onDelete={deleteExpense}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-500 text-lg mb-4">No expenses yet</p>
            <a
              href="/add"
              className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Add Your First Expense
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
