
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Entre em Contato</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Estamos prontos para transformar sua empresa. Fale conosco.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white dark:bg-dark-bg p-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-800">
            <form>
              <div className="grid grid-cols-1 gap-y-6">
                <div>
                  <label htmlFor="name" className="sr-only">Nome</label>
                  <input type="text" name="name" id="name" autoComplete="name" className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-electric-blue focus:border-electric-blue border-gray-300 dark:border-gray-700 rounded-md bg-transparent" placeholder="Nome completo" />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-electric-blue focus:border-electric-blue border-gray-300 dark:border-gray-700 rounded-md bg-transparent" placeholder="Email" />
                </div>
                <div>
                  <label htmlFor="company" className="sr-only">Empresa</label>
                  <input type="text" name="company" id="company" autoComplete="organization" className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-electric-blue focus:border-electric-blue border-gray-300 dark:border-gray-700 rounded-md bg-transparent" placeholder="Empresa" />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Mensagem</label>
                  <textarea id="message" name="message" rows={4} className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-electric-blue focus:border-electric-blue border-gray-300 dark:border-gray-700 rounded-md bg-transparent" placeholder="Sua mensagem"></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-electric-blue hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-electric-blue">
                    Enviar Mensagem
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Map and Info */}
          <div className="space-y-8">
            <div className="h-80 w-full bg-gray-300 dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.145833215918!2d-46.656571584406!3d-23.56309936754665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x2025b354a32b6b21!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1678886543210!5m2!1spt-BR!2sbr"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps"
                ></iframe>
            </div>
            <div className="text-center p-6 bg-light-gray dark:bg-gray-900/50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Ou fale pelo WhatsApp</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Clique no botão para iniciar uma conversa agora mesmo.</p>
                <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center px-6 py-3 text-base font-medium text-white bg-green-500 rounded-lg shadow-sm hover:bg-green-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                    Conversar no WhatsApp
                </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
