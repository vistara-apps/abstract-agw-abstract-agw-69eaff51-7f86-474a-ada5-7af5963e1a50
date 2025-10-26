'use client';

import { CheckIcon } from '@heroicons/react/24/outline';

const plans = [
  {
    name: 'Starter',
    price: '0.01',
    duration: '30 days',
    features: [
      '1 SaaS Application',
      '1GB Storage',
      '10K Requests/month',
      'Basic Support',
      'Community Access'
    ]
  },
  {
    name: 'Professional',
    price: '0.05',
    duration: '30 days',
    features: [
      '5 SaaS Applications',
      '10GB Storage',
      '100K Requests/month',
      'Priority Support',
      'Advanced Analytics',
      'Custom Domains'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: '0.1',
    duration: '30 days',
    features: [
      'Unlimited Applications',
      '100GB Storage',
      'Unlimited Requests',
      '24/7 Support',
      'Advanced Analytics',
      'Custom Domains',
      'White Label',
      'Dedicated Infrastructure'
    ]
  }
];

export function SubscriptionPlans() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Subscription Plans</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`bg-black border rounded-xl p-6 ${
              plan.popular
                ? 'border-green-500 shadow-lg shadow-green-500/20'
                : 'border-gray-800'
            }`}
          >
            {plan.popular && (
              <div className="bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                POPULAR
              </div>
            )}

            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
            
            <div className="mb-6">
              <span className="text-4xl font-bold text-white">{plan.price}</span>
              <span className="text-gray-400 ml-2">ETH</span>
              <p className="text-gray-400 text-sm mt-1">{plan.duration}</p>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-300">
                  <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                plan.popular
                  ? 'bg-green-500 text-black hover:bg-green-400'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              Subscribe Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
