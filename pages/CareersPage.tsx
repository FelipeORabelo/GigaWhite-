
import React from 'react';

const jobs = [
  { title: 'Desenvolvedor N8n', location: 'Remoto', type: 'Tempo Integral' },
  { title: 'Engenheiro de Integração', location: 'Remoto', type: 'Tempo Integral' },
  { title: 'Especialista em IA', location: 'São Paulo, SP', type: 'Híbrido' },
  { title: 'Product Manager', location: 'Remoto', type: 'Tempo Integral' },
];

const CareersPage: React.FC = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Faça parte da GIGA WHITE</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Na GIGA WHITE, não automatizamos apenas sistemas — automatizamos o futuro. Junte-se a uma equipe que está na vanguarda da inovação tecnológica.
          </p>
        </section>

        <section className="mt-16 max-w-4xl mx-auto">
          <div className="space-y-6">
            {jobs.map((job, index) => (
              <div key={index} className="bg-white dark:bg-dark-bg p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between hover:border-electric-blue transition-all duration-300">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{job.title}</h2>
                  <p className="mt-1 text-gray-500 dark:text-gray-400">{job.location} &bull; {job.type}</p>
                </div>
                <div className="mt-4 sm:mt-0">
                  <button className="px-6 py-2 font-semibold text-white bg-electric-blue rounded-md hover:bg-opacity-90 transition-colors duration-300">
                    Candidatar-se
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CareersPage;
