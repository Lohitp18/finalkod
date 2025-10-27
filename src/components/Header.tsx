import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Videos', href: '#videos' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Registration', href: '#registration' },
    { name: 'Contact', href: '#contact' },
  ];


  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <a href="#home" className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-700 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-base sm:text-xl">KOD</span>
            </div>
            <div className="hidden sm:block">
              <h1 className={`font-bold text-lg sm:text-xl transition-colors ${isScrolled ? 'text-red-800' : 'text-white'}`}>
                Kesarad Onji Dina
              </h1>
              <p className={`text-xs transition-colors ${isScrolled ? 'text-gray-600' : 'text-gray-200'}`}>
                ISE Dept & TechGeekz
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium text-sm xl:text-base transition-all duration-200 hover:text-yellow-500 relative group ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

         
          

          <button
            className="lg:hidden p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className={`transition-transform ${isScrolled ? 'text-gray-700' : 'text-white'}`} size={24} />
            ) : (
              <Menu className={`transition-transform ${isScrolled ? 'text-gray-700' : 'text-white'}`} size={24} />
            )}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div
        className={`lg:hidden fixed top-16 sm:top-20 right-0 bottom-0 w-full sm:w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto">
          <div className="px-6 py-6 space-y-1">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-3 px-4 text-gray-700 font-medium hover:text-red-700 hover:bg-red-50 rounded-lg transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="px-6 py-4 border-t">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Language</p>
           
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
