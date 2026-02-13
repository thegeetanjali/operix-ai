# OPERIX-AI

A modern business management dashboard built with React and TailwindCSS.

## Tech Stack

### Frontend
- **React 19** - UI Library
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **React Icons** - Icon library

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime environment

## Features

### Sidebar Component
- Clean, modern design with smooth navigation
- React Icons for all menu items (no emojis)
- Active state highlighting with blue accent
- User profile section with avatar fallback
- Menu items:
  - Dashboard
  - Sales
  - Inventory
  - Customers
  - AI Insights
  - Settings


### Dashboard Page
- **Stats Cards**: 4 metric cards displaying key business data
  - Save Products (178+)
  - Stock Products (20+)
  - Sales Products (190+)
  - Job Applications (12+)
- **Sales Overview Chart**: Interactive SVG line chart with:
  - Sales, Revenue, and Orders trends
  - Gradient fills and data points
  - Time range selector (Last 7 Days)
- **Recent Sales Table**: Product sales data with:
  - Date, product info, category
  - Sold quantity, revenue, total amount
- **AI Business Insights Panel**:
  - Weekly summary with key metrics
  - Smart recommendations
  - Generate Insights button
- **Top Products Section**: Best-selling items with ratings

### Navbar Component
- Dynamic page title based on route
- Search button with icon
- Date range pickers

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx      # Navigation sidebar with React Icons
│   ├── Navbar.jsx       # Top navigation bar
│   ├── Card.jsx         # Reusable card component
│   ├── Chart.jsx        # Chart components
│   └── Table.jsx        # Data table component
├── pages/
│   ├── Dashboard.jsx    # Main dashboard
│   ├── Sales.jsx        # Sales management
│   ├── Inventory.jsx    # Inventory tracking
│   ├── Customers.jsx    # Customer management
│   ├── AIInsights.jsx   # AI-powered insights
│   └── Auth/            # Authentication pages
├── context/
│   └── AuthContext.jsx  # Authentication state
├── services/
│   └── api.js           # API service layer
└── styles/
    └── *.css            # Component styles
```

## Design Guidelines

- Follow TailwindCSS strictly for styling
- Use React Icons only (no emojis)
- Clean, optimized code
- Consistent color scheme with blue accents
