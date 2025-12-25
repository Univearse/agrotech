'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminLoginPage() {
  // tomiwa: State management for admin login form
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // tomiwa: Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // tomiwa: Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // tomiwa: Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // tomiwa: Here you would normally handle admin authentication
    console.log('Admin login attempt:', formData);
    
    setIsLoading(false);
    // tomiwa: Redirect to admin dashboard after successful login
    window.location.href = '/dashboard/admin';
  };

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

      {/* tomiwa: Subtle back link above content */}
      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link 
          href="/auth"
          className="inline-flex items-center text-sm text-gray-600 hover:text-primary transition-colors mb-8"
        >
          ← Back to Home
        </Link>
      </div>

      {/* tomiwa: Main login content - centered card design */}
      <main className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto" style={{width: '540px', maxWidth: '100%'}}>
          {/* tomiwa: Professional admin login card */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
            
            {/* tomiwa: Professional header section */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-neutral-dark mb-2 font-inter">
                Admin Login
              </h1>
              <p className="text-sm text-gray-600">
                Administrative Access Portal
              </p>
            </div>

            {/* tomiwa: Professional admin notice - invite-only messaging */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="w-4 h-4 text-neutral-dark mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-neutral-dark">
                    Restricted Access
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    Admin accounts are invite-only. Contact your system administrator if you need access.
                  </p>
                </div>
              </div>
            </div>

            {/* tomiwa: Professional admin login form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* tomiwa: Admin email field - 48px height with subtle borders */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-dark mb-2">
                  Admin Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full h-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-neutral-dark focus:border-neutral-dark transition-all duration-200 px-4 text-sm placeholder-gray-400"
                  placeholder="admin@foodinsights.ng"
                />
              </div>

              {/* tomiwa: Password field - 48px height with show/hide toggle */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-neutral-dark mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="w-full h-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-neutral-dark focus:border-neutral-dark transition-all duration-200 px-4 pr-12 text-sm placeholder-gray-400"
                    placeholder="Enter your admin password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* tomiwa: Remember me and forgot password - admin specific */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-neutral-dark focus:ring-neutral-dark border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
                <Link 
                  href="/auth/admin-forgot-password"
                  className="text-sm text-neutral-dark hover:text-gray-800 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              {/* tomiwa: Admin button - neutral dark theme, 44px height, 10px radius */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-neutral-dark hover:bg-gray-800 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors duration-200 flex items-center justify-center text-sm"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Authenticating...
                  </>
                ) : (
                  'Access Admin Dashboard'
                )}
              </button>
            </form>

            {/* tomiwa: Professional security notice for admin access */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start">
                <svg className="w-4 h-4 text-gray-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <h4 className="text-sm font-medium text-neutral-dark mb-1">
                    Secure Admin Access
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    This is a secure administrative portal. All login attempts are monitored and logged. 
                    If you're not an authorized administrator, please return to the public platform.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* tomiwa: Professional contact admin section - no signup option */}
          <div className="text-center mt-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-neutral-dark mb-3 font-inter">
                Need Administrative Access?
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Admin accounts are created by invitation only. Contact your system administrator 
                or IT department to request access.
              </p>
              <Link 
                href="/contact-admin"
                className="inline-flex items-center text-neutral-dark hover:text-gray-800 font-medium text-sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact System Administrator
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
