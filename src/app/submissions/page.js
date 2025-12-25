'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function SubmissionsPage() {
  // State for sidebar and filters
  const [activeMenuItem, setActiveMenuItem] = useState('submissions');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [lgaFilter, setLgaFilter] = useState('all');
  const [marketFilter, setMarketFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  // Navigation menu items matching the agent dashboard
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z', href: '/dashboard/agent' },
    { id: 'collect', label: 'Collect Data', icon: 'M12 4v16m8-8H4', href: '/dashboard/agent' },
    { id: 'submissions', label: 'My Submissions', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', href: '/submissions' },
    { id: 'earnings', label: 'Earnings', icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z', href: '/dashboard/agent' },
    { id: 'profile', label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', href: '/dashboard/agent' }
  ];

  // Mock submissions data matching the form structure
  const submissions = [
    {
      id: 'FPI-001234',
      date: '2024-12-04',
      time: '14:30',
      fullName: 'John Doe',
      collectorId: 'AGT001',
      role: 'Field Agent',
      sourceType: 'Market Vendor',
      marketName: 'Mile 12 Market',
      lga: 'Kosofe',
      foodItem: 'Rice (Local)',
      unit: 'kg',
      quantity: '50',
      price: '850',
      priceSource: 'Market Vendor',
      socialMediaLink: '',
      status: 'approved',
      earnings: 85,
      reviewedBy: 'Admin Team',
      reviewDate: '2024-12-04',
      notes: 'Excellent data quality. All prices verified.',
      image: 'rice_local.jpg'
    },
    {
      id: 'FPI-001235',
      date: '2024-12-03',
      time: '16:45',
      fullName: 'Jane Smith',
      collectorId: 'AGT002',
      role: 'Market Researcher',
      sourceType: 'Market Vendor',
      marketName: 'Bodija Market',
      lga: 'Ibadan North',
      foodItem: 'Yam',
      unit: 'tuber',
      quantity: '20',
      price: '300',
      priceSource: 'Market Vendor',
      socialMediaLink: '',
      status: 'pending',
      earnings: 0,
      reviewedBy: null,
      reviewDate: null,
      notes: 'Under review',
      image: 'yam.jpg'
    },
    {
      id: 'FPI-001236',
      date: '2024-12-02',
      time: '11:20',
      fullName: 'Ahmed Hassan',
      collectorId: 'AGT003',
      role: 'Consumer',
      sourceType: 'Supermarket',
      marketName: 'ShopRite Alaba',
      lga: 'Ojo',
      foodItem: 'Garri (White)',
      unit: 'kg',
      quantity: '10',
      price: '400',
      priceSource: 'Supermarket',
      socialMediaLink: '',
      status: 'rejected',
      earnings: 0,
      reviewedBy: 'Quality Team',
      reviewDate: '2024-12-03',
      notes: 'Price seems inconsistent with market rates. Please verify and resubmit.',
      image: null
    },
    {
      id: 'FPI-001237',
      date: '2024-12-01',
      time: '09:15',
      fullName: 'Mary Johnson',
      collectorId: 'AGT004',
      role: 'Field Agent',
      sourceType: 'Market Vendor',
      marketName: 'Ogbomoso Market',
      lga: 'Ogbomoso North',
      foodItem: 'Maize',
      unit: 'kg',
      quantity: '100',
      price: '280',
      priceSource: 'Market Vendor',
      socialMediaLink: '',
      status: 'approved',
      earnings: 99,
      reviewedBy: 'Admin Team',
      reviewDate: '2024-12-02',
      notes: 'Great submission with accurate pricing.',
      image: 'maize.jpg'
    },
    {
      id: 'FPI-001238',
      date: '2024-11-30',
      time: '13:45',
      fullName: 'David Okafor',
      collectorId: 'AGT005',
      role: 'Consumer',
      sourceType: 'Online',
      marketName: 'Jumia Food',
      lga: 'Ikeja',
      foodItem: 'Onions',
      unit: 'kg',
      quantity: '5',
      price: '350',
      priceSource: 'Online',
      socialMediaLink: 'https://jumia.com.ng/onions',
      status: 'approved',
      earnings: 38,
      reviewedBy: 'Admin Team',
      reviewDate: '2024-12-01',
      notes: 'Good quality data.',
      image: null
    },
    {
      id: 'FPI-001239',
      date: '2024-11-29',
      time: '15:30',
      fullName: 'Grace Adebayo',
      collectorId: 'AGT006',
      role: 'Market Researcher',
      sourceType: 'Market Vendor',
      marketName: 'Oja Oba Market',
      lga: 'Ibadan South-West',
      foodItem: 'Sweet Potato',
      unit: 'kg',
      quantity: '25',
      price: '200',
      priceSource: 'Market Vendor',
      socialMediaLink: '',
      status: 'pending',
      earnings: 0,
      reviewedBy: null,
      reviewDate: null,
      notes: 'Under review',
      image: 'sweet_potato.jpg'
    }
  ];

  // Get unique values for filters
  const uniqueLGAs = [...new Set(submissions.map(s => s.lga))].sort();
  const uniqueMarkets = [...new Set(submissions.map(s => s.marketName))].sort();

  // Filter and sort submissions
  const filteredAndSortedSubmissions = useMemo(() => {
    let filtered = submissions;

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(submission => submission.status === statusFilter);
    }

    // Filter by LGA
    if (lgaFilter !== 'all') {
      filtered = filtered.filter(submission => submission.lga === lgaFilter);
    }

    // Filter by Market
    if (marketFilter !== 'all') {
      filtered = filtered.filter(submission => submission.marketName === marketFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(submission => 
        submission.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.foodItem.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.marketName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort submissions
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'date':
          aValue = new Date(a.date + ' ' + a.time);
          bValue = new Date(b.date + ' ' + b.time);
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        case 'foodItem':
          aValue = a.foodItem;
          bValue = b.foodItem;
          break;
        case 'earnings':
          aValue = a.earnings;
          bValue = b.earnings;
          break;
        default:
          aValue = a.id;
          bValue = b.id;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [submissions, statusFilter, lgaFilter, marketFilter, searchTerm, sortBy, sortOrder]);

  // Status badge component
  const StatusBadge = ({ status }) => {
    const statusConfig = {
      approved: { bg: 'bg-green-100', text: 'text-green-800', label: 'Approved' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pending' },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejected' }
    };

    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  // Export to CSV function
  const exportToCSV = () => {
    const csvContent = [
      ['ID', 'Date', 'Food Item', 'Market Name', 'LGA', 'Unit + Quantity', 'Price', 'Source', 'Status', 'Earnings'].join(','),
      ...filteredAndSortedSubmissions.map(submission => [
        submission.id,
        submission.date,
        `"${submission.foodItem}"`,
        `"${submission.marketName}"`,
        `"${submission.lga}"`,
        `"${submission.quantity} ${submission.unit}"`,
        submission.price,
        `"${submission.priceSource}"`,
        submission.status,
        submission.earnings
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `submissions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Statistics
  const stats = {
    total: submissions.length,
    approved: submissions.filter(s => s.status === 'approved').length,
    pending: submissions.filter(s => s.status === 'pending').length,
    rejected: submissions.filter(s => s.status === 'rejected').length,
    totalEarnings: submissions.reduce((sum, s) => sum + s.earnings, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter flex">
      {/* Fixed Left Sidebar - matching agent dashboard */}
      <div className="w-65 fixed left-0 top-0 h-full bg-white border-r border-gray-200 z-30 hidden md:block">
        {/* Brand section at top of sidebar */}
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="flex items-center">
            <h1 className="text-xl font-semibold text-neutral-dark font-inter">
              FoodInsights
            </h1>
          </Link>
        </div>

        {/* Navigation menu items with green left border for active */}
        <nav className="mt-6 px-4">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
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
            </Link>
          ))}
        </nav>

        {/* Logout button at bottom of sidebar */}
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

      {/* Main content area with proper margin for sidebar */}
      <div className="flex-1 md:ml-65">
        {/* Mobile menu button for responsive design */}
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

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-gray-600 bg-opacity-50">
            <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl">
              {/* Mobile menu content - same as sidebar */}
              <div className="p-6 border-b border-gray-100">
                <Link href="/" className="flex items-center">
                  <h1 className="text-xl font-semibold text-neutral-dark font-inter">
                    FoodInsights
                  </h1>
                </Link>
              </div>
              <nav className="mt-6 px-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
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
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Main dashboard content with centered layout and max-width 1200px */}
        <main className="px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="max-w-5xl mx-auto">
            
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">My Submissions</h1>
              <p className="text-gray-600">Track and manage your data collection submissions</p>
              
              
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Submissions</p>
                    <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Approved</p>
                    <p className="text-2xl font-semibold text-gray-900">{stats.approved}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Rejected</p>
                    <p className="text-2xl font-semibold text-gray-900">{stats.rejected}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Earnings</p>
                    <p className="text-2xl font-semibold text-gray-900">₦{stats.totalEarnings.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                  {/* Status Filter */}
                  <div>
                    <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      id="status-filter"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                      <option value="all">All Status</option>
                      <option value="approved">Approved</option>
                      <option value="pending">Pending</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>

                  {/* LGA Filter */}
                  <div>
                    <label htmlFor="lga-filter" className="block text-sm font-medium text-gray-700 mb-1">
                      LGA
                    </label>
                    <select
                      id="lga-filter"
                      value={lgaFilter}
                      onChange={(e) => setLgaFilter(e.target.value)}
                      className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                      <option value="all">All LGAs</option>
                      {uniqueLGAs.map(lga => (
                        <option key={lga} value={lga}>{lga}</option>
                      ))}
                    </select>
                  </div>

                  {/* Market Filter */}
                  <div>
                    <label htmlFor="market-filter" className="block text-sm font-medium text-gray-700 mb-1">
                      Market
                    </label>
                    <select
                      id="market-filter"
                      value={marketFilter}
                      onChange={(e) => setMarketFilter(e.target.value)}
                      className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                      <option value="all">All Markets</option>
                      {uniqueMarkets.map(market => (
                        <option key={market} value={market}>{market}</option>
                      ))}
                    </select>
                  </div>

                  {/* Search */}
                  <div className="flex-1 min-w-0">
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                      Search
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="search"
                        placeholder="Search by ID, food item, or market..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Sort and Export */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <label htmlFor="sort-by" className="block text-sm font-medium text-gray-700">
                      Sort by:
                    </label>
                    <select
                      id="sort-by"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="block pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                      <option value="date">Date</option>
                      <option value="status">Status</option>
                      <option value="foodItem">Food Item</option>
                      <option value="earnings">Earnings</option>
                    </select>
                    <button
                      onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      <svg className={`w-4 h-4 transform ${sortOrder === 'asc' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>

                  <button
                    onClick={exportToCSV}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Export CSV
                  </button>
                </div>
              </div>
            </div>

            {/* Submissions Table */}
            <div className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden">
              {filteredAndSortedSubmissions.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No submissions found</h3>
                  <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
                  <div className="mt-6">
                    <Link
                      href="/dashboard/agent"
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Create New Submission
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Food Item Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Market Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          LGA
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Unit + Quantity
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Source
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Earnings
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date Submitted
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredAndSortedSubmissions.map((submission) => (
                        <tr key={submission.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{submission.foodItem}</div>
                            <div className="text-sm text-gray-500">{submission.id}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{submission.marketName}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{submission.lga}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{submission.quantity} {submission.unit}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">₦{parseInt(submission.price).toLocaleString()}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{submission.priceSource}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <StatusBadge status={submission.status} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              ₦{submission.earnings.toLocaleString()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {new Date(submission.date).toLocaleDateString()}
                            </div>
                            <div className="text-sm text-gray-500">{submission.time}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {/* tomiwa: Enhanced clickable View Details button with better visual feedback and debugging */}
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                console.log('Button clicked for submission:', submission.id);
                                setSelectedSubmission(submission);
                              }}
                              className="inline-flex items-center px-3 py-2 border border-primary/20 rounded-lg text-sm font-semibold text-primary bg-primary/5 hover:bg-primary hover:text-white hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 transition-all duration-200 cursor-pointer"
                              type="button"
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
              </div>
            )}
            </div>
          </div>
        </main>
      </div>

      {/* tomiwa: Enhanced Submission Details Modal - Redesigned for better readability and user experience */}
      {selectedSubmission && (
        console.log('Rendering modal for:', selectedSubmission.id) || (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm overflow-y-auto h-full w-full z-50 flex items-start justify-center p-2 sm:p-4">
          <div className="relative w-full max-w-2xl mx-auto my-4 sm:my-8 bg-white rounded-xl sm:rounded-2xl shadow-2xl border border-gray-100">
            
            {/* tomiwa: Modal Header with enhanced visual hierarchy */}
            <div className="relative bg-gradient-to-r from-primary/5 to-primary/10 px-4 sm:px-6 py-6 sm:py-8 rounded-t-xl sm:rounded-t-2xl border-b border-gray-100">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                      <h3 className="text-xl font-bold text-neutral-dark">
                      Submission Details
                </h3>
                      <p className="text-sm text-gray-600 font-medium">{selectedSubmission.id}</p>
                  </div>
                </div>
                  <div className="flex items-center space-x-4 mt-3">
                    <StatusBadge status={selectedSubmission.status} />
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date(selectedSubmission.date).toLocaleDateString('en-GB', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })} at {selectedSubmission.time}
                    </div>
                  </div>
                  </div>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="ml-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-full transition-all duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              </div>

            {/* tomiwa: Modal Content with single column layout for better readability */}
            <div className="px-4 sm:px-6 py-4 sm:py-6 max-h-[60vh] sm:max-h-[70vh] overflow-y-auto">
              <div className="space-y-8">
                
                {/* tomiwa: Food Item Highlight - Most important information first */}
                <div className="bg-gradient-to-r from-primary/5 to-emerald-50 rounded-xl p-4 sm:p-6 border border-primary/10">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-xl shadow-sm flex items-center justify-center border border-primary/20 flex-shrink-0">
                      <Image
                        src={`https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop&crop=center`}
                        alt={selectedSubmission.foodItem}
                        width={48}
                        height={48}
                        className="rounded-lg object-cover w-10 h-10 sm:w-12 sm:h-12"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-base sm:text-lg font-bold text-neutral-dark mb-1 break-words">{selectedSubmission.foodItem}</h4>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <svg className="w-4 h-4 mr-1 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                          <span className="font-medium">{selectedSubmission.quantity} {selectedSubmission.unit}</span>
                    </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <span className="text-lg font-bold text-neutral-dark">₦{parseInt(selectedSubmission.price).toLocaleString()}</span>
                    </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Collector Information */}
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-neutral-dark flex items-center">
                    <svg className="w-5 h-5 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Collector Information
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                      <span className="text-sm font-medium text-gray-600">Full Name</span>
                      <span className="text-sm font-semibold text-neutral-dark">{selectedSubmission.fullName}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                      <span className="text-sm font-medium text-gray-600">Collector ID</span>
                      <span className="text-sm font-mono font-semibold text-primary bg-primary/10 px-2 py-1 rounded">{selectedSubmission.collectorId}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm font-medium text-gray-600">Role</span>
                      <span className="text-sm font-semibold text-neutral-dark">{selectedSubmission.role}</span>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Market & Location Information */}
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-neutral-dark flex items-center">
                    <svg className="w-5 h-5 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    Market & Location
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                      <span className="text-sm font-medium text-gray-600">Market Name</span>
                      <span className="text-sm font-semibold text-neutral-dark">{selectedSubmission.marketName}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                      <span className="text-sm font-medium text-gray-600">Local Government Area</span>
                      <span className="text-sm font-semibold text-neutral-dark">{selectedSubmission.lga}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                      <span className="text-sm font-medium text-gray-600">Source Type</span>
                      <span className="text-sm font-semibold text-neutral-dark">{selectedSubmission.sourceType}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm font-medium text-gray-600">Price Source</span>
                      <span className="text-sm font-semibold text-neutral-dark">{selectedSubmission.priceSource}</span>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Additional Information (if available) */}
                {selectedSubmission.socialMediaLink && (
                  <div className="space-y-4">
                    <h4 className="text-base font-bold text-neutral-dark flex items-center">
                      <svg className="w-5 h-5 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                      Additional Information
                    </h4>
                    <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">Social Media Link</span>
                        <a 
                          href={selectedSubmission.socialMediaLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-sm font-semibold text-primary hover:text-primary-dark flex items-center"
                        >
                          View Link
                          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* tomiwa: Earnings Information */}
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-neutral-dark flex items-center">
                    <svg className="w-5 h-5 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    Earnings
                  </h4>
                  <div className="bg-gradient-to-r from-emerald-50 to-primary/5 rounded-xl p-5 border border-emerald-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-600">Total Earnings</span>
                      <span className="text-xl font-bold text-primary">₦{selectedSubmission.earnings.toLocaleString()}</span>
                      </div>
                    </div>
                </div>

                {/* tomiwa: Review Information (if available) */}
                {selectedSubmission.reviewedBy && (
                  <div className="space-y-4">
                    <h4 className="text-base font-bold text-neutral-dark flex items-center">
                      <svg className="w-5 h-5 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Review Information
                    </h4>
                    <div className="bg-navy-50 rounded-xl p-5 border border-navy-100">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 border-b border-navy-100 last:border-b-0">
                          <span className="text-sm font-medium text-gray-600">Reviewed by</span>
                          <span className="text-sm font-semibold text-neutral-dark">{selectedSubmission.reviewedBy}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-navy-100 last:border-b-0">
                          <span className="text-sm font-medium text-gray-600">Review Date</span>
                          <span className="text-sm font-semibold text-neutral-dark">
                            {new Date(selectedSubmission.reviewDate).toLocaleDateString('en-GB', { 
                              day: 'numeric', 
                              month: 'short', 
                              year: 'numeric' 
                            })}
                        </span>
                      </div>
                        <div className="pt-2">
                        <span className="text-sm font-medium text-gray-600 block mb-2">Review Notes</span>
                          <div className="bg-white rounded-lg p-3 border border-navy-100">
                            <p className="text-sm text-neutral-dark leading-relaxed">{selectedSubmission.notes}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              </div>

            {/* tomiwa: Enhanced Action Buttons */}
            <div className="px-4 sm:px-6 py-4 sm:py-6 bg-gray-50 rounded-b-xl sm:rounded-b-2xl border-t border-gray-100">
              <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3">
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-200"
                >
                  Close
                </button>
                {selectedSubmission.status === 'rejected' && (
                  <Link
                    href="/dashboard/agent"
                    className="w-full sm:w-auto px-6 py-3 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-200 flex items-center justify-center"
                  >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                    Resubmit Data
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
        )
      )}
    </div>
  );
}