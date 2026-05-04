import { useState } from 'react';
import { X } from 'lucide-react';

export default function RetourModal({ isOpen, onClose, reservation, onRefresh }) {
  const [etatVoiture, setEtatVoiture] = useState('parfait');
  const [frais, setFrais] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !reservation) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const id_retour = `RET-${Math.floor(Math.random() * 100000)}`;

    try {
      const res = await fetch('http://localhost:8000/api/retours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id_retour: id_retour,
          date_retour: new Date().toISOString().split('T')[0],
          etat_voiture: etatVoiture,
          frais_supplementaire: frais ? parseFloat(frais) : 0,
          id_reservation: reservation.id_reservation
        })
      });

      if (res.ok) {
        onRefresh();
        onClose();
      } else {
        const data = await res.json();
        setError(data.detail || "Erreur lors de l'enregistrement du retour.");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur.");
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-md p-8 rounded-3xl shadow-2xl z-10">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors">
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold mb-2">Enregistrer un Retour</h2>
        <p className="text-gray-500 mb-6 font-mono text-sm">Rès: {reservation.id_reservation}</p>

        {error && <div className="p-3 mb-6 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">État du véhicule à la restitution</label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange bg-white"
              value={etatVoiture}
              onChange={(e) => setEtatVoiture(e.target.value)}
            >
              <option value="parfait">Parfait (Aucun problème)</option>
              <option value="nettoyage_requis">Nettoyage Requis</option>
              <option value="dommages_mineurs">Dommages Mineurs (Rayures...)</option>
              <option value="dommages_majeurs">Dommages Majeurs (Accident...)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Frais supplémentaires (€)</label>
            <input 
              type="number" 
              min="0"
              step="0.01"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange"
              placeholder="0.00"
              value={frais}
              onChange={(e) => setFrais(e.target.value)}
            />
            <p className="text-xs text-gray-400 mt-1">Laissez vide si aucun frais.</p>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-brand-orange text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors mt-4"
          >
            {loading ? 'Validation...' : 'Valider le retour'}
          </button>
        </form>
      </div>
    </div>
  );
}
