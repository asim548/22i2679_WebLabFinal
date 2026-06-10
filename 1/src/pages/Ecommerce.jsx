import { useMemo } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Header from '../components/Layout/Header';
import { useDashboard } from '../context/DashboardContext';
import { getCategoryPerformance, getDeviceData } from '../utils/chartData';

export default function Ecommerce() {
  const { timeRange, productsList } = useDashboard();
  const deviceData = useMemo(() => getDeviceData(), []);
  const categoryData = useMemo(() => getCategoryPerformance(productsList), [productsList]);

  return (
    <div className="page">
      <Header title="E-commerce" subtitle="Sales and customer insights" />

      <div className="notification-banner" role="status">
        <span className="notification-icon">ℹ️</span>
        <p>
          Displaying insights optimized for the last {timeRange}.
        </p>
      </div>

      <div className="two-col-grid">
        <div className="card chart-card">
          <div className="card-header">
            <div>
              <h2>Sessions By Device</h2>
              <p>Traffic distribution across devices</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={deviceData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
              >
                {deviceData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="legend-row">
            {deviceData.map((item) => (
              <div key={item.name} className="legend-item">
                <span className="legend-dot" style={{ background: item.color }} />
                {item.name}: {item.value}%
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2>Category Performance</h2>
              <p>Top categories by total value from global product state</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Products</th>
                  <th>Total Stock</th>
                  <th>Total Value</th>
                </tr>
              </thead>
              <tbody>
                {categoryData.map((item) => (
                  <tr key={item.category}>
                    <td>{item.category}</td>
                    <td>{item.count}</td>
                    <td>{item.totalStock}</td>
                    <td>${item.totalValue.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Customers</span>
          <h3>3,782</h3>
          <span className="kpi-change positive">+11.01%</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Orders</span>
          <h3>5,359</h3>
          <span className="kpi-change positive">+9.05%</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Monthly Target</span>
          <h3>75.55%</h3>
          <span className="kpi-change positive">Target achieved</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Revenue</span>
          <h3>$20K</h3>
          <span className="kpi-change positive">+$3,287 today</span>
        </div>
      </div>
    </div>
  );
}
