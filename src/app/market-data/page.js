"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";

export default function MarketData() {
  // tomiwa: State for managing filter visibility
  const [showFilters, setShowFilters] = useState(false);
  // Search functionality state 
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // State for showing rice size options
  const [showRiceSizes, setShowRiceSizes] = useState(false);
  // tomiwa: Sample market data for demonstration - in production this would come from an API
  const marketData = [
    {
      id: 1,
      foodItem: "Rice (50kg bag)",
      unit: "50kg bag",
      marketName: "Mile 12 Market",
      location: "Lagos State, Kosofe LGA",
      price: 42500,
      priceChange: 2.3,
      lastUpdated: "2 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 7,
      foodItem: "Rice (Derica)",
      unit: "Derica (2.5kg)",
      marketName: "Mile 12 Market",
      location: "Lagos State, Kosofe LGA",
      price: 2800,
      priceChange: 1.8,
      lastUpdated: "1 hour ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 8,
      foodItem: "Rice (Mudu)",
      unit: "Mudu (4 cups)",
      marketName: "Alaba Market",
      location: "Lagos State, Ojo LGA",
      price: 1200,
      priceChange: 2.1,
      lastUpdated: "2 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 9,
      foodItem: "Rice (Kongo)",
      unit: "Kongo (1 cup)",
      marketName: "Balogun Market",
      location: "Lagos State, Lagos Island LGA",
      price: 350,
      priceChange: 0.5,
      lastUpdated: "3 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 10,
      foodItem: "Rice (50kg bag)",
      unit: "50kg bag",
      marketName: "Bodija Market",
      location: "Oyo State, Ibadan North LGA",
      price: 41000,
      priceChange: 1.2,
      lastUpdated: "4 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 11,
      foodItem: "Rice (Derica)",
      unit: "Derica (2.5kg)",
      marketName: "Ogbomosho Market",
      location: "Oyo State, Ogbomosho North LGA",
      price: 2650,
      priceChange: -0.8,
      lastUpdated: "5 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 12,
      foodItem: "Rice (Mudu)",
      unit: "Mudu (4 cups)",
      marketName: "Kano Central Market",
      location: "Kano State, Kano Municipal LGA",
      price: 1100,
      priceChange: -1.2,
      lastUpdated: "3 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 13,
      foodItem: "Rice (50kg bag)",
      unit: "50kg bag",
      marketName: "Wuse Market",
      location: "FCT Abuja, Abuja Municipal",
      price: 44000,
      priceChange: 3.1,
      lastUpdated: "1 hour ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 14,
      foodItem: "Rice (Kongo)",
      unit: "Kongo (1 cup)",
      marketName: "Port Harcourt Main Market",
      location: "Rivers State, Port Harcourt LGA",
      price: 380,
      priceChange: 1.5,
      lastUpdated: "2 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 15,
      foodItem: "Rice (Derica)",
      unit: "Derica (2.5kg)",
      marketName: "Aba Market",
      location: "Abia State, Aba North LGA",
      price: 2750,
      priceChange: 2.8,
      lastUpdated: "4 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 2,
      foodItem: "Tomatoes",
      unit: "Basket",
      marketName: "Alaba Market", 
      location: "Lagos State, Ojo LGA",
      price: 15800,
      priceChange: 15.7,
      lastUpdated: "1 hour ago",
      category: "vegetables",
      emoji: "🍅"
    },
    {
      id: 3,
      foodItem: "Garri (50kg)",
      unit: "50kg bag",
      marketName: "Bodija Market",
      location: "Oyo State, Ibadan North LGA",
      price: 28000,
      priceChange: -1.2,
      lastUpdated: "3 hours ago",
      category: "grains",
      emoji: "🥥"
    },
    {
      id: 4,
      foodItem: "Beans (50kg)",
      unit: "50kg bag", 
      marketName: "Balogun Market",
      location: "Lagos State, Lagos Island LGA",
      price: 65000,
      priceChange: 4.5,
      lastUpdated: "30 minutes ago",
      category: "grains",
      emoji: "🫘"
    },
    {
      id: 5,
      foodItem: "Yam Tuber",
      unit: "Per tuber",
      marketName: "Ogbomosho Market",
      location: "Oyo State, Ogbomosho North LGA",
      price: 1200,
      priceChange: -2.1,
      lastUpdated: "4 hours ago",
      category: "tubers",
      emoji: "🍠"
    },
    {
      id: 6,
      foodItem: "Onions (50kg)",
      unit: "50kg bag",
      marketName: "Mile 12 Market",
      location: "Lagos State, Kosofe LGA", 
      price: 35000,
      priceChange: 8.2,
      lastUpdated: "1 hour ago",
      category: "vegetables",
      emoji: "🧅"
    },
    {
      id: 16,
      foodItem: "Rice (Mudu)",
      unit: "Mudu (4 cups)",
      marketName: "Bodija Market",
      location: "Oyo State, Ibadan North LGA",
      price: 1050,
      priceChange: -2.1,
      lastUpdated: "6 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 17,
      foodItem: "Rice (Kongo)",
      unit: "Kongo (1 cup)",
      marketName: "Ogbomosho Market",
      location: "Oyo State, Ogbomosho North LGA",
      price: 320,
      priceChange: -1.8,
      lastUpdated: "5 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 18,
      foodItem: "Rice (50kg bag)",
      unit: "50kg bag",
      marketName: "Aba Market",
      location: "Abia State, Aba North LGA",
      price: 43200,
      priceChange: 2.7,
      lastUpdated: "3 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 19,
      foodItem: "Rice (Derica)",
      unit: "Derica (2.5kg)",
      marketName: "Kano Central Market",
      location: "Kano State, Kano Municipal LGA",
      price: 2600,
      priceChange: 0.8,
      lastUpdated: "4 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 20,
      foodItem: "Rice (Mudu)",
      unit: "Mudu (4 cups)",
      marketName: "Wuse Market",
      location: "FCT Abuja, Abuja Municipal",
      price: 1300,
      priceChange: 4.2,
      lastUpdated: "2 hours ago",
      category: "grains",
      emoji: "🌾"
    },
    {
      id: 21,
      foodItem: "Rice (Kongo)",
      unit: "Kongo (1 cup)",
      marketName: "Mile 12 Market",
      location: "Lagos State, Kosofe LGA",
      price: 360,
      priceChange: 1.1,
      lastUpdated: "1 hour ago",
      category: "grains",
      emoji: "🌾"
    }
  ];

  // Filter market data based on search term
  const filteredMarketData = useMemo(() => {
    if (!searchTerm.trim()) {
      return marketData;
    }
    
    const searchLower = searchTerm.toLowerCase().trim();
    return marketData.filter(item => 
      item.foodItem.toLowerCase().includes(searchLower) ||
      item.marketName.toLowerCase().includes(searchLower) ||
      item.location.toLowerCase().includes(searchLower) ||
      item.category.toLowerCase().includes(searchLower)
    );
  }, [searchTerm]);

  // Handle search input changes
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle search button click
  const handleSearch = () => {
    // Search is already handled by the useMemo above
    // This function can be used for analytics or additional actions
    console.log('Searching for:', searchTerm);
  };

  // Handle quick search button clicks
  const handleQuickSearch = (term) => {
    if (term === 'Rice') {
      setShowRiceSizes(!showRiceSizes);
    } else {
      setSearchTerm(term);
      setShowRiceSizes(false);
    }
  };

  // Handle rice size selection
  const handleRiceSizeSearch = (sizeType) => {
    setSearchTerm(`Rice (${sizeType})`);
    setShowRiceSizes(false);
  };

  // Generate slug from food item name
  const generateSlug = (foodItem) => {
    return foodItem.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
  };

  // tomiwa: Quick insights data for trends section
  const insights = [
    {
      title: "Price Increase This Week",
      value: "Tomatoes +15.7%",
      description: "Highest weekly increase",
      color: "red",
      icon: "📈"
    },
    {
      title: "Most Volatile Item",
      value: "Pepper",
      description: "Daily price fluctuations",
      color: "orange", 
      icon: "📊"
    },
    {
      title: "Cheapest Market Today",
      value: "Bodija Market",
      description: "Best overall prices",
      color: "green",
      icon: "💰"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* tomiwa: Header with logo and navigation - consistent with landing page */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* johnson: Logo section - consistent branding */}
            <div className="flex items-center">
              <Link href="/" className="flex-shrink-0">
                <h1 className="text-xl sm:text-2xl font-bold text-navy-900">
                  FoodInsights
                </h1>
              </Link>
            </div>

            {/* tomiwa: Navigation - hidden on mobile, visible on larger screens */}
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="/market-data" className="text-green-600 font-medium">
                Market Data
              </Link>
              <Link href="/insights" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Insights
              </Link>
              <a href="/#categories" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Categories
              </a>
            </nav>

            {/* tomiwa: CTA button - consistent styling */}
            <div className="flex items-center">
              <Link 
                href="/auth"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 sm:py-3 sm:px-6 rounded-lg text-sm sm:text-base transition-colors duration-200"
              >
                Access Platform
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* tomiwa: Simplified hero section with single clear headline */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* tomiwa: Simple page title - focused and clear */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900">
              Find Food Prices Across Nigeria
            </h1>
          </div>

          {/* tomiwa: Primary search section - main focus */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            {/* tomiwa: Main search bar - prominent and accessible */}
            <div className="mb-6">
              <div className="relative max-w-3xl mx-auto">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  placeholder="Search for food items or markets (e.g., Rice, Mile 12 Market)..."
                  className="block w-full pl-12 pr-4 py-5 border-2 border-gray-200 rounded-xl text-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
                <button 
                  onClick={handleSearch}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center"
                >
                  <span className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Search
                  </span>
                </button>
              </div>
            </div>

            {/* tomiwa: Filter toggle button - advanced options hidden by default */}
            <div className="text-center">
              <button 
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                onClick={() => setShowFilters(!showFilters)}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                </svg>
                Filters
                <svg 
                  className={`w-4 h-4 ml-2 transform transition-transform ${showFilters ? 'rotate-180' : 'rotate-0'}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* tomiwa: Advanced filters - conditionally rendered based on state */}
            {showFilters && (
              <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* tomiwa: State filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500">
                    <option value="">All States</option>
                    <option value="lagos">Lagos</option>
                    <option value="oyo">Oyo</option>
                    <option value="kano">Kano</option>
                    <option value="rivers">Rivers</option>
                    <option value="abuja">FCT Abuja</option>
                  </select>
                </div>

                {/* tomiwa: Market type filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Market Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500">
                    <option value="">All Markets</option>
                    <option value="wholesale">Wholesale</option>
                    <option value="retail">Retail</option>
                    <option value="farmers">Farmers Market</option>
                  </select>
                </div>

                {/* tomiwa: Date range filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500">
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
              </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* tomiwa: Quick access chips - popular foods and major markets */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Search</h2>
          </div>
          
          <div className="space-y-6">
            {/* tomiwa: Popular food items */}
            <div className="text-center">
              <h3 className="text-sm font-medium text-gray-600 mb-3">Popular Foods:</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { name: 'Rice', emoji: '🌾' },
                  { name: 'Garri', emoji: '🥥' },
                  { name: 'Beans', emoji: '🫘' },
                  { name: 'Tomatoes', emoji: '🍅' },
                  { name: 'Yam', emoji: '🍠' },
                  { name: 'Onions', emoji: '🧅' }
                ].map((item) => (
                  <div key={item.name} className="relative">
                    <button
                      onClick={() => handleQuickSearch(item.name)}
                      className={`inline-flex items-center px-4 py-2 text-sm font-medium rounded-full border transition-colors ${
                        item.name === 'Rice' && showRiceSizes
                          ? 'bg-green-100 text-green-900 border-green-300'
                          : 'bg-green-50 hover:bg-green-100 text-green-800 border-green-200'
                      }`}
                    >
                      <span className="mr-2">{item.emoji}</span>
                      {item.name}
                      {item.name === 'Rice' && (
                        <svg 
                          className={`w-4 h-4 ml-1 transform transition-transform ${showRiceSizes ? 'rotate-180' : 'rotate-0'}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </button>
                    {item.name !== 'Rice' && (
                      <Link 
                        href={`/market-data/${generateSlug(item.name)}`}
                        className="absolute inset-0 rounded-full"
                        title={`View detailed ${item.name} prices`}
                      />
                    )}
                  </div>
                ))}
              </div>
              
              {/* Rice size options */}
              {showRiceSizes && (
                <div className="mt-4 p-4 bg-green-25 border border-green-200 rounded-lg">
                  <h4 className="text-sm font-medium text-green-800 mb-3">Select Rice Size:</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {[
                      { size: '50kg bag', display: '50kg Bag', description: 'Wholesale quantity' },
                      { size: 'Derica', display: 'Derica', description: '2.5kg measure' },
                      { size: 'Mudu', display: 'Mudu', description: '4 cups measure' },
                      { size: 'Kongo', display: 'Kongo', description: '1 cup measure' }
                    ].map((riceSize) => (
                      <button
                        key={riceSize.size}
                        onClick={() => handleRiceSizeSearch(riceSize.size)}
                        className="flex flex-col items-center px-3 py-2 bg-white hover:bg-green-50 text-green-700 text-xs font-medium rounded-lg border border-green-200 transition-colors min-w-[80px]"
                      >
                        <span className="font-semibold">{riceSize.display}</span>
                        <span className="text-green-600 text-[10px] mt-1">{riceSize.description}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowRiceSizes(false)}
                    className="mt-3 text-xs text-green-600 hover:text-green-800 transition-colors"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>

            {/* tomiwa: Major markets */}
            <div className="text-center">
              <h3 className="text-sm font-medium text-gray-600 mb-3">Major Markets:</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { name: 'Mile 12 Market', location: 'Lagos' },
                  { name: 'Balogun Market', location: 'Lagos' },
                  { name: 'Bodija Market', location: 'Ibadan' },
                  { name: 'Ogbomosho Market', location: 'Oyo' }
                ].map((market) => (
                  <button
                    key={market.name}
                    onClick={() => handleQuickSearch(market.name)}
                    className="inline-flex items-center px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-800 text-sm font-medium rounded-full border border-blue-200 transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {market.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: Main data section - results table first */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* tomiwa: Data table section - responsive table design */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-navy-900">Current Market Prices</h2>
                {searchTerm && (
                  <div className="flex items-center mt-2">
                    <span className="text-sm text-gray-600">Searching for:</span>
                    <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {searchTerm}
                      <button 
                        onClick={() => setSearchTerm("")}
                        className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-green-600 hover:bg-green-200 hover:text-green-800"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="price">Price (Low to High)</option>
                    <option value="price-desc">Price (High to Low)</option>
                    <option value="location">Location</option>
                    <option value="updated">Recently Updated</option>
                  </select>
                </div>
                <div className="text-sm text-gray-500 italic">
                  💡 Click on any food item to view detailed price analysis
                </div>
              </div>
            </div>

            {/* tomiwa: Responsive table - horizontal scroll on mobile */}
            <div className="overflow-x-auto">
              {filteredMarketData.length > 0 ? (
                <table className="w-full">
                  <thead className="bg-green-50">
                    <tr>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Food Item</th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Unit</th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Market</th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Location</th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Price</th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Change</th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredMarketData.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 sm:px-6 py-4">
                          <Link 
                            href={`/market-data/${item.foodItem.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '')}`}
                            className="flex items-center hover:text-green-600 transition-colors group"
                          >
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3 text-lg group-hover:bg-green-50 transition-colors">
                              {item.emoji}
                            </div>
                            <span className="font-medium text-navy-900 group-hover:text-green-600 transition-colors">{item.foodItem}</span>
                            <svg className="w-4 h-4 ml-2 text-gray-400 group-hover:text-green-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </Link>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-gray-600">{item.unit}</td>
                        <td className="px-4 sm:px-6 py-4 text-gray-600">{item.marketName}</td>
                        <td className="px-4 sm:px-6 py-4 text-gray-600 text-sm">{item.location}</td>
                        <td className="px-4 sm:px-6 py-4 font-semibold text-navy-900">₦{item.price.toLocaleString()}</td>
                        <td className="px-4 sm:px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.priceChange > 0 
                              ? 'bg-red-100 text-red-800' 
                              : item.priceChange < 0 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {item.priceChange > 0 ? '↑' : item.priceChange < 0 ? '↓' : '→'} {Math.abs(item.priceChange)}%
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-sm text-gray-500">{item.lastUpdated}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                  <p className="text-gray-600 mb-4">
                    No market data found for "{searchTerm}". Try searching for different food items or markets.
                  </p>
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>

            {/* tomiwa: Load more section */}
            {filteredMarketData.length > 0 && (
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center">
                <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition-colors">
                  Load More Data
                </button>
                <p className="text-sm text-gray-600 mt-2">
                  Showing {filteredMarketData.length} of {searchTerm ? `${filteredMarketData.length} matching` : '1,247+'} market entries
                  {searchTerm && ` for "${searchTerm}"`}
                </p>
              </div>
            )}
          </div>

          {/* tomiwa: Today's Market Highlights - simplified insights section */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-navy-900 mb-6 text-center">Today's Market Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* tomiwa: Highlight 1 - Biggest price increase */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-lg">📈</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-navy-900">Biggest Increase</h3>
                    <p className="text-sm text-gray-600">This week</p>
                  </div>
                </div>
                <p className="text-lg font-semibold text-red-600">Tomatoes +15.7%</p>
                <p className="text-sm text-gray-600 mt-1">Highest weekly price increase across all markets</p>
              </div>

              {/* tomiwa: Highlight 2 - Best value market */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-lg">💰</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-navy-900">Best Value</h3>
                    <p className="text-sm text-gray-600">Today</p>
                  </div>
                </div>
                <p className="text-lg font-semibold text-green-600">Bodija Market</p>
                <p className="text-sm text-gray-600 mt-1">Consistently lowest prices across food categories</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: Minimal CTA section for data collectors - non-competitive placement */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-navy-900 mb-3">
              Help Keep Prices Updated
            </h2>
            <p className="text-gray-600 mb-6">
              Join our network of data collectors and earn income while helping your community access accurate food prices.
            </p>
            <Link 
              href="/auth"
              className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Become a Data Collector
            </Link>
          </div>
        </div>
      </section>

      {/* tomiwa: Footer - consistent with landing page */}
      <footer className="bg-navy-900 text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* johnson: Company info - consistent branding */}
            <div>
              <h3 className="text-xl font-bold mb-4">FoodInsights</h3>
              <p className="text-navy-300 text-sm leading-relaxed">
                Nigeria's leading food price intelligence platform, 
                providing real-time market data to millions.
              </p>
            </div>
            
            {/* tomiwa: Quick links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="text-navy-300 hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/market-data" className="text-navy-300 hover:text-white transition-colors">Market Data</Link></li>
                <li><Link href="/insights" className="text-navy-300 hover:text-white transition-colors">Insights</Link></li>
                <li><a href="/#categories" className="text-navy-300 hover:text-white transition-colors">Categories</a></li>
              </ul>
            </div>
            
            {/* tomiwa: Support */}
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            
            {/* tomiwa: Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-navy-300">
                <li>info@foodinsights.ng</li>
                <li>+234 800 FOOD DATA</li>
                <li>Lagos, Nigeria</li>
              </ul>
            </div>
          </div>
          
          {/* tomiwa: Copyright */}
          <div className="border-t border-navy-800 pt-8 text-center">
            <p className="text-navy-400 text-sm">
              © 2024 FoodInsights. All rights reserved. Empowering Nigeria with accurate market data.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
