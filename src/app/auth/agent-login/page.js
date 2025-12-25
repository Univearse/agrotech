'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AgentLoginPage() {
  // tomiwa: State management for login form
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
    
    // tomiwa: Here you would normally handle authentication
    console.log('Agent login attempt:', formData);
    
    setIsLoading(false);
    // tomiwa: Redirect to agent dashboard after successful login
    window.location.href = '/dashboard/agent';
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
          {/* tomiwa: Professional login card - 520-560px width */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
            
            {/* tomiwa: Professional header section */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-neutral-dark mb-2 font-inter">
                Agent Login
              </h1>
              <p className="text-sm text-gray-600">
                Welcome back, Data Collector
              </p>
            </div>

            {/* tomiwa: Professional login form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* tomiwa: Email field - 48px height with subtle borders */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-dark mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full h-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 px-4 text-sm placeholder-gray-400"
                  placeholder="your.email@example.com"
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
                    className="w-full h-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 px-4 pr-12 text-sm placeholder-gray-400"
                    placeholder="Enter your password"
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

              {/* tomiwa: Remember me and forgot password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
                <Link 
                  href="/auth/forgot-password"
                  className="text-sm text-primary hover:text-primary-dark font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              {/* tomiwa: Primary button - green filled, 44px height, 10px radius */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-primary hover:bg-primary-dark disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors duration-200 flex items-center justify-center text-sm"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </>
                ) : (
                  'Sign in to Dashboard'
                )}
              </button>
            </form>

            {/* tomiwa: Professional divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-gray-500">New to our platform?</span>
              </div>
            </div>

            {/* tomiwa: Create account button - professional styling */}
            <div className="text-center">
              <Link 
                href="/agent-registration"
                className="inline-flex items-center justify-center w-full h-11 border border-primary text-primary hover:bg-primary hover:text-white font-medium rounded-lg transition-colors duration-200 text-sm"
              >
                Create Agent Account
              </Link>
              <p className="text-xs text-gray-500 mt-3">
                Join our network of verified data collectors
              </p>
            </div>
          </div>

          {/* tomiwa: Professional help section */}
          <div className="text-center mt-6">
            <p className="text-xs text-gray-500">
              Need help with your account?{' '}
              <Link href="/support" className="text-primary hover:text-primary-dark font-medium">
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
