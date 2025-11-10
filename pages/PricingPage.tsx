
import React from 'react';

const plans = [
  {
    name: 'Básico',
    price: 'R$ 199',
    period: '/mês',
    features: ['Até 3 fluxos ativos', '10.000 execuções/mês', 'Suporte via e-mail', 'Setup inicial'],
    popular: false,
  },
  {
    name: 'Profissional',
    price: 'R$ 499',
    period: '/mês',
    features: ['Até 10 fluxos ativos', '50.000 execuções/mês', 'Múltiplas integrações', 'Suporte prioritário via chat', 'Dashboard de analytics'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Customizado',
    period: '',
    features: ['Fluxos ilimitados', 'Execuções ilimitadas', 'Relatórios avançados', 'Suporte dedicado 24/7', 'Consultoria e SLA'],
    popular: false,
  },
];

const PricingPage: React.FC = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Planos Flexíveis para sua Empresa</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Escolha o plano que impulsiona o seu crescimento.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl bg-white dark:bg-dark-bg border transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${
                plan.popular ? 'border-electric-blue shadow-xl' : 'border-gray-200 dark:border-gray-800 shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 text-sm font-semibold text-white bg-electric-blue rounded-full">MAIS POPULAR</span>
                </div>
              )}
              <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white">{plan.name}</h3>
              <div className="mt-4 text-center">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">{plan.price}</span>
                {plan.period && <span className="text-base font-medium text-gray-500 dark:text-gray-400">{plan.period}</span>}
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className="flex-shrink-0 h-6 w-6 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <button className={`w-full px-6 py-3 text-lg font-semibold rounded-lg transition-all duration-300 ${
                  plan.popular ? 'text-white bg-electric-blue hover:bg-opacity-90' : 'text-electric-blue bg-light-gray dark:bg-gray-800/50 hover:bg-gray-200 dark:hover:bg-gray-700/50'
                }`}>
                  Contratar Agora
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
