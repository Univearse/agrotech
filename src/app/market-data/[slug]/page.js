"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";

export default function FoodItemDetail() {
  const params = useParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("price");
  const [filters, setFilters] = useState({
    state: "",
    market: "",
    dateRange: "week",
    unit: ""
  });

  // Sample data - in production this would come from an API based on the slug
  const foodItemData = {
    name: "Rice",
    unit: "Various units",
    category: "Grains",
    emoji: "🌾",
    description: "Nigeria's most consumed staple grain, available in various local measurements"
  };

  // Sample market data for this specific food item
  const marketPrices = [
    {
      id: 1,
      marketName: "Bodija Market",
      location: "Oyo State, Ibadan North LGA",
      unit: "50kg bag",
      price: 41000,
      priceChange: 1.2,
      lastUpdated: "4 hours ago",
      state: "Oyo"
    },
    {
      id: 2,
      marketName: "Mile 12 Market",
      location: "Lagos State, Kosofe LGA",
      unit: "50kg bag",
      price: 42500,
      priceChange: 2.3,
      lastUpdated: "2 hours ago",
      state: "Lagos"
    },
    {
      id: 3,
      marketName: "Wuse Market",
      location: "FCT Abuja, Abuja Municipal",
      unit: "50kg bag",
      price: 44000,
      priceChange: 3.1,
      lastUpdated: "1 hour ago",
      state: "FCT"
    },
    {
      id: 4,
      marketName: "Aba Market",
      location: "Abia State, Aba North LGA",
      unit: "50kg bag",
      price: 43200,
      priceChange: 2.7,
      lastUpdated: "3 hours ago",
      state: "Abia"
    },
    {
      id: 5,
      marketName: "Ogbomosho Market",
      location: "Oyo State, Ogbomosho North LGA",
      unit: "Derica (2.5kg)",
      price: 2650,
      priceChange: -0.8,
      lastUpdated: "5 hours ago",
      state: "Oyo"
    },
    {
      id: 6,
      marketName: "Mile 12 Market",
      location: "Lagos State, Kosofe LGA",
      unit: "Derica (2.5kg)",
      price: 2800,
      priceChange: 1.8,
      lastUpdated: "1 hour ago",
      state: "Lagos"
    },
    {
      id: 7,
      marketName: "Kano Central Market",
      location: "Kano State, Kano Municipal LGA",
      unit: "Derica (2.5kg)",
      price: 2600,
      priceChange: 0.8,
      lastUpdated: "4 hours ago",
      state: "Kano"
    },
    {
      id: 8,
      marketName: "Alaba Market",
      location: "Lagos State, Ojo LGA",
      unit: "Mudu (4 cups)",
      price: 1200,
      priceChange: 2.1,
      lastUpdated: "2 hours ago",
      state: "Lagos"
    },
    {
      id: 9,
      marketName: "Kano Central Market",
      location: "Kano State, Kano Municipal LGA",
      unit: "Mudu (4 cups)",
      price: 1100,
      priceChange: -1.2,
      lastUpdated: "3 hours ago",
      state: "Kano"
    },
    {
      id: 10,
      marketName: "Bodija Market",
      location: "Oyo State, Ibadan North LGA",
      unit: "Mudu (4 cups)",
      price: 1050,
      priceChange: -2.1,
      lastUpdated: "6 hours ago",
      state: "Oyo"
    }
  ];

  // Sample 7-day trend data
  const trendData = [
    { day: "Mon", price: 41500 },
    { day: "Tue", price: 41800 },
    { day: "Wed", price: 42200 },
    { day: "Thu", price: 42000 },
    { day: "Fri", price: 42500 },
    { day: "Sat", price: 42300 },
    { day: "Sun", price: 42100 }
  ];

  // Filter and sort market data
  const filteredAndSortedData = useMemo(() => {
    let filtered = marketPrices.filter(item => {
      if (filters.state && item.state !== filters.state) return false;
      if (filters.unit && item.unit !== filters.unit) return false;
      // Add more filter logic as needed
      return true;
    });

    // Sort data
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "location":
          return a.location.localeCompare(b.location);
        case "updated":
          // Simple sorting by last updated (in production, use actual timestamps)
          return a.lastUpdated.localeCompare(b.lastUpdated);
        default:
          return 0;
      }
    });

    return filtered;
  }, [filters, sortBy]);

  // Calculate price statistics
  const priceStats = useMemo(() => {
    if (filteredAndSortedData.length === 0) return null;

    const prices = filteredAndSortedData.map(item => item.price);
    const avgPrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    const minPriceItem = filteredAndSortedData.find(item => item.price === minPrice);
    const maxPriceItem = filteredAndSortedData.find(item => item.price === maxPrice);

    return {
      average: avgPrice,
      lowest: { price: minPrice, market: minPriceItem?.marketName },
      highest: { price: maxPrice, market: maxPriceItem?.marketName }
    };
  }, [filteredAndSortedData]);

  // Generate trend insight
  const trendInsight = useMemo(() => {
    const firstPrice = trendData[0].price;
    const lastPrice = trendData[trendData.length - 1].price;
    const change = ((lastPrice - firstPrice) / firstPrice) * 100;
    
    if (change > 2) {
      return "Prices have increased significantly this week. Consider buying from markets with lower prices.";
    } else if (change < -2) {
      return "Prices have dropped this week. This might be a good time to stock up.";
    } else {
      return "Prices have remained relatively stable this week with minor fluctuations.";
    }
  }, [trendData]);

  // Get unique values for filters
  const uniqueStates = [...new Set(marketPrices.map(item => item.state))];
  const uniqueUnits = [...new Set(marketPrices.map(item => item.unit))];

  return (
    <div className="min-h-screen bg-white">
      {/* Header - consistent with main market data page */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center">
              <Link href="/" className="flex-shrink-0">
                <h1 className="text-xl sm:text-2xl font-bold text-navy-900">
                  FoodInsights
                </h1>
              </Link>
            </div>

            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="/market-data" className="text-green-600 font-medium">
                Market Data
              </Link>
              <a href="/#insights" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Insights
              </a>
              <a href="/#categories" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Categories
              </a>
            </nav>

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

      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-green-600 transition-colors">
              Home
            </Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/market-data" className="text-gray-500 hover:text-green-600 transition-colors">
              Market Data
            </Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium">{foodItemData.name}</span>
          </nav>
        </div>
      </div>

      {/* Food Item Header - Simplified for clarity */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">{foodItemData.emoji}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-900 mb-3">
              {foodItemData.name}
            </h1>
            <div className="flex justify-center items-center gap-3 mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 font-medium text-sm">
                {foodItemData.category}
              </span>
            </div>
            <p className="text-gray-600 max-w-xl mx-auto text-base leading-relaxed">
              {foodItemData.description}
            </p>
          </div>
        </div>
      </section>

      {/* Price Summary Section */}
      {priceStats && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-navy-900 mb-2">Current Price Summary</h2>
                <p className="text-gray-600 text-sm">Compare prices across different markets to find the best deals</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Average Price */}
                <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900 mb-2">Average Price</h3>
                  <p className="text-2xl font-bold text-blue-600">₦{Math.round(priceStats.average).toLocaleString()}</p>
                  <p className="text-sm text-gray-600 mt-2">Typical price across all markets</p>
                </div>

                {/* Lowest Price */}
                <div className="text-center p-6 bg-green-50 rounded-xl border border-green-100">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900 mb-2">Best Deal</h3>
                  <p className="text-2xl font-bold text-green-600">₦{priceStats.lowest.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-600 mt-2">Lowest price at {priceStats.lowest.market}</p>
                </div>

                {/* Highest Price */}
                <div className="text-center p-6 bg-red-50 rounded-xl border border-red-100">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900 mb-2">Highest Price</h3>
                  <p className="text-2xl font-bold text-red-600">₦{priceStats.highest.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-600 mt-2">Most expensive at {priceStats.highest.market}</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-start">
                  <div className="w-5 h-5 text-blue-600 mr-2 mt-0.5">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-sm text-gray-700">
                    <p className="font-medium mb-1">Understanding Price Changes:</p>
                    <p>Percentage changes show how prices have moved compared to yesterday. 
                    <span className="text-green-600 font-medium"> Green (↓) means prices went down</span>, 
                    <span className="text-red-600 font-medium"> red (↑) means prices went up</span>.</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <p className="text-sm text-gray-500">
                  Last updated: {filteredAndSortedData[0]?.lastUpdated || "Recently"}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7-Day Price Trend - Simplified */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-navy-900 mb-2">This Week's Price Movement</h2>
              <p className="text-gray-600 text-sm">See how prices have changed over the past 7 days</p>
            </div>
            
            {/* Simplified Visual Trend */}
            <div className="mb-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Week Started</p>
                    <p className="text-lg font-semibold text-navy-900">₦{trendData[0].price.toLocaleString()}</p>
                  </div>
                  <div className="flex-1 mx-6">
                    <div className="relative">
                      <div className="h-2 bg-gray-200 rounded-full">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            trendData[trendData.length - 1].price > trendData[0].price 
                              ? 'bg-red-400' 
                              : trendData[trendData.length - 1].price < trendData[0].price 
                              ? 'bg-green-400' 
                              : 'bg-blue-400'
                          }`}
                          style={{ width: '75%' }}
                        ></div>
                      </div>
                      <div className="flex justify-center mt-2">
                        {trendData[trendData.length - 1].price > trendData[0].price ? (
                          <span className="text-red-600 text-sm font-medium">↗ Prices Rising</span>
                        ) : trendData[trendData.length - 1].price < trendData[0].price ? (
                          <span className="text-green-600 text-sm font-medium">↘ Prices Falling</span>
                        ) : (
                          <span className="text-blue-600 text-sm font-medium">→ Prices Stable</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Current</p>
                    <p className="text-lg font-semibold text-navy-900">₦{trendData[trendData.length - 1].price.toLocaleString()}</p>
                  </div>
                </div>
                
                {/* Daily prices in a simple row */}
                <div className="grid grid-cols-7 gap-2 mt-4">
                  {trendData.map((data, index) => (
                    <div key={data.day} className="text-center">
                      <p className="text-xs text-gray-600 mb-1">{data.day}</p>
                      <p className="text-xs font-medium text-navy-900">₦{(data.price / 1000).toFixed(0)}k</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Simple Market Insight */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <div className="w-6 h-6 text-blue-600 mr-3 mt-0.5">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">💡 What This Means</h3>
                  <p className="text-blue-800 text-sm leading-relaxed">{trendInsight}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Prices Table */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Table Header with Filters */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-navy-900">Market Prices</h2>
                  <p className="text-sm text-gray-600 mt-1">Compare prices across different markets and units</p>
                </div>
                
                {/* Quick Unit Filter */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 font-medium">Unit:</span>
                    <div className="flex flex-wrap gap-1">
                      <button
                        onClick={() => setFilters({...filters, unit: ""})}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                          filters.unit === "" 
                            ? 'bg-green-600 text-white' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        All units
                      </button>
                      {uniqueUnits.map(unit => (
                        <button
                          key={unit}
                          onClick={() => setFilters({...filters, unit: unit})}
                          className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                            filters.unit === unit 
                              ? 'bg-green-600 text-white' 
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {unit.includes('(') ? unit.split('(')[0].trim() : unit}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 font-medium">Sort:</span>
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="price">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="updated">Most Recent</option>
                      <option value="location">By Location</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Filter Toggle */}
              <div className="flex justify-between items-center">
                <p className="text-gray-600">
                  Showing {filteredAndSortedData.length} markets
                </p>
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

              {/* Collapsible Filters */}
              {showFilters && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* State Filter */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                      <select 
                        value={filters.state}
                        onChange={(e) => setFilters({...filters, state: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">All States</option>
                        {uniqueStates.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>

                    {/* Unit Filter */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
                      <select 
                        value={filters.unit}
                        onChange={(e) => setFilters({...filters, unit: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">All Units</option>
                        {uniqueUnits.map(unit => (
                          <option key={unit} value={unit}>{unit}</option>
                        ))}
                      </select>
                    </div>

                    {/* Date Range Filter */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                      <select 
                        value={filters.dateRange}
                        onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="today">Today</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                      </select>
                    </div>

                    {/* Clear Filters */}
                    <div className="flex items-end">
                      <button 
                        onClick={() => setFilters({ state: "", market: "", dateRange: "week", unit: "" })}
                        className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
                      >
                        Clear Filters
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Responsive Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-green-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Market & Location</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Unit Size</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Current Price</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Price Change</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredAndSortedData.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 sm:px-6 py-4">
                        <div>
                          <p className="font-medium text-navy-900">{item.marketName}</p>
                          <p className="text-sm text-gray-600">{item.location}</p>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-gray-800 text-sm font-medium">
                          {item.unit}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <p className="text-lg font-bold text-navy-900">₦{item.price.toLocaleString()}</p>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.priceChange > 0 
                              ? 'bg-red-100 text-red-800' 
                              : item.priceChange < 0 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {item.priceChange > 0 ? '↑' : item.priceChange < 0 ? '↓' : '→'} {Math.abs(item.priceChange)}%
                          </span>
                          <span className="ml-2 text-xs text-gray-500">vs yesterday</span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-sm text-gray-500">{item.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Helpful Information */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-600">
                  <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Showing {filteredAndSortedData.length} market{filteredAndSortedData.length !== 1 ? 's' : ''}</span>
                  {filters.unit && (
                    <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      Filtered by: {filters.unit}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  💡 Tip: Click unit buttons above to filter by specific sizes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
              Help Keep Food Prices Updated
            </h2>
            <p className="text-gray-600 text-base mb-8 leading-relaxed">
              Join our community of market reporters who help keep food prices accurate and up-to-date. 
              Earn money while helping families find the best deals in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/auth"
                className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Join as Market Reporter
              </Link>
              <Link 
                href="/market-data"
                className="inline-flex items-center bg-white hover:bg-gray-50 text-green-600 font-semibold py-3 px-6 rounded-lg border-2 border-green-600 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                View All Food Items
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - consistent with main page */}
      <footer className="bg-navy-900 text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">FoodInsights</h3>
              <p className="text-navy-300 text-sm leading-relaxed">
                Nigeria's leading food price intelligence platform, 
                providing real-time market data to millions.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="text-navy-300 hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/market-data" className="text-navy-300 hover:text-white transition-colors">Market Data</Link></li>
                <li><a href="/#insights" className="text-navy-300 hover:text-white transition-colors">Insights</a></li>
                <li><a href="/#categories" className="text-navy-300 hover:text-white transition-colors">Categories</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-navy-300 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-navy-300">
                <li>info@foodinsights.ng</li>
                <li>+234 800 FOOD DATA</li>
                <li>Lagos, Nigeria</li>
              </ul>
            </div>
          </div>
          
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
