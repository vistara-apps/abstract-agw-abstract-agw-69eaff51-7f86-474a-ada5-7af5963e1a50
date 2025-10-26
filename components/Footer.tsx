'use client';

export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-black py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">SaaSForge</h3>
            <p className="text-gray-400 text-sm">
              Decentralized SaaS platform with seamless Web2-Web3 integration.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="text-gray-400 hover:text-white">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Documentation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://docs.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">Abstract Docs</a></li>
              <li><a href="https://explorer.testnet.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">Block Explorer</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Network</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Abstract Testnet</li>
              <li className="text-gray-400">Chain ID: 11124</li>
              <li className="text-gray-400">Built on ZK Stack</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2024 SaaSForge. Built on Abstract Global Wallet.
          </p>
        </div>
      </div>
    </footer>
  );
}
