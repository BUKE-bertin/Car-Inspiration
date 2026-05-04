import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authMode, setAuthMode, login, register } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [password, setPassword] = useState('');
  const [roleType, setRoleType] = useState('client');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (authMode === 'login') {
      const res = await login(username, password);
      if (!res.success) {
        setError(res.error);
      } else {
        navigate('/dashboard');
      }
    } else {
      const res = await register(username, nom, prenom, password, roleType);
      if (!res.success) {
        setError(res.error);
      } else {
        navigate('/dashboard');
      }
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeAuthModal}></div>
      
      {/* Modal */}
      <div className="relative bg-white w-full max-w-md p-8 rounded-3xl shadow-2xl z-10 mx-4">
        <button onClick={closeAuthModal} className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors">
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold mb-2">
          {authMode === 'login' ? 'Bon retour !' : 'Créer un compte'}
        </h2>
        <p className="text-gray-500 mb-8">
          {authMode === 'login' ? 'Connectez-vous à votre compte DriveWay.' : 'Rejoignez-nous pour louer la voiture de vos rêves.'}
        </p>

        {error && <div className="p-3 mb-6 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {authMode === 'register' && (
            <>
              <div className="flex bg-gray-100 p-1 rounded-xl mb-2">
                <button 
                  type="button"
                  onClick={() => setRoleType('client')} 
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${roleType === 'client' ? 'bg-white shadow text-brand-orange' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Je suis Client
                </button>
                <button 
                  type="button"
                  onClick={() => setRoleType('agent')} 
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${roleType === 'agent' ? 'bg-white shadow text-brand-orange' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Je suis Agent
                </button>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-semibold mb-2">Prénom</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-semibold mb-2">Nom</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-semibold mb-2">Identifiant (ID User)</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
              placeholder="ex: user123"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Mot de passe</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-brand-orange text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors mt-2 disabled:opacity-70"
          >
            {loading ? 'Chargement...' : (authMode === 'login' ? 'Se connecter' : "S'inscrire")}
          </button>
        </form>

        <div className="mt-6 text-center text-sm font-medium text-gray-500">
          {authMode === 'login' ? (
            <p>Pas encore de compte ? <button type="button" onClick={() => {setAuthMode('register'); setError('');}} className="text-brand-orange hover:underline">S'inscrire</button></p>
          ) : (
            <p>Déjà un compte ? <button type="button" onClick={() => {setAuthMode('login'); setError('');}} className="text-brand-orange hover:underline">Se connecter</button></p>
          )}
        </div>
      </div>
    </div>
  );
}
