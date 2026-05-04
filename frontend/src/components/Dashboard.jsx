import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Car, Calendar, CreditCard, Settings, LogOut, Clock } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const clientId = user.id_client || user.id_user; // Adapt based on profile type
      fetch(`http://localhost:8000/api/reservations/client/${clientId}`)
        .then(res => res.json())
        .then(data => {
          setReservations(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)] bg-gray-50">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-orange text-white rounded-full flex items-center justify-center text-xl font-bold">
            {user.prenom[0].toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{user.prenom} {user.nom}</h3>
            <p className="text-xs text-gray-500 capitalize">Espace {user.role || 'Client'}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 bg-brand-orange text-white rounded-xl font-medium transition-colors">
            <Car className="w-5 h-5" /> Louer un véhicule
          </Link>
          <button className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <Calendar className="w-5 h-5" /> Mes réservations
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <CreditCard className="w-5 h-5" /> Paiements
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <Settings className="w-5 h-5" /> Paramètres
          </button>
        </nav>

        <div className="mt-auto">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-red-600 hover:bg-red-50 rounded-xl font-medium transition-colors">
            <LogOut className="w-5 h-5" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-2">Bienvenue sur votre espace, {user.prenom} !</h1>
        <p className="text-gray-500 mb-8">Gérez vos réservations et vos informations personnelles depuis votre tableau de bord.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center mb-4">
              <Calendar className="w-5 h-5" />
            </div>
            <p className="text-sm text-gray-500 font-medium">Réservations totales</p>
            <p className="text-2xl font-bold">{reservations.length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <Car className="w-5 h-5" />
            </div>
            <p className="text-sm text-gray-500 font-medium">Véhicules loués</p>
            <p className="text-2xl font-bold">{reservations.length}</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Activité récente</h2>
          
          {loading ? (
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 w-full bg-gray-100 animate-pulse rounded-xl"></div>
              ))}
            </div>
          ) : reservations.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 text-sm">
                    <th className="pb-4 font-medium">Véhicule ID</th>
                    <th className="pb-4 font-medium">Dates</th>
                    <th className="pb-4 font-medium">Total</th>
                    <th className="pb-4 font-medium text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {reservations.map((res) => (
                    <tr key={res.id_reservation} className="group">
                      <td className="py-4 font-medium text-gray-900">{res.id_vehicule}</td>
                      <td className="py-4 text-gray-600 text-sm">
                        {res.date_debut} au {res.date_fin}
                      </td>
                      <td className="py-4 font-bold text-gray-900">{res.montant_total} €</td>
                      <td className="py-4 text-right">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600">
                          <Clock className="w-3 h-3" /> Confirmé
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Car className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>Vous n'avez pas encore fait de réservation.</p>
              <Link to="/" className="mt-4 inline-block text-brand-orange font-medium hover:underline">Voir les véhicules disponibles</Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

