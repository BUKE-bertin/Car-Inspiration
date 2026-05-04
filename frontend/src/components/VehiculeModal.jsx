import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function VehiculeModal({ isOpen, onClose, onRefresh, vehiculeToEdit }) {
  const [formData, setFormData] = useState({
    id_vehicule: '',
    marque: '',
    modele: '',
    carburant: 'Essence',
    prix_par_jour: '',
    status: 'disponible'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pré-remplir le formulaire si on modifie un véhicule
  useEffect(() => {
    if (vehiculeToEdit) {
      setFormData(vehiculeToEdit);
    } else {
      setFormData({
        id_vehicule: `V-${Math.floor(Math.random() * 10000)}`,
        marque: '',
        modele: '',
        carburant: 'Essence',
        prix_par_jour: '',
        status: 'disponible'
      });
    }
  }, [vehiculeToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const url = vehiculeToEdit 
      ? `http://localhost:8000/api/vehicules/${vehiculeToEdit.id_vehicule}`
      : 'http://localhost:8000/api/vehicules';
    
    const method = vehiculeToEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          prix_par_jour: parseFloat(formData.prix_par_jour)
        })
      });

      if (res.ok) {
        onRefresh(); // Met à jour le tableau en arrière-plan
        onClose(); // Ferme la modale
      } else {
        const data = await res.json();
        setError(data.detail || "Erreur lors de l'opération.");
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

        <h2 className="text-2xl font-bold mb-6">
          {vehiculeToEdit ? "Modifier le Véhicule" : "Ajouter un Véhicule"}
        </h2>

        {error && <div className="p-3 mb-6 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold mb-2">Marque</label>
              <input 
                name="marque"
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange"
                placeholder="Ex: Audi"
                value={formData.marque}
                onChange={handleChange}
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold mb-2">Modèle</label>
              <input 
                name="modele"
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange"
                placeholder="Ex: A3 Sportback"
                value={formData.modele}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold mb-2">Carburant</label>
              <select 
                name="carburant"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange bg-white"
                value={formData.carburant}
                onChange={handleChange}
              >
                <option value="Essence">Essence</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybride">Hybride</option>
                <option value="Électrique">Électrique</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold mb-2">Prix par jour (€)</label>
              <input 
                name="prix_par_jour"
                type="number" 
                required
                min="1"
                step="0.01"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange"
                placeholder="45.00"
                value={formData.prix_par_jour}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Statut</label>
            <select 
              name="status"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-orange bg-white"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="disponible">Disponible</option>
              <option value="maintenance">En Maintenance</option>
              {/* Note: "loue" se gère automatiquement par les réservations, mais un admin peut le forcer si besoin */}
              <option value="loue">Loué</option> 
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-brand-orange text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors mt-4"
          >
            {loading ? 'Enregistrement...' : (vehiculeToEdit ? 'Mettre à jour' : 'Ajouter au parc')}
          </button>
        </form>
      </div>
    </div>
  );
}
