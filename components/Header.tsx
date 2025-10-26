'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { RocketLaunchIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="border-b border-gray-800 bg-black">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RocketLaunchIcon className="h-8 w-8 text-green-500" />
            <h1 className="text-2xl font-bold text-white">SaaSForge</h1>
          </div>

          <nav className="flex items-center gap-6">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="bg-green-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-green-400 transition-all shadow-lg"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <div className="bg-gray-900 px-4 py-2 rounded-lg border border-gray-700">
                  <p className="text-sm text-gray-400">Connected</p>
                  <p className="text-white font-mono text-sm">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition-all"
                >
                  Disconnect
                </button>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
