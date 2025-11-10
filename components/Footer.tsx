
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Logo } from './icons';

const socialLinks = [
  { name: 'LinkedIn', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> },
  { name: 'GitHub', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg> },
  { name: 'YouTube', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg> },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-light-gray dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo className="h-8 w-auto text-gray-900 dark:text-white" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Automatizar tudo. Conectar o impossível.</p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  <span className="sr-only">{item.name}</span>
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">Soluções</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Automação de Processos</a></li>
              <li><a href="#" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Integração de Sistemas</a></li>
              <li><a href="#" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Consultoria n8n</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">Empresa</h3>
            <ul className="mt-4 space-y-2">
              <li><NavLink to="/about" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Sobre nós</NavLink></li>
              <li><NavLink to="/blog" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Blog</NavLink></li>
              <li><NavLink to="/careers" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Carreiras</NavLink></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Privacidade</a></li>
              <li><a href="#" className="text-base text-gray-600 dark:text-gray-400 hover:text-electric-blue">Termos</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-8 text-center">
          <p className="text-base text-gray-500 dark:text-gray-400">&copy; {new Date().getFullYear()} GIGA WHITE Automação. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
