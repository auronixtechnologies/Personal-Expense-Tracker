export const EXPENSE_CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: '🍔', color: '#FF6B6B' },
  { id: 'transport', name: 'Transport', icon: '🚗', color: '#4ECDC4' },
  { id: 'education', name: 'Education', icon: '📚', color: '#45B7D1' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#FFA07A' },
  { id: 'utilities', name: 'Utilities', icon: '💡', color: '#98D8C8' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#F7DC6F' },
  { id: 'health', name: 'Health', icon: '⚕️', color: '#BB8FCE' },
  { id: 'other', name: 'Other', icon: '📌', color: '#85C1E2' }
]

export const getCategoryColor = (categoryId) => {
  const category = EXPENSE_CATEGORIES.find(cat => cat.id === categoryId)
  return category ? category.color : '#85C1E2'
}

export const getCategoryName = (categoryId) => {
  const category = EXPENSE_CATEGORIES.find(cat => cat.id === categoryId)
  return category ? category.name : 'Other'
}

export const getCategoryIcon = (categoryId) => {
  const category = EXPENSE_CATEGORIES.find(cat => cat.id === categoryId)
  return category ? category.icon : '📌'
}
