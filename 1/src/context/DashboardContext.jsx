import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as api from '../services/api';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [timeRange, setTimeRange] = useState('7 days');
  const [productsList, setProductsList] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [logisticFilters, setLogisticFilters] = useState({ status: 'all' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const products = await api.fetchProducts(0);
      setProductsList(products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const addProduct = useCallback(async (product) => {
    const created = await api.addProduct(product);
    setProductsList((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateProduct = useCallback(async (id, product) => {
    const updated = await api.updateProduct(id, product);
    setProductsList((prev) => prev.map((item) => (item.id === id ? { ...item, ...updated } : item)));
    return updated;
  }, []);

  const removeProduct = useCallback(async (id) => {
    await api.deleteProduct(id);
    setProductsList((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      timeRange,
      setTimeRange,
      productsList,
      setProductsList,
      selectedProductId,
      setSelectedProductId,
      logisticFilters,
      setLogisticFilters,
      loading,
      error,
      loadProducts,
      addProduct,
      updateProduct,
      removeProduct,
    }),
    [
      timeRange,
      productsList,
      selectedProductId,
      logisticFilters,
      loading,
      error,
      loadProducts,
      addProduct,
      updateProduct,
      removeProduct,
    ]
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
}
