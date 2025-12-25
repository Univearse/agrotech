'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// tomiwa: Data for dropdowns
const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 
  'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 
  'Yobe', 'Zamfara'
];

const MAJOR_MARKETS = [
  'Mile 12 Market', 'Balogun Market', 'Iddo Market', 'Oshodi Market', 'Alaba International Market',
  'Bodija Market', 'Gbagi Market', 'Oja Oba Market', 'Wuse Market', 'Garki Market',
  'Kano Central Market', 'Sabon Gari Market', 'Aba Market', 'Ariaria Market',
  'Port Harcourt Main Market', 'Onitsha Main Market', 'Ogbomoso Market'
];

const FOOD_CATEGORIES = {
  'Grains & Cereals': ['Rice', 'Maize (Corn)', 'Millet', 'Sorghum', 'Wheat', 'Fonio'],
  'Tubers & Roots': ['Yam', 'Cassava', 'Sweet Potato', 'Irish Potato', 'Cocoyam', 'Garri'],
  'Legumes': ['Beans (Black-eyed peas)', 'Groundnuts', 'Soybeans', 'Bambara nuts'],
  'Vegetables': ['Tomatoes', 'Onions', 'Pepper', 'Okra', 'Spinach', 'Lettuce', 'Cabbage', 'Cucumber'],
  'Fruits': ['Plantain', 'Banana', 'Orange', 'Pineapple', 'Watermelon', 'Pawpaw', 'Mango'],
  'Proteins': ['Fish (Fresh)', 'Fish (Dried)', 'Chicken', 'Beef', 'Goat meat', 'Eggs'],
  'Oils & Fats': ['Palm oil', 'Groundnut oil', 'Vegetable oil'],
  'Others': ['Salt', 'Sugar', 'Locust beans', 'Ginger', 'Garlic']
};

const UNITS = [
  'Derica', 'Mudu', 'Painter', 'Bag (50kg)', 'Bag (25kg)', 'Tuber', 'Bunch', 
  'Basket', 'Crate', 'Kilogram', 'Gram', 'Litre', 'Piece'
];

// tomiwa: Source types for price collection
const SOURCE_TYPES = [
  { value: 'physical-market', label: 'Physical Market Visit' },
  { value: 'online-research', label: 'Online Research' },
  { value: 'phone-inquiry', label: 'Phone Inquiry' },
  { value: 'social-media', label: 'Social Media Post' }
];

// tomiwa: State to LGA mapping (sample data - in real app this would come from API)
const STATE_LGA_MAP = {
  'Lagos': ['Agege', 'Ajeromi-Ifelodun', 'Alimosho', 'Amuwo-Odofin', 'Apapa', 'Badagry', 'Epe', 'Eti Osa', 'Ibeju-Lekki', 'Ifako-Ijaiye', 'Ikeja', 'Ikorodu', 'Kosofe', 'Lagos Island', 'Lagos Mainland', 'Mushin', 'Ojo', 'Oshodi-Isolo', 'Shomolu', 'Surulere'],
  'Ogun': ['Abeokuta North', 'Abeokuta South', 'Ado-Odo/Ota', 'Egbado North', 'Egbado South', 'Ewekoro', 'Ifo', 'Ijebu East', 'Ijebu North', 'Ijebu North East', 'Ijebu Ode', 'Ikenne', 'Imeko Afon', 'Ipokia', 'Obafemi Owode', 'Odeda', 'Odogbolu', 'Ogun Waterside', 'Remo North', 'Sagamu'],
  'Oyo': ['Afijio', 'Akinyele', 'Atiba', 'Atisbo', 'Egbeda', 'Ibadan North', 'Ibadan North-East', 'Ibadan North-West', 'Ibadan South-East', 'Ibadan South-West', 'Ibarapa Central', 'Ibarapa East', 'Ibarapa North', 'Ido', 'Irepo', 'Iseyin', 'Itesiwaju', 'Iwajowa', 'Kajola', 'Lagelu', 'Ogbomoso North', 'Ogbomoso South', 'Ogo Oluwa', 'Olorunsogo', 'Oluyole', 'Ona Ara', 'Orelope', 'Ori Ire', 'Oyo East', 'Oyo West', 'Saki East', 'Saki West', 'Surulere'],
  'FCT': ['Abaji', 'Bwari', 'Gwagwalada', 'Kuje', 'Municipal Area Council', 'Kwali']
};


export default function AgentDashboard() {
  // tomiwa: State for managing active menu item, mobile menu, and agent data
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  // tomiwa: Handle navigation to different pages
  useEffect(() => {
    if (activeMenuItem === 'submissions') {
      router.push('/submissions');
    } else if (activeMenuItem === 'collect') {
      router.push('/dashboard/agent/collect-data');
    }
  }, [activeMenuItem, router]);
  
  const agentData = {
    firstName: "John",
    fullName: "John Doe",
    agentId: "AGT001",
    submissions: 24,
    approved: 18,
    pending: 4,
    rejected: 2,
    weeklySubmissions: 7,
    approvalRate: 85,
    consistencyScore: 92,
    totalEarnings: 12450,
    // Account approval status - can be 'pending', 'approved', or 'requires_action'
    // Change this value to test different states:
    // 'approved' - Full access to all features
    // 'pending' - Account under review, data collection disabled
    // 'requires_action' - Missing info, data collection disabled with action button
    approvalStatus: 'approved'
  };

  // tomiwa: Navigation menu items with icons - updated for clean dashboard
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z' },
    { id: 'collect', label: 'Collect Data', icon: 'M12 4v16m8-8H4' },
    { id: 'submissions', label: 'My Submissions', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { id: 'earnings', label: 'Earnings', icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' },
    { id: 'profile', label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-inter flex">
      {/* tomiwa: Fixed Left Sidebar - 260px width as specified */}
      <div className="
        w-65 // 260px fixed width (w-65 = 260px)
        fixed left-0 top-0 h-full bg-white border-r border-gray-200 z-30
        hidden md:block // Hidden on mobile, visible from medium screens up
      ">
        {/* tomiwa: Brand section at top of sidebar */}
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="flex items-center">
            <h1 className="text-xl font-semibold text-neutral-dark font-inter">
              FoodInsights
            </h1>
          </Link>
        </div>

        {/* tomiwa: Navigation menu items with green left border for active */}
        <nav className="mt-6 px-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                // tomiwa: Allow navigation to collect-data page (it will handle approval status)
                setActiveMenuItem(item.id);
              }}
              className={`
                w-full flex items-center px-4 py-3 mb-2 text-left transition-all duration-200 text-sm rounded-lg
                ${activeMenuItem === item.id 
                  ? 'bg-primary/5 text-primary border-l-4 border-primary ml-0 pl-3' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* tomiwa: Logout button at bottom of sidebar */}
        <div className="absolute bottom-6 left-0 right-0 px-4">
          <Link 
            href="/auth/agent-login"
            className="w-full flex items-center px-4 py-3 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="font-medium">Logout</span>
          </Link>
        </div>
      </div>

      {/* tomiwa: Main content area with centered layout and max-width */}
      <div className="
        flex-1 
        md:ml-65 // Margin left for 260px sidebar
      ">
        {/* tomiwa: Mobile menu button for responsive design */}
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* tomiwa: Mobile navigation overlay - responsive mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setMobileMenuOpen(false)}>
            <div className="fixed left-0 top-0 h-full w-65 bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
              {/* tomiwa: Mobile menu header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h1 className="text-xl font-semibold text-neutral-dark font-inter">
                  FoodInsights
                </h1>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* tomiwa: Mobile navigation menu items */}
              <nav className="mt-6 px-4">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      // tomiwa: Allow navigation to collect-data page (it will handle approval status)
                      setActiveMenuItem(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`
                      w-full flex items-center px-4 py-3 mb-2 text-left transition-all duration-200 text-sm rounded-lg
                      ${activeMenuItem === item.id 
                        ? 'bg-primary/5 text-primary border-l-4 border-primary ml-0 pl-3' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }
                    `}
                  >
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>

              {/* tomiwa: Mobile logout button */}
              <div className="absolute bottom-6 left-0 right-0 px-4">
                <Link 
                  href="/auth/agent-login"
                  className="w-full flex items-center px-4 py-3 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span className="font-medium">Logout</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* tomiwa: Main dashboard content with centered layout and max-width 1200px */}
        <main className="px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="max-w-5xl mx-auto">
            
            {/* Account Approval Status Card - Always visible at top */}
            {agentData.approvalStatus === 'pending' || agentData.approvalStatus === 'requires_action' ? (
              <Link href="/dashboard/agent/profile#verification" className="block">
                <div className={`relative mb-8 rounded-xl border-2 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${
                  agentData.approvalStatus === 'approved' 
                    ? 'bg-green-50 border-green-200' 
                    : agentData.approvalStatus === 'pending'
                    ? 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100'
                    : 'bg-red-50 border-red-200 hover:bg-red-100'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      {/* Status Icon */}
                      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                        agentData.approvalStatus === 'approved' 
                          ? 'bg-green-100' 
                          : agentData.approvalStatus === 'pending'
                          ? 'bg-yellow-100'
                          : 'bg-red-100'
                      }`}>
                        {agentData.approvalStatus === 'approved' ? (
                          <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        ) : agentData.approvalStatus === 'pending' ? (
                          <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        ) : (
                          <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                          </svg>
                        )}
                      </div>
                      
                      {/* Status Content */}
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold text-gray-900 font-inter mb-2">
                          Account Approval Status
                        </h2>
                        
                        {agentData.approvalStatus === 'approved' ? (
                          <>
                            <div className="flex items-center mb-2">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                                <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Approved Agent
                              </span>
                            </div>
                            <p className="text-gray-700">
                              🎉 Your agent account has been approved. All data collection features are available.
                            </p>
                          </>
                        ) : agentData.approvalStatus === 'pending' ? (
                          <>
                            <div className="flex items-center mb-2">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Pending Verification
                              </span>
                            </div>
                            <p className="text-gray-700">
                              ⏳ Your account is under review. Click for detailed verification status.
                            </p>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center mb-2">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                                Action Required
                              </span>
                            </div>
                            <p className="text-gray-700">
                              ⚠️ Additional information needed. Click to complete verification.
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                    
                    {/* Status Badge - Large */}
                    <div className={`text-right ${
                      agentData.approvalStatus === 'approved' 
                        ? 'text-green-600' 
                        : agentData.approvalStatus === 'pending'
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }`}>
                      <div className="text-2xl font-bold">
                        {agentData.approvalStatus === 'approved' ? '✓' : 
                         agentData.approvalStatus === 'pending' ? '⏳' : '⚠️'}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200 bg-black bg-opacity-5 rounded-xl">
                    <div className="text-sm font-medium text-gray-700">
                      Click to view verification details →
                    </div>
                  </div>
                </div>
              </Link>
            ) : null}
            
            {/* tomiwa: Conditional rendering based on active menu item */}
            {activeMenuItem === 'collect' ? (
              // This will be handled by useEffect above - redirecting to collect-data page
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-gray-600">Redirecting to data collection...</p>
                  </div>
            ) : activeMenuItem === 'submissions' ? (
              // This will be handled by useEffect above
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-gray-600">Redirecting to submissions...</p>
              </div>
            ) : activeMenuItem === 'earnings' ? (
              // Earnings Page Component
              <div className="space-y-6">
                {/* Earnings Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-3">
                        <p className="text-2xl font-semibold text-gray-900">₦12,450</p>
                        <p className="text-sm text-gray-600">Total Earnings</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-3">
                        <p className="text-2xl font-semibold text-gray-900">₦3,200</p>
                        <p className="text-sm text-gray-600">Pending Payouts</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-3">
                        <p className="text-2xl font-semibold text-gray-900">₦9,250</p>
                        <p className="text-sm text-gray-600">Approved Payouts</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-3">
                        <p className="text-2xl font-semibold text-gray-900">₦1,850</p>
                        <p className="text-sm text-gray-600">Bonuses</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment History Table */}
                <div className="bg-white rounded-lg border border-gray-200">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 font-inter">Payment History</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dec 1, 2024</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Data Collection - Week 48</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₦2,500</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                              Paid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Nov 24, 2024</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Quality Bonus - High Accuracy</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₦850</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                              Paid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Nov 17, 2024</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Data Collection - Week 46</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₦3,200</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                              Pending
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Nov 10, 2024</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Data Collection - Week 45</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₦2,800</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                              Paid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Nov 3, 2024</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Referral Bonus - New Agent</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₦1,000</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                              Paid
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Payout Method Card */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 font-inter mb-4">Payout Method</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., First Bank of Nigeria"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Account Number
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 1234567890"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., John Doe"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-medium transition-colors text-sm">
                      Update Payout Method
                    </button>
                  </div>
                </div>
              </div>
            ) : activeMenuItem === 'profile' ? (
              // tomiwa: Redirect to dedicated profile page
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-gray-600">Redirecting to profile...</p>
                <script>
                  {typeof window !== 'undefined' && window.location.replace('/dashboard/agent/profile')}
                </script>
              </div>
            ) : (
            <>
            {/* Welcome header with quick-access button */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
              <div className="mb-4 sm:mb-0">
                <h1 className="text-2xl font-semibold text-gray-900 font-inter mb-2">
                  Welcome back, {agentData.firstName} 👋
                </h1>
                <p className="text-gray-600 text-sm">
                  {agentData.approvalStatus === 'approved' 
                    ? 'Your account is active and ready for data collection.'
                    : agentData.approvalStatus === 'pending'
                    ? 'Your account is under review. Data collection will be available once approved.'
                    : 'Please complete your profile to enable data collection features.'
                  }
                </p>
              </div>
                <button 
                  onClick={() => setActiveMenuItem('collect')}
                  className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors text-sm"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Data Entry
                </button>
            </div>

            {/* Compact top summary bar with key stats */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-2xl font-semibold text-gray-900">{agentData.submissions}</p>
                    <p className="text-sm text-gray-600">Total Submissions</p>
                  </div>
                </div>
                </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-2xl font-semibold text-gray-900">{agentData.approved}</p>
                    <p className="text-sm text-gray-600">Approved Entries</p>
                  </div>
                </div>
                </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-2xl font-semibold text-gray-900">{agentData.pending}</p>
                    <p className="text-sm text-gray-600">Pending Approvals</p>
                </div>
              </div>
            </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-2xl font-semibold text-gray-900">{agentData.rejected}</p>
                    <p className="text-sm text-gray-600">Rejection Count</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-2xl font-semibold text-gray-900">₦{agentData.totalEarnings.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Total Earnings</p>
                  </div>
                </div>
              </div>
              </div>

            {/* Earnings Summary Widget */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 font-inter mb-4">Earnings Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-semibold text-green-600">₦12,450</div>
                  <div className="text-sm text-gray-500">Total Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-yellow-600">₦3,200</div>
                  <div className="text-sm text-gray-500">Pending Payouts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-purple-600">₦1,850</div>
                  <div className="text-sm text-gray-500">Bonuses</div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <button 
                  onClick={() => setActiveMenuItem('earnings')}
                  className="text-sm text-primary hover:text-primary-dark font-medium"
                >
                  View Full Earnings →
                </button>
              </div>
            </div>

            {/* Recent Submissions Table */}
            <div className="bg-white rounded-lg border border-gray-200 mb-8">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 font-inter">Recent Submissions</h3>
                <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                  View All
                </button>
                </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Market</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Rice (Derica)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Mile 12 Market</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₦850</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                          Approved
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Dec 3, 2024</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Beans (Mudu)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Balogun Market</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₦1,200</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Dec 3, 2024</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Yam (Tuber)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Oshodi Market</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₦500</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                          Rejected
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Dec 2, 2024</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Plantain (Bunch)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Mile 12 Market</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₦800</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                          Approved
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Dec 2, 2024</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Garri (Derica)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Iddo Market</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₦650</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Dec 1, 2024</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              </div>

            {/* Two small panels: Performance and Tips */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Your Performance Panel - Chart Version */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 font-inter">Your Performance</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span>Last 7 days</span>
                  </div>
                </div>
                
                {/* Chart Container */}
                <div className="relative h-40 bg-gray-50 rounded-lg p-3 mb-4">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 py-3">
                    <span>10</span>
                    <span>5</span>
                    <span>0</span>
                  </div>
                  
                  {/* Chart area */}
                  <div className="ml-6 h-full relative">
                    <svg className="w-full h-full" viewBox="0 0 280 120" preserveAspectRatio="none">
                      {/* Grid lines */}
                      <defs>
                        <pattern id="grid-small" width="40" height="30" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid-small)" />
                      
                      {/* Sample data line chart - Submissions */}
                      <polyline
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points="0,100 40,90 80,75 120,60 160,45 200,35 240,25 280,15"
                      />
                      
                      {/* Data points */}
                      <circle cx="0" cy="100" r="2" fill="#10b981" />
                      <circle cx="40" cy="90" r="2" fill="#10b981" />
                      <circle cx="80" cy="75" r="2" fill="#10b981" />
                      <circle cx="120" cy="60" r="2" fill="#10b981" />
                      <circle cx="160" cy="45" r="2" fill="#10b981" />
                      <circle cx="200" cy="35" r="2" fill="#10b981" />
                      <circle cx="240" cy="25" r="2" fill="#10b981" />
                      <circle cx="280" cy="15" r="2" fill="#10b981" />
                    </svg>
                    
                    {/* X-axis labels */}
                    <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-gray-500 mt-1">
                      <span>M</span>
                      <span>T</span>
                      <span>W</span>
                      <span>T</span>
                      <span>F</span>
                      <span>S</span>
                      <span>S</span>
                    </div>
                  </div>
                </div>
                
                {/* Performance Stats - Compact Version */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-lg font-semibold text-gray-900">{agentData.weeklySubmissions}</div>
                    <div className="text-xs text-gray-500">This Week</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-green-600">{agentData.approvalRate}%</div>
                    <div className="text-xs text-gray-500">Approval</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-blue-600">{agentData.consistencyScore}%</div>
                    <div className="text-xs text-gray-500">Quality</div>
                  </div>
                </div>
              </div>

              {/* Tips & Reminders Panel */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 font-inter mb-4">Tips & Reminders</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full mt-2 mr-3"></div>
                    <p className="text-sm text-gray-700">Upload pictures for higher accuracy and faster approval</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full mt-2 mr-3"></div>
                    <p className="text-sm text-gray-700">Visit markets during peak hours (8AM-12PM) for best data</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full mt-2 mr-3"></div>
                    <p className="text-sm text-gray-700">Double-check prices with multiple vendors before submitting</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full mt-2 mr-3"></div>
                    <p className="text-sm text-gray-700">Include market location details for better context</p>
                  </div>
                </div>
              </div>
            </div>
            </>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}