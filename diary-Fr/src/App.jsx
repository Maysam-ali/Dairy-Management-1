import { useState } from 'react';
import { DairyProvider } from './context/DairyContext';
import { Dashboard } from './components/Dashboard';
import { CattleList } from './components/CattleList';
import { MilkProduction } from './components/MilkProduction';
import { MilkQualityTesting } from './components/MilkQualityTesting';
import { Products } from './components/Products';
import { Expenses } from './components/Expenses';
import { Sales } from './components/Sales';
import { FinancialReports } from './components/FinancialReports';
import { Billing } from './components/Billing';
import { Payments } from './components/Payments';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'cattle':
        return <CattleList />;
      case 'milk':
        return <MilkProduction />;
      case 'quality':
        return <MilkQualityTesting />;
      case 'products':
        return <Products />;
      case 'expenses':
        return <Expenses />;
      case 'sales':
        return <Sales />;
      case 'reports':
        return <FinancialReports />;
      case 'billing':
        return <Billing />;
      case 'payments':
        return <Payments />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <DairyProvider>
      <div className="app">
        <header className="header">
          <h1>🐄 Dairy Management System 🐄</h1>
          <p>Complete farm management solution</p>
        </header>
        
        <nav className="navbar">
          <button
            className={`nav-btn ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-btn ${activePage === 'cattle' ? 'active' : ''}`}
            onClick={() => setActivePage('cattle')}
          >
            🐮 Cattle
          </button>
          <button
            className={`nav-btn ${activePage === 'milk' ? 'active' : ''}`}
            onClick={() => setActivePage('milk')}
          >
            🥛 Milk
          </button>
          <button
            className={`nav-btn ${activePage === 'quality' ? 'active' : ''}`}
            onClick={() => setActivePage('quality')}
          >
            🧪 Quality Testing
          </button>
          <button
            className={`nav-btn ${activePage === 'products' ? 'active' : ''}`}
            onClick={() => setActivePage('products')}
          >
            📦 Products
          </button>
          <button
            className={`nav-btn ${activePage === 'sales' ? 'active' : ''}`}
            onClick={() => setActivePage('sales')}
          >
            💰 Sales
          </button>
          <button
            className={`nav-btn ${activePage === 'expenses' ? 'active' : ''}`}
            onClick={() => setActivePage('expenses')}
          >
            💸 Expenses
          </button>
          <button
            className={`nav-btn ${activePage === 'reports' ? 'active' : ''}`}
            onClick={() => setActivePage('reports')}
          >
            📈 Reports
          </button>
          <button
            className={`nav-btn ${activePage === 'billing' ? 'active' : ''}`}
            onClick={() => setActivePage('billing')}
          >
            💳 Billing
          </button>
          <button
            className={`nav-btn ${activePage === 'payments' ? 'active' : ''}`}
            onClick={() => setActivePage('payments')}
          >
            💰 Payments
          </button>
        </nav>

        <main className="main-content">
          {renderPage()}
        </main>

        <footer className="footer">
          <p>&copy; 2026 Dairy Management System. All rights reserved.</p>
        </footer>
      </div>
    </DairyProvider>
  );
}

export default App;
