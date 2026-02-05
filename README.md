# Personal Expense Tracker for Students

A modern, responsive single-page application built with React.js for tracking personal expenses. Perfect for students who want to manage their finances efficiently without relying on backend services.

## ✨ Features

- **💰 Expense Tracking**: Add, view, and delete expenses with detailed information
- **📊 Analytics Dashboard**: Visualize spending patterns with interactive charts
- **🎯 Budget Management**: Set and monitor budget limits for different categories
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **💾 Local Storage**: All data persists in browser's local storage - no backend needed
- **🎨 Beautiful UI**: Modern interface with Tailwind CSS and smooth animations
- **🏷️ Category Organization**: Pre-defined expense categories with icons

## 🗂️ Project Structure

```
PersonalExpenseTracker/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navigation.jsx    # Top navigation bar
│   │   ├── ExpenseItem.jsx   # Individual expense display
│   │   └── CategoryChart.jsx # Pie chart visualization
│   ├── pages/               # Page components
│   │   ├── Dashboard.jsx     # Home page with recent expenses
│   │   ├── AddExpense.jsx    # Form to add new expenses
│   │   ├── Analytics.jsx     # Analytics and reports
│   │   └── Budget.jsx        # Budget management page
│   ├── hooks/               # Custom React hooks
│   │   └── useExpenses.js    # Expense management hook
│   ├── utils/               # Utility functions
│   │   ├── constants.js      # Expense categories and configs
│   │   └── helpers.js        # Helper functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── postcss.config.js        # PostCSS config
└── package.json             # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd PersonalExpenseTracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

## 📋 Available Routes

- **`/`** - Dashboard with summary and recent expenses
- **`/add`** - Form to add a new expense
- **`/analytics`** - Detailed analytics and spending insights
- **`/budget`** - Budget management and tracking

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 💡 Usage

### Adding an Expense

1. Click the "Add Expense" button in the navigation
2. Fill in the expense details:
   - Description (required)
   - Amount in dollars (required)
   - Category
   - Date
   - Notes (optional)
3. Click "Add Expense" to save

### Viewing Analytics

1. Navigate to the Analytics page
2. View pie charts showing spending by category
3. See monthly spending trends
4. Get detailed category breakdown with percentages

### Managing Budget

1. Go to the Budget page
2. Click on a category to set a budget limit
3. View spending vs. budget for each category
4. Get alerts when spending exceeds budget
5. Edit or delete budgets as needed

## 🎨 Expense Categories

- 🍔 Food & Dining
- 🚗 Transport
- 📚 Education
- 🎬 Entertainment
- 💡 Utilities
- 🛍️ Shopping
- ⚕️ Health
- 📌 Other

## 💾 Data Storage

All data is stored in your browser's localStorage. This means:
- ✅ No backend server needed
- ✅ Data persists between sessions
- ✅ Privacy - data never leaves your device
- ⚠️ Data is cleared if browser cache is cleared

## 🎯 Technologies Used

- **React 18** - UI framework
- **React Router 6** - Client-side routing
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Charts and visualizations
- **Lucide React** - Icon library

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔄 Features Roadmap

- [ ] CSV export functionality
- [ ] Recurring expenses
- [ ] Multi-user support
- [ ] Dark mode
- [ ] PWA capabilities
- [ ] Data backup and restore
- [ ] Advanced filtering options
- [ ] Expense splitting

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

## 📧 Support

For support, please open an issue on the project repository.

---

**Happy Expense Tracking! 💸**
