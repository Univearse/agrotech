'use client';

import { useState } from 'react';

export default function AdminReportsPage() {
  const [selectedReportType, setSelectedReportType] = useState('pricing_trends');
  const [dateRange, setDateRange] = useState('30d');
  const [selectedFormat, setSelectedFormat] = useState('csv');

  // tomiwa: Report types with descriptions
  const reportTypes = [
    {
      id: 'pricing_trends',
      name: 'Pricing Trends Report',
      description: 'Comprehensive price analysis across all commodities and markets',
      icon: '📈',
      fields: ['Product', 'Market', 'Date', 'Price', 'Change %', 'Volume']
    },
    {
      id: 'commodity_distribution',
      name: 'Commodity Distribution',
      description: 'Geographic distribution and availability of commodities',
      icon: '🌾',
      fields: ['Product', 'State', 'Market Count', 'Avg Price', 'Availability']
    },
    {
      id: 'market_comparison',
      name: 'Market Comparison',
      description: 'Side-by-side comparison of prices across different markets',
      icon: '🏪',
      fields: ['Market', 'Location', 'Product Count', 'Avg Price', 'Price Range']
    },
    {
      id: 'agent_performance',
      name: 'Agent Performance',
      description: 'Data collection performance and accuracy metrics',
      icon: '👥',
      fields: ['Agent', 'Submissions', 'Accuracy %', 'Markets Covered', 'Last Active']
    },
    {
      id: 'seasonal_analysis',
      name: 'Seasonal Analysis',
      description: 'Seasonal price patterns and trends analysis',
      icon: '🗓️',
      fields: ['Product', 'Season', 'Avg Price', 'Peak Month', 'Volatility']
    }
  ];

  // johnson: Recent exports history
  const recentExports = [
    {
      id: 1,
      name: 'Pricing Trends - December 2024',
      type: 'pricing_trends',
      format: 'xlsx',
      size: '2.4 MB',
      date: '2024-12-24 10:30 AM',
      status: 'completed'
    },
    {
      id: 2,
      name: 'Market Comparison - Q4 2024',
      type: 'market_comparison',
      format: 'csv',
      size: '1.8 MB',
      date: '2024-12-23 03:15 PM',
      status: 'completed'
    },
    {
      id: 3,
      name: 'Agent Performance - November',
      type: 'agent_performance',
      format: 'pdf',
      size: '856 KB',
      date: '2024-12-22 09:45 AM',
      status: 'completed'
    }
  ];

  return (
    <div>
      {/* tomiwa: Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">47</p>
              <p className="text-sm text-gray-600">Reports Generated</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">12.4K</p>
              <p className="text-sm text-gray-600">Records Available</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">247</p>
              <p className="text-sm text-gray-600">Markets Tracked</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">24h</p>
              <p className="text-sm text-gray-600">Data Freshness</p>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* johnson: Report generator */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Generate New Report</h3>
              <p className="text-sm text-gray-600 mt-1">
                Select report type and configure parameters
              </p>
            </div>
            <div className="p-6">
              
              {/* tomiwa: Report type selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Report Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {reportTypes.map((type) => (
                    <div
                      key={type.id}
                      onClick={() => setSelectedReportType(type.id)}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedReportType === type.id
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start">
                        <span className="text-2xl mr-3">{type.icon}</span>
                        <div>
                          <h4 className="font-medium text-gray-900">{type.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{type.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* johnson: Configuration options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                
                {/* tomiwa: Date range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date Range
                  </label>
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 3 months</option>
                    <option value="1y">Last year</option>
                    <option value="custom">Custom range</option>
                  </select>
                </div>

                {/* tomiwa: Export format */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Export Format
                  </label>
                  <select
                    value={selectedFormat}
                    onChange={(e) => setSelectedFormat(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="csv">CSV (Comma Separated)</option>
                    <option value="xlsx">Excel (.xlsx)</option>
                    <option value="pdf">PDF Report</option>
                    <option value="json">JSON Data</option>
                  </select>
                </div>
              </div>

              {/* tomiwa: Selected report preview */}
              {selectedReportType && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">
                    {reportTypes.find(t => t.id === selectedReportType)?.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    This report will include the following fields:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {reportTypes.find(t => t.id === selectedReportType)?.fields.map((field, index) => (
                      <span key={index} className="px-2 py-1 bg-white text-gray-700 text-xs rounded border">
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* johnson: Generate button */}
              <div className="flex space-x-3">
                <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-lg font-medium transition-colors">
                  Generate Report
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-medium transition-colors">
                  Preview
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* tomiwa: Recent exports and quick actions */}
        <div className="space-y-6">
          
          {/* johnson: Recent exports */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Recent Exports</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentExports.map((export_item) => (
                  <div key={export_item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{export_item.name}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-gray-500">{export_item.format.toUpperCase()}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{export_item.size}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{export_item.date}</p>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* tomiwa: Quick export templates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Quick Export</h3>
              <p className="text-sm text-gray-600 mt-1">
                Pre-configured report templates
              </p>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium text-left transition-colors">
                  📊 Today's Price Summary
                </button>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium text-left transition-colors">
                  📈 Weekly Trends Report
                </button>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg text-sm font-medium text-left transition-colors">
                  🏪 Market Directory
                </button>
                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg text-sm font-medium text-left transition-colors">
                  👥 Agent Performance
                </button>
              </div>
            </div>
          </div>

          {/* tomiwa: Export settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Export Settings</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Auto-schedule reports</span>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Email notifications</span>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Include metadata</span>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
