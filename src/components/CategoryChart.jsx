import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { EXPENSE_CATEGORIES, getCategoryColor } from '../utils/constants'
import { calculateExpensesByCategory } from '../utils/helpers'

function CategoryChart({ expenses }) {
  const categoryTotals = calculateExpensesByCategory(expenses)

  const data = EXPENSE_CATEGORIES
    .filter(cat => categoryTotals[cat.id] && categoryTotals[cat.id] > 0)
    .map(cat => ({
      name: cat.name,
      value: categoryTotals[cat.id],
      color: cat.color
    }))

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">No expenses to display</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6 text-gray-800">Spending by Category</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: $${value.toFixed(2)}`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CategoryChart
