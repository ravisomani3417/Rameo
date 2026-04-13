import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/productSlice';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector(state => state.products);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    console.log('Products from API:', products);
    let filtered = products;
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (category) {
      filtered = filtered.filter(product => product.category === category);
    }
    setFilteredProducts(filtered);
  }, [products, searchTerm, category]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error loading products: {error}</div>;

  return (
    <div className="products">
      <h1>All Medicines</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Homeopathic Remedies">Homeopathic Remedies</option>
          <option value="Digestive">Digestive</option>
          <option value="Fever & Pain">Fever & Pain</option>
          <option value="Immune Support">Immune Support</option>
          <option value="Joint Pain">Joint Pain</option>
          <option value="Respiratory">Respiratory</option>
          <option value="Skin Conditions">Skin Conditions</option>
          <option value="Emotional Support">Emotional Support</option>
        </select>
      </div>
      <div className="grid">
        {filteredProducts.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;