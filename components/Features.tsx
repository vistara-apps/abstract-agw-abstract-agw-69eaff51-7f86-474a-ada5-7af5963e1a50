'use client';

import { 
  CloudIcon, 
  LockClosedIcon, 
  CodeBracketIcon, 
  UserGroupIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: CloudIcon,
    title: 'Decentralized Hosting & Compute',
    description: 'Deploy and scale SaaS applications without traditional server management. Enhanced resilience and uptime with Web3 infrastructure.',
    benefits: ['Censorship resistant', 'Enhanced uptime', 'Reduced ops overhead']
  },
  {
    icon: LockClosedIcon,
    title: 'Smart Contract Access Control',
    description: 'Manage subscriptions, features, and permissions on-chain with transparent and tamper-proof control.',
    benefits: ['Transparent pricing', 'Secure permissions', 'Automated billing']
  },
  {
    icon: CodeBracketIcon,
    title: 'Web2 to Web3 Integration',
    description: 'Use familiar frameworks while leveraging blockchain benefits. Abstract away Web3 complexities with our SDKs and APIs.',
    benefits: ['Easy integration', 'Rapid development', 'No blockchain expertise needed']
  },
  {
    icon: UserGroupIcon,
    title: 'Abstracted Wallet & Identity',
    description: 'Seamless authentication with AGW. Social logins, gasless transactions, and familiar UX for end-users.',
    benefits: ['Social login support', 'Gasless transactions', 'No seed phrases']
  }
];

export function Features() {
  return (
    <section id="features" className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need to Build
          </h2>
          <p className="text-xl text-gray-400">
            Powerful features for modern SaaS applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-green-500/50 transition-all"
            >
              <feature.icon className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-300">
                    <div className="h-1.5 w-1.5 bg-green-500 rounded-full"></div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
