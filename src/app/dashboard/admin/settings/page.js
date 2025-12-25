'use client';

import { useState } from 'react';

export default function AdminSettingsPage() {
  const [selectedTab, setSelectedTab] = useState('roles');

  // tomiwa: Sample data for different settings sections
  const roles = [
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access and control',
      users: 2,
      permissions: ['all']
    },
    {
      id: 2,
      name: 'Admin',
      description: 'Administrative access with some restrictions',
      users: 5,
      permissions: ['manage_agents', 'review_data', 'generate_reports']
    },
    {
      id: 3,
      name: 'Data Reviewer',
      description: 'Can review and approve data submissions',
      users: 12,
      permissions: ['review_data', 'view_reports']
    },
    {
      id: 4,
      name: 'Agent',
      description: 'Data collection agents',
      users: 247,
      permissions: ['submit_data', 'view_own_data']
    }
  ];

  const payoutSettings = {
    baseRate: 50,
    bonusThreshold: 100,
    bonusRate: 75,
    accuracyBonus: 25,
    paymentSchedule: 'weekly',
    minimumPayout: 500
  };

  return (
    <div>
      {/* tomiwa: Tab navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6">
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {[
              { key: 'roles', label: 'Roles & Permissions', icon: '👥' },
              { key: 'payouts', label: 'Payout Settings', icon: '💰' },
              { key: 'platform', label: 'Platform Config', icon: '⚙️' },
              { key: 'notifications', label: 'Notifications', icon: '🔔' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSelectedTab(tab.key)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedTab === tab.key
                    ? 'bg-white text-emerald-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* tomiwa: Roles & Permissions tab */}
      {selectedTab === 'roles' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">User Roles</h3>
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Create New Role
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {roles.map((role) => (
                  <div key={role.id} className="border border-gray-200 rounded-lg p-4 hover:border-emerald-300 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{role.name}</h4>
                      <span className="text-sm text-gray-500">{role.users} users</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{role.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {role.permissions.slice(0, 3).map((permission, index) => (
                        <span key={index} className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs rounded">
                          {permission.replace('_', ' ')}
                        </span>
                      ))}
                      {role.permissions.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{role.permissions.length - 3} more
                        </span>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                        Edit
                      </button>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        View Users
                      </button>
                      {role.id > 2 && (
                        <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* johnson: Permissions matrix */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Permissions Matrix</h3>
              <p className="text-sm text-gray-600 mt-1">
                Manage what each role can access and modify
              </p>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="text-left text-sm font-medium text-gray-700 pb-3">Permission</th>
                    <th className="text-center text-sm font-medium text-gray-700 pb-3">Super Admin</th>
                    <th className="text-center text-sm font-medium text-gray-700 pb-3">Admin</th>
                    <th className="text-center text-sm font-medium text-gray-700 pb-3">Data Reviewer</th>
                    <th className="text-center text-sm font-medium text-gray-700 pb-3">Agent</th>
                  </tr>
                </thead>
                <tbody className="space-y-2">
                  {[
                    'Manage Users',
                    'Review Data Submissions',
                    'Generate Reports',
                    'Manage Markets',
                    'System Configuration',
                    'View Analytics',
                    'Export Data',
                    'Manage Payouts'
                  ].map((permission, index) => (
                    <tr key={index} className="border-t border-gray-100">
                      <td className="py-3 text-sm text-gray-900">{permission}</td>
                      <td className="py-3 text-center">
                        <span className="w-4 h-4 bg-green-500 rounded-full inline-block"></span>
                      </td>
                      <td className="py-3 text-center">
                        <span className={`w-4 h-4 ${index < 6 ? 'bg-green-500' : 'bg-gray-300'} rounded-full inline-block`}></span>
                      </td>
                      <td className="py-3 text-center">
                        <span className={`w-4 h-4 ${index < 3 ? 'bg-green-500' : 'bg-gray-300'} rounded-full inline-block`}></span>
                      </td>
                      <td className="py-3 text-center">
                        <span className={`w-4 h-4 ${index === 5 ? 'bg-green-500' : 'bg-gray-300'} rounded-full inline-block`}></span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* tomiwa: Payout Settings tab */}
      {selectedTab === 'payouts' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Agent Payout Configuration</h3>
              <p className="text-sm text-gray-600 mt-1">
                Configure payment rates and bonus structures for data collection agents
              </p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* johnson: Basic rates */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Basic Rates</h4>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Base Rate per Submission (₦)
                    </label>
                    <input
                      type="number"
                      value={payoutSettings.baseRate}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum Payout Amount (₦)
                    </label>
                    <input
                      type="number"
                      value={payoutSettings.minimumPayout}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Payment Schedule
                    </label>
                    <select
                      value={payoutSettings.paymentSchedule}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>
                </div>

                {/* tomiwa: Bonus structure */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Bonus Structure</h4>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Volume Bonus Threshold (submissions/month)
                    </label>
                    <input
                      type="number"
                      value={payoutSettings.bonusThreshold}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Volume Bonus Rate (₦)
                    </label>
                    <input
                      type="number"
                      value={payoutSettings.bonusRate}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Accuracy Bonus (95%+ accuracy) (₦)
                    </label>
                    <input
                      type="number"
                      value={payoutSettings.accuracyBonus}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex space-x-3">
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Save Changes
                  </button>
                  <button className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Reset to Default
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* johnson: Payout history */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Recent Payouts</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {[
                  { period: 'Week 51, 2024', agents: 247, amount: 1245000, status: 'completed' },
                  { period: 'Week 50, 2024', agents: 239, amount: 1189500, status: 'completed' },
                  { period: 'Week 49, 2024', agents: 234, amount: 1156000, status: 'completed' }
                ].map((payout, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{payout.period}</p>
                      <p className="text-sm text-gray-600">{payout.agents} agents paid</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">₦{payout.amount.toLocaleString()}</p>
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        {payout.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* tomiwa: Platform Configuration tab */}
      {selectedTab === 'platform' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">General Settings</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Platform Name
                  </label>
                  <input
                    type="text"
                    defaultValue="FoodInsights"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Currency
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                    <option value="NGN">Nigerian Naira (₦)</option>
                    <option value="USD">US Dollar ($)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data Retention Period (days)
                  </label>
                  <input
                    type="number"
                    defaultValue="365"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max File Upload Size (MB)
                  </label>
                  <input
                    type="number"
                    defaultValue="10"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Data Quality Settings</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Auto-approve submissions above accuracy threshold</p>
                    <p className="text-sm text-gray-600">Automatically approve data with 95%+ accuracy</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Flag price outliers</p>
                    <p className="text-sm text-gray-600">Mark prices that deviate significantly from market average</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Require GPS coordinates</p>
                    <p className="text-sm text-gray-600">Make GPS location mandatory for all submissions</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* tomiwa: Notifications tab */}
      {selectedTab === 'notifications' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Email Notifications</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {[
                  { title: 'New agent registrations', description: 'Get notified when new agents apply', enabled: true },
                  { title: 'Data submission alerts', description: 'Alerts for new data submissions requiring review', enabled: true },
                  { title: 'System errors', description: 'Critical system error notifications', enabled: true },
                  { title: 'Weekly reports', description: 'Automated weekly summary reports', enabled: false },
                  { title: 'Payout confirmations', description: 'Notifications when payouts are processed', enabled: true }
                ].map((notification, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{notification.title}</p>
                      <p className="text-sm text-gray-600">{notification.description}</p>
                    </div>
                    <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                      notification.enabled ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notification.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">SMS Notifications</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {[
                  { title: 'Critical system alerts', description: 'Emergency system notifications via SMS', enabled: true },
                  { title: 'Agent payout notifications', description: 'SMS alerts to agents about payments', enabled: false },
                  { title: 'Data approval confirmations', description: 'SMS confirmations for approved submissions', enabled: false }
                ].map((notification, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{notification.title}</p>
                      <p className="text-sm text-gray-600">{notification.description}</p>
                    </div>
                    <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                      notification.enabled ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notification.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* johnson: Save changes button */}
      <div className="flex justify-end">
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
          Save All Changes
        </button>
      </div>
    </div>
  );
}
