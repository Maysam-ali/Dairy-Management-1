import { useDairy } from '../hooks/useDairy';
import '../styles/Dashboard.css';

export const Dashboard = () => {
  const {
    cattle,
    products,
    healthRecords,
    getTotalMilkProduction,
    getTodayMilkProduction,
    getAverageMilkPerCattle,
    getTotalProductionValue,
    getTodayProduction,
    getTotalRevenue,
    getTodayRevenue,
    getTotalExpenses,
    getTodayExpenses,
    getNetProfit,
  } = useDairy();

  const netProfit = getNetProfit();

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      
      {/* Farm Overview */}
      <div className="section-title">🐄 Farm Overview</div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{cattle.length}</div>
          <div className="stat-label">Total Cattle</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{healthRecords.length}</div>
          <div className="stat-label">Health Records</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{products.length}</div>
          <div className="stat-label">Products</div>
        </div>
      </div>

      {/* Production Metrics */}
      <div className="section-title">📊 Production Metrics</div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{getTodayMilkProduction().toFixed(2)}</div>
          <div className="stat-label">Today's Milk (L)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{getTotalMilkProduction().toFixed(2)}</div>
          <div className="stat-label">Total Milk (L)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{getAverageMilkPerCattle()}</div>
          <div className="stat-label">Avg per Cattle (L)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{getTodayProduction().toFixed(2)}</div>
          <div className="stat-label">Today's Production</div>
        </div>
      </div>

      {/* Product & Revenue */}
      <div className="section-title">💰 Revenue & Value</div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">₹ {getTotalRevenue().toFixed(0)}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹ {getTotalExpenses().toFixed(0)}</div>
          <div className="stat-label">Total Expenses</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹ {netProfit.toFixed(0)}</div>
          <div className="stat-label">Net Profit</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹ {getTotalProductionValue().toFixed(0)}</div>
          <div className="stat-label">Production Value</div>
        </div>
      </div>

      {/* Daily Summary */}
      <div className="section-title">📅 Today's Summary</div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">₹ {getTodayRevenue().toFixed(0)}</div>
          <div className="stat-label">Today's Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹ {getTodayExpenses().toFixed(0)}</div>
          <div className="stat-label">Today's Expenses</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹ {(getTodayRevenue() - getTodayExpenses()).toFixed(0)}</div>
          <div className="stat-label">Today's Net</div>
        </div>
      </div>
    </div>
  );
};
