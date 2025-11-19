import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-white p-6 rounded shadow text-center">
      <h1 className="text-3xl font-bold">NeatNotes — Scalable Notes App</h1>
      <p className="mt-3 text-slate-600">A demo with JWT auth, protected routes, and CRUD. Built with React + Tailwind + Node + MongoDB</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/register" className="px-4 py-2 bg-indigo-600 text-white rounded">Get started</Link>
        <Link to="/login" className="px-4 py-2 border rounded">Login</Link>
      </div>
    </div>
  );
}
