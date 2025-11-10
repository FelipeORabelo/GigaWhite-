
import React from 'react';

const benefits = [
  { title: 'Integração', description: 'Conecte qualquer API, serviço ou sistema sem limites.' },
  { title: 'Escalabilidade', description: 'Nossa infraestrutura cresce com a sua demanda.' },
  { title: 'Precisão', description: 'Execute tarefas complexas com 100% de acurácia.' },
  { title: 'Eficiência', description: 'Reduza custos operacionais e acelere seus resultados.' },
];

const partners = [
    'https://via.placeholder.com/150x60/cccccc/ffffff?text=Partner1',
    'https://via.placeholder.com/150x60/cccccc/ffffff?text=Partner2',
    'https://via.placeholder.com/150x60/cccccc/ffffff?text=Partner3',
    'https://via.placeholder.com/150x60/cccccc/ffffff?text=Partner4',
    'https://via.placeholder.com/150x60/cccccc/ffffff?text=Partner5',
    'https://via.placeholder.com/150x60/cccccc/ffffff?text=Partner6'
];

const HomePage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-white dark:bg-dark-bg">
          <div className="absolute inset-0 opacity-10 dark:opacity-20 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
          {/* Particle animation placeholder */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 dark:opacity-10"></div>
        </div>
        <div className="relative z-10 animate-fade-in-up">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
            Automatize <span className="text-electric-blue">tudo</span>.
            <br />
            Conecte o <span className="text-electric-blue">impossível</span>.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
            Transformamos processos em fluxos inteligentes via N8n.
          </p>
          <div className="mt-10">
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 text-lg font-bold text-white bg-electric-blue rounded-lg shadow-lg hover:bg-opacity-90 transform hover:-translate-y-1 transition-all duration-300"
            >
              Fale com um Especialista
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-light-gray dark:bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-8 bg-white dark:bg-dark-bg rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-transparent dark:border-gray-800"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{benefit.title}</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-gray-600 dark:text-gray-400 tracking-wider">
            Empresas que confiam na GIGA WHITE
          </h2>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center">
            {partners.map((partnerUrl, index) => (
              <div key={index} className="flex justify-center">
                <img className="h-10 filter grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100" src={partnerUrl} alt={`Partner ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
