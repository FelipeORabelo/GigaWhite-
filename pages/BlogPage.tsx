
import React from 'react';

const posts = [
  {
    title: '5 Maneiras de Automatizar seu E-commerce com n8n',
    summary: 'Descubra como a automação pode revolucionar sua operação de vendas online, desde o estoque até o pós-venda.',
    date: '15 de Julho, 2024',
    imageUrl: 'https://picsum.photos/800/600?random=1',
  },
  {
    title: 'Integração Contínua: O Futuro da Produtividade Empresarial',
    summary: 'Entenda os conceitos de CI/CD e como a GIGA WHITE aplica esses princípios para acelerar o desenvolvimento.',
    date: '02 de Julho, 2024',
    imageUrl: 'https://picsum.photos/800/600?random=2',
  },
  {
    title: 'Guia para Iniciantes: Criando seu Primeiro Fluxo no n8n',
    summary: 'Um passo a passo completo para você começar a automatizar tarefas em minutos, sem precisar de código.',
    date: '28 de Junho, 2024',
    imageUrl: 'https://picsum.photos/800/600?random=3',
  },
    {
    title: 'A Importância da Escalabilidade em Sistemas de Automação',
    summary: 'Saiba por que é crucial construir fluxos que cresçam junto com o seu negócio e como garantir isso.',
    date: '10 de Junho, 2024',
    imageUrl: 'https://picsum.photos/800/600?random=4',
  },
];

const BlogPage: React.FC = () => {
  return (
    <div className="py-20 bg-light-gray dark:bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Blog Técnico</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Insights sobre automação, produtividade e integrações.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="bg-white dark:bg-dark-bg rounded-xl shadow-lg overflow-hidden flex flex-col group transition-transform duration-300 hover:-translate-y-2">
              <div className="relative">
                <img src={post.imageUrl} alt={post.title} className="h-56 w-full object-cover"/>
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-all duration-300"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <p className="text-sm text-gray-500 dark:text-gray-400">{post.date}</p>
                <h2 className="mt-2 text-xl font-bold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300">
                  <a href="#">{post.title}</a>
                </h2>
                <p className="mt-3 text-gray-600 dark:text-gray-300 flex-grow">{post.summary}</p>
                 <div className="mt-4">
                    <a href="#" className="font-semibold text-electric-blue">Leia mais &rarr;</a>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
