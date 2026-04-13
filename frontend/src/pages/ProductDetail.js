import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct } from '../features/productSlice';
import { addToCart } from '../features/cartSlice';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct: product, loading } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProduct(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div className="product-detail">
      <div className="product-image">
        <img
          src={product.image?.startsWith('/') ? `${process.env.PUBLIC_URL}${product.image}` : product.image}
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `${process.env.PUBLIC_URL}/images/placeholder.svg`;
          }}
        />
      </div>
      <div className="product-info">
        <h1>{product.name}</h1>
        <div className="rating">
          {'★'.repeat(Math.floor(product.averageRating))}{'☆'.repeat(5 - Math.floor(product.averageRating))}
          ({product.ratings.length} reviews)
        </div>
        <p className="price">${product.price}</p>
        <p className="description">{product.description}</p>
        <p>Stock: {product.stock}</p>
        <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductDetail;