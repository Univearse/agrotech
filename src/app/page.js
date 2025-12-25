import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* tomiwa: Header with logo, navigation, and CTA - responsive across all screen sizes */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* johnson: Logo section */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl sm:text-2xl font-bold text-navy-900">
                  FoodInsights
                </h1>
              </div>
            </div>

            {/* tomiwa: Navigation - hidden on mobile, visible on larger screens with green theme */}
            <nav className="hidden md:flex space-x-8">
              <a href="#market-data" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Market Data
              </a>
              <Link href="/insights" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Insights
              </Link>
              <a href="#categories" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Categories
              </a>
              <a href="#about" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                About
              </a>
            </nav>

            {/* tomiwa: CTA button - responsive sizing with green theme */}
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

      {/* tomiwa: Hero section with appealing food image and green theme - fully responsive */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* tomiwa: Left side - Content */}
            <div className="text-center lg:text-left">
              {/* tomiwa: Strong headline - responsive text sizing */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 mb-4 sm:mb-6 leading-tight">
                Real-Time Food Price
                <span className="block text-green-600">Intelligence for Nigeria</span>
              </h1>
              
              {/* tomiwa: Short description - responsive text and spacing */}
              <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 sm:mb-10 leading-relaxed">
                Get accurate, up-to-date food prices from markets across Nigeria. 
                Make informed decisions with our comprehensive market data platform.
              </p>
              
              {/* tomiwa: Two buttons - primary and secondary, responsive layout */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Link 
                  href="/market-data"
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  View Market Data
                </Link>
                <Link 
                  href="/auth"
                  className="w-full sm:w-auto border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-200"
                >
                  Access Platform
                </Link>
              </div>
            </div>

            {/* tomiwa: Right side - Appealing food market image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&h=400&fit=crop&crop=center"
                  alt="Nigerian food market with fresh vegetables and fruits"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                  priority
                />
                {/* tomiwa: Overlay with stats */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex justify-between items-center text-sm">
                    <div className="text-center">
                      <div className="font-bold text-green-600 text-lg">1,247</div>
                      <div className="text-gray-600">Markets</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-green-600 text-lg">52K+</div>
                      <div className="text-gray-600">Daily Updates</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-green-600 text-lg">36</div>
                      <div className="text-gray-600">States</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: Key Insights section with 4 data cards - responsive grid */}
      <section id="insights" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Market Insights at a Glance
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Live data from across Nigeria's food markets
            </p>
          </div>
          
          {/* tomiwa: Data cards grid - responsive from 1 column to 4 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            
            {/* tomiwa: Average Rice Price Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 sm:p-8 rounded-2xl border border-green-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                  Today
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">₦850</h3>
              <p className="text-sm text-gray-600 mb-1">Average Rice Price</p>
              <p className="text-xs text-green-600 font-medium">+2.3% from yesterday</p>
            </div>

            {/* tomiwa: Top Rising Item Card */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 sm:p-8 rounded-2xl border border-orange-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                  Rising
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-navy-900 mb-2">Tomatoes</h3>
              <p className="text-sm text-gray-600 mb-1">Top Rising Item</p>
              <p className="text-xs text-orange-600 font-medium">+15.7% this week</p>
            </div>

            {/* tomiwa: Markets Covered Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 sm:p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                  Active
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">1,247</h3>
              <p className="text-sm text-gray-600 mb-1">Markets Covered</p>
              <p className="text-xs text-blue-600 font-medium">Across 36 states</p>
            </div>

            {/* tomiwa: Daily Updates Card */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 sm:p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                  Live
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">52K+</h3>
              <p className="text-sm text-gray-600 mb-1">Daily Updates</p>
              <p className="text-xs text-purple-600 font-medium">Real-time data</p>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: How It Works section with green background theme - responsive layout */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-green-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-green-100 max-w-2xl mx-auto">
              Simple steps to access Nigeria's most comprehensive food price database
            </p>
          </div>
          
          {/* tomiwa: Steps grid - responsive from 1 to 3 columns with white cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* tomiwa: Step 1 - Data Collection */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl sm:text-3xl font-bold text-green-600">1</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-navy-900 mb-4">Data Collection</h3>
              <p className="text-gray-600 leading-relaxed">
                Our verified agents visit markets daily to collect accurate, 
                real-time food prices from across Nigeria.
              </p>
            </div>

            {/* tomiwa: Step 2 - Data Processing */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl sm:text-3xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-navy-900 mb-4">Smart Analysis</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced algorithms process and verify the data, 
                identifying trends and market patterns instantly.
              </p>
            </div>

            {/* tomiwa: Step 3 - Public Access */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl sm:text-3xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-navy-900 mb-4">Instant Access</h3>
              <p className="text-gray-600 leading-relaxed">
                Get immediate access to comprehensive market insights 
                and make informed food purchasing decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: Market Categories grid - responsive category showcase */}
      <section id="categories" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Market Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive price tracking across all major food categories
            </p>
          </div>
          
          {/* tomiwa: Categories grid - responsive from 2 to 4 columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            
            {/* tomiwa: Grains & Cereals */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 sm:p-8 rounded-2xl border border-amber-100 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=64&h=64&fit=crop&crop=center"
                    alt="Grains"
                    width={32}
                    height={32}
                    className="rounded-lg"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-navy-900 text-center mb-2">
                  Grains & Cereals
                </h3>
                <p className="text-sm text-gray-600 text-center">Rice, Wheat, Corn</p>
              </div>
            </div>

            {/* tomiwa: Vegetables */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 sm:p-8 rounded-2xl border border-green-100 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=64&h=64&fit=crop&crop=center"
                    alt="Vegetables"
                    width={32}
                    height={32}
                    className="rounded-lg"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-navy-900 text-center mb-2">
                  Vegetables
                </h3>
                <p className="text-sm text-gray-600 text-center">Tomatoes, Onions, Peppers</p>
              </div>
            </div>

            {/* tomiwa: Proteins */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-red-50 to-pink-50 p-6 sm:p-8 rounded-2xl border border-red-100 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=64&h=64&fit=crop&crop=center"
                    alt="Proteins"
                    width={32}
                    height={32}
                    className="rounded-lg"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-navy-900 text-center mb-2">
                  Proteins
                </h3>
                <p className="text-sm text-gray-600 text-center">Meat, Fish, Poultry</p>
              </div>
            </div>

            {/* tomiwa: Fruits */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 sm:p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=64&h=64&fit=crop&crop=center"
                    alt="Fruits"
                    width={32}
                    height={32}
                    className="rounded-lg"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-navy-900 text-center mb-2">
                  Fruits
                </h3>
                <p className="text-sm text-gray-600 text-center">Bananas, Oranges, Apples</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: Latest Prices/Featured Market Data section - responsive data showcase */}
      <section id="market-data" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Latest Market Prices
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real-time prices from major markets across Nigeria
            </p>
          </div>
          
          {/* tomiwa: Price table - responsive design with green theme */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-green-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Item</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Market</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Price</th>
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-green-900">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mr-3">
                          🌾
                        </div>
                        <span className="font-medium text-navy-900">Rice (50kg)</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-gray-600">Mile 12 Market</td>
                    <td className="px-4 sm:px-6 py-4 font-semibold text-navy-900">₦42,500</td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        +2.3%
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                          🍅
                        </div>
                        <span className="font-medium text-navy-900">Tomatoes (basket)</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-gray-600">Alaba Market</td>
                    <td className="px-4 sm:px-6 py-4 font-semibold text-navy-900">₦15,800</td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        +15.7%
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                          🧅
                        </div>
                        <span className="font-medium text-navy-900">Onions (bag)</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-gray-600">Bodija Market</td>
                    <td className="px-4 sm:px-6 py-4 font-semibold text-navy-900">₦28,000</td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        -1.2%
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="px-4 sm:px-6 py-4 bg-green-50 border-t border-green-100">
              <Link 
                href="/market-data"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors inline-block text-center"
              >
                View All Prices
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: Impact Metrics section with dark theme - responsive dark section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Our Impact Across Nigeria
            </h2>
            <p className="text-lg text-navy-200 max-w-2xl mx-auto">
              Empowering millions with accurate food price data
            </p>
          </div>
          
          {/* tomiwa: Impact metrics grid - responsive from 2 to 4 columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-400 mb-2">2.5M+</div>
              <div className="text-sm sm:text-base text-navy-200">Monthly Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-400 mb-2">1,247</div>
              <div className="text-sm sm:text-base text-navy-200">Markets Tracked</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-400 mb-2">36</div>
              <div className="text-sm sm:text-base text-navy-200">States Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-400 mb-2">99.9%</div>
              <div className="text-sm sm:text-base text-navy-200">Data Accuracy</div>
            </div>
          </div>

          {/* tomiwa: Impact testimonial - responsive layout */}
          <div className="bg-navy-800 rounded-2xl p-6 sm:p-8 lg:p-12 text-center">
            <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium mb-6 leading-relaxed">
              "FoodInsights has revolutionized how we track food prices. The real-time data 
              helps us make better purchasing decisions and budget more effectively."
            </blockquote>
            <div className="flex items-center justify-center">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face"
                alt="User testimonial"
                width={48}
                height={48}
                className="rounded-full mr-4"
              />
              <div className="text-left">
                <div className="font-semibold text-white">Adebayo Johnson</div>
                <div className="text-sm text-navy-300">Restaurant Owner, Lagos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* tomiwa: Updated CTA section for potential agents - responsive call-to-action */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4 sm:mb-6">
              Ready to Get Started?
              <span className="block text-green-600">Access Our Food Intelligence Platform</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed">
              Whether you're a data collector or administrator, access real-time food price insights 
              and contribute to Nigeria's most comprehensive food price database.
            </p>
          </div>

          {/* tomiwa: Impact highlights - responsive layout */}
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 mb-2">Verified Network</h3>
              <p className="text-sm text-gray-600">Join our trusted community of data collectors</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 mb-2">Make an Impact</h3>
              <p className="text-sm text-gray-600">Help millions make informed food decisions</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 mb-2">Real-Time Data</h3>
              <p className="text-sm text-gray-600">Contribute to live market intelligence</p>
            </div>
          </div>

          {/* tomiwa: CTA button - single prominent call-to-action */}
          <div className="flex justify-center">
            <Link 
              href="/auth"
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Access Platform
            </Link>
          </div>
        </div>
      </section>

      {/* tomiwa: Footer - responsive footer design */}
      <footer className="bg-navy-900 text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* johnson: Company info */}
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
                <li><a href="#market-data" className="text-navy-300 hover:text-white transition-colors">Market Data</a></li>
                <li><Link href="/insights" className="text-navy-300 hover:text-white transition-colors">Insights</Link></li>
                <li><a href="#categories" className="text-navy-300 hover:text-white transition-colors">Categories</a></li>
                <li><a href="/auth" className="text-navy-300 hover:text-white transition-colors">Access Platform</a></li>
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
