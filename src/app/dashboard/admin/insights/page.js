'use client';

import { useState } from 'react';

export default function AdminInsightsPage() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('price_trends');

  return (
    <div>
      {/* tomiwa: Filters and controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            
            {/* johnson: Time range selector */}
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
              {[
                { key: '7d', label: '7 Days' },
                { key: '30d', label: '30 Days' },
                { key: '90d', label: '3 Months' },
                { key: '1y', label: '1 Year' }
              ].map((range) => (
                <button
                  key={range.key}
                  onClick={() => setSelectedTimeRange(range.key)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedTimeRange === range.key
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>

            {/* tomiwa: Export and refresh */}
            <div className="flex space-x-3">
              <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Export Report
              </button>
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Refresh Data
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Key metrics overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Price Change</p>
              <p className="text-2xl font-bold text-green-600">+8.5%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Markets Tracked</p>
              <p className="text-2xl font-bold text-gray-900">247</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Data Points</p>
              <p className="text-2xl font-bold text-gray-900">12.4K</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Forecast Accuracy</p>
              <p className="text-2xl font-bold text-gray-900">87.3%</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Main analytics grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* johnson: Price trends chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Price Trends</h3>
            <p className="text-sm text-gray-600">Major commodities price movement over time</p>
          </div>
          <div className="p-6">
            <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p className="text-gray-600">Interactive price trend chart</p>
                <p className="text-sm text-gray-500">Rice, Tomatoes, Onions, Beans, Yam</p>
              </div>
            </div>
          </div>
        </div>

        {/* tomiwa: Top performing commodities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Rising Items</h3>
            <p className="text-sm text-gray-600">Biggest price increases</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                { name: 'Onions', change: '+15.2%', price: '₦12,000', color: 'text-green-600' },
                { name: 'Rice (Local)', change: '+8.5%', price: '₦45,000', color: 'text-green-600' },
                { name: 'Beans (Brown)', change: '+6.3%', price: '₦18,500', color: 'text-green-600' },
                { name: 'Yam', change: '+4.1%', price: '₦800', color: 'text-green-600' },
                { name: 'Plantain', change: '-2.8%', price: '₦300', color: 'text-red-600' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.price}</p>
                  </div>
                  <span className={`font-bold ${item.color}`}>
                    {item.change}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Market comparisons and regional data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* johnson: Market comparisons */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Market Comparisons</h3>
            <p className="text-sm text-gray-600">Price variations across major markets</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                { market: 'Mile 12 Market (Lagos)', product: 'Rice 50kg', price: '₦45,000', status: 'high' },
                { market: 'Sabon Gari (Kano)', product: 'Rice 50kg', price: '₦42,500', status: 'medium' },
                { market: 'Mile 1 Market (Rivers)', product: 'Rice 50kg', price: '₦46,200', status: 'high' },
                { market: 'Wuse Market (Abuja)', product: 'Rice 50kg', price: '₦44,800', status: 'medium' },
                { market: 'Central Market (Kaduna)', product: 'Rice 50kg', price: '₦41,000', status: 'low' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{item.market}</p>
                    <p className="text-sm text-gray-600">{item.product}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{item.price}</p>
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                      item.status === 'high' ? 'bg-red-100 text-red-800' :
                      item.status === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* tomiwa: Regional heatmap */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">State/Market Heatmap</h3>
            <p className="text-sm text-gray-600">Price activity by region</p>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-gray-600">Interactive Nigeria Map</p>
                <p className="text-sm text-gray-500">Color-coded by price levels</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Forecasting section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Price Forecasting</h3>
              <p className="text-sm text-gray-600">AI-powered predictions for next 30 days</p>
            </div>
            <div className="flex space-x-2">
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                Configure Model
              </button>
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                Export Forecast
              </button>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { product: 'Rice (Local)', current: '₦45,000', predicted: '₦47,200', change: '+4.9%', confidence: '87%' },
              { product: 'Tomatoes', current: '₦8,500', predicted: '₦7,800', change: '-8.2%', confidence: '92%' },
              { product: 'Onions', current: '₦12,000', predicted: '₦13,500', change: '+12.5%', confidence: '85%' },
              { product: 'Beans (Brown)', current: '₦18,500', predicted: '₦19,200', change: '+3.8%', confidence: '89%' }
            ].map((forecast, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">{forecast.product}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current:</span>
                    <span className="font-medium">{forecast.current}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Predicted:</span>
                    <span className="font-medium">{forecast.predicted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Change:</span>
                    <span className={`font-bold ${
                      forecast.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {forecast.change}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confidence:</span>
                    <span className="font-medium text-blue-600">{forecast.confidence}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
