
import React from 'react';

const timeline = [
  { year: '2021', event: 'Fundação da GIGA WHITE com a missão de democratizar a automação.' },
  { year: '2022', event: 'Primeiros 100 clientes e expansão da equipe de engenharia.' },
  { year: '2023', event: 'Lançamento da plataforma GIGA WHITE Cloud e parceria com n8n.' },
  { year: '2024', event: 'Reconhecimento como líder em soluções de integração inteligente.' },
];

const values = [
    { name: 'Inovação', description: 'Buscamos constantemente novas formas de resolver problemas complexos.'},
    { name: 'Precisão', description: 'Nosso compromisso é com a execução impecável e resultados confiáveis.'},
    { name: 'Escalabilidade', description: 'Construímos soluções que acompanham o crescimento dos nossos clientes.'},
    { name: 'Confiança', description: 'A base de nossas parcerias é a transparência e a segurança.'},
];

const AboutPage: React.FC = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Section */}
        <section className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Nossa Missão é a sua Eficiência</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            A GIGA WHITE nasceu para eliminar tarefas manuais e conectar sistemas de forma inteligente. Nossa missão é levar automação a todas as empresas, transformando potencial em performance.
          </p>
        </section>

        {/* Team Image Section */}
        <section className="mt-16">
          <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/1600/900?grayscale" alt="Equipe GIGA WHITE" className="w-full h-full object-cover" />
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mt-20">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Nossa Jornada</h2>
            <div className="relative">
                <div className="absolute left-1/2 h-full w-0.5 bg-gray-200 dark:bg-gray-700 transform -translate-x-1/2"></div>
                {timeline.map((item, index) => (
                    <div key={index} className={`flex items-center w-full mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                        <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                            <div className={`p-6 bg-white dark:bg-dark-bg rounded-lg shadow-md border border-gray-200 dark:border-gray-800 text-${index % 2 === 0 ? 'right' : 'left'}`}>
                                <h3 className="text-xl font-bold text-electric-blue">{item.year}</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">{item.event}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
        
        {/* Values Section */}
        <section className="mt-20">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Nossos Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map(value => (
                    <div key={value.name} className="p-6 bg-light-gray dark:bg-gray-900/50 rounded-lg text-center">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{value.name}</h3>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">{value.description}</p>
                    </div>
                ))}
            </div>
        </section>

      </div>
    </div>
  );
};

export default AboutPage;
