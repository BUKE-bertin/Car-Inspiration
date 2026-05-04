import heroCar from '../assets/hero-car.png';

export default function About() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto border-t border-gray-100">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-1/4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">À propos de nous</h2>
        </div>
        
        <div className="w-full md:w-3/4">
          <h3 className="text-3xl md:text-4xl font-medium leading-tight mb-8">
            Fondée avec une passion pour le voyage et un engagement envers la satisfaction client, 
            nous proposons une large gamme de véhicules, des citadines compactes aux grands modèles.
          </h3>
          
          <div className="flex flex-wrap gap-12 mb-12">
            <div>
              <p className="text-4xl font-bold mb-1">2.3K+</p>
              <p className="text-sm text-gray-500 font-medium">Clients satisfaits</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">3.5M</p>
              <p className="text-sm text-gray-500 font-medium">Miles parcourus</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">130+</p>
              <p className="text-sm text-gray-500 font-medium">Véhicules</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">4.8</p>
              <p className="text-sm text-gray-500 font-medium">Note moyenne</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden bg-brand-dark aspect-video relative">
               <img src={heroCar} alt="Car 1" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all" />
            </div>
            <div className="rounded-2xl overflow-hidden bg-brand-dark aspect-video relative">
               <img src={heroCar} alt="Car 2" className="absolute inset-0 w-full h-full object-cover opacity-80" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
