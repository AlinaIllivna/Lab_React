import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isAuth, setIsAuth] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    setIsAuth(auth === 'true');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth');
    setIsAuth(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-link">Головна</Link>
      <Link to="/news" className="navbar-link">Новини</Link>
      <Link to="/profile" className="navbar-link">Профіль</Link>
      
    </nav>
  );
}

export default Navbar;
