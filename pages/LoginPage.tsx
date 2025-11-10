
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Logo } from '../components/icons';
import { useTheme } from '../contexts/ThemeContext';

const LoginPage: React.FC = () => {
  const { theme } = useTheme();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-gray dark:bg-dark-bg transition-colors duration-300 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <NavLink to="/">
                <Logo className="h-12 w-auto mx-auto text-gray-900 dark:text-white" />
            </NavLink>
        </div>
        <div className="bg-white dark:bg-gray-900/50 p-8 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800">
          <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white mb-1">Bem-vindo de volta</h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Acesse sua conta para continuar.</p>
          <form className="space-y-6">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input 
                id="email" 
                name="email" 
                type="email" 
                autoComplete="email" 
                required 
                className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-all" 
                placeholder="E-mail"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Senha</label>
              <input 
                id="password" 
                name="password" 
                type="password" 
                autoComplete="current-password" 
                required 
                className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-all" 
                placeholder="Senha"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
                <a href="#" className="font-medium text-electric-blue hover:underline">Esqueci minha senha</a>
            </div>
            <div>
              <NavLink
                to="/dashboard"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-electric-blue hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-electric-blue transition-all transform hover:scale-105"
              >
                Entrar
              </NavLink>
            </div>
          </form>
          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Não tem uma conta?{' '}
            <a href="#" className="font-medium text-electric-blue hover:underline">
              Criar conta
            </a>
          </p>
        </div>
        <div className="mt-6 text-center text-sm text-gray-500">
            <button className="hover:underline">Português (BR)</button> | <button className="hover:underline">English (US)</button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
