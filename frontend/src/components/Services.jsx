import { Shield, Clock, ThumbsUp, MapPin } from 'lucide-react';

const services = [
  {
    icon: <Shield className="w-6 h-6 text-blue-600" />,
    title: "Milles et un choix",
    desc: "Large sélection de véhicules adaptés à tous vos besoins et budgets."
  },
  {
    icon: <Clock className="w-6 h-6 text-blue-600" />,
    title: "Service client",
    desc: "Une équipe à votre écoute 24/7 pour vous accompagner à chaque étape."
  },
  {
    icon: <ThumbsUp className="w-6 h-6 text-blue-600" />,
    title: "Tarifs clairs",
    desc: "Pas de mauvaises surprises, nos prix sont transparents et tout compris."
  },
  {
    icon: <MapPin className="w-6 h-6 text-blue-600" />,
    title: "Proche de vous",
    desc: "Des agences idéalement situées pour faciliter la prise et le retour."
  }
];

export default function Services() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 w-48">Nos Services</h2>
        <p className="text-2xl md:text-3xl font-medium max-w-3xl leading-relaxed">
          Nous sommes excellents. Voyage l'esprit tranquille avec notre 
          gamme de véhicules de location récents, fiables et bien entretenus.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((srv, idx) => (
          <div key={idx} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow bg-white flex flex-col items-start">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              {srv.icon}
            </div>
            <h3 className="font-semibold text-lg mb-2">{srv.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{srv.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
