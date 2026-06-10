import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Layout/Header';
import { useDashboard } from '../context/DashboardContext';

const CATEGORIES = [
  'Laptop',
  'Phone',
  'Watch',
  'Audio',
  'Camera',
  'Accessories',
  'Electronics',
  'Furniture',
  'Clothing',
  'Books',
];

const BRANDS = [
  'Apple',
  'Samsung',
  'ASUS',
  'Dell',
  'Canon',
  'Bose',
  'Google',
  'Sony',
  'Nike',
  'IKEA',
];

const COLORS = ['Black', 'White', 'Silver', 'Blue', 'Red', 'Green', 'Gold', 'Gray'];

const AVAILABILITY_OPTIONS = ['In Stock', 'Out of Stock', 'Pre-Order', 'Discontinued'];

const initialForm = {
  title: '',
  category: '',
  brand: '',
  color: '',
  weight: '15',
  length: '120',
  width: '23',
  description: '',
  price: '',
  stock: '1',
  availability: '',
};

export default function AddProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { productsList, addProduct, updateProduct } = useDashboard();
  const isEditing = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) return;
    const product = productsList.find((item) => item.id === Number(id));
    if (product) {
      setForm({
        title: product.title || '',
        category: product.category || '',
        brand: product.brand || '',
        color: product.color || '',
        weight: String(product.weight || 15),
        length: String(product.dimensions?.depth || product.dimensions?.length || 120),
        width: String(product.dimensions?.width || 23),
        description: product.description || '',
        price: product.price || '',
        stock: String(product.stock || 1),
        availability: product.availabilityStatus || (product.stock > 0 ? 'In Stock' : 'Out of Stock'),
      });
      if (product.thumbnail) {
        setImages([{ name: 'existing-image', preview: product.thumbnail }]);
      }
    }
  }, [id, isEditing, productsList]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const adjustStock = (delta) => {
    setForm((prev) => {
      const next = Math.max(0, Number(prev.stock || 0) + delta);
      return { ...prev, stock: String(next) };
    });
  };

  const addImageFiles = (files) => {
    const imageFiles = Array.from(files).filter((file) => file.type.startsWith('image/'));
    if (!imageFiles.length) return;

    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setImages((prev) => [
          ...prev,
          { name: file.name, preview: reader.result, file },
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    addImageFiles(e.dataTransfer.files);
  };

  const handleFileSelect = (e) => {
    addImageFiles(e.target.files);
    e.target.value = '';
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const buildPayload = () => ({
    title: form.title,
    description: form.description,
    category: form.category,
    brand: form.brand,
    price: Number(form.price),
    stock: Number(form.stock),
    weight: Number(form.weight),
    color: form.color,
    availabilityStatus: form.availability,
    dimensions: {
      width: Number(form.width),
      height: Number(form.length),
      depth: Number(form.length),
    },
    thumbnail: images[0]?.preview || undefined,
    images: images.map((img) => img.preview).filter(Boolean),
  });

  const handleSubmit = async (e, isDraft = false) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = buildPayload();

    try {
      if (isEditing) {
        await updateProduct(Number(id), payload);
      } else {
        await addProduct(payload);
      }
      if (!isDraft) navigate('/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <Header
        title={isEditing ? 'Edit Product' : 'Add Product'}
        subtitle="Manage product details, pricing, and images"
      />

      <form onSubmit={(e) => handleSubmit(e, false)} className="add-product-form">
        {/* Section 1: Products Description */}
        <section className="form-section card">
          <h2 className="section-title">Products Description</h2>
          <div className="form-grid">
            <label>
              Product Name
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />
            </label>
            <label>
              Category
              <select name="category" value={form.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Brand
              <select name="brand" value={form.brand} onChange={handleChange} required>
                <option value="">Select Brand</option>
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Color
              <select name="color" value={form.color} onChange={handleChange} required>
                <option value="">Select color</option>
                {COLORS.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Weight (kg)
              <input
                name="weight"
                type="number"
                value={form.weight}
                onChange={handleChange}
                placeholder="15"
                min="0"
                step="0.1"
              />
            </label>
            <label>
              Length (cm)
              <input
                name="length"
                type="number"
                value={form.length}
                onChange={handleChange}
                placeholder="120"
                min="0"
              />
            </label>
            <label>
              Width (cm)
              <input
                name="width"
                type="number"
                value={form.width}
                onChange={handleChange}
                placeholder="23"
                min="0"
              />
            </label>
          </div>
          <label className="full-width">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Product info (optional)"
              rows={4}
            />
          </label>
        </section>

        {/* Section 2: Pricing & Availability */}
        <section className="form-section card">
          <h2 className="section-title">Pricing &amp; Availability</h2>
          <div className="form-grid three-col">
            <label>
              Weight (kg)
              <input
                name="weight"
                type="number"
                value={form.weight}
                onChange={handleChange}
                placeholder="15"
                min="0"
                step="0.1"
              />
            </label>
            <label>
              Length (cm)
              <input
                name="length"
                type="number"
                value={form.length}
                onChange={handleChange}
                placeholder="120"
                min="0"
              />
            </label>
            <label>
              Width (cm)
              <input
                name="width"
                type="number"
                value={form.width}
                onChange={handleChange}
                placeholder="23"
                min="0"
              />
            </label>
          </div>
          <div className="form-grid">
            <label>
              Price ($)
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </label>
            <label>
              Stock Quantity
              <div className="stock-control">
                <button type="button" className="stock-btn" onClick={() => adjustStock(-1)}>
                  −
                </button>
                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  min="0"
                  required
                />
                <button type="button" className="stock-btn" onClick={() => adjustStock(1)}>
                  +
                </button>
              </div>
            </label>
            <label>
              Availability Status
              <select name="availability" value={form.availability} onChange={handleChange} required>
                <option value="">Select Availability</option>
                {AVAILABILITY_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {/* Section 3: Product Images */}
        <section className="form-section card">
          <h2 className="section-title">Products Images</h2>
          <div
            className={`upload-zone ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/svg+xml,image/png,image/jpeg,image/gif,image/webp"
              multiple
              hidden
              onChange={handleFileSelect}
            />
            <div className="upload-icon">⬆</div>
            <p className="upload-title">Click to upload or drag and drop</p>
            <p className="upload-hint">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
          </div>

          {images.length > 0 && (
            <div className="image-preview-grid">
              {images.map((img, index) => (
                <div key={`${img.name}-${index}`} className="image-preview-item">
                  <img src={img.preview} alt={img.name} />
                  <button type="button" className="remove-image-btn" onClick={() => removeImage(index)}>
                    ✕
                  </button>
                  <span className="image-name">{img.name}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions sticky-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate('/products')}>
            Cancel
          </button>
          <button
            type="button"
            className="btn-secondary"
            disabled={saving}
            onClick={(e) => handleSubmit(e, true)}
          >
            Draft
          </button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEditing ? 'Update Product' : 'Publish'}
          </button>
        </div>
      </form>
    </div>
  );
}
