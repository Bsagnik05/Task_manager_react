import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Products from './pages/Tasks';

const App = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    alert('Logged out!');
    navigate('/login');
  };

  const isLoggedIn = !!localStorage.getItem('TOKEN');

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold"> 📝Task Manager</span>
        <div className="navbar-nav ms-auto">
          {!isLoggedIn && <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/signup">Signup</Link>
          </>}
          {isLoggedIn && <>
            <span className="nav-link text-warning">👤 {localStorage.getItem('USER')}</span>
            <Link className="nav-link" to="/tasks">My Tasks</Link>
            <button className="btn btn-outline-danger btn-sm ms-2" onClick={logout}>Logout</button>
          </>}
        </div>
      </nav>

      {/* Routes */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/tasks" element={<Products />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;