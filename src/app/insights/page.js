"use client";

import Link from "next/link";

export default function Insights() {
  // Sample verified market data - in production this would come from API
  const marketData = [
    {
      id: 1,
      foodItem: "Rice (50kg bag)",
      category: "grains",
      price: 42500,
      previousPrice: 41500,
      change: 2.4,
      trend: "rising"
    },
    {
      id: 2,
      foodItem: "Tomatoes (basket)",
      category: "vegetables",
      price: 15800,
      previousPrice: 13700,
      change: 15.3,
      trend: "rising"
    },
    {
      id: 3,
      foodItem: "Onions (50kg bag)",
      category: "vegetables",
      price: 35000,
      previousPrice: 32300,
      change: 8.4,
      trend: "rising"
    },
    {
      id: 4,
      foodItem: "Yam Tuber",
      category: "tubers",
      price: 1200,
      previousPrice: 1230,
      change: -2.4,
      trend: "falling"
    },
    {
      id: 5,
      foodItem: "Garri (50kg bag)",
      category: "tubers",
      price: 28000,
      previousPrice: 28350,
      change: -1.2,
      trend: "falling"
    },
    {
      id: 6,
      foodItem: "Fish (Titus)",
      category: "proteins",
      price: 45000,
      previousPrice: 44800,
      change: 0.4,
      trend: "stable"
    }
  ];

  // Auto-generate insights from data
  const generateInsights = () => {
    const risingItems = marketData.filter(item => item.change > 2);
    const fallingItems = marketData.filter(item => item.change < -1);
    const stableItems = marketData.filter(item => item.change >= -1 && item.change <= 2);

    const biggestIncrease = marketData.reduce((max, item) => 
      item.change > max.change ? item : max
    );

    const biggestDecrease = marketData.reduce((min, item) => 
      item.change < min.change ? item : min
    );

    return {
      risingItems,
      fallingItems,
      stableItems,
      biggestIncrease,
      biggestDecrease,
      overallTrend: risingItems.length > fallingItems.length ? 'rising' : 
                   fallingItems.length > risingItems.length ? 'falling' : 'mixed'
    };
  };

  const insights = generateInsights();

  // Generate simple trend data for chart (last 7 days)
  const trendData = [
    { day: 'Mon', value: 95 },
    { day: 'Tue', value: 97 },
    { day: 'Wed', value: 96 },
    { day: 'Thu', value: 98 },
    { day: 'Fri', value: 100 },
    { day: 'Sat', value: 102 },
    { day: 'Sun', value: 104 }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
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
              <Link href="/market-data" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Market Data
              </Link>
              <Link href="/insights" className="text-green-600 font-medium">
                Insights
              </Link>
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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            What Food Prices Mean for You
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            Simple explanations of current food price changes and what they mean for your daily life, 
            business, and community across Nigeria.
          </p>
        </div>
      </section>

      {/* Overall Trend Summary */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-8">
              This Week's Food Price Summary
            </h2>
            
            <div className={`inline-flex items-center px-8 py-4 rounded-2xl text-xl font-bold mb-12 shadow-lg ${
              insights.overallTrend === 'rising' ? 'bg-red-100 text-red-800 border-2 border-red-200' :
              insights.overallTrend === 'falling' ? 'bg-green-100 text-green-800 border-2 border-green-200' :
              'bg-yellow-100 text-yellow-800 border-2 border-yellow-200'
            }`}>
              <span className="text-3xl mr-4">
                {insights.overallTrend === 'rising' ? '📈' : 
                 insights.overallTrend === 'falling' ? '📉' : '📊'}
              </span>
              Food prices are {insights.overallTrend === 'rising' ? 'going up' : 
                              insights.overallTrend === 'falling' ? 'going down' : 'mixed'} this week
            </div>

            {/* Enhanced Price Movement Chart */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-navy-900 mb-8">Price Movement This Week</h3>
              
              {/* Bar Chart */}
              <div className="relative">
                <div className="flex items-end justify-center space-x-6 h-64 mb-6">
                  {trendData.map((point, index) => {
                    const isHighest = point.value === Math.max(...trendData.map(p => p.value));
                    const isLowest = point.value === Math.min(...trendData.map(p => p.value));
                    return (
                      <div key={point.day} className="flex flex-col items-center group">
                        <div className="relative">
                          {/* Value label on hover */}
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-navy-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                            {point.value}%
                          </div>
                          {/* Bar */}
                          <div 
                            className={`rounded-t-xl w-12 transition-all duration-500 shadow-md ${
                              isHighest ? 'bg-red-500' : 
                              isLowest ? 'bg-green-500' : 
                              'bg-blue-500'
                            } hover:shadow-lg transform hover:scale-105`}
                            style={{ height: `${(point.value / 110) * 200}px` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-navy-900 mt-3">{point.day}</span>
                      </div>
                    );
                  })}
                </div>
                
                {/* Chart Grid Lines */}
                <div className="absolute left-0 right-0 h-64 pointer-events-none">
                  {[25, 50, 75, 100].map((line) => (
                    <div 
                      key={line}
                      className="absolute left-0 right-0 border-t border-gray-300 border-dashed opacity-30"
                      style={{ bottom: `${(line / 110) * 200}px` }}
                    ></div>
                  ))}
                </div>
                
                {/* Y-axis labels */}
                <div className="absolute -left-12 h-64 flex flex-col justify-between text-xs text-gray-600">
                  <span>110%</span>
                  <span>100%</span>
                  <span>95%</span>
                  <span>90%</span>
                </div>
              </div>
              
              {/* Chart Legend */}
              <div className="flex justify-center space-x-6 text-sm">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                  <span className="text-gray-700">Highest prices</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                  <span className="text-gray-700">Normal range</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                  <span className="text-gray-700">Lowest prices</span>
                </div>
              </div>
              
              <p className="text-lg text-gray-700 mt-6 font-medium">
                Overall food prices have been slowly increasing this week, reaching their highest point on Sunday
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Happening with Food Prices */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              What's Happening with Food Prices
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Here's a simple breakdown of which foods are getting more expensive, cheaper, or staying the same
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Prices Going Up */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-8 shadow-lg border border-red-100">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-4xl">📈</span>
                </div>
                <h3 className="text-2xl font-bold text-navy-900">Prices Going Up</h3>
                <p className="text-red-600 font-semibold text-lg mt-2">
                  {insights.risingItems.length} food{insights.risingItems.length !== 1 ? 's' : ''} more expensive
                </p>
              </div>
              
              <div className="space-y-4 mb-6">
                {insights.risingItems.slice(0, 3).map((item) => (
                  <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-navy-900">{item.foodItem.split('(')[0].trim()}</span>
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-bold text-sm">
                        +{item.change.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-white rounded-xl p-4 border-l-4 border-red-500">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Why this matters:</strong> {insights.biggestIncrease.foodItem.split('(')[0].trim()} 
                  shows the biggest increase at {insights.biggestIncrease.change.toFixed(1)}% more expensive than last week.
                </p>
              </div>
            </div>

            {/* Prices Going Down */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg border border-green-100">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-4xl">📉</span>
                </div>
                <h3 className="text-2xl font-bold text-navy-900">Prices Going Down</h3>
                <p className="text-green-600 font-semibold text-lg mt-2">
                  {insights.fallingItems.length} food{insights.fallingItems.length !== 1 ? 's' : ''} cheaper now
                </p>
              </div>
              
              <div className="space-y-4 mb-6">
                {insights.fallingItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-navy-900">{item.foodItem.split('(')[0].trim()}</span>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold text-sm">
                        {item.change.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-white rounded-xl p-4 border-l-4 border-green-500">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Good news!</strong> These foods are cheaper than last week, which means 
                  you can save money when shopping for these items.
                </p>
              </div>
            </div>

            {/* Stable Prices */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 shadow-lg border border-blue-100">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-4xl">➡️</span>
                </div>
                <h3 className="text-2xl font-bold text-navy-900">Stable Prices</h3>
                <p className="text-blue-600 font-semibold text-lg mt-2">
                  {insights.stableItems.length} food{insights.stableItems.length !== 1 ? 's' : ''} unchanged
                </p>
              </div>
              
              <div className="space-y-4 mb-6">
                {insights.stableItems.slice(0, 3).map((item) => (
                  <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-navy-900">{item.foodItem.split('(')[0].trim()}</span>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold text-sm">
                        {item.change > 0 ? '+' : ''}{item.change.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-white rounded-xl p-4 border-l-4 border-blue-500">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Steady as usual:</strong> These food prices haven't changed much. 
                  You can expect to pay about the same as last week.
                </p>
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mt-12 bg-white rounded-3xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-3xl font-bold text-red-600 mb-2">
                  {insights.risingItems.length}
                </div>
                <p className="text-gray-600">Foods getting more expensive</p>
              </div>
              <div className="p-4">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {insights.fallingItems.length}
                </div>
                <p className="text-gray-600">Foods getting cheaper</p>
              </div>
              <div className="p-4">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {insights.stableItems.length}
                </div>
                <p className="text-gray-600">Foods with stable prices</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
            Want to See the Actual Prices?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Check current market prices and find the best deals near you
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/market-data"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              View Current Prices
            </Link>
            <Link 
              href="/auth"
              className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-200"
            >
              Help Collect Data
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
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
                <li><Link href="/insights" className="text-navy-300 hover:text-white transition-colors">Insights</Link></li>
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