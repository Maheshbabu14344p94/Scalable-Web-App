import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header({ user, setUser }) {
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    nav('/login');
  };

  return (
    <header className="bg-white shadow-sm p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="text-xl font-semibold">NeatNotes</div>
        <nav className="hidden sm:flex gap-3 text-sm">
          <Link to="/dashboard" className="text-slate-600 hover:text-slate-900">Dashboard</Link>
          <Link to="/profile" className="text-slate-600 hover:text-slate-900">Profile</Link>
        </nav>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">Hi, {user.name}</span>
            <button onClick={logout} className="px-3 py-1 rounded bg-red-500 text-white">Logout</button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="px-3 py-1 rounded bg-indigo-600 text-white">Login</Link>
            <Link to="/register" className="px-3 py-1 rounded border">Register</Link>
          </div>
        )}
      </div>
    </header>
  );
}
