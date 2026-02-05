import { Trash2 } from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/helpers'
import { getCategoryIcon } from '../utils/constants'

function ExpenseItem({ expense, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between hover:shadow-md transition">
      <div className="flex items-center space-x-4 flex-1">
        <div className="text-3xl">{getCategoryIcon(expense.category)}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 truncate">{expense.description}</h3>
          <p className="text-sm text-gray-500">{formatDate(expense.date)}</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="font-bold text-lg text-indigo-600">{formatCurrency(expense.amount)}</p>
        </div>
        <button
          onClick={() => onDelete(expense.id)}
          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
          title="Delete expense"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  )
}

export default ExpenseItem
