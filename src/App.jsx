import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Dashboard from './pages/Dashboard'
import AddExpense from './pages/AddExpense'
import Analytics from './pages/Analytics'
import Budget from './pages/Budget'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState([])
  const [budget, setBudget] = useState({})

  // Load data from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses')
    const savedBudget = localStorage.getItem('budget')
    
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
    
    if (savedBudget) {
      setBudget(JSON.parse(savedBudget))
    }
  }, [])

  // Save expenses to localStorage
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  // Save budget to localStorage
  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget))
  }, [budget])

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: Date.now() }])
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  }

  const updateBudget = (category, limit) => {
    setBudget({ ...budget, [category]: limit })
  }

  return (
    <Router>
      <Navigation />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Dashboard expenses={expenses} deleteExpense={deleteExpense} />} />
          <Route path="/add" element={<AddExpense onAddExpense={addExpense} />} />
          <Route path="/analytics" element={<Analytics expenses={expenses} />} />
          <Route path="/budget" element={<Budget budget={budget} expenses={expenses} onUpdateBudget={updateBudget} />} />
        </Routes>
      </main>
    </Router>
  )
}

export default App
