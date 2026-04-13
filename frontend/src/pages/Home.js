import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/productSlice';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { items: products, loading } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="home">
      <div className="hero-banner">
        <h1>Welcome to HomeoShop</h1>
        <p>Your trusted source for homeopathy medicines</p>
      </div>
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="grid">
          {products.slice(0, 8).map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
      <section className="deals">
        <h2>Today's Deals</h2>
        <div className="grid">
          {products.slice(8, 12).map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;