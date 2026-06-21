import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { logout } from '../store/authSlice';

const Header: React.FC = () => {
  const isAuth = useSelector((state: RootState) => state.auth.isAuth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="header">
      <Link to="/" className="logo">Movies App</Link>
      <nav>
        <Link to="/" className="nav-link">Главная</Link>
        <Link to="/movies" className="nav-link">Фильмы</Link>
        <Link to="/profile" className="nav-link">Профиль</Link>
        {isAuth ? (
          <button onClick={handleLogout} className="logout-btn">Выйти</button>
        ) : (
          <Link to="/login" className="nav-link">Войти</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
