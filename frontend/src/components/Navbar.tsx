import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLight = scrolled;

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isLight ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      {/* Utility bar */}
      <div className={`transition-all duration-300 overflow-hidden ${scrolled ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-10 opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex gap-6 text-xs font-medium text-white/90">
          {['For Individuals','For Businesses','For Universities','For Governments'].map(item => (
            <button key={item} className="hover:text-white transition-colors whitespace-nowrap">{item}</button>
          ))}
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3">
        <span className={`text-2xl font-black tracking-tight transition-colors duration-300 mr-2 ${isLight ? 'text-[#0056D2]' : 'text-white'}`}
          style={{ fontFamily: 'Montserrat, sans-serif' }}>
          coursera
        </span>

        <div className={`hidden lg:flex items-center gap-5 text-sm font-semibold transition-colors duration-300 ${isLight ? 'text-gray-700' : 'text-white'}`}>
          <button className="flex items-center gap-1 hover:opacity-70 transition-opacity">Explore <ChevronDown size={13} /></button>
          <button className="hover:opacity-70 transition-opacity">Degrees</button>
        </div>

        <div className={`flex-1 max-w-md mx-4 hidden md:flex items-center gap-2 rounded-full px-4 py-2 transition-all duration-300 ${
          isLight ? 'bg-gray-100 border border-gray-200' : 'bg-white/15 backdrop-blur-sm border border-white/25'
        }`}>
          <Search size={15} className={isLight ? 'text-gray-400' : 'text-white/60'} />
          <input
            className={`bg-transparent text-sm outline-none flex-1 ${isLight ? 'text-gray-700 placeholder-gray-400' : 'text-white placeholder-white/60'}`}
            placeholder="What do you want to learn?"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button className={`hidden md:block text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
            isLight ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
          }`}>Log In</button>
          <button className={`text-sm font-bold px-5 py-2 rounded-lg border-2 transition-all duration-200 ${
            isLight
              ? 'border-[#0056D2] text-[#0056D2] hover:bg-[#0056D2] hover:text-white'
              : 'border-white text-white hover:bg-white hover:text-[#0056D2]'
          }`}>Join for Free</button>
          <button className={`md:hidden p-2 ${isLight ? 'text-gray-700' : 'text-white'}`} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3">
          {['Explore','Degrees','Log In'].map(item => (
            <button key={item} className="text-sm font-semibold text-gray-700 text-left py-1 hover:text-[#0056D2] transition-colors">{item}</button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;