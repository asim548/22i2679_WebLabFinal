import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import { DashboardProvider } from './context/DashboardContext';
import AddProduct from './pages/AddProduct';
import Analytics from './pages/Analytics';
import Ecommerce from './pages/Ecommerce';
import Logistics from './pages/Logistics';
import Products from './pages/Products';

export default function App() {
  return (
    <DashboardProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Analytics />} />
            <Route path="products" element={<Products />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="add-product/:id" element={<AddProduct />} />
            <Route path="ecommerce" element={<Ecommerce />} />
            <Route path="logistics" element={<Logistics />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DashboardProvider>
  );
}
