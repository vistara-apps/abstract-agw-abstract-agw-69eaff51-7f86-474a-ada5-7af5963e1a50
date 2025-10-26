'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { CloudArrowUpIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export function DeployApp() {
  const { address } = useAccount();
  const [appName, setAppName] = useState('');
  const [description, setDescription] = useState('');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploySuccess, setDeploySuccess] = useState(false);

  const handleDeploy = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDeploying(true);

    // Simulate deployment process
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsDeploying(false);
    setDeploySuccess(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setAppName('');
      setDescription('');
      setDeploySuccess(false);
    }, 3000);
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold text-white mb-6">Deploy New SaaS Application</h2>

      {deploySuccess ? (
        <div className="bg-green-500/10 border border-green-500 rounded-xl p-8 text-center">
          <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Deployment Successful!</h3>
          <p className="text-gray-400">Your SaaS application has been deployed to Abstract Testnet</p>
        </div>
      ) : (
        <form onSubmit={handleDeploy} className="space-y-6">
          <div>
            <label htmlFor="appName" className="block text-sm font-semibold text-white mb-2">
              Application Name
            </label>
            <input
              id="appName"
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              required
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500"
              placeholder="My Awesome SaaS"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-white mb-2">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500"
              placeholder="Describe your SaaS application..."
            />
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-white mb-2">Deployment Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Network:</span>
                <span className="text-white">Abstract Testnet</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Chain ID:</span>
                <span className="text-white">11124</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Deployer:</span>
                <span className="text-white font-mono text-xs">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isDeploying || !appName || !description}
            className="w-full bg-green-500 text-black px-6 py-4 rounded-lg font-bold hover:bg-green-400 transition-all disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isDeploying ? (
              <>
                <div className="h-5 w-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                Deploying...
              </>
            ) : (
              <>
                <CloudArrowUpIcon className="h-5 w-5" />
                Deploy Application
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
