import heroCar from '../assets/hero-car.png';
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import BookingModal from './BookingModal';

export default function Fleet() {
  const [cars, setCars] = useState([]);
  const { user, openAuthModal } = useContext(AuthContext);
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/vehicules')
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.error(err));
  }, []);

  const handleBookClick = (car) => {
    if (!user) {
      openAuthModal('login');
    } else {
      setSelectedCar(car);
    }
  };

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex justify-center gap-2 mb-12 flex-wrap">
        {['Afficher tout', 'SUV', 'Berline', 'Sport', 'Luxe', 'Utilitaire'].map((tab, i) => (
          <button key={i} className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-brand-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="w-full h-[500px] rounded-3xl bg-brand-dark mb-20 relative overflow-hidden flex items-center justify-center group cursor-pointer">
        <img src={heroCar} alt="Video Thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center z-10 relative">
          <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 w-48">Nos Voitures</h2>
        <p className="text-xl md:text-2xl font-medium max-w-2xl leading-relaxed">
          Nous sommes fiers de proposer une flotte de véhicules bien entretenus pour satisfaire chaque style et budget.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cars.map((car, idx) => (
          <div key={idx} className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
            <div className="h-48 bg-brand-dark relative p-4 flex items-center justify-center">
              <img src={heroCar} alt={car.marque} className="w-4/5 object-contain" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{car.marque} {car.modele}</h3>
                <p className="font-semibold text-lg text-right">{car.prix_par_jour}€ <br/><span className="text-sm text-gray-500 font-normal">/jour</span></p>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-4 mt-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1">⛽ {car.carburant}</span>
                <span className={`font-bold ${car.status === 'disponible' ? 'text-green-500' : 'text-red-500'}`}>
                  {car.status === 'disponible' ? 'Disponible' : 'Indisponible'}
                </span>
              </div>
              <button 
                onClick={() => handleBookClick(car)}
                disabled={car.status !== 'disponible'}
                className="w-full mt-auto py-3 rounded-xl font-bold transition-colors bg-brand-orange text-white hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {car.status === 'disponible' ? 'Réserver' : 'Louée'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <BookingModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </section>
  );
}
