import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import './Header.css';

const Header = () => {
  const { token } = useSelector(state => state.auth);
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">
          <Link to="/">RAMEO</Link>
        </div>
        <div className="search-bar">
          <input type="text" placeholder="Search medicines..." />
          <button>Search</button>
        </div>
        <div className="header-actions">
          <span>Hello, Sign in</span>
          <Link to="/cart">Cart ({cartItems.length})</Link>
          {token ? (
            <button onClick={handleLogout}>Logout</button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
      <nav className="nav-bar">
        <Link to="/products">All Medicines</Link>
        <Link to="/products?category=digestive">Digestive</Link>
        <Link to="/products?category=respiratory">Respiratory</Link>
        <Link to="/products?category=immune">Immune</Link>
      </nav>
    </header>
  );
};

export default Header;