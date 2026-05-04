import { Menu } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const { user, openAuthModal } = useContext(AuthContext);

  return (
    <nav className="w-full flex items-center justify-between px-8 py-5 bg-white sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-orange rounded-full"></div>
          <span className="font-bold text-xl tracking-tight">DriveWay</span>
        </Link>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <Link to="/" className="hover:text-brand-orange transition-colors">Home</Link>
        <a href="#" className="hover:text-brand-orange transition-colors">Nos Voitures</a>
        <a href="#" className="hover:text-brand-orange transition-colors">Services</a>
        <a href="#" className="hover:text-brand-orange transition-colors">Blog</a>
      </div>

      <div className="hidden md:flex items-center gap-4">
        {user ? (
          <Link to="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-brand-orange text-white rounded-full flex items-center justify-center font-bold">
              {user.prenom[0].toUpperCase()}
            </div>
            <span className="text-sm font-semibold">Espace Client</span>
          </Link>
        ) : (
          <>
            <button onClick={() => openAuthModal('login')} className="text-sm font-medium hover:text-brand-orange transition-colors">Login</button>
            <button onClick={() => openAuthModal('register')} className="bg-brand-orange text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-orange-600 transition-colors">Sign up</button>
          </>
        )}
      </div>

      <button className="md:hidden">
        <Menu className="w-6 h-6" />
      </button>
    </nav>
  );
}
