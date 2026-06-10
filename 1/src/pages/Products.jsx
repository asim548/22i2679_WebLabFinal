import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EditProductModal from '../components/EditProductModal';
import Header from '../components/Layout/Header';
import { useDashboard } from '../context/DashboardContext';
import * as api from '../services/api';

export default function Products() {
  const { productsList, selectedProductId, setSelectedProductId, removeProduct } = useDashboard();
  const [searchQuery, setSearchQuery] = useState('');
  const [displayProducts, setDisplayProducts] = useState([]);
  const [searching, setSearching] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    setDisplayProducts(productsList);
  }, [productsList]);

  useEffect(() => {
    if (!selectedProductId) return;
    const timer = setTimeout(() => setSelectedProductId(null), 5000);
    return () => clearTimeout(timer);
  }, [selectedProductId, setSelectedProductId]);

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.title}"?`)) return;
    try {
      await removeProduct(product.id);
      setDisplayProducts((prev) => prev.filter((item) => item.id !== product.id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (!query.trim()) {
      setDisplayProducts(productsList);
      return;
    }

    setSearching(true);
    try {
      const results = await api.searchProducts(query);
      setDisplayProducts(results);
    } catch (err) {
      console.error(err);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="page">
      <Header title="Products" subtitle="Track your store's progress to boost your sales." />

      <div className="page-actions">
        <div className="search-box inline">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
        <Link to="/add-product" className="btn-primary">
          + Add Product
        </Link>
      </div>

      {searching && <p className="info-text">Searching...</p>}

      <div className="products-grid">
        {displayProducts.map((product) => (
          <div
            key={product.id}
            className={`product-card ${selectedProductId === product.id ? 'highlighted' : ''}`}
          >
            <div className="product-image">
              <img src={product.thumbnail} alt={product.title} />
            </div>
            <div className="product-info">
              <h3>{product.title}</h3>
              <p className="product-category">{product.category}</p>
              <div className="product-meta">
                <span className="price">${product.price}</span>
                <span className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              <div className="product-actions">
                <button type="button" className="btn-secondary" onClick={() => setEditingProduct(product)}>
                  Edit
                </button>
                <Link to={`/add-product/${product.id}`} className="btn-outline">
                  Full Edit
                </Link>
                <button type="button" className="btn-outline delete-btn" onClick={() => handleDelete(product)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingProduct && (
        <EditProductModal product={editingProduct} onClose={() => setEditingProduct(null)} />
      )}
    </div>
  );
}
