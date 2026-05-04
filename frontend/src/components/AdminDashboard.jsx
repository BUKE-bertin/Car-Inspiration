import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Car, Calendar, LogOut, Plus, Trash2, Edit, CheckCircle, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import VehiculeModal from './VehiculeModal';
import RetourModal from './RetourModal';

export default function AdminDashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('stats');
  const [vehicules, setVehicules] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [clients, setClients] = useState([]);
  
  // States for Vehicule Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vehiculeToEdit, setVehiculeToEdit] = useState(null);

  // States for Retour Modal
  const [isRetourModalOpen, setIsRetourModalOpen] = useState(false);
  const [reservationForRetour, setReservationForRetour] = useState(null);

  useEffect(() => {
    fetchVehicules();
    fetchReservations();
    fetchClients();
  }, []);

  const fetchVehicules = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/vehicules');
      if (res.ok) setVehicules(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchReservations = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/reservations');
      if (res.ok) setReservations(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchClients = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/clients');
      if (res.ok) setClients(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteVehicule = async (id) => {
    if(!confirm('Êtes-vous sûr de vouloir supprimer ce véhicule définitivement ?')) return;
    try {
      await fetch(`http://localhost:8000/api/vehicules/${id}`, { method: 'DELETE' });
      fetchVehicules();
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenAddModal = () => {
    setVehiculeToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (vehicule) => {
    setVehiculeToEdit(vehicule);
    setIsModalOpen(true);
  };

  const handleOpenRetourModal = (reservation) => {
    setReservationForRetour(reservation);
    setIsRetourModalOpen(true);
  };

  if (!user) return null;

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)] bg-gray-50">
      {/* Sidebar Admin */}
      <aside className="w-full md:w-64 bg-[#111827] text-white p-6 flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-orange text-white rounded-xl flex items-center justify-center text-xl font-bold shadow-lg">
            {user.prenom[0].toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-white">{user.prenom} {user.nom}</h3>
            <p className="text-xs text-brand-orange uppercase tracking-wider font-bold">{user.role}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'stats' ? 'bg-brand-orange text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            <Calendar className="w-5 h-5" /> Vue d'ensemble
          </button>
          <button 
            onClick={() => setActiveTab('fleet')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'fleet' ? 'bg-brand-orange text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            <Car className="w-5 h-5" /> Parc Automobile
          </button>
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'bookings' ? 'bg-brand-orange text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            <Calendar className="w-5 h-5" /> Réservations
          </button>
          <button 
            onClick={() => setActiveTab('clients')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'clients' ? 'bg-brand-orange text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            <Users className="w-5 h-5" /> Clients
          </button>
        </nav>

        <div className="mt-auto">
          <button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 rounded-xl font-medium transition-colors">
            <LogOut className="w-5 h-5" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de Bord Gestion</h1>
            <p className="text-gray-500">Supervisez l'activité de votre agence en temps réel.</p>
          </div>
          {activeTab === 'fleet' && (
            <button onClick={handleOpenAddModal} className="flex items-center gap-2 bg-brand-orange text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-orange-500/30 hover:bg-orange-600 transition-colors">
              <Plus className="w-5 h-5"/> Ajouter un Véhicule
            </button>
          )}
        </div>

        {/* STATS VIEW */}
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <Car className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Véhicules en parc</p>
                <p className="text-3xl font-bold text-gray-900">{vehicules.length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                <Car className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Véhicules Disponibles</p>
                <p className="text-3xl font-bold text-gray-900">{vehicules.filter(v => v.status === 'disponible').length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-50 text-brand-orange rounded-2xl flex items-center justify-center">
                <Calendar className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Réservations Actives</p>
                <p className="text-3xl font-bold text-gray-900">{reservations.length}</p>
              </div>
            </div>
          </div>
        )}

        {/* FLEET VIEW */}
        {activeTab === 'fleet' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                  <th className="p-4 font-medium">ID</th>
                  <th className="p-4 font-medium">Véhicule</th>
                  <th className="p-4 font-medium">Carburant</th>
                  <th className="p-4 font-medium">Prix/Jour</th>
                  <th className="p-4 font-medium">Statut</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {vehicules.length === 0 ? (
                  <tr><td colSpan="6" className="p-8 text-center text-gray-400">Aucun véhicule dans la base.</td></tr>
                ) : vehicules.map(v => (
                  <tr key={v.id_vehicule} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-mono text-xs text-gray-500">{v.id_vehicule}</td>
                    <td className="p-4">
                      <p className="font-bold text-gray-900">{v.marque} {v.modele}</p>
                    </td>
                    <td className="p-4 text-gray-600">{v.carburant}</td>
                    <td className="p-4 font-bold text-gray-900">{v.prix_par_jour} €</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${v.status === 'disponible' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="p-4 flex justify-end gap-2">
                      <button onClick={() => handleOpenEditModal(v)} className="p-2 text-gray-400 hover:text-blue-600 bg-white border border-gray-200 rounded-lg shadow-sm transition-colors"><Edit className="w-4 h-4"/></button>
                      <button onClick={() => handleDeleteVehicule(v.id_vehicule)} className="p-2 text-gray-400 hover:text-red-600 bg-white border border-gray-200 rounded-lg shadow-sm transition-colors"><Trash2 className="w-4 h-4"/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* BOOKINGS VIEW */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                  <th className="p-4 font-medium">ID Rès.</th>
                  <th className="p-4 font-medium">Dates</th>
                  <th className="p-4 font-medium">Montant</th>
                  <th className="p-4 font-medium">Client ID</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {reservations.length === 0 ? (
                  <tr><td colSpan="5" className="p-8 text-center text-gray-400">Aucune réservation active.</td></tr>
                ) : reservations.map(r => (
                  <tr key={r.id_reservation} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-mono text-xs text-gray-500">{r.id_reservation}</td>
                    <td className="p-4 text-gray-900 text-sm">{r.date_debut} <span className="text-gray-400 mx-1">au</span> {r.date_fin}</td>
                    <td className="p-4 font-bold text-gray-900">{r.montant_total} €</td>
                    <td className="p-4 text-gray-600 font-mono text-xs">{r.id_client}</td>
                    <td className="p-4 flex justify-end gap-2">
                      <button onClick={() => handleOpenRetourModal(r)} className="p-2 text-gray-400 hover:text-green-600 bg-white border border-gray-200 rounded-lg shadow-sm transition-colors" title="Enregistrer le retour du véhicule"><CheckCircle className="w-4 h-4"/></button>
                      <button className="p-2 text-gray-400 hover:text-red-600 bg-white border border-gray-200 rounded-lg shadow-sm transition-colors" title="Annuler réservation"><Trash2 className="w-4 h-4"/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CLIENTS VIEW */}
        {activeTab === 'clients' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                  <th className="p-4 font-medium">ID Client</th>
                  <th className="p-4 font-medium">Nom & Prénom</th>
                  <th className="p-4 font-medium">Téléphone</th>
                  <th className="p-4 font-medium">CIN</th>
                  <th className="p-4 font-medium">N° Permis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {clients.length === 0 ? (
                  <tr><td colSpan="5" className="p-8 text-center text-gray-400">Aucun client enregistré.</td></tr>
                ) : clients.map(c => (
                  <tr key={c.id_client} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-mono text-xs text-gray-500">{c.id_client}</td>
                    <td className="p-4">
                      <p className="font-bold text-gray-900">{c.nom} {c.prenom}</p>
                    </td>
                    <td className="p-4 text-gray-600">{c.tel}</td>
                    <td className="p-4 text-gray-600">{c.cin}</td>
                    <td className="p-4 text-gray-600">{c.num_permis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </main>

      <VehiculeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onRefresh={fetchVehicules}
        vehiculeToEdit={vehiculeToEdit}
      />
      
      <RetourModal 
        isOpen={isRetourModalOpen}
        onClose={() => setIsRetourModalOpen(false)}
        reservation={reservationForRetour}
        onRefresh={() => { fetchReservations(); fetchVehicules(); }}
      />
    </div>
  );
}
