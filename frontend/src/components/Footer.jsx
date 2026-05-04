export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-orange rounded-full"></div>
          <span className="font-bold text-xl tracking-tight">DriveWay</span>
        </div>
        <div className="flex gap-8 text-sm text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Services</a>
          <a href="#" className="hover:text-white transition-colors">Fleet</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="text-sm text-gray-500">
          &copy; 2026 DriveWay. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
