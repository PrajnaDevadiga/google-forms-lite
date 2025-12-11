import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import FormPage from './components/FormPage';
import AdminPage from './components/AdminPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">Forms Lite</Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Form</Link>
              <Link to="/admin" className="nav-link">View Responses</Link>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<FormPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

