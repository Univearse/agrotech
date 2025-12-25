'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AuthPage() {
  // tomiwa: State to track which role card is selected
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <div className="min-h-screen bg-soft-bg font-inter">
      {/* tomiwa: Single top header with logo and primary CTA */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* johnson: Logo section */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <h1 className="text-xl font-bold text-neutral-dark font-inter">
                  FoodInsights
                </h1>
              </Link>
            </div>

            {/* tomiwa: Primary CTA - Become a Data Collector */}
            <Link 
              href="/agent-registration"
              className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-2 rounded-lg transition-colors text-sm"
            >
              Become a Data Collector
            </Link>
          </div>
        </div>
      </header>

      {/* tomiwa: Subtle back to home link above content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link 
          href="/"
          className="inline-flex items-center text-sm text-gray-600 hover:text-primary transition-colors mb-8"
        >
          ← Back to Home
        </Link>
      </div>

      {/* tomiwa: Main content area with role selection - professional design */}
      <main className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* tomiwa: Page header with professional typography */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-dark mb-4 font-inter">
              Access Platform
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose your role to access the appropriate dashboard and features
            </p>
          </div>

          {/* tomiwa: Professional role selection cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* tomiwa: Data Collector (Agent) Card - professional design */}
            <div 
              className={`group cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-xl ${
                selectedRole === 'agent' ? 'ring-2 ring-primary ring-offset-2' : ''
              }`}
              onClick={() => setSelectedRole('agent')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedRole('agent')}
              tabIndex={0}
              role="button"
              aria-label="Select Data Collector role"
            >
              <div className="bg-white rounded-xl shadow-sm hover:shadow-md p-8 border border-gray-100 hover:border-gray-200 transition-all duration-200 hover:-translate-y-1">
                {/* tomiwa: Card header with professional portrait and title */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=64&h=64&fit=crop&crop=center"
                      alt="Data Collector"
                      width={64}
                      height={64}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h2 className="text-xl font-semibold text-neutral-dark mb-1 font-inter">
                    Data Collector
                  </h2>
                  <p className="text-sm text-gray-600">
                    Field Agent
                  </p>
                </div>

                {/* tomiwa: Concise checklist with line icons */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Collect market price data
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Submit daily reports
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Track performance
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Mobile data tools
                  </div>
                </div>

                {/* tomiwa: Professional action button */}
                <Link 
                  href="/auth/agent-login"
                  className="block w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 px-4 rounded-lg text-center text-sm transition-colors duration-200"
                >
                  Continue as Agent
                </Link>
              </div>
            </div>

            {/* tomiwa: Admin Card - professional design */}
            <div 
              className={`group cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-dark focus:ring-offset-2 rounded-xl ${
                selectedRole === 'admin' ? 'ring-2 ring-neutral-dark ring-offset-2' : ''
              }`}
              onClick={() => setSelectedRole('admin')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedRole('admin')}
              tabIndex={0}
              role="button"
              aria-label="Select Administrator role"
            >
              <div className="bg-white rounded-xl shadow-sm hover:shadow-md p-8 border border-gray-100 hover:border-gray-200 transition-all duration-200 hover:-translate-y-1">
                {/* tomiwa: Card header with professional portrait and title */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face"
                      alt="Administrator"
                      width={64}
                      height={64}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h2 className="text-xl font-semibold text-neutral-dark mb-1 font-inter">
                    Administrator
                  </h2>
                  <p className="text-sm text-gray-600">
                    System Admin
                  </p>
                </div>

                {/* tomiwa: Concise checklist with line icons */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-neutral-dark mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Manage data collectors
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-neutral-dark mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Review & approve data
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-neutral-dark mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Analytics dashboard
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-neutral-dark mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    System configuration
                  </div>
                </div>

                {/* tomiwa: Professional action button */}
                <Link 
                  href="/auth/admin-login"
                  className="block w-full bg-neutral-dark hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-lg text-center text-sm transition-colors duration-200"
                >
                  Continue as Admin
                </Link>
              </div>
            </div>
          </div>

          {/* tomiwa: Simplified help section - professional and concise */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-xl shadow-sm p-6 max-w-2xl mx-auto border border-gray-100">
              <h3 className="text-lg font-semibold text-neutral-dark mb-4 font-inter">
                Need Help Choosing?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left text-sm">
                <div>
                  <h4 className="font-medium text-primary mb-2">Choose Agent if you:</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Collect market price data</li>
                    <li>• Work as field researcher</li>
                    <li>• Want to earn by contributing</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-dark mb-2">Choose Admin if you:</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Manage platform operations</li>
                    <li>• Oversee data quality</li>
                    <li>• Have administrative access</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
