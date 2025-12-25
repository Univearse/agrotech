'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// tomiwa: Streamlined data collection with dropdown-driven inputs for reduced cognitive load
// ExistingCode: Nigerian states for location selection
const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 
  'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 
  'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 
  'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];

// tomiwa: Expanded market database for searchable dropdown
const POPULAR_MARKETS = [
  { name: 'Mile 12 Market', state: 'Lagos', lga: 'Kosofe' },
  { name: 'Alaba Market', state: 'Lagos', lga: 'Ojo' },
  { name: 'Oshodi Market', state: 'Lagos', lga: 'Oshodi-Isolo' },
  { name: 'Bodija Market', state: 'Oyo', lga: 'Ibadan North' },
  { name: 'Ariaria Market', state: 'Abia', lga: 'Aba North' },
  { name: 'Wuse Market', state: 'FCT', lga: 'Abuja Municipal' },
  { name: 'Kurmi Market', state: 'Kano', lga: 'Kano Municipal' },
  { name: 'Main Market Onitsha', state: 'Anambra', lga: 'Onitsha North' },
  { name: 'New Benin Market', state: 'Edo', lga: 'Oredo' },
  { name: 'Ogbete Market', state: 'Enugu', lga: 'Enugu North' }
];

// tomiwa: Comprehensive food items database for searchable dropdown
const POPULAR_FOOD_ITEMS = [
  { name: 'Rice (Local)', category: 'Grains & Cereals' },
  { name: 'Rice (Foreign)', category: 'Grains & Cereals' },
  { name: 'Beans (Brown)', category: 'Legumes' },
  { name: 'Beans (White)', category: 'Legumes' },
  { name: 'Yam', category: 'Tubers & Roots' },
  { name: 'Sweet Potato', category: 'Tubers & Roots' },
  { name: 'Plantain (Ripe)', category: 'Fruits' },
  { name: 'Plantain (Unripe)', category: 'Fruits' },
  { name: 'Tomatoes', category: 'Vegetables' },
  { name: 'Onions', category: 'Vegetables' },
  { name: 'Red Pepper', category: 'Vegetables' },
  { name: 'Green Pepper', category: 'Vegetables' },
  { name: 'Garri (White)', category: 'Tubers & Roots' },
  { name: 'Garri (Yellow)', category: 'Tubers & Roots' },
  { name: 'Maize', category: 'Grains & Cereals' },
  { name: 'Millet', category: 'Grains & Cereals' },
  { name: 'Groundnuts', category: 'Legumes' },
  { name: 'Palm Oil', category: 'Protein Sources' },
  { name: 'Vegetable Oil', category: 'Protein Sources' },
  { name: 'Beef', category: 'Protein Sources' },
  { name: 'Chicken', category: 'Protein Sources' },
  { name: 'Fish (Dried)', category: 'Protein Sources' },
  { name: 'Fish (Fresh)', category: 'Protein Sources' },
  { name: 'Eggs', category: 'Dairy & Eggs' },
  { name: 'Milk', category: 'Dairy & Eggs' }
];

const FOOD_CATEGORIES = [
  'Grains & Cereals', 'Tubers & Roots', 'Legumes', 'Vegetables', 
  'Fruits', 'Protein Sources', 'Dairy & Eggs', 'Spices & Seasonings'
];

const UNITS = [
  'Tuber', 'Bunch', 'Basket', 'Crate', 'Kilogram', 'Gram', 'Litre', 'Piece', 'Bag', 'Cup', 'Mudu'
];

// tomiwa: Price source and data source options for dropdowns
const PRICE_SOURCES = ['Retailer', 'Wholesaler', 'Farmer', 'Distributor'];
const DATA_SOURCES = ['Physical Visit', 'Phone Call', 'Online Research', 'Social Media'];

// tomiwa: LGA data for major states (simplified for demo)
const LGA_DATA = {
  'Lagos': ['Agege', 'Ajeromi-Ifelodun', 'Alimosho', 'Amuwo-Odofin', 'Apapa', 'Badagry', 'Epe', 'Eti-Osa', 'Ibeju-Lekki', 'Ifako-Ijaiye', 'Ikeja', 'Ikorodu', 'Kosofe', 'Lagos Island', 'Lagos Mainland', 'Mushin', 'Ojo', 'Oshodi-Isolo', 'Shomolu', 'Surulere'],
  'Oyo': ['Afijio', 'Akinyele', 'Atiba', 'Atisbo', 'Egbeda', 'Ibadan North', 'Ibadan North-East', 'Ibadan North-West', 'Ibadan South-East', 'Ibadan South-West', 'Ibarapa Central', 'Ibarapa East', 'Ibarapa North', 'Ido', 'Irepo', 'Iseyin', 'Itesiwaju', 'Iwajowa', 'Kajola', 'Lagelu', 'Ogbomoso North', 'Ogbomoso South', 'Ogo Oluwa', 'Olorunsogo', 'Oluyole', 'Ona Ara', 'Orelope', 'Ori Ire', 'Oyo East', 'Oyo West', 'Saki East', 'Saki West', 'Surulere'],
  'FCT': ['Abaji', 'Bwari', 'Gwagwalada', 'Kuje', 'Municipal Area Council', 'Abuja Municipal'],
  'Kano': ['Ajingi', 'Albasu', 'Bagwai', 'Bebeji', 'Bichi', 'Bunkure', 'Dala', 'Dambatta', 'Dawakin Kudu', 'Dawakin Tofa', 'Doguwa', 'Fagge', 'Gabasawa', 'Garko', 'Garun Mallam', 'Gaya', 'Gezawa', 'Gwale', 'Gwarzo', 'Kabo', 'Kano Municipal', 'Karaye', 'Kibiya', 'Kiru', 'Kumbotso', 'Kunchi', 'Kura', 'Madobi', 'Makoda', 'Minjibir', 'Nasarawa', 'Rano', 'Rimin Gado', 'Rogo', 'Shanono', 'Sumaila', 'Takai', 'Tarauni', 'Tofa', 'Tsanyawa', 'Tudun Wada', 'Ungogo', 'Warawa', 'Wudil']
};

function DataCollectionForm({ onBack }) {
  const [currentStep, setCurrentStep] = useState(1);
  
  // tomiwa: Redesigned 3-step flow: Market → Food Item → Price
  // ExistingCode: Preserved all existing data fields for compatibility
  const [formData, setFormData] = useState({
    // Step 1: Find Market - GPS auto-detect and manual selection
    dataSource: '',
    marketName: '',
    customMarketName: '',
    state: '',
    lga: '',
    coordinates: null,
    
    // Step 2: Select Food Item - Search and category-based selection
    foodItem: '',
    customFoodItem: '',
    foodCategory: '',
    foodPhoto: null, // tomiwa: New field for optional photo verification
    
    // Step 3: Enter Price - Auto-filled location with price details
    unit: '',
    quantity: '',
    price: '',
    priceSource: '',
    collectionDate: new Date().toISOString().split('T')[0]
  });

  // tomiwa: Enhanced UI state management for simplified 3-step flow
  const [showManualMarket, setShowManualMarket] = useState(false);
  const [showManualFood, setShowManualFood] = useState(false);
  const [marketSearchTerm, setMarketSearchTerm] = useState('');
  const [foodSearchTerm, setFoodSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(''); // tomiwa: New category filter state
  const [errors, setErrors] = useState({});
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [locationDetected, setLocationDetected] = useState(false); // tomiwa: GPS detection status
  
  // tomiwa: Enhanced search functionality with category filtering
  const filteredMarkets = POPULAR_MARKETS.filter(market =>
    market.name.toLowerCase().includes(marketSearchTerm.toLowerCase()) ||
    market.state.toLowerCase().includes(marketSearchTerm.toLowerCase())
  );

  // tomiwa: Food items filtered by both search term and selected category
  const filteredFoodItems = POPULAR_FOOD_ITEMS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(foodSearchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(foodSearchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // tomiwa: Auto-populate state and LGA when market is selected
  const handleMarketSelect = (market) => {
    setFormData(prev => ({
      ...prev,
      marketName: market.name,
      state: market.state,
      lga: market.lga
    }));
    setMarketSearchTerm(market.name);
  };

  // tomiwa: Auto-populate category when food item is selected
  const handleFoodItemSelect = (item) => {
    setFormData(prev => ({
      ...prev,
      foodItem: item.name,
      foodCategory: item.category
    }));
    setFoodSearchTerm(item.name);
  };

  // tomiwa: Enhanced GPS location detection with better user feedback
  const getCurrentLocation = () => {
    setIsLoadingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            coordinates: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            }
          }));
          setLocationDetected(true);
          setIsLoadingLocation(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setIsLoadingLocation(false);
          // tomiwa: Better error handling for location access
          let errorMessage = 'Unable to get location. ';
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage += 'Location access was denied.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage += 'Location information is unavailable.';
              break;
            case error.TIMEOUT:
              errorMessage += 'Location request timed out.';
              break;
            default:
              errorMessage += 'An unknown error occurred.';
              break;
          }
          alert(errorMessage);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
      setIsLoadingLocation(false);
    }
  };

  // tomiwa: Streamlined validation for dropdown-driven inputs
  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      // ExistingCode: Validate data source selection
      if (!formData.dataSource) newErrors.dataSource = 'Please select a data source';
      
      // tomiwa: Validate market selection (either from dropdown or manual entry)
      if (!showManualMarket && !formData.marketName) {
        newErrors.marketName = 'Please select a market';
      }
      if (showManualMarket && !formData.customMarketName) {
        newErrors.customMarketName = 'Please enter market name';
      }
      
      // ExistingCode: Validate location details
      if (!formData.state) newErrors.state = 'Please select a state';
      if (!formData.lga) newErrors.lga = 'Please select LGA';
    }
    
    if (step === 2) {
      // tomiwa: Validate food item selection (either from dropdown or manual entry)
      if (!showManualFood && !formData.foodItem) {
        newErrors.foodItem = 'Please select a food item';
      }
      if (showManualFood && !formData.customFoodItem) {
        newErrors.customFoodItem = 'Please enter food item';
      }
      
      // ExistingCode: Validate food category
      if (!formData.foodCategory) newErrors.foodCategory = 'Please select a category';
    }
    
    if (step === 3) {
      // ExistingCode: Validate price information
      if (!formData.unit) newErrors.unit = 'Please select a unit';
      if (!formData.quantity) newErrors.quantity = 'Please enter quantity';
      if (!formData.price) newErrors.price = 'Please enter price';
      if (!formData.priceSource) newErrors.priceSource = 'Please select price source';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
      } else {
        // tomiwa: On step 3, submit the form directly
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  // tomiwa: Updated submit handler for 3-step flow with final validation
  const handleSubmit = () => {
    if (validateStep(3)) {
      // tomiwa: Prepare final data object with all collected information
      const finalData = {
        ...formData,
        marketName: formData.marketName || formData.customMarketName,
        foodItem: formData.foodItem || formData.customFoodItem,
        submissionTime: new Date().toISOString()
      };
      console.log('Form submitted:', finalData);
      setShowSuccessScreen(true);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (showSuccessScreen) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Data Submitted Successfully!</h3>
          <p className="text-gray-600 mb-6">Your food price data has been submitted for review.</p>
          <div className="space-y-3">
            <button
              onClick={() => {
                // tomiwa: Reset form and search states for new entry (3-step flow)
                setShowSuccessScreen(false);
                setCurrentStep(1);
                setFormData({
                  dataSource: '',
                  marketName: '',
                  customMarketName: '',
                  state: '',
                  lga: '',
                  coordinates: null,
                  foodItem: '',
                  customFoodItem: '',
                  foodCategory: '',
                  foodPhoto: null,
                  unit: '',
                  quantity: '',
                  price: '',
                  priceSource: '',
                  collectionDate: new Date().toISOString().split('T')[0]
                });
                // tomiwa: Reset all UI state for clean restart
                setMarketSearchTerm('');
                setFoodSearchTerm('');
                setSelectedCategory('');
                setShowManualMarket(false);
                setShowManualFood(false);
                setLocationDetected(false);
                setErrors({});
              }}
              className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Submit Another Entry
            </button>
            <button
              onClick={onBack}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      {/* tomiwa: Clean header with back navigation */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center mb-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
        </div>
        
        {/* tomiwa: Main title and subtitle */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Food Data Collector</h2>
          <p className="text-gray-600">Quick and easy food price collection in 4 simple steps</p>
        </div>
        
        {/* tomiwa: Clean step progress indicator - responsive design */}
        <div className="flex items-center justify-center space-x-4 sm:space-x-6 lg:space-x-8 overflow-x-auto pb-2
                        // johnson: Responsive spacing and horizontal scroll for mobile
                        // tomiwa: Mobile: space-x-4, Small screens: space-x-6, Large screens: space-x-8, with horizontal scroll"
        >
          {[
            { num: 1, label: 'Find Market' },
            { num: 2, label: 'Select Food' },
            { num: 3, label: 'Enter Price' },
            { num: 4, label: 'Summary' }
          ].map((step, index) => (
            <div key={step.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  step.num <= currentStep 
                    ? 'bg-green-600 text-white' 
                    : step.num === currentStep + 1
                      ? 'bg-gray-200 text-gray-700 border-2 border-gray-300'
                      : 'bg-gray-100 text-gray-400'
                }`}>
                  {step.num < currentStep ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step.num
                  )}
                </div>
                <span className="text-xs text-gray-600 mt-2 font-medium">{step.label}</span>
              </div>
              {index < 3 && (
                <div className={`w-8 sm:w-12 lg:w-16 h-0.5 mx-2 sm:mx-3 lg:mx-4 transition-all duration-300 ${
                  step.num < currentStep ? 'bg-green-600' : 'bg-gray-200'
                }
                // johnson: Responsive connector line width and spacing
                // tomiwa: Mobile: w-8 mx-2, Small screens: w-12 mx-3, Large screens: w-16 mx-4`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* tomiwa: Form content with responsive design */}
      <div className="p-4 sm:p-6 lg:p-8
                      // johnson: Responsive padding for form content
                      // tomiwa: Mobile: p-4, Small screens: p-6, Large screens and up: p-8"
      >
        {currentStep === 1 && (
          <div className="max-w-2xl mx-auto
                          // johnson: Centered container with max width for better readability"
          >
            {/* tomiwa: Step 1 - Find Market with clean design */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Find Market</h3>
              <p className="text-gray-600">Select where you're collecting price data</p>
            </div>

            <div className="space-y-6">

              {/* tomiwa: Location question - matching the design */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Where is this price from? *
                </label>
                <input
                  type="text"
                  value={formData.marketName || marketSearchTerm}
                  onChange={(e) => setMarketSearchTerm(e.target.value)}
                  placeholder="Enter location or market name"
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg"
                />
                {errors.marketName && <p className="text-red-500 text-sm mt-1">{errors.marketName}</p>}
              </div>

              {/* tomiwa: Market Name field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Market Name *
                </label>
                <input
                  type="text"
                  value={formData.customMarketName}
                  onChange={(e) => handleInputChange('customMarketName', e.target.value)}
                  placeholder="Enter market name"
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg"
                />
                {errors.customMarketName && <p className="text-red-500 text-sm mt-1">{errors.customMarketName}</p>}
              </div>

              {/* tomiwa: Use Current Location button - responsive design */}
              <div className="mb-6 p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg
                              // johnson: Responsive padding for location section
                              // tomiwa: Mobile: p-3, Small screens and up: p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0
                                // johnson: Responsive layout - stacked on mobile, side-by-side on small screens and up
                                // tomiwa: Mobile: flex-col with space-y-3, Small screens: flex-row with space-y-0"
                >
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-blue-900">Use Current Location</p>
                      <p className="text-xs text-blue-700">Auto-detect your location for faster entry</p>
                    </div>
                  </div>
                  <button
                    onClick={getCurrentLocation}
                    disabled={isLoadingLocation || locationDetected}
                    className={`w-full sm:w-auto px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                      locationDetected 
                        ? 'bg-green-600 text-white'
                        : isLoadingLocation
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }
                    // johnson: Full width on mobile, auto width on small screens and up
                    // tomiwa: Mobile: w-full, Small screens and up: w-auto`}
                  >
                    {isLoadingLocation ? 'Detecting...' : locationDetected ? 'Use GPS' : 'Use GPS'}
                  </button>
                </div>
              </div>
              
              {/* tomiwa: Data Source dropdown */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Data Source *
                </label>
                <select
                  value={formData.dataSource}
                  onChange={(e) => handleInputChange('dataSource', e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-lg"
                >
                  <option value="">How are you collecting this data?</option>
                  {DATA_SOURCES.map((source) => (
                    <option key={source} value={source}>{source}</option>
                  ))}
                </select>
                {errors.dataSource && <p className="text-red-500 text-sm mt-1">{errors.dataSource}</p>}
              </div>

            </div>

            {/* tomiwa: Continue button - responsive design */}
            <div className="text-center mt-6 sm:mt-8
                            // johnson: Responsive top margin
                            // tomiwa: Mobile: mt-6, Small screens and up: mt-8"
            >
              <button
                onClick={handleNext}
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 sm:px-8 rounded-lg transition-colors inline-flex items-center justify-center
                          // johnson: Full width on mobile, auto width on small screens and up
                          // tomiwa: Mobile: w-full px-6, Small screens and up: w-auto px-8, centered content with justify-center"
              >
                <span className="hidden sm:inline">Continue to Food Selection</span>
                <span className="sm:hidden">Continue</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* tomiwa: Share This Form section - responsive design */}
            <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg
                            // johnson: Responsive margins and padding
                            // tomiwa: Mobile: mt-6 p-3, Small screens and up: mt-8 p-4"
            >
              <div className="flex items-center mb-3">
                <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                <h4 className="font-medium text-blue-900">Share This Form</h4>
              </div>
              <p className="text-sm text-blue-700 mb-3">
                Copy this link to share the form with others. Submissions will be tagged to your account.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2
                              // johnson: Responsive layout - stacked on mobile, side-by-side on small screens and up
                              // tomiwa: Mobile: flex-col with space-y-2, Small screens: flex-row with space-x-2"
              >
                <input
                  type="text"
                  value="https://foodinsights.ng/public-form/AGT001"
                  readOnly
                  className="flex-1 p-2 text-sm border border-blue-300 rounded bg-white"
                />
                <button className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700 transition-colors
                                  // johnson: Full width on mobile, auto width on small screens and up
                                  // tomiwa: Mobile: w-full, Small screens and up: w-auto"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* tomiwa: Quick Tips section */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <svg className="w-4 h-4 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Quick Tips:
              </h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Use GPS for fastest location detection</li>
                <li>• Select the most accurate market from the list</li>
                <li>• Double-check your location details</li>
              </ul>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            {/* tomiwa: Redesigned Step 2 - Select Food Item with category-first approach */}
            <div className="bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 rounded-2xl p-8 border border-emerald-200 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
            <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">Select Food Item</h3>
                  <p className="text-gray-600">Choose the product you're collecting price data for</p>
                </div>
              </div>
              
              {/* tomiwa: Category selection for faster filtering */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Food Category (Optional Filter)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      !selectedCategory 
                        ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300' 
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    All Categories
                  </button>
                  {FOOD_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 text-left ${
                        selectedCategory === category 
                          ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300' 
                          : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* tomiwa: Enhanced Food Item Selection with search and photo upload */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Food Item *
                </label>
                
                {!showManualFood ? (
                  <div className="space-y-3">
                    {/* tomiwa: Enhanced search input with better styling */}
                    <div className="relative">
                      <input
                        type="text"
                        value={foodSearchTerm}
                        onChange={(e) => setFoodSearchTerm(e.target.value)}
                        placeholder="Type to search food items (e.g., rice, tomatoes, beans)..."
                        className="w-full p-4 pl-12 pr-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-lg"
                      />
                      <svg className="w-6 h-6 text-gray-400 absolute left-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    
                    {/* tomiwa: Enhanced filtered food item results with better UX */}
                    {(foodSearchTerm || selectedCategory) && (
                      <div className="max-h-60 overflow-y-auto border-2 border-gray-200 rounded-xl bg-white shadow-lg">
                        {filteredFoodItems.length > 0 ? (
                          <div className="p-2">
                            {filteredFoodItems.slice(0, 8).map((item, index) => (
                            <button
                              key={index}
                              onClick={() => handleFoodItemSelect(item)}
                                className="w-full text-left p-4 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 rounded-lg transition-all duration-200 mb-2 last:mb-0"
                              >
                                <div className="flex items-center justify-between">
                                  <div>
                                    <div className="font-semibold text-gray-900 text-lg">{item.name}</div>
                                    <div className="text-sm text-emerald-600 font-medium">{item.category}</div>
                                  </div>
                                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </div>
                            </button>
                            ))}
                            {filteredFoodItems.length > 8 && (
                              <div className="text-center p-2 text-sm text-gray-500">
                                Showing first 8 results. Refine your search for more specific items.
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="p-6 text-gray-500 text-center">
                            <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <p className="font-medium">No food items found</p>
                            <p className="text-sm">Try a different search term or select a category above</p>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* tomiwa: Selected food item display */}
                    {formData.foodItem && (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <div className="flex items-center justify-between">
                  <div>
                            <div className="font-medium text-gray-900">{formData.foodItem}</div>
                            <div className="text-sm text-gray-600">{formData.foodCategory}</div>
                          </div>
                          <button
                            onClick={() => {
                              setFormData(prev => ({ ...prev, foodItem: '', foodCategory: '' }));
                              setFoodSearchTerm('');
                            }}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {/* tomiwa: Manual entry toggle */}
                    <button
                      onClick={() => setShowManualFood(true)}
                      className="text-sm text-primary hover:text-primary-dark font-medium flex items-center"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Can't find your item? Enter manually
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* tomiwa: Manual food item entry form */}
                    <input
                      type="text"
                      value={formData.customFoodItem}
                      onChange={(e) => handleInputChange('customFoodItem', e.target.value)}
                      placeholder="Enter food item name"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    
                    {/* tomiwa: Category selection for manual entry */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select
                  value={formData.foodCategory}
                  onChange={(e) => handleInputChange('foodCategory', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                >
                  <option value="">Select category</option>
                  {FOOD_CATEGORIES.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                    </div>
                    
                    <button
                      onClick={() => {
                        setShowManualFood(false);
                        setFormData(prev => ({ ...prev, customFoodItem: '', foodCategory: '' }));
                      }}
                      className="text-sm text-primary hover:text-primary-dark font-medium flex items-center"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      Choose from food list instead
                    </button>
                  </div>
                )}
                
                {errors.foodItem && <p className="text-red-500 text-sm mt-1">{errors.foodItem}</p>}
                {errors.customFoodItem && <p className="text-red-500 text-sm mt-1">{errors.customFoodItem}</p>}
                {errors.foodCategory && <p className="text-red-500 text-sm mt-1">{errors.foodCategory}</p>}
              </div>

              {/* tomiwa: Optional photo upload for food verification */}
              {(formData.foodItem || formData.customFoodItem) && (
                <div className="mt-6 p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Photo Verification (Optional)
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Take a photo of the food item to help verify your price data entry
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFormData(prev => ({ ...prev, foodPhoto: file }));
                        }
                      }}
                      className="hidden"
                      id="food-photo-input"
                    />
                    <label
                      htmlFor="food-photo-input"
                      className="flex-1 cursor-pointer bg-emerald-50 hover:bg-emerald-100 border-2 border-dashed border-emerald-300 rounded-lg p-4 text-center transition-colors"
                    >
                      <svg className="w-8 h-8 mx-auto mb-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      <p className="text-sm font-medium text-emerald-700">
                        {formData.foodPhoto ? 'Change Photo' : 'Take Photo'}
                      </p>
                    </label>
                    
                    {formData.foodPhoto && (
                      <div className="flex-1 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-sm font-medium text-green-800">Photo captured</span>
                          </div>
                          <button
                            onClick={() => setFormData(prev => ({ ...prev, foodPhoto: null }))}
                            className="text-red-500 hover:text-red-700"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* tomiwa: Navigation buttons */}
            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Market
              </button>
              <button
                onClick={handleNext}
                className="bg-primary hover:bg-primary-dark text-white font-medium py-3 px-8 rounded-lg transition-colors flex items-center"
              >
                Continue to Price Entry
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            {/* tomiwa: Redesigned Step 3 - Enter Price with auto-filled context */}
            <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 rounded-2xl p-8 border border-orange-200 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
            <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">Enter Price Details</h3>
                  <p className="text-gray-600">Add pricing information for your selected item</p>
                </div>
              </div>

              {/* tomiwa: Auto-filled context summary */}
              <div className="mb-8 p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Collection Summary
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                    <svg className="w-4 h-4 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900">{formData.marketName || formData.customMarketName}</p>
                      <p className="text-gray-600">{formData.state}, {formData.lga}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-emerald-50 rounded-lg">
                    <svg className="w-4 h-4 mr-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900">{formData.foodItem || formData.customFoodItem}</p>
                      <p className="text-gray-600">{formData.foodCategory}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-amber-50 rounded-lg">
                    <svg className="w-4 h-4 mr-3 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 8a4 4 0 11-8 0v-1a4 4 0 014-4h4a4 4 0 014 4v1a4 4 0 11-8 0z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900">{formData.dataSource}</p>
                      <p className="text-gray-600">Data Collection Method</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-purple-50 rounded-lg">
                    <svg className="w-4 h-4 mr-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 8a4 4 0 11-8 0v-1a4 4 0 014-4h4a4 4 0 014 4v1a4 4 0 11-8 0z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900">{new Date(formData.collectionDate).toLocaleDateString()}</p>
                      <p className="text-gray-600">Collection Date</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* tomiwa: Enhanced price entry form with mobile-first design */}
              <div className="space-y-6">
                {/* tomiwa: Price input - prioritized as the main field */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-3">
                    Price (₦) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-4 text-gray-500 font-bold text-xl">₦</span>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      className="w-full p-4 pl-12 pr-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-2xl font-semibold text-gray-900"
                    />
                  </div>
                  {errors.price && <p className="text-red-500 text-sm mt-2">{errors.price}</p>}
                </div>

                {/* tomiwa: Unit and Quantity in responsive grid with better mobile layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Unit of Measurement *
                  </label>
                  <select
                    value={formData.unit}
                    onChange={(e) => handleInputChange('unit', e.target.value)}
                      className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white text-lg transition-all duration-200"
                  >
                    <option value="">Select unit</option>
                    {UNITS.map((unit) => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                    {errors.unit && <p className="text-red-500 text-sm mt-2">{errors.unit}</p>}
                </div>
                
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => handleInputChange('quantity', e.target.value)}
                      placeholder="e.g., 1, 5, 10"
                      min="0"
                      step="0.1"
                      className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-lg"
                  />
                    {errors.quantity && <p className="text-red-500 text-sm mt-2">{errors.quantity}</p>}
                </div>
              </div>


                {/* tomiwa: Price Source dropdown with enhanced styling */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Price Source *
                </label>
                  <select
                    value={formData.priceSource}
                    onChange={(e) => handleInputChange('priceSource', e.target.value)}
                    className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white text-lg transition-all duration-200"
                  >
                    <option value="">Who are you getting this price from?</option>
                    {PRICE_SOURCES.map((source) => (
                      <option key={source} value={source}>{source}</option>
                    ))}
                  </select>
                  {errors.priceSource && <p className="text-red-500 text-sm mt-2">{errors.priceSource}</p>}
              </div>

                {/* tomiwa: Collection Date - auto-filled and editable */}
                  <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Collection Date
                </label>
                <input
                  type="date"
                  value={formData.collectionDate}
                  onChange={(e) => handleInputChange('collectionDate', e.target.value)}
                    className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-lg"
                />
              </div>

                {/* tomiwa: Price per unit calculation display */}
                {formData.price && formData.quantity && formData.unit && (
                  <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl">
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-600 mb-2">Calculated Price per {formData.unit}</p>
                      <p className="text-3xl font-bold text-green-600">
                        ₦{(parseFloat(formData.price) / parseFloat(formData.quantity)).toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {formData.quantity} {formData.unit}(s) = ₦{formData.price}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* tomiwa: Final navigation buttons with prominent submit CTA */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 pt-6">
              <button
                onClick={handleBack}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center order-2 sm:order-1"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Food Selection
              </button>
              <button
                onClick={handleNext}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105 order-1 sm:order-2"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Submit Price Data
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function CollectDataPage() {
  const router = useRouter();
  const [agentData] = useState({
    firstName: "John",
    fullName: "John Doe",
    agentId: "AGT001",
    approvalStatus: 'approved' // Change this to test different states
  });

  const handleBack = () => {
    router.push('/dashboard/agent');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter flex">
      {/* tomiwa: Sidebar Navigation - responsive design for all screen sizes */}
      <div className="hidden lg:flex w-64 bg-white shadow-sm border-r border-gray-200 flex-col
                      // johnson: Hide sidebar on mobile and tablet, show on desktop
                      // tomiwa: Responsive breakpoints - hidden on mobile/tablet (default and md), visible on large screens (lg) and up"
      >
        {/* tomiwa: Logo/Brand Section */}
        <div className="p-6 border-b border-gray-200">
          <Link href="/" className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              FoodInsights
            </h1>
          </Link>
        </div>

        {/* tomiwa: Navigation Menu */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <Link 
                href="/dashboard/agent" 
                className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v0a2 2 0 01-2 2H10a2 2 0 01-2-2v0z" />
                </svg>
                Dashboard
              </Link>
            </li>
            <li>
              <div className="flex items-center px-3 py-2 text-green-600 bg-green-50 rounded-lg font-medium">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Collect Data
              </div>
            </li>
            <li>
              <Link 
                href="/dashboard/agent/submissions" 
                className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                My Submissions
              </Link>
            </li>
            <li>
              <Link 
                href="/dashboard/agent/earnings" 
                className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                Earnings
              </Link>
            </li>
            <li>
              <Link 
                href="/dashboard/agent/profile" 
                className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Profile
              </Link>
            </li>
          </ul>
        </nav>

        {/* tomiwa: Logout Button */}
        <div className="p-4 border-t border-gray-200">
          <button 
            onClick={() => router.push('/')}
            className="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </div>

      {/* tomiwa: Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* tomiwa: Top Header Bar - responsive design */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 py-4
                          // johnson: Responsive padding for different screen sizes
                          // tomiwa: Mobile (default): px-4, Small screens and up (sm): px-6"
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2 sm:space-x-4
                           // tomiwa: Responsive spacing - smaller on mobile, larger on small screens and up"
            >
              {/* tomiwa: Mobile menu button for smaller screens */}
              <button className="lg:hidden p-2 text-gray-600 hover:text-green-600 transition-colors
                                // johnson: Only show on mobile/tablet, hide on desktop
                                // tomiwa: Visible on mobile/tablet (default), hidden on large screens (lg) and up"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900
                            // tomiwa: Responsive text size - smaller on mobile (lg), larger on small screens and up (xl)"
              >
                <span className="hidden sm:inline">Food Data Collector</span>
                <span className="sm:hidden">FoodInsights</span>
              </h2>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4
                           // tomiwa: Responsive spacing and layout for header buttons"
            >
              <Link href="/" className="hidden sm:inline text-gray-600 hover:text-green-600 transition-colors
                                      // johnson: Hide Home link on mobile to save space, show on small screens and up"
              >
                Home
              </Link>
              <Link
                href="/become-agent"
                className="bg-green-600 hover:bg-green-700 text-white font-medium px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base
                          // tomiwa: Responsive padding and text size for button"
              >
                <span className="hidden sm:inline">Become an Agent</span>
                <span className="sm:hidden">Agent</span>
              </Link>
            </div>
          </div>
        </header>

        {/* tomiwa: Account Approval Status Banner - responsive design */}
        {agentData.approvalStatus === 'approved' && (
          <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 mx-3 sm:mx-6 mt-4 sm:mt-6 rounded-r-lg
                          // johnson: Responsive padding and margins for different screen sizes
                          // tomiwa: Mobile: p-3 mx-3 mt-4, Small screens and up: p-4 mx-6 mt-6"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">Account Approval Status</h3>
                <div className="mt-1 text-sm text-green-700">
                  <p className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Approved Agent
                  </p>
                </div>
                <div className="mt-2 text-sm text-green-700">
                  🎉 Congratulations! Your agent account has been approved. You can now collect and submit food price data.
                </div>
                <div className="mt-1 text-xs text-green-600">
                  Your account was approved on November 28, 2024. All data collection features are now available.
                </div>
              </div>
              <div className="ml-auto">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* tomiwa: Main Content - responsive padding */}
        <main className="flex-1 p-3 sm:p-4 lg:p-6
                        // johnson: Responsive padding for different screen sizes
                        // tomiwa: Mobile: p-3, Small screens: p-4, Large screens and up: p-6"
        >
          {agentData.approvalStatus === 'approved' ? (
            <DataCollectionForm onBack={handleBack} />
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-6">
                <button
                  onClick={handleBack}
                  className="flex items-center text-gray-600 hover:text-green-600 transition-colors mr-4"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to Dashboard
                </button>
              </div>
              
              <div className="max-w-2xl mx-auto text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Account Pending Approval</h3>
                <p className="text-gray-600 mb-6">
                  Your agent account is currently under review. Data collection will be available once your account is approved.
                </p>
                <button
                  onClick={handleBack}
                  className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

