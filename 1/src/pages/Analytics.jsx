import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Header from '../components/Layout/Header';
import { useDashboard } from '../context/DashboardContext';
import * as api from '../services/api';
import {
  TIME_RANGES,
  generateActiveUsersData,
  generateAnalyticsData,
  getKpiData,
} from '../utils/chartData';

export default function Analytics() {
  const navigate = useNavigate();
  const { timeRange, setTimeRange, setSelectedProductId } = useDashboard();
  const [recentOrders, setRecentOrders] = useState([]);

  const kpiData = useMemo(() => getKpiData(timeRange), [timeRange]);
  const analyticsData = useMemo(() => generateAnalyticsData(timeRange), [timeRange]);
  const activeUsersData = useMemo(() => generateActiveUsersData(timeRange), [timeRange]);

  useEffect(() => {
    api.fetchProducts(7).then(setRecentOrders).catch(console.error);
  }, []);

  const handleProductClick = (product) => {
    setSelectedProductId(product.id);
    navigate('/products');
  };

  return (
    <div className="page">
      <Header title="Analytics" subtitle="Visitor analytics dashboard" />

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Unique Visitors</span>
          <h3>{kpiData.uniqueVisitors}</h3>
          <span className="kpi-change positive">{kpiData.visitorsChange} vs last month</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Total Pageviews</span>
          <h3>{kpiData.totalPageviews}</h3>
          <span className="kpi-change positive">{kpiData.pageviewsChange} vs last month</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Bounce Rate</span>
          <h3>{kpiData.bounceRate}</h3>
          <span className="kpi-change negative">{kpiData.bounceChange} vs last month</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Visit Duration</span>
          <h3>{kpiData.visitDuration}</h3>
          <span className="kpi-change positive">{kpiData.durationChange} vs last month</span>
        </div>
      </div>

      <div className="card chart-card">
        <div className="card-header">
          <div>
            <h2>Analytics</h2>
            <p>Visitor analytics of last {timeRange}</p>
          </div>
          <div className="time-toggle">
            {TIME_RANGES.map((range) => (
              <button
                key={range}
                type="button"
                className={timeRange === range ? 'active' : ''}
                onClick={() => setTimeRange(range)}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e7ec" />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="visitors" fill="#465fff" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="two-col-grid">
        <div className="card chart-card">
          <div className="card-header">
            <div>
              <h2>Active Users</h2>
              <p>Live visitor activity</p>
            </div>
            <span className="live-badge">396 Live Visitors</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={activeUsersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e7ec" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#465fff" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2>Recent Orders</h2>
              <p>First 7 products from API</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Products</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => handleProductClick(product)}
                      >
                        {product.title}
                      </button>
                    </td>
                    <td>{product.category}</td>
                    <td>${product.price}</td>
                    <td>{product.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
