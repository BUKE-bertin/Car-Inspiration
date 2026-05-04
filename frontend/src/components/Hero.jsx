import heroCar from '../assets/hero-car.png';

export default function Hero() {
  return (
    <section className="px-4 md:px-8 py-4">
      <div className="relative w-full h-[600px] rounded-3xl overflow-hidden bg-brand-dark flex flex-col justify-between">
        {/* Background Gradient/Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
        
        {/* Car Image */}
        <img 
          src={heroCar} 
          alt="Orange Porsche" 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[80%] max-w-[800px] object-cover object-center z-0"
        />

        {/* Content */}
        <div className="relative z-20 p-12 h-full flex flex-col">
          <div className="max-w-xl mt-12">
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Vivez la route <br/> avec style.
            </h1>
            <div className="flex gap-4">
              <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm">Top Rated</span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm flex items-center gap-1">
                ⭐ 4.8/5
              </span>
            </div>
          </div>
        </div>

        {/* Search Form Overlay */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-11/12 max-w-5xl bg-white rounded-2xl shadow-xl p-4 z-30 flex flex-wrap md:flex-nowrap items-center gap-4">
          <div className="flex-1 min-w-[200px] border-r pr-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Lieu de prise</label>
            <input type="text" placeholder="Paris, France" className="w-full font-medium focus:outline-none" />
          </div>
          <div className="flex-1 min-w-[200px] border-r px-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Date de prise</label>
            <input type="date" className="w-full font-medium focus:outline-none" />
          </div>
          <div className="flex-1 min-w-[200px] px-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Date de retour</label>
            <input type="date" className="w-full font-medium focus:outline-none" />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors w-full md:w-auto">
            Rechercher
          </button>
        </div>
      </div>
    </section>
  );
}
