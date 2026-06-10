export const TIME_RANGES = ['12 months', '30 days', '7 days', '24 hours'];

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getPointCount(timeRange) {
  switch (timeRange) {
    case '12 months':
      return 12;
    case '30 days':
      return 30;
    case '7 days':
      return 7;
    case '24 hours':
      return 24;
    default:
      return 30;
  }
}

function getLabel(index, timeRange) {
  switch (timeRange) {
    case '12 months':
      return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index];
    case '30 days':
      return `${index + 1}`;
    case '7 days':
      return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index];
    case '24 hours':
      return `${index}:00`;
    default:
      return `${index + 1}`;
  }
}

export function generateAnalyticsData(timeRange) {
  const count = getPointCount(timeRange);
  return Array.from({ length: count }, (_, i) => ({
    label: getLabel(i, timeRange),
    visitors: randomBetween(800, 3500),
    pageviews: randomBetween(1200, 5000),
  }));
}

export function generateActiveUsersData(timeRange) {
  const count = getPointCount(timeRange);
  return Array.from({ length: count }, (_, i) => ({
    label: getLabel(i, timeRange),
    users: randomBetween(150, 600),
  }));
}

export function getKpiData(timeRange) {
  const multiplier =
    timeRange === '24 hours' ? 0.1 : timeRange === '7 days' ? 0.3 : timeRange === '30 days' ? 1 : 3;

  return {
    uniqueVisitors: `${(24.7 * multiplier).toFixed(1)}K`,
    totalPageviews: `${(55.9 * multiplier).toFixed(1)}K`,
    bounceRate: `${Math.max(40, 54 - multiplier * 2)}%`,
    visitDuration: `${Math.floor(2 + multiplier)}m ${randomBetween(10, 59)}s`,
    visitorsChange: '+20%',
    pageviewsChange: '+4%',
    bounceChange: '-2.5%',
    durationChange: '+1%',
  };
}

export function getDeviceData() {
  return [
    { name: 'Desktop', value: 45, color: '#465fff' },
    { name: 'Mobile', value: 35, color: '#7592ff' },
    { name: 'Tablet', value: 20, color: '#c2d6ff' },
  ];
}

export function getCategoryPerformance(products) {
  const categories = {};

  products.forEach((product) => {
    const key = product.category || 'Other';
    if (!categories[key]) {
      categories[key] = { category: key, totalValue: 0, totalStock: 0, count: 0 };
    }
    categories[key].totalValue += product.price * (product.stock || 1);
    categories[key].totalStock += product.stock || 0;
    categories[key].count += 1;
  });

  return Object.values(categories)
    .sort((a, b) => b.totalValue - a.totalValue)
    .slice(0, 6);
}
