import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import './Profile.css';

function Profile() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="page-container">
      <h2>Ваш простір 🌸</h2>
      <p>Ви увійшли як <strong>Admin</strong>. Це ваша зона спокою.</p>
      <button onClick={handleLogout} className="logout-button">Вийти</button>
    </div>
  );
}

export default Profile;
