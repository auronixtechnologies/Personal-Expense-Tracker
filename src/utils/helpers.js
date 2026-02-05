export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('en-US', options)
}

export const getMonthYear = (dateString) => {
  const date = new Date(dateString)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export const calculateTotalExpenses = (expenses) => {
  return expenses.reduce((total, expense) => total + parseFloat(expense.amount || 0), 0)
}

export const calculateExpensesByCategory = (expenses) => {
  const categoryTotals = {}
  expenses.forEach(expense => {
    if (!categoryTotals[expense.category]) {
      categoryTotals[expense.category] = 0
    }
    categoryTotals[expense.category] += parseFloat(expense.amount || 0)
  })
  return categoryTotals
}

export const getRecentExpenses = (expenses, limit = 10) => {
  return expenses
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit)
}

export const filterExpensesByMonth = (expenses, monthYear) => {
  return expenses.filter(expense => getMonthYear(expense.date) === monthYear)
}

export const calculateMonthlySpending = (expenses) => {
  const monthly = {}
  expenses.forEach(expense => {
    const monthYear = getMonthYear(expense.date)
    if (!monthly[monthYear]) {
      monthly[monthYear] = 0
    }
    monthly[monthYear] += parseFloat(expense.amount || 0)
  })
  return monthly
}
