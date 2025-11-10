
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { SunIcon, MoonIcon, Logo, MenuIcon, CloseIcon } from './icons';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Planos', path: '/pricing' },
  { name: 'Sobre', path: '/about' },
  { name: 'API', path: '/api-docs' },
  { name: 'Blog', path: '/blog' },
  { name: 'Carreiras', path: '/careers' },
  { name: 'Contato', path: '/contact' },
];

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors duration-300 ${
      isActive ? 'text-electric-blue' : 'text-gray-600 dark:text-gray-300 hover:text-electric-blue dark:hover:text-electric-blue'
    }`;
  
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-dark-bg/80 backdrop-blur-lg shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <NavLink to="/" className="flex-shrink-0">
            <Logo className="h-8 w-auto text-gray-900 dark:text-white" />
          </NavLink>

          <nav className="hidden lg:flex lg:items-center lg:space-x-8">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <NavLink to="/login" className="hidden sm:inline-block text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-electric-blue dark:hover:text-electric-blue transition-colors duration-300">
                Entrar
            </NavLink>
             <NavLink to="/dashboard" className="hidden sm:inline-block px-4 py-2 text-sm font-medium text-white bg-electric-blue rounded-md hover:bg-opacity-90 transition-all duration-300 shadow-sm">
                Dashboard
            </NavLink>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
            </button>
            <div className="lg:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-600 dark:text-gray-300">
                    {isMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                </button>
            </div>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-dark-bg border-t border-gray-200 dark:border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {navLinks.map((link) => (
                  <NavLink key={link.name} to={link.path} onClick={() => setIsMenuOpen(false)} className={({isActive}) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-light-gray dark:bg-gray-800 text-electric-blue' : 'text-gray-600 dark:text-gray-300 hover:bg-light-gray dark:hover:bg-gray-800'}`}>
                      {link.name}
                  </NavLink>
                ))}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4 flex items-center justify-center space-x-4">
                    <NavLink to="/login" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 text-base font-medium text-gray-600 dark:text-gray-300">
                        Entrar
                    </NavLink>
                    <NavLink to="/dashboard" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 text-base font-medium text-white bg-electric-blue rounded-md">
                        Dashboard
                    </NavLink>
                </div>
            </div>
        </div>
      )}
    </header>
  );
};

export default Header;
