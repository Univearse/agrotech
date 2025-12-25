'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function AdminDataSubmissionsPage() {
  const [selectedTab, setSelectedTab] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState(null);

  // tomiwa: Sample batch data with different statuses
  const batches = [
    {
      id: 'BATCH-2024-001',
      agentName: 'John Adebayo',
      agentAvatar: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=40&h=40&fit=crop&crop=center',
      location: 'Lagos - Mile 12 Market',
      submissionDate: '2024-12-24 09:30 AM',
      itemCount: 45,
      status: 'pending',
      flags: ['outliers', 'missing_gps'],
      items: [
        { id: 1, product: 'Rice (Local)', unit: '50kg bag', price: 45000, gps: null, flag: 'missing_gps' },
        { id: 2, product: 'Tomatoes', unit: 'Big basket', price: 8500, gps: '6.5244, 3.3792', flag: null },
        { id: 3, product: 'Onions', unit: 'Big basket', price: 25000, gps: '6.5244, 3.3792', flag: 'outlier' },
        { id: 4, product: 'Beans (Brown)', unit: 'Paint bucket', price: 12000, gps: '6.5244, 3.3792', flag: null },
        { id: 5, product: 'Yam', unit: 'Tuber', price: 800, gps: '6.5244, 3.3792', flag: null }
      ]
    },
    {
      id: 'BATCH-2024-002',
      agentName: 'Fatima Ibrahim',
      agentAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      location: 'Kano - Sabon Gari Market',
      submissionDate: '2024-12-24 11:15 AM',
      itemCount: 32,
      status: 'approved',
      flags: [],
      items: []
    },
    {
      id: 'BATCH-2024-003',
      agentName: 'Chidi Okafor',
      agentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      location: 'Rivers - Mile 1 Market',
      submissionDate: '2024-12-24 02:45 PM',
      itemCount: 28,
      status: 'rejected',
      flags: ['incomplete_data'],
      items: []
    }
  ];

  // tomiwa: Filter batches based on selected tab
  const filteredBatches = batches.filter(batch => {
    return selectedTab === 'all' || batch.status === selectedTab;
  });

  // johnson: Get status badge styling
  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // johnson: Get flag badge styling
  const getFlagBadge = (flag) => {
    switch (flag) {
      case 'outlier':
        return 'bg-orange-100 text-orange-800';
      case 'missing_gps':
        return 'bg-red-100 text-red-800';
      case 'incomplete_data':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      {/* tomiwa: Stats overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">1,247</p>
              <p className="text-sm text-gray-600">Total Submissions</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">156</p>
              <p className="text-sm text-gray-600">Pending Review</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">23</p>
              <p className="text-sm text-gray-600">Flagged Items</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">94.2%</p>
              <p className="text-sm text-gray-600">Approval Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            
            {/* johnson: Tab filters */}
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
              {[
                { key: 'all', label: 'All Batches' },
                { key: 'pending', label: 'Pending' },
                { key: 'approved', label: 'Approved' },
                { key: 'rejected', label: 'Rejected' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setSelectedTab(tab.key)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedTab === tab.key
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* tomiwa: Actions */}
            <div className="flex space-x-3">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Bulk Approve
              </button>
              <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Export Data
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Main content area - responsive layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* johnson: Batches list */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Submission Batches</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {filteredBatches.map((batch) => (
                <div 
                  key={batch.id} 
                  className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                    selectedBatch?.id === batch.id ? 'bg-emerald-50 border-l-4 border-emerald-500' : ''
                  }`}
                  onClick={() => setSelectedBatch(batch)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Image
                        src={batch.agentAvatar}
                        alt={batch.agentName}
                        width={40}
                        height={40}
                        className="rounded-full mr-3"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900">{batch.id}</h4>
                        <p className="text-sm text-gray-600">{batch.agentName} • {batch.location}</p>
                        <p className="text-xs text-gray-500">{batch.submissionDate}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(batch.status)}`}>
                          {batch.status.charAt(0).toUpperCase() + batch.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{batch.itemCount} items</p>
                      {batch.flags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {batch.flags.map((flag, index) => (
                            <span key={index} className={`inline-flex px-1 py-0.5 text-xs rounded ${getFlagBadge(flag)}`}>
                              {flag.replace('_', ' ')}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* tomiwa: Batch details panel */}
        <div>
          {selectedBatch ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Batch Details</h3>
                  <button 
                    onClick={() => setSelectedBatch(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">{selectedBatch.id}</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Agent:</strong> {selectedBatch.agentName}</p>
                      <p><strong>Location:</strong> {selectedBatch.location}</p>
                      <p><strong>Submitted:</strong> {selectedBatch.submissionDate}</p>
                      <p><strong>Items:</strong> {selectedBatch.itemCount}</p>
                    </div>
                  </div>

                  {selectedBatch.status === 'pending' && (
                    <div className="space-y-3">
                      <h5 className="font-medium text-gray-900">Actions</h5>
                      <div className="space-y-2">
                        <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                          Approve Batch
                        </button>
                        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                          Reject Batch
                        </button>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                          Review Items
                        </button>
                      </div>
                    </div>
                  )}

                  {selectedBatch.flags.length > 0 && (
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">Flags</h5>
                      <div className="space-y-2">
                        {selectedBatch.flags.map((flag, index) => (
                          <div key={index} className="flex items-center p-2 bg-yellow-50 rounded-lg">
                            <svg className="w-4 h-4 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                            <span className="text-sm text-yellow-800">{flag.replace('_', ' ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedBatch.items.length > 0 && (
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">Sample Items</h5>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {selectedBatch.items.map((item) => (
                          <div key={item.id} className={`p-3 rounded-lg border ${
                            item.flag ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'
                          }`}>
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-sm font-medium text-gray-900">{item.product}</p>
                                <p className="text-xs text-gray-600">{item.unit}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-bold text-gray-900">₦{item.price.toLocaleString()}</p>
                                {item.flag && (
                                  <span className={`inline-flex px-1 py-0.5 text-xs rounded ${getFlagBadge(item.flag)}`}>
                                    {item.flag}
                                  </span>
                                )}
                              </div>
                            </div>
                            {!item.gps && (
                              <p className="text-xs text-red-600 mt-1">Missing GPS coordinates</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Batch</h3>
              <p className="text-gray-600">Click on a batch from the list to view its details and review the submitted data.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
