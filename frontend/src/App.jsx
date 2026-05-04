import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route 
          path="/dashboard" 
          element={
            user ? (
              (user.role === 'admin' || user.role === 'agent') ? <AdminDashboard /> : <Dashboard />
            ) : <Navigate to="/" />
          } 
        />
      </Routes>
      <AuthModal />
    </div>
  );
}

export default App;
