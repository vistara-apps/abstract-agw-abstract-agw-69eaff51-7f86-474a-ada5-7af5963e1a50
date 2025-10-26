'use client';

import { useState } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { 
  PlusIcon, 
  RocketLaunchIcon, 
  CreditCardIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline';
import { DeployApp } from './DeployApp';
import { SubscriptionPlans } from './SubscriptionPlans';
import { MyApps } from './MyApps';

type Tab = 'overview' | 'deploy' | 'apps' | 'subscriptions';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const { address } = useAccount();
  const { data: balance } = useBalance({ address });

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Manage your SaaS applications and subscriptions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Wallet Balance</span>
              <ChartBarIcon className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-white">
              {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : '0.0000 ETH'}
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Active Apps</span>
              <RocketLaunchIcon className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-white">0</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Subscriptions</span>
              <CreditCardIcon className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-white">0</p>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="border-b border-gray-800">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === 'overview'
                    ? 'text-green-500 border-b-2 border-green-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('deploy')}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === 'deploy'
                    ? 'text-green-500 border-b-2 border-green-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Deploy App
              </button>
              <button
                onClick={() => setActiveTab('apps')}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === 'apps'
                    ? 'text-green-500 border-b-2 border-green-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                My Apps
              </button>
              <button
                onClick={() => setActiveTab('subscriptions')}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === 'subscriptions'
                    ? 'text-green-500 border-b-2 border-green-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Subscriptions
              </button>
            </nav>
          </div>

          <div className="p-8">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <RocketLaunchIcon className="h-16 w-16 text-gray-700 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Welcome to SaaSForge</h3>
                  <p className="text-gray-400 mb-6">Deploy your first decentralized SaaS application</p>
                  <button
                    onClick={() => setActiveTab('deploy')}
                    className="bg-green-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-400 transition-all inline-flex items-center gap-2"
                  >
                    <PlusIcon className="h-5 w-5" />
                    Deploy New App
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'deploy' && <DeployApp />}
            {activeTab === 'apps' && <MyApps />}
            {activeTab === 'subscriptions' && <SubscriptionPlans />}
          </div>
        </div>
      </div>
    </div>
  );
}
