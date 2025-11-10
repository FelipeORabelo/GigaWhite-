
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Logo } from '../components/icons';

const lineChartData = [
  { name: 'Jan', tasks: 4000 },
  { name: 'Fev', tasks: 3000 },
  { name: 'Mar', tasks: 5000 },
  { name: 'Abr', tasks: 4500 },
  { name: 'Mai', tasks: 6000 },
  { name: 'Jun', tasks: 5500 },
];

const barChartData = [
  { name: 'Marketing', resolved: 240 },
  { name: 'Vendas', resolved: 139 },
  { name: 'TI', resolved: 980 },
  { name: 'RH', resolved: 390 },
  { name: 'Financeiro', resolved: 480 },
];

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Here you would typically clear auth tokens etc.
        navigate('/login');
    };

  return (
    <div className="flex h-screen bg-light-gray dark:bg-black text-gray-800 dark:text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-dark-bg border-r border-gray-200 dark:border-gray-800 flex flex-col">
        <div className="h-20 flex items-center justify-center px-4 border-b border-gray-200 dark:border-gray-800">
          <Logo className="h-8 w-auto text-gray-900 dark:text-white" />
        </div>
        <nav className="flex-grow px-4 py-6">
          <NavLink to="/dashboard" className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 bg-light-gray dark:bg-gray-800 rounded-lg">
            <span className="ml-3">Home</span>
          </NavLink>
          <a href="#" className="flex items-center mt-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-light-gray dark:hover:bg-gray-800 rounded-lg">
            <span className="ml-3">Fluxos</span>
          </a>
          <a href="#" className="flex items-center mt-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-light-gray dark:hover:bg-gray-800 rounded-lg">
            <span className="ml-3">Relatórios</span>
          </a>
          <a href="#" className="flex items-center mt-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-light-gray dark:hover:bg-gray-800 rounded-lg">
            <span className="ml-3">Configurações</span>
          </a>
        </nav>
        <div className="px-4 py-6 border-t border-gray-200 dark:border-gray-800">
             <button onClick={handleLogout} className="w-full flex items-center px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-light-gray dark:hover:bg-gray-800 rounded-lg">
                <span className="ml-3">Logout</span>
             </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <button className="px-6 py-2 font-semibold text-white bg-electric-blue rounded-lg shadow-md hover:bg-opacity-90 transition-all duration-300 relative overflow-hidden">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></span>
              Criar Novo Fluxo
            </button>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-dark-bg p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800 transform hover:-translate-y-1 transition-transform">
              <h3 className="text-gray-500 dark:text-gray-400">Fluxos Ativos</h3>
              <p className="text-4xl font-bold mt-2">12</p>
            </div>
            <div className="bg-white dark:bg-dark-bg p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800 transform hover:-translate-y-1 transition-transform">
              <h3 className="text-gray-500 dark:text-gray-400">Tarefas Automatizadas (Mês)</h3>
              <p className="text-4xl font-bold mt-2">27,849</p>
            </div>
            <div className="bg-white dark:bg-dark-bg p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800 transform hover:-translate-y-1 transition-transform">
              <h3 className="text-gray-500 dark:text-gray-400">Erros Resolvidos (24h)</h3>
              <p className="text-4xl font-bold mt-2">3</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-dark-bg p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold mb-4">Tarefas por Mês</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none', color: '#fff' }}/>
                  <Legend />
                  <Line type="monotone" dataKey="tasks" stroke="#007BFF" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white dark:bg-dark-bg p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold mb-4">Erros Resolvidos por Departamento</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none' }}/>
                  <Legend />
                  <Bar dataKey="resolved" fill="#007BFF" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <footer className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
            GIGA WHITE Cloud — Powered by N8n.
        </footer>
      </main>
    </div>
  );
};

export default DashboardPage;
