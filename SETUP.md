# Setup Guide - Personal Expense Tracker

This guide will help you get the Personal Expense Tracker up and running on your machine.

## 📋 System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **Git**: (optional, for version control)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest versions)

## 🔧 Step-by-Step Setup

### Step 1: Install Node.js

If you don't have Node.js installed:

1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Follow the installation wizard for your operating system
4. Verify installation by opening terminal/command prompt and running:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Clone or Navigate to the Project

```bash
cd path/to/PersonalExpenseTracker
```

### Step 3: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will read the `package.json` file and install all dependencies listed, including:
- React
- React Router
- Vite
- Tailwind CSS
- Recharts
- Lucide React

The installation may take a few minutes. You should see `node_modules` folder created.

### Step 4: Start Development Server

```bash
npm run dev
```

You should see output similar to:
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

### Step 5: Open in Browser

Click on the Local URL (usually `http://localhost:3000`) or type it into your browser's address bar.

## 🏗️ Building for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

## 🐛 Troubleshooting

### Issue: `npm: command not found`
- **Solution**: Node.js and npm are not installed. Please install Node.js from [nodejs.org](https://nodejs.org/)

### Issue: Port 3000 already in use
- **Solution**: The development server will try to use another port. Check the terminal output for the correct URL.
- Alternative: Kill the process using port 3000 or specify a different port in `vite.config.js`

### Issue: Blank page or errors after starting
1. Open browser DevTools (F12)
2. Check the Console tab for errors
3. Try clearing browser cache and reloading
4. Ensure all dependencies are installed: `npm install`

### Issue: `Cannot find module` errors
- **Solution**: Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

### Issue: Changes not reflecting in browser
- **Solution**: 
  - Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
  - Check if development server is still running
  - Ensure no other instance of the app is running on the same port

## 📦 Project Dependencies

The following packages are installed and managed:

### Main Dependencies
- `react@^18.2.0` - UI library
- `react-dom@^18.2.0` - React DOM renderer
- `react-router-dom@^6.20.0` - Routing
- `lucide-react@^0.294.0` - Icons

### Dev Dependencies
- `vite@^5.0.0` - Build tool
- `@vitejs/plugin-react@^4.2.0` - React plugin for Vite
- `tailwindcss@^3.3.6` - CSS framework
- `postcss@^8.4.31` - CSS transformer
- `autoprefixer@^10.4.16` - CSS vendor prefixer

## 🚀 Performance Tips

1. **Clear LocalStorage**: If experiencing performance issues, you can clear stored data:
   - Press F12 to open DevTools
   - Go to Application > Local Storage
   - Find entries for your app and delete them

2. **Browser Optimization**:
   - Keep browser extensions minimal
   - Use a modern, updated browser
   - Close unnecessary tabs

3. **Hard Refresh**:
   - If seeing old version, do a hard refresh (Ctrl+Shift+R)

## 📚 Further Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)

## ✅ Verification Checklist

After setup, verify everything is working:

- [ ] Development server starts without errors
- [ ] Browser opens to the app automatically
- [ ] Dashboard loads with empty state
- [ ] Navigation menu is visible
- [ ] Can navigate between pages
- [ ] Can add an expense
- [ ] Expense appears in dashboard
- [ ] Can view analytics page
- [ ] Can manage budgets

If all checks pass, you're ready to use the app! 🎉

---

**Need help?** Check the main README.md or open an issue on the project repository.
