import { useState, useContext } from 'react';
import { X, Calendar } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function BookingModal({ car, onClose }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!car) return null;

  // Calcul du prix
  const start = new Date(dateDebut);
  const end = new Date(dateFin);
  let days = 0;
  if (dateDebut && dateFin && end >= start) {
    days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1; // +1 pour compter le jour même
  }
  const total = days > 0 ? days * car.prix_par_jour : 0;

  const handleBooking = async (e) => {
    e.preventDefault();
    if (days <= 0) {
      setError('Veuillez sélectionner des dates valides.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const reservationId = `RES-${Math.floor(Math.random() * 100000)}`;
      const res = await fetch('http://localhost:8000/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id_reservation: reservationId,
          date_debut: dateDebut,
          date_fin: dateFin,
          montant_total: total,
          id_client: user.id_client || user.id_user,
          id_vehicule: car.id_vehicule,
          id_user: user.id_user || 'SYSTEM'
        })
      });

      if (res.ok) {
        onClose();
        navigate('/dashboard'); // Redirige vers le dashboard pour voir la réservation
      } else {
        const data = await res.json();
        setError(data.detail || "Erreur lors de la réservation.");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur.");
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-lg p-8 rounded-3xl shadow-2xl z-10">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors">
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold mb-2">Réserver {car.marque} {car.modele}</h2>
        <p className="text-gray-500 mb-6">Prix journalier : <strong className="text-gray-900">{car.prix_par_jour} €</strong></p>

        {error && <div className="p-3 mb-6 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

        <form onSubmit={handleBooking} className="flex flex-col gap-5">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold mb-2">Date de début</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input 
                  type="date" 
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                  value={dateDebut}
                  onChange={(e) => setDateDebut(e.target.value)}
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold mb-2">Date de fin</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input 
                  type="date" 
                  required
                  min={dateDebut || new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                  value={dateFin}
                  onChange={(e) => setDateFin(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-center mt-2">
            <span className="text-gray-600 font-medium">Total pour {days} jour(s)</span>
            <span className="text-2xl font-bold text-brand-orange">{total} €</span>
          </div>

          <button 
            type="submit" 
            disabled={loading || days <= 0}
            className="w-full bg-brand-orange text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Validation en cours...' : 'Confirmer la réservation'}
          </button>
        </form>
      </div>
    </div>
  );
}
