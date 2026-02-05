import { useState, useCallback } from 'react'

export const useExpenses = (initialExpenses = []) => {
  const [expenses, setExpenses] = useState(initialExpenses)

  const addExpense = useCallback((expense) => {
    const newExpense = {
      ...expense,
      id: Date.now(),
      date: expense.date || new Date().toISOString().split('T')[0]
    }
    setExpenses(prev => [...prev, newExpense])
    return newExpense
  }, [])

  const deleteExpense = useCallback((id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id))
  }, [])

  const updateExpense = useCallback((id, updatedExpense) => {
    setExpenses(prev => prev.map(exp => exp.id === id ? { ...exp, ...updatedExpense } : exp))
  }, [])

  return { expenses, addExpense, deleteExpense, updateExpense }
}
