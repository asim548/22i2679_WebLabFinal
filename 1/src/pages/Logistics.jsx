import { useMemo } from 'react';
import Header from '../components/Layout/Header';
import { useDashboard } from '../context/DashboardContext';
import { logisticsData } from '../data/logistics';

const statusTabs = ['all', 'Delivered', 'In Transit', 'Pending', 'Processing', 'Delayed'];

export default function Logistics() {
  const { logisticFilters, setLogisticFilters } = useDashboard();

  const delayedCount = useMemo(
    () => logisticsData.filter((item) => item.status === 'Delayed').length,
    []
  );

  const filteredData = useMemo(() => {
    if (logisticFilters.status === 'all') return logisticsData;
    return logisticsData.filter((item) => item.status === logisticFilters.status);
  }, [logisticFilters.status]);

  const handleDelayedClick = () => {
    setLogisticFilters({ status: 'Delayed' });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Delivered':
        return 'status-delivered';
      case 'In Transit':
        return 'status-transit';
      case 'Delayed':
        return 'status-delayed';
      case 'Pending':
        return 'status-pending';
      default:
        return 'status-processing';
    }
  };

  return (
    <div className="page">
      <Header title="Logistics" subtitle="Track your recent shipping activities" />

      <div className="kpi-grid three-col">
        <div className="kpi-card">
          <span className="kpi-label">Total Orders</span>
          <h3>12,384</h3>
          <span className="kpi-change positive">+20%</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Orders in Transit</span>
          <h3>728</h3>
          <span className="kpi-change positive">+20%</span>
        </div>
        <button type="button" className="kpi-card alert-card" onClick={handleDelayedClick}>
          <span className="kpi-label">Delayed Shipments</span>
          <h3>{delayedCount}</h3>
          <span className="kpi-change negative">Click to filter</span>
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2>Delivery Activities</h2>
            <p>Hardcoded logistics tracking data</p>
          </div>
        </div>

        <div className="filter-tabs">
          {statusTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={logisticFilters.status === tab ? 'active' : ''}
              onClick={() => setLogisticFilters({ status: tab })}
            >
              {tab === 'all' ? 'All' : tab}
            </button>
          ))}
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Category</th>
                <th>Company</th>
                <th>Carrier</th>
                <th>Arrival Time</th>
                <th>Route</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  <td>{item.trackingId}</td>
                  <td>{item.category}</td>
                  <td>{item.company}</td>
                  <td>{item.carrier}</td>
                  <td>{item.arrivalTime}</td>
                  <td>{item.route}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="table-footer">Showing {filteredData.length} of {logisticsData.length} shipments</p>
      </div>
    </div>
  );
}
