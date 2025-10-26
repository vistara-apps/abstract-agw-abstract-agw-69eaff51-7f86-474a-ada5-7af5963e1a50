'use client';

import { useConnect } from 'wagmi';
import { SparklesIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <section className="relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-8">
            <SparklesIcon className="h-5 w-5 text-green-500" />
            <span className="text-green-500 text-sm font-semibold">Powered by Abstract Global Wallet</span>
          </div>

          <h1 className="text-6xl font-bold text-white mb-6">
            Build the Future of <span className="text-green-500">SaaS</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Decentralized infrastructure for scalable, secure SaaS applications. 
            Seamlessly integrate Web3 without the complexity.
          </p>

          <div className="flex items-center justify-center gap-4 mb-16">
            <button
              onClick={handleConnect}
              className="bg-green-500 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-400 transition-all shadow-xl"
            >
              Get Started Free
            </button>
            <a
              href="#features"
              className="bg-gray-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-all border border-gray-700"
            >
              Learn More
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <ShieldCheckIcon className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">Secure by Default</h3>
              <p className="text-gray-400 text-sm">Smart contract-driven access control and permissions</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <BoltIcon className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">Lightning Fast</h3>
              <p className="text-gray-400 text-sm">Built on Abstract L2 for instant transactions</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <SparklesIcon className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">Web2 UX</h3>
              <p className="text-gray-400 text-sm">Familiar experience with Web3 benefits</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
