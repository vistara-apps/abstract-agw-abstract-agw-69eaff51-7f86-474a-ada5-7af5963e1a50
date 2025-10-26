'use client';

import { RocketLaunchIcon } from '@heroicons/react/24/outline';

export function MyApps() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">My Applications</h2>

      <div className="text-center py-16">
        <RocketLaunchIcon className="h-16 w-16 text-gray-700 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">No Applications Yet</h3>
        <p className="text-gray-400 mb-6">Deploy your first SaaS application to get started</p>
      </div>
    </div>
  );
}
