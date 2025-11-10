
import React, { useState } from 'react';

const endpoints = [
  { method: 'POST', path: '/login', description: 'Autentica um usuário e retorna um token.' },
  { method: 'GET', path: '/get-fluxos', description: 'Retorna a lista de fluxos do usuário.' },
  { method: 'POST', path: '/create-fluxo', description: 'Cria um novo fluxo de automação.' },
  { method: 'PATCH', path: '/update-status', description: 'Atualiza o status de um fluxo existente.' },
];

const codeExamples: { [key: string]: string } = {
  '/login': `{\n  "email": "user@example.com",\n  "password": "your-secure-password"\n}`,
  '/get-fluxos': `// No request body required\n// Headers: { "Authorization": "Bearer YOUR_TOKEN" }`,
  '/create-fluxo': `{\n  "name": "New Customer Onboarding",\n  "trigger": "webhook",\n  "steps": [...]\n}`,
  '/update-status': `{\n  "fluxoId": "fluxo_12345",\n  "status": "active"\n}`,
};

const ApiDocsPage: React.FC = () => {
    const [activePath, setActivePath] = useState('/login');

    return (
    <div className="min-h-screen bg-light-gray dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row">
          {/* Sidebar */}
          <aside className="w-full md:w-1/4 lg:w-1/5 pr-8 mb-8 md:mb-0">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Endpoints</h2>
            <nav>
              <ul>
                {endpoints.map(ep => (
                  <li key={ep.path}>
                    <button
                      onClick={() => setActivePath(ep.path)}
                      className={`w-full text-left p-2 rounded-md transition-colors duration-200 ${activePath === ep.path ? 'bg-electric-blue/10 text-electric-blue' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
                    >
                      <span className={`font-mono text-sm font-bold ${ep.method === 'GET' ? 'text-green-500' : ep.method === 'POST' ? 'text-blue-500' : 'text-yellow-500'}`}>{ep.method}</span>
                      <span className="ml-2 text-gray-700 dark:text-gray-300">{ep.path}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8">
                <button className="w-full bg-electric-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-all">
                    Gerar Token de Acesso (Demo)
                </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="w-full md:w-3/4 lg:w-4/5">
            <div className="bg-white dark:bg-dark-bg p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800">
              <div className="flex items-center mb-2">
                <span className={`font-mono text-lg font-bold ${endpoints.find(e => e.path === activePath)?.method === 'GET' ? 'text-green-500' : endpoints.find(e => e.path === activePath)?.method === 'POST' ? 'text-blue-500' : 'text-yellow-500'}`}>
                    {endpoints.find(e => e.path === activePath)?.method}
                </span>
                <h1 className="ml-3 text-2xl font-bold font-mono text-gray-800 dark:text-gray-200">{activePath}</h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{endpoints.find(e => e.path === activePath)?.description}</p>
              
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Exemplo de Requisição</h3>
              <div className="bg-gray-900 rounded-lg p-4">
                <pre>
                  <code className="text-sm text-white font-mono whitespace-pre-wrap">
                    {codeExamples[activePath]}
                  </code>
                </pre>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ApiDocsPage;
