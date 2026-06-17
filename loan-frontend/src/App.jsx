import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/registration';
import Dashboard from "./pages/Dashboard";
import ApplyLoan from "./pages/ApplyLoan";
import './App.css';
import MyLoans from './pages/MyLoans';

function App() {
  const location = useLocation();

const isAuthPage =
  location.pathname === "/login" ||
  location.pathname === "/register";

return (
  <div className="app-shell">

    {/* ✅ Show only on login/register */}
    {isAuthPage && (
      <div className="login-header">
        <header className="topbar">
          <nav className="nav-links">
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    )}

    {/* ✅ All other pages */}
    {!isAuthPage && (
      <main className="main-screen">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/apply-loan" element={<ApplyLoan />} />
          <Route path="/my-loans" element={<MyLoans />} />
        </Routes>
      </main>
    )}

  </div>
);
}

export default App;