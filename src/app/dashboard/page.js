// tomiwa: Dashboard page for newly approved field agents with zero submissions
// Directory: /Users/user/Documents/GitHub/agrotech/src/app/dashboard/page.js

import Image from "next/image";
import Link from "next/link";

export default function Dashboard() {
  // tomiwa: Mock agent data - in real app, this would come from authentication/API
  const agentName = "John Adebayo";
  const submissionCount = 0;

  return (
    <div className="min-h-screen bg-white">
      {/* tomiwa: Main dashboard layout with sidebar and content area */}
      <div className="flex h-screen bg-gray-50">
        
        {/* tomiwa: Left Sidebar - responsive navigation */}
        <div className="hidden lg:flex lg:flex-shrink-0">
          <div className="flex flex-col w-64">
            <div className="flex flex-col h-0 flex-1 bg-white shadow-sm border-r border-gray-200">
              
              {/* tomiwa: Logo section */}
              <div className="flex items-center h-16 flex-shrink-0 px-4 bg-green-50 border-b border-green-100">
                <Image
                  src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=32&h=32&fit=crop&crop=center"
                  alt="FoodInsights Logo"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <span className="ml-3 text-lg font-semibold text-green-700">
                  FoodInsights
                </span>
              </div>

              {/* tomiwa: Navigation menu */}
              <div className="flex-1 flex flex-col overflow-y-auto">
                <nav className="flex-1 px-2 py-4 space-y-1">
                  
                  {/* tomiwa: Dashboard link - active state */}
                  <Link
                    href="/dashboard"
                    className="bg-green-50 border-r-4 border-green-500 text-green-700 group flex items-center px-2 py-2 text-sm font-medium rounded-l-md"
                  >
                    <svg className="text-green-500 mr-3 flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
                    </svg>
                    Dashboard
                  </Link>

                  {/* tomiwa: Collect Data link */}
                  <Link
                    href="/collect-data"
                    className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                  >
                    <svg className="text-gray-400 group-hover:text-gray-500 mr-3 flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Collect Data
                  </Link>

                  {/* tomiwa: My Submissions link */}
                  <Link
                    href="/submissions"
                    className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                  >
                    <svg className="text-gray-400 group-hover:text-gray-500 mr-3 flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    My Submissions
                  </Link>

                  {/* tomiwa: Profile link */}
                  <Link
                    href="/profile"
                    className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                  >
                    <svg className="text-gray-400 group-hover:text-gray-500 mr-3 flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Profile
                  </Link>

                  {/* tomiwa: Logout link */}
                  <Link
                    href="/logout"
                    className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                  >
                    <svg className="text-gray-400 group-hover:text-gray-500 mr-3 flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </Link>
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* tomiwa: Main content area - responsive layout */}
        <div className="flex flex-col w-0 flex-1 overflow-hidden">
          
          {/* tomiwa: Mobile header - visible only on small screens */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between h-16 bg-white shadow-sm border-b border-gray-200 px-4">
              <div className="flex items-center">
                <Image
                  src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=32&h=32&fit=crop&crop=center"
                  alt="FoodInsights Logo"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <span className="ml-3 text-lg font-semibold text-green-700">
                  FoodInsights
                </span>
              </div>
              {/* tomiwa: Mobile menu button - would trigger mobile menu in real app */}
              <button className="text-gray-500 hover:text-gray-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* tomiwa: Main dashboard content */}
          <main className="flex-1 relative overflow-y-auto focus:outline-none">
            <div className="py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* tomiwa: Welcome section with agent name and approved badge */}
                <div className="mb-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="mb-4 sm:mb-0">
                      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                        Welcome, {agentName}! 👋
                      </h1>
                      <div className="flex items-center">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200">
                          <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Approved Agent
                        </span>
                      </div>
                    </div>
                    
                    {/* tomiwa: Quick stats - responsive layout */}
                    <div className="flex space-x-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{submissionCount}</div>
                        <div className="text-sm text-gray-500">Submissions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">0</div>
                        <div className="text-sm text-gray-500">Approved</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Empty state section - center of the page */}
                <div className="text-center py-12 sm:py-16 lg:py-20">
                  
                  {/* tomiwa: Empty state illustration */}
                  <div className="mb-8">
                    <div className="mx-auto w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 bg-green-50 rounded-full flex items-center justify-center">
                      <Image
                        src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop&crop=center"
                        alt="Market data collection illustration"
                        width={120}
                        height={120}
                        className="rounded-full opacity-80"
                      />
                    </div>
                  </div>

                  {/* tomiwa: Encouraging message */}
                  <div className="max-w-md mx-auto mb-8">
                    <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">
                      You're all set! 🎉
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                      Your account has been approved. Start collecting market prices to help millions get accurate food data.
                    </p>
                  </div>

                  {/* tomiwa: Main call-to-action button - large and prominent */}
                  <div className="mb-12">
                    <Link
                      href="/collect-data"
                      className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      + Start Your First Data Entry
                    </Link>
                  </div>

                  {/* tomiwa: How It Works section - three-step guide */}
                  <div className="max-w-4xl mx-auto">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-8">
                      How It Works
                    </h3>
                    
                    {/* tomiwa: Three steps - responsive grid layout */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-8">
                      
                      {/* tomiwa: Step 1 - Visit the market */}
                      <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          1. Visit the Market
                        </h4>
                        <p className="text-sm text-gray-600">
                          Go to your assigned market and collect real prices from vendors
                        </p>
                      </div>

                      {/* tomiwa: Step 2 - Record data */}
                      <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          2. Record Data
                        </h4>
                        <p className="text-sm text-gray-600">
                          Enter item, unit, market, and price details in our easy-to-use form
                        </p>
                      </div>

                      {/* tomiwa: Step 3 - Submit */}
                      <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          3. Submit
                        </h4>
                        <p className="text-sm text-gray-600">
                          Data is reviewed and approved, then added to our live database
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Performance Chart Section */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-12 mb-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Performance Overview</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      <span>Last 7 days</span>
                    </div>
                  </div>
                  
                  {/* Chart Container */}
                  <div className="relative h-64 bg-gray-50 rounded-lg p-4">
                    {/* Y-axis labels */}
                    <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 py-4">
                      <span>10</span>
                      <span>8</span>
                      <span>6</span>
                      <span>4</span>
                      <span>2</span>
                      <span>0</span>
                    </div>
                    
                    {/* Chart area */}
                    <div className="ml-8 h-full relative">
                      <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                        {/* Grid lines */}
                        <defs>
                          <pattern id="grid" width="57.14" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 57.14 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                        
                        {/* Sample data line chart - Submissions */}
                        <polyline
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points="0,180 57,160 114,140 171,120 228,100 285,80 342,60 400,40"
                        />
                        
                        {/* Data points */}
                        <circle cx="0" cy="180" r="4" fill="#10b981" />
                        <circle cx="57" cy="160" r="4" fill="#10b981" />
                        <circle cx="114" cy="140" r="4" fill="#10b981" />
                        <circle cx="171" cy="120" r="4" fill="#10b981" />
                        <circle cx="228" cy="100" r="4" fill="#10b981" />
                        <circle cx="285" cy="80" r="4" fill="#10b981" />
                        <circle cx="342" cy="60" r="4" fill="#10b981" />
                        <circle cx="400" cy="40" r="4" fill="#10b981" />
                        
                        {/* Approval rate line */}
                        <polyline
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="5,5"
                          points="0,160 57,150 114,130 171,110 228,90 285,70 342,50 400,30"
                        />
                      </svg>
                      
                      {/* X-axis labels */}
                      <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-gray-500 mt-2">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Chart Legend */}
                  <div className="flex items-center justify-center space-x-6 mt-4">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-600">Submissions</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-0.5 bg-blue-500 mr-2" style={{borderStyle: 'dashed', borderWidth: '1px 0'}}></div>
                      <span className="text-sm text-gray-600">Approval Rate</span>
                    </div>
                  </div>
                  
                  {/* Performance Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">0</div>
                      <div className="text-sm text-gray-500">Total Submissions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">0%</div>
                      <div className="text-sm text-gray-500">Approval Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">0</div>
                      <div className="text-sm text-gray-500">This Week</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">₦0</div>
                      <div className="text-sm text-gray-500">Earnings</div>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Additional helpful information - responsive cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                  
                  {/* tomiwa: Quick tip card */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <div className="flex items-center mb-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-blue-900">Quick Tip</h3>
                    </div>
                    <p className="text-blue-800 text-sm">
                      Start with familiar items like rice, tomatoes, and onions. These are commonly tracked and easy to price.
                    </p>
                  </div>

                  {/* tomiwa: Support card */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="flex items-center mb-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0a6 6 0 11-12 0 6 6 0 0112 0zm-7 1a1 1 0 11-2 0 1 1 0 012 0zm-1-9a4 4 0 00-4 4v.092a4.535 4.535 0 001.676.662C6.602 6.234 7.28 6 8 6s1.398.234 2.324.754A4.535 4.535 0 0012 6.092V6a4 4 0 00-4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-green-900">Need Help?</h3>
                    </div>
                    <p className="text-green-800 text-sm">
                      Our support team is here to help. Contact us anytime if you have questions about data collection.
                    </p>
                  </div>

                  {/* tomiwa: Impact card */}
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <div className="flex items-center mb-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-purple-900">Your Impact</h3>
                    </div>
                    <p className="text-purple-800 text-sm">
                      Every price you collect helps millions of Nigerians make better food purchasing decisions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}



