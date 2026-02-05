import { useState } from 'react'
import CategoryChart from '../components/CategoryChart'
import { 
  calculateExpensesByCategory, 
  calculateMonthlySpending, 
  formatCurrency,
  getMonthYear 
} from '../utils/helpers'
import { EXPENSE_CATEGORIES } from '../utils/constants'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'

function Analytics({ expenses }) {
  const [timeRange, setTimeRange] = useState('all')

  const categoryTotals = calculateExpensesByCategory(expenses)
  const monthlyData = calculateMonthlySpending(expenses)

  // Prepare monthly chart data
  const monthlyChartData = Object.entries(monthlyData)
    .sort()
    .map(([month, amount]) => ({
      month,
      amount: parseFloat(amount.toFixed(2))
    }))

  // Prepare category breakdown
  const categoryBreakdown = EXPENSE_CATEGORIES
    .map(cat => ({
      name: cat.name,
      amount: categoryTotals[cat.id] || 0,
      color: cat.color,
      icon: cat.icon
    }))
    .filter(cat => cat.amount > 0)
    .sort((a, b) => b.amount - a.amount)

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Analytics Dashboard</h1>

        {/* Time Range Filter */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setTimeRange('all')}
            className={`px-4 py-2 rounded-lg transition ${
              timeRange === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All Time
          </button>
          <button
            onClick={() => setTimeRange('month')}
            className={`px-4 py-2 rounded-lg transition ${
              timeRange === 'month'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            This Month
          </button>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 text-lg">No expenses to analyze</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Category Breakdown */}
          <CategoryChart expenses={expenses} />

          {/* Monthly Spending Trend */}
          {monthlyChartData.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Monthly Spending Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#4F46E5"
                    strokeWidth={2}
                    dot={{ fill: '#4F46E5', r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Spending"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Category Breakdown List */}
          {categoryBreakdown.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Category Breakdown</h2>
              <div className="space-y-4">
                {categoryBreakdown.map((category, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">{category.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-800">{category.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{formatCurrency(category.amount)}</p>
                      <p className="text-sm text-gray-500">
                        {((category.amount / Object.values(categoryTotals).reduce((a, b) => a + b, 0)) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Analytics
