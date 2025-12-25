'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function AgentRegistration() {
  // tomiwa: State management for form data and submission status
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    role: '',
    otherRole: '',
    state: '',
    lga: '',
    marketName: '',
    idType: '',
    idDocument: null
  });

  // tomiwa: Nigerian states and their LGAs for dropdown population
  const statesAndLGAs = {
    'Lagos': ['Agege', 'Ajeromi-Ifelodun', 'Alimosho', 'Amuwo-Odofin', 'Apapa', 'Badagry', 'Epe', 'Eti-Osa', 'Ibeju-Lekki', 'Ifako-Ijaiye', 'Ikeja', 'Ikorodu', 'Kosofe', 'Lagos Island', 'Lagos Mainland', 'Mushin', 'Ojo', 'Oshodi-Isolo', 'Shomolu', 'Surulere'],
    'Abuja': ['Abaji', 'Bwari', 'Gwagwalada', 'Kuje', 'Municipal Area Council', 'Kwali'],
    'Kano': ['Ajingi', 'Albasu', 'Bagwai', 'Bebeji', 'Bichi', 'Bunkure', 'Dala', 'Dambatta', 'Dawakin Kudu', 'Dawakin Tofa', 'Doguwa', 'Fagge', 'Gabasawa', 'Garko', 'Garun Mallam', 'Gaya', 'Gezawa', 'Gwale', 'Gwarzo', 'Kabo', 'Kano Municipal', 'Karaye', 'Kibiya', 'Kiru', 'Kumbotso', 'Kunchi', 'Kura', 'Madobi', 'Makoda', 'Minjibir', 'Nasarawa', 'Rano', 'Rimin Gado', 'Rogo', 'Shanono', 'Sumaila', 'Takai', 'Tarauni', 'Tofa', 'Tsanyawa', 'Tudun Wada', 'Ungogo', 'Warawa', 'Wudil'],
    'Rivers': ['Abua/Odual', 'Ahoada East', 'Ahoada West', 'Akuku-Toru', 'Andoni', 'Asari-Toru', 'Bonny', 'Degema', 'Eleme', 'Emuoha', 'Etche', 'Gokana', 'Ikwerre', 'Khana', 'Obio/Akpor', 'Ogba/Egbema/Ndoni', 'Ogu/Bolo', 'Okrika', 'Omuma', 'Opobo/Nkoro', 'Oyigbo', 'Port Harcourt', 'Tai'],
    'Oyo': ['Afijio', 'Akinyele', 'Atiba', 'Atisbo', 'Egbeda', 'Ibadan North', 'Ibadan North-East', 'Ibadan North-West', 'Ibadan South-East', 'Ibadan South-West', 'Ibarapa Central', 'Ibarapa East', 'Ibarapa North', 'Ido', 'Irepo', 'Iseyin', 'Itesiwaju', 'Iwajowa', 'Kajola', 'Lagelu', 'Ogbomoso North', 'Ogbomoso South', 'Ogo Oluwa', 'Olorunsogo', 'Oluyole', 'Ona Ara', 'Orelope', 'Ori Ire', 'Oyo East', 'Oyo West', 'Saki East', 'Saki West', 'Surulere']
  };
  
  // tomiwa: State for tracking form submission and showing confirmation
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // tomiwa: Handle input changes for all form fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = {
        ...prev,
        [name]: value
      };
      
      // tomiwa: Reset LGA when state changes to ensure proper dropdown functionality
      if (name === 'state') {
        newData.lga = '';
      }
      
      return newData;
    });
  };

  // tomiwa: Handle file upload for ID document
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      idDocument: file
    }));
  };

  // tomiwa: Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // tomiwa: Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  // tomiwa: Show clean success page after successful submission with enhanced responsive design
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center 
                     /* tomiwa: Responsive padding for confirmation screen */
                     p-4 
                     sm:p-6 
                     md:p-8 
                     lg:p-12">
        <div className="bg-white rounded-2xl shadow-xl text-center
                       /* tomiwa: Responsive confirmation card sizing and padding */
                       p-8 max-w-md w-full
                       sm:p-10 sm:max-w-lg
                       md:p-12 md:max-w-xl
                       lg:p-14 lg:max-w-2xl
                       xl:p-16 xl:max-w-3xl">
          {/* tomiwa: Success icon with responsive sizing */}
          <div className="bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8
                         /* tomiwa: Responsive icon container size */
                         w-16 h-16 
                         sm:w-20 sm:h-20 sm:mb-10
                         md:w-24 md:h-24 md:mb-12
                         lg:w-28 lg:h-28 lg:mb-14">
            <svg className="text-green-600
                           /* tomiwa: Responsive icon size */
                           w-8 h-8 
                           sm:w-10 sm:h-10 
                           md:w-12 md:h-12 
                           lg:w-14 lg:h-14" 
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          {/* tomiwa: Clean success message with responsive typography */}
          <h2 className="font-bold text-gray-900 mb-6
                        /* tomiwa: Responsive heading size */
                        text-2xl 
                        sm:text-3xl sm:mb-8
                        md:text-4xl md:mb-10
                        lg:text-5xl lg:mb-12">Registration Submitted</h2>
          <p className="text-gray-600 mb-10 leading-relaxed
                       /* tomiwa: Responsive main message text */
                       text-base 
                       sm:text-lg sm:mb-12
                       md:text-xl md:mb-14 md:leading-relaxed
                       lg:text-2xl lg:mb-16 lg:leading-relaxed">
            Your application is now under review
          </p>
          
          {/* tomiwa: Return to homepage button with responsive design */}
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors duration-200
                      /* tomiwa: Responsive button sizing */
                      py-4 px-6 text-base
                      sm:py-5 sm:px-8 sm:text-lg
                      md:py-6 md:px-10 md:text-xl
                      lg:py-7 lg:px-12 lg:text-2xl"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-amber-50">
      {/* tomiwa: Header with navigation - responsive design */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* johnson: Logo section */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <h1 className="text-xl sm:text-2xl font-bold text-navy-900">
                  FoodInsights
                </h1>
              </Link>
            </div>

            {/* tomiwa: Navigation links - responsive */}
            <div className="flex items-center space-x-4">
              <Link 
                href="/auth/agent-login"
                className="text-gray-700 hover:text-green-600 font-medium transition-colors text-sm sm:text-base"
              >
                ← Back to Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="py-8 px-4 
                      /* tomiwa: Responsive padding for different screen sizes */
                      sm:py-12 sm:px-6 
                      md:py-16 md:px-8 
                      lg:py-20 lg:px-12">
      {/* tomiwa: Main container with enhanced responsive width */}
      <div className="max-w-sm mx-auto          /* Default (mobile) - smaller width for mobile */
                     sm:max-w-md               /* Small screens (640px and up) */
                     md:max-w-2xl              /* Medium screens (768px and up) */
                     lg:max-w-3xl              /* Large screens (1024px and up) */
                     xl:max-w-4xl              /* Extra large screens (1280px and up) */
                     2xl:max-w-5xl">           {/* 2XL screens (1536px and up) */}
        
        {/* tomiwa: Header section with platform branding and enhanced responsive design */}
        <div className="text-center mb-8 
                       /* tomiwa: Responsive margin bottom for different screen sizes */
                       sm:mb-10 
                       md:mb-12 
                       lg:mb-16">
          <div className="flex flex-col items-center justify-center mb-6
                         /* tomiwa: Responsive layout - stack on mobile, inline on larger screens */
                         sm:flex-row sm:mb-6 
                         md:mb-8">
            <Image
              src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=60&h=60&fit=crop&crop=center"
              alt="Food Aggregator Platform Logo"
              width={60}
              height={60}
              className="rounded-full mb-3 sm:mb-0 sm:mr-4
                        /* tomiwa: Responsive logo sizing */
                        w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
            />
            <h1 className="text-2xl font-bold text-navy-900
                          /* tomiwa: Responsive heading sizes */
                          sm:text-3xl 
                          md:text-4xl 
                          lg:text-5xl">
              Food Aggregator Platform
            </h1>
          </div>
          
          {/* tomiwa: Page description explaining agent role with enhanced spacing */}
          <p className="text-base text-gray-700 max-w-xs mx-auto leading-relaxed
                       /* tomiwa: Responsive text sizing and max width */
                       sm:text-lg sm:max-w-md
                       md:text-xl md:max-w-2xl md:leading-relaxed
                       lg:text-xl lg:max-w-3xl
                       xl:max-w-4xl">
            Join our network of verified data collectors who help gather accurate food price information 
            from markets across Nigeria. Your contributions will help provide valuable insights to the public.
          </p>
        </div>

        {/* tomiwa: Main form card with white background, enhanced shadow and responsive padding */}
        <div className="bg-white rounded-2xl shadow-xl 
                       /* tomiwa: Responsive padding for optimal spacing on all devices */
                       p-6 
                       sm:p-8 
                       md:p-10 
                       lg:p-12 
                       xl:p-14">
          
          {/* tomiwa: Form header with enhanced responsive spacing */}
          <div className="text-center mb-8 
                         /* tomiwa: Responsive margin bottom for form header */
                         sm:mb-10 
                         md:mb-12 
                         lg:mb-14">
            <h2 className="text-xl font-bold text-navy-900 mb-3
                          /* tomiwa: Responsive heading sizes for form title */
                          sm:text-2xl sm:mb-4
                          md:text-3xl md:mb-4
                          lg:text-4xl lg:mb-6">
              Agent Registration
            </h2>
            <p className="text-sm text-gray-600
                         /* tomiwa: Responsive subtitle text */
                         sm:text-base 
                         md:text-lg 
                         lg:text-xl">
              Apply to become a verified data collector
            </p>
          </div>

          {/* tomiwa: Registration form with enhanced responsive spacing */}
          <form onSubmit={handleSubmit} className="space-y-6 
                                                  /* tomiwa: Responsive form field spacing */
                                                  sm:space-y-7 
                                                  md:space-y-8 
                                                  lg:space-y-10">
            
            {/* tomiwa: Full Name field with enhanced responsive design */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-navy-900 mb-2
                                                   /* tomiwa: Responsive label sizing */
                                                   sm:text-base sm:mb-3
                                                   md:text-lg md:mb-4
                                                   lg:text-xl lg:mb-4">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200
                          /* tomiwa: Responsive input padding and text size */
                          px-3 py-3 text-base
                          sm:px-4 sm:py-4 sm:text-lg
                          md:px-5 md:py-5 md:text-xl
                          lg:px-6 lg:py-6 lg:text-xl"
                placeholder="Enter your full name"
              />
            </div>

            {/* tomiwa: Phone Number field with enhanced responsive design */}
            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-semibold text-navy-900 mb-2
                                                       /* tomiwa: Responsive label sizing */
                                                       sm:text-base sm:mb-3
                                                       md:text-lg md:mb-4
                                                       lg:text-xl lg:mb-4">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200
                          /* tomiwa: Responsive input padding and text size */
                          px-3 py-3 text-base
                          sm:px-4 sm:py-4 sm:text-lg
                          md:px-5 md:py-5 md:text-xl
                          lg:px-6 lg:py-6 lg:text-xl"
                placeholder="+234 xxx xxx xxxx"
              />
            </div>

            {/* tomiwa: Email field with enhanced responsive design */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-navy-900 mb-2
                                                   /* tomiwa: Responsive label sizing */
                                                   sm:text-base sm:mb-3
                                                   md:text-lg md:mb-4
                                                   lg:text-xl lg:mb-4">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200
                          /* tomiwa: Responsive input padding and text size */
                          px-3 py-3 text-base
                          sm:px-4 sm:py-4 sm:text-lg
                          md:px-5 md:py-5 md:text-xl
                          lg:px-6 lg:py-6 lg:text-xl"
                placeholder="your.email@example.com"
              />
            </div>

            {/* tomiwa: Data Collector Role dropdown with enhanced responsive design */}
            <div>
              <label htmlFor="role" className="block text-sm font-semibold text-navy-900 mb-2
                                                 /* tomiwa: Responsive label sizing */
                                                 sm:text-base sm:mb-3
                                                 md:text-lg md:mb-4
                                                 lg:text-xl lg:mb-4">
                Data Collector Role *
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white
                          /* tomiwa: Responsive select padding and text size */
                          px-3 py-3 text-base
                          sm:px-4 sm:py-4 sm:text-lg
                          md:px-5 md:py-5 md:text-xl
                          lg:px-6 lg:py-6 lg:text-xl"
              >
                <option value="">Select your role</option>
                <option value="field-data-collector">Field Data Collector</option>
                <option value="influencer-price-collector">Influencer/Online Price Collector</option>
                <option value="vendor-market-member">Vendor/Market Member</option>
                <option value="research-assistant">Research Assistant</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* tomiwa: Other role text input - only shows when "Other" is selected */}
            {formData.role === 'other' && (
              <div>
                <label htmlFor="otherRole" className="block text-sm font-semibold text-navy-900 mb-2
                                                     /* tomiwa: Responsive label sizing */
                                                     sm:text-base sm:mb-3
                                                     md:text-lg md:mb-4
                                                     lg:text-xl lg:mb-4">
                  Please specify your role *
                </label>
                <input
                  type="text"
                  id="otherRole"
                  name="otherRole"
                  value={formData.otherRole}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200
                            /* tomiwa: Responsive input padding and text size */
                            px-3 py-3 text-base
                            sm:px-4 sm:py-4 sm:text-lg
                            md:px-5 md:py-5 md:text-xl
                            lg:px-6 lg:py-6 lg:text-xl"
                  placeholder="Please describe your role"
                />
              </div>
            )}

            {/* tomiwa: State dropdown with enhanced responsive design */}
            <div>
              <label htmlFor="state" className="block text-sm font-semibold text-navy-900 mb-2
                                                   /* tomiwa: Responsive label sizing */
                                                   sm:text-base sm:mb-3
                                                   md:text-lg md:mb-4
                                                   lg:text-xl lg:mb-4">
                State *
              </label>
              <select
                id="state"
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white
                          /* tomiwa: Responsive select padding and text size */
                          px-3 py-3 text-base
                          sm:px-4 sm:py-4 sm:text-lg
                          md:px-5 md:py-5 md:text-xl
                          lg:px-6 lg:py-6 lg:text-xl"
              >
                <option value="">Select your state</option>
                {Object.keys(statesAndLGAs).map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* tomiwa: LGA dropdown - loads based on selected state */}
            <div>
              <label htmlFor="lga" className="block text-sm font-semibold text-navy-900 mb-2
                                                         /* tomiwa: Responsive label sizing */
                                                         sm:text-base sm:mb-3
                                                         md:text-lg md:mb-4
                                                         lg:text-xl lg:mb-4">
                LGA (Local Government Area) *
              </label>
              <select
                id="lga"
                name="lga"
                value={formData.lga}
                onChange={handleInputChange}
                required
                disabled={!formData.state}
                className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white disabled:bg-gray-100 disabled:cursor-not-allowed
                          /* tomiwa: Responsive select padding and text size */
                          px-3 py-3 text-base
                          sm:px-4 sm:py-4 sm:text-lg
                          md:px-5 md:py-5 md:text-xl
                          lg:px-6 lg:py-6 lg:text-xl"
              >
                <option value="">
                  {formData.state ? 'Select your LGA' : 'Please select a state first'}
                </option>
                {formData.state && statesAndLGAs[formData.state]?.map((lga) => (
                  <option key={lga} value={lga}>{lga}</option>
                ))}
              </select>
            </div>

            {/* tomiwa: Market Name field - only shows for Field Data Collectors */}
            {formData.role === 'field-data-collector' && (
              <div>
                <label htmlFor="marketName" className="block text-sm font-semibold text-navy-900 mb-2
                                                       /* tomiwa: Responsive label sizing */
                                                       sm:text-base sm:mb-3
                                                       md:text-lg md:mb-4
                                                       lg:text-xl lg:mb-4">
                  Market Name (Optional)
                </label>
                <input
                  type="text"
                  id="marketName"
                  name="marketName"
                  value={formData.marketName}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200
                            /* tomiwa: Responsive input padding and text size */
                            px-3 py-3 text-base
                            sm:px-4 sm:py-4 sm:text-lg
                            md:px-5 md:py-5 md:text-xl
                            lg:px-6 lg:py-6 lg:text-xl"
                  placeholder="e.g., Mile 12 Market, Alaba International Market"
                />
                <p className="text-xs text-gray-500 mt-2
                             /* tomiwa: Responsive helper text */
                             sm:text-sm sm:mt-3
                             md:text-base md:mt-3
                             lg:text-lg lg:mt-4">
                  Specify the main market where you collect data
                </p>
              </div>
            )}

            {/* tomiwa: ID Type dropdown with enhanced responsive design */}
            <div>
              <label htmlFor="idType" className="block text-sm font-semibold text-navy-900 mb-2
                                                 /* tomiwa: Responsive label sizing */
                                                 sm:text-base sm:mb-3
                                                 md:text-lg md:mb-4
                                                 lg:text-xl lg:mb-4">
                ID Type *
              </label>
              <select
                id="idType"
                name="idType"
                value={formData.idType}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white
                          /* tomiwa: Responsive select padding and text size */
                          px-3 py-3 text-base
                          sm:px-4 sm:py-4 sm:text-lg
                          md:px-5 md:py-5 md:text-xl
                          lg:px-6 lg:py-6 lg:text-xl"
              >
                <option value="">Select ID type</option>
                <option value="national-id">National ID</option>
                <option value="voters-card">Voter's Card</option>
                <option value="drivers-license">Driver's License</option>
                <option value="international-passport">International Passport</option>
              </select>
            </div>

            {/* tomiwa: ID Document upload with enhanced responsive design */}
            <div>
              <label htmlFor="idDocument" className="block text-sm font-semibold text-navy-900 mb-2
                                                     /* tomiwa: Responsive label sizing */
                                                     sm:text-base sm:mb-3
                                                     md:text-lg md:mb-4
                                                     lg:text-xl lg:mb-4">
                Upload ID Document *
              </label>
              <div className="relative">
                <input
                  type="file"
                  id="idDocument"
                  name="idDocument"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  required
                  className="w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200
                            /* tomiwa: Responsive file input styling */
                            px-3 py-3 text-sm
                            sm:px-4 sm:py-4 sm:text-base
                            md:px-5 md:py-5 md:text-lg
                            lg:px-6 lg:py-6 lg:text-xl
                            file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100
                            sm:file:mr-3 sm:file:py-2 sm:file:px-3
                            md:file:mr-4 md:file:py-2 md:file:px-4
                            lg:file:py-3 lg:file:px-5"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2
                           /* tomiwa: Responsive helper text */
                           sm:text-sm sm:mt-3
                           md:text-base md:mt-3
                           lg:text-lg lg:mt-4">
                Upload a clear photo or scan of your selected ID document (PDF, JPG, PNG - Max 5MB)
              </p>
            </div>

            {/* tomiwa: Submit button with loading state and enhanced responsive design */}
            <div className="pt-6 
                           /* tomiwa: Responsive top padding for submit section */
                           sm:pt-8 
                           md:pt-10 
                           lg:pt-12">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center
                          /* tomiwa: Responsive button padding and text size */
                          py-3 px-4 text-base
                          sm:py-4 sm:px-6 sm:text-lg
                          md:py-5 md:px-8 md:text-xl
                          lg:py-6 lg:px-10 lg:text-2xl"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 text-white
                                   /* tomiwa: Responsive spinner size */
                                   h-4 w-4 
                                   sm:h-5 sm:w-5 
                                   md:h-6 md:w-6 
                                   lg:h-7 lg:w-7" 
                         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  'Register & Request Approval'
                )}
              </button>
            </div>

            {/* tomiwa: Additional information with enhanced responsive design */}
            <div className="text-center pt-4 
                           /* tomiwa: Responsive top padding for disclaimer */
                           sm:pt-6 
                           md:pt-8 
                           lg:pt-10">
              <p className="text-xs text-gray-500 leading-relaxed
                           /* tomiwa: Responsive disclaimer text */
                           sm:text-sm sm:leading-relaxed
                           md:text-base md:leading-relaxed
                           lg:text-lg lg:leading-relaxed">
                By registering, you agree to our terms of service and privacy policy.
                All applications are reviewed within 2-3 business days.
              </p>
            </div>
          </form>
        </div>

        {/* tomiwa: Footer with contact information and enhanced responsive design */}
        <div className="text-center mt-8 
                       /* tomiwa: Responsive top margin for footer */
                       sm:mt-10 
                       md:mt-12 
                       lg:mt-16">
          <p className="text-sm text-gray-600
                       /* tomiwa: Responsive footer text */
                       sm:text-base 
                       md:text-lg 
                       lg:text-xl">
            Questions about the application process? 
            <a href="mailto:support@foodaggregator.ng" className="text-green-600 hover:text-green-700 font-semibold ml-1 
                                                                   /* tomiwa: Responsive link spacing */
                                                                   sm:ml-2 
                                                                   md:ml-2 
                                                                   lg:ml-3">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </div>
    </div>
  );
}
