'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function AgentProfile() {
  // tomiwa: State for managing edit mode and form data
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  
  // tomiwa: Profile data state with expanded fields for modern design
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    phone: '+234 801 234 5678',
    role: 'Data Collector',
    state: 'Lagos',
    lga: 'Ikeja',
    collectorId: 'AGT001',
    verificationStatus: 'Approved', // Approved, Pending, Rejected
    idType: 'National ID',
    idImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop',
    submissionDate: 'March 15, 2024',
    rejectionReason: null,
    profileImage: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=120&h=120&fit=crop&crop=center'
  });

  // tomiwa: Password form state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // tomiwa: Password validation errors
  const [passwordErrors, setPasswordErrors] = useState({});

  // tomiwa: Notification preferences state
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    whatsapp: true
  });

  // tomiwa: Activity log data with recent user actions
  const [activityLog] = useState([
    {
      id: 1,
      action: 'Data Collection Completed',
      description: 'Submitted food price data for Ikeja Market',
      timestamp: '2 hours ago',
      type: 'success',
      icon: 'check-circle'
    },
    {
      id: 2,
      action: 'Profile Updated',
      description: 'Changed phone number and notification preferences',
      timestamp: '1 day ago',
      type: 'info',
      icon: 'user'
    },
    {
      id: 3,
      action: 'Payment Received',
      description: 'Earned ₦2,500 for 5 data submissions',
      timestamp: '2 days ago',
      type: 'success',
      icon: 'currency'
    },
    {
      id: 4,
      action: 'Data Submission Rejected',
      description: 'Market data for Alaba Market needs verification',
      timestamp: '3 days ago',
      type: 'warning',
      icon: 'exclamation'
    },
    {
      id: 5,
      action: 'Account Verified',
      description: 'Identity verification completed successfully',
      timestamp: '1 week ago',
      type: 'success',
      icon: 'shield-check'
    },
    {
      id: 6,
      action: 'Training Completed',
      description: 'Finished data collection training module',
      timestamp: '2 weeks ago',
      type: 'info',
      icon: 'academic-cap'
    }
  ]);

  // tomiwa: Handle input changes for profile edit mode
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // tomiwa: Handle password form changes
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // tomiwa: Clear errors when user starts typing
    if (passwordErrors[name]) {
      setPasswordErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // tomiwa: Handle notification toggle changes
  const handleNotificationChange = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  // tomiwa: Validate password form
  const validatePasswordForm = () => {
    const errors = {};
    
    if (!passwordData.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters';
    }
    
    if (!passwordData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // tomiwa: Handle profile save
  const handleSaveProfile = () => {
    // johnson: In a real app, this would make an API call to save the data
    console.log('Saving profile data:', profileData);
    setIsEditing(false);
    // tomiwa: Show success message (in real app, handle API response)
  };

  // tomiwa: Handle cancel edit
  const handleCancelEdit = () => {
    // johnson: Reset form data to original values
    setIsEditing(false);
    // tomiwa: In real app, you'd reload the original data from state/API
  };

  // tomiwa: Handle password update
  const handleUpdatePassword = () => {
    if (validatePasswordForm()) {
      // johnson: In real app, make API call to update password
      console.log('Updating password');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordForm(false);
    }
  };

  // tomiwa: Handle ID upload
  const handleIdUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // johnson: In real app, upload file and update profile
      console.log('Uploading ID:', file);
    }
  };

  // tomiwa: Get verification status styling
  const getVerificationBadge = () => {
    const status = profileData.verificationStatus;
    const baseClasses = "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium";
    
    switch (status) {
      case 'Approved':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'Pending':
        return `${baseClasses} bg-amber-100 text-amber-800`;
      case 'Rejected':
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter flex">
      {/* tomiwa: Left persistent sidebar - Consistent with dashboard navigation */}
      <div className="hidden lg:flex lg:w-65 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200 pt-5 pb-4 overflow-y-auto">
          {/* tomiwa: Logo section */}
          <div className="flex items-center flex-shrink-0 px-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="ml-3 text-xl font-semibold text-neutral-dark">FoodInsights</span>
            </div>
          </div>
          
          {/* tomiwa: Complete navigation menu consistent with dashboard */}
          <nav className="mt-8 flex-1 px-4 space-y-1">
            <Link href="/dashboard/agent" className="group flex items-center px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
              <svg className="mr-3 flex-shrink-0 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z" />
              </svg>
              Dashboard
            </Link>
            
            <Link href="/dashboard/agent/collect" className="group flex items-center px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
              <svg className="mr-3 flex-shrink-0 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Collect Data
            </Link>
            
            <Link href="/submissions" className="group flex items-center px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
              <svg className="mr-3 flex-shrink-0 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Submissions
            </Link>
            
            <Link href="/dashboard/agent/earnings" className="group flex items-center px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
              <svg className="mr-3 flex-shrink-0 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              Earnings
            </Link>
            
            <Link href="/dashboard/agent/profile" className="group flex items-center px-2 py-2 text-sm font-medium text-primary bg-green-50 rounded-md">
              <svg className="mr-3 flex-shrink-0 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Profile
              </Link>
          </nav>
        </div>
      </div>

      {/* tomiwa: Main content area with responsive margin for sidebar */}
      <div className="lg:pl-65 flex flex-col flex-1">
        {/* tomiwa: Mobile header with menu button and responsive navigation */}
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="ml-3 text-xl font-semibold text-neutral-dark">FoodInsights</span>
            </div>
            {/* tomiwa: Mobile menu button for future mobile navigation */}
            <button className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* tomiwa: Strong profile header with responsive design
            Mobile: Stacked layout with centered content
            sm: Improved spacing (640px and up)
            md: Better alignment (768px and up) 
            lg: Side-by-side layout (1024px and up)
            xl: Optimized spacing (1280px and up)
            2xl: Maximum width container (1536px and up)
        */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              {/* tomiwa: Left side - Profile photo and basic info */}
              <div className="flex flex-col sm:flex-row sm:items-center mb-6 lg:mb-0">
                {/* tomiwa: Large circular profile photo */}
                <div className="relative mb-4 sm:mb-0 sm:mr-6">
                  <Image
                    src={profileData.profileImage}
                    alt="Profile Photo"
                    width={120}
                    height={120}
                    className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full border-4 border-white shadow-xl mx-auto sm:mx-0"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
            </div>
            
                {/* tomiwa: Name, role, and collector ID */}
                <div className="text-center sm:text-left">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                  {profileData.firstName} {profileData.lastName}
                  </h1>
                  <p className="text-lg sm:text-xl text-green-100 mb-2">{profileData.role}</p>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                    <div className="flex items-center justify-center sm:justify-start">
                      <svg className="w-4 h-4 mr-2 text-green-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V4a2 2 0 114 0v2m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                      </svg>
                      <span className="text-green-100 font-mono text-sm">ID: {profileData.collectorId}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* tomiwa: Right side - Verification status badge */}
              <div className="flex justify-center sm:justify-start lg:justify-end">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 border border-white border-opacity-30">
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                      profileData.verificationStatus === 'Approved' 
                        ? 'bg-green-100 text-green-800' 
                        : profileData.verificationStatus === 'Pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                {profileData.verificationStatus === 'Approved' && (
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
                {profileData.verificationStatus === 'Pending' && (
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                )}
                {profileData.verificationStatus === 'Rejected' && (
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                )}
                {profileData.verificationStatus}
              </span>
                  </div>
                  <p className="text-xs text-green-100 mt-2 text-center">Verification Status</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* tomiwa: Main content with organized card sections */}
        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-8 -mt-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* tomiwa: Responsive grid layout for organized card sections
                Default (mobile): Single column layout
                sm: Single column (640px and up) 
                md: Single column (768px and up)
                lg: Single column (1024px and up)
                xl: 3-column layout (1280px and up) - Personal info spans 2 cols
                2xl: 3-column layout (1536px and up) - Optimized spacing
            */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              
              {/* tomiwa: Left Column - Personal Information Card (spans 2 columns on XL screens) */}
              <div className="xl:col-span-2 space-y-6 lg:space-y-8">
                
                {/* tomiwa: Personal Information Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  {/* tomiwa: Card header with title and edit button */}
                  <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                <h3 className="text-lg font-semibold text-neutral-dark">Personal Information</h3>
                      </div>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex space-x-3">
                    <button
                      onClick={handleCancelEdit}
                      className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                  </button>
                  <button
                    onClick={handleSaveProfile}
                    className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors"
                  >
                            Save Changes
                  </button>
                  </div>
              )}
                    </div>
            </div>

                  {/* tomiwa: Card content */}
                  <div className="p-6">
                    {/* tomiwa: Profile photo upload section */}
                    <div className="flex items-center mb-8">
                <div className="relative">
                  <Image
                          src={profileData.profileImage}
                    alt="Profile Avatar"
                    width={80}
                    height={80}
                          className="w-20 h-20 rounded-full border-4 border-gray-100 shadow-sm"
                  />
                  {isEditing && (
                          <label className="absolute bottom-0 right-0 bg-primary hover:bg-primary-dark text-white p-2 rounded-full shadow-lg transition-colors cursor-pointer">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                            <input type="file" className="hidden" accept="image/*" />
                          </label>
                        )}
                      </div>
                      <div className="ml-6">
                        <h4 className="text-lg font-medium text-gray-900">Profile Photo</h4>
                        <p className="text-sm text-gray-500">Update your profile picture</p>
                        {isEditing && (
                          <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 2MB</p>
                  )}
                </div>
              </div>

                    {/* tomiwa: Form fields in organized responsive grid
                        Mobile: Single column layout for easy form filling
                        md: Two-column layout (768px and up) for better space utilization
                        lg: Maintains two-column layout with improved spacing
                    */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      {/* tomiwa: First Name */}
                <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="firstName"
                            value={profileData.firstName}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                    />
                  ) : (
                          <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.firstName}</p>
                  )}
                </div>

                      {/* tomiwa: Last Name */}
                <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  {isEditing ? (
                    <input
                            type="text"
                            name="lastName"
                            value={profileData.lastName}
                      onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                    />
                  ) : (
                          <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.lastName}</p>
                  )}
                </div>

                {/* tomiwa: Email */}
                <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.email}</p>
                  )}
                </div>

                      {/* tomiwa: Phone */}
                <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  {isEditing ? (
                          <input
                            type="tel"
                            name="phone"
                            value={profileData.phone}
                      onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                          />
                        ) : (
                          <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.phone}</p>
                  )}
                </div>

                {/* tomiwa: State */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="state"
                      value={profileData.state}
                      onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.state}</p>
                  )}
                </div>

                {/* tomiwa: LGA */}
                <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Local Government Area</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="lga"
                      value={profileData.lga}
                      onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.lga}</p>
                  )}
                </div>

                      {/* tomiwa: Role */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Collector Role</label>
                        {isEditing ? (
                          <select
                            name="role"
                            value={profileData.role}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                          >
                            <option value="Data Collector">Data Collector</option>
                            <option value="Senior Data Collector">Senior Data Collector</option>
                            <option value="Field Supervisor">Field Supervisor</option>
                          </select>
                        ) : (
                          <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.role}</p>
                  )}
                </div>

                {/* tomiwa: Collector ID */}
                      <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Collector ID</label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm font-mono">{profileData.collectorId}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Notification Preferences Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 19h6v-2H4v2zM4 15h8v-2H4v2zM4 11h8V9H4v2zM4 7h8V5H4v2z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-dark">Notification Preferences</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-gray-600 mb-6">Choose how you want to receive notifications about your data collection activities.</p>
                    <div className="space-y-3 sm:space-y-4">
                      {Object.entries(notifications).map(([type, enabled]) => (
                        <div key={type} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-4 shadow-sm">
                              {type === 'email' && (
                                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                              )}
                              {type === 'sms' && (
                                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                              )}
                              {type === 'whatsapp' && (
                                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                                </svg>
                              )}
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 capitalize">{type} Notifications</h4>
                              <p className="text-xs text-gray-500">
                                {type === 'email' && 'Receive updates via email'}
                                {type === 'sms' && 'Get SMS notifications'}
                                {type === 'whatsapp' && 'WhatsApp messages'}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleNotificationChange(type)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              enabled ? 'bg-primary' : 'bg-gray-200'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                enabled ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                </div>

                {/* tomiwa: Activity Log Card - Shows recent user actions and system events */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-neutral-dark">Activity Log</h3>
                      </div>
                      {/* tomiwa: View all activities link for future expansion */}
                      <button className="text-sm text-primary hover:text-primary-dark font-medium transition-colors">
                        View All
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-gray-600 mb-6">Track your recent activities and account changes.</p>
                    
                    {/* tomiwa: Activity timeline with responsive design
                        Mobile: Stacked layout with full-width items
                        sm: Improved spacing (640px and up)
                        md: Better alignment (768px and up)
                        lg: Optimized spacing (1024px and up)
                    */}
                    <div className="space-y-4">
                      {activityLog.map((activity, index) => (
                        <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          {/* tomiwa: Activity icon with different colors based on activity type */}
                          <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                            activity.type === 'success' ? 'bg-green-100' :
                            activity.type === 'warning' ? 'bg-amber-100' :
                            activity.type === 'error' ? 'bg-red-100' :
                            'bg-blue-100'
                          }`}>
                            {/* tomiwa: Different icons for different activity types */}
                            {activity.icon === 'check-circle' && (
                              <svg className={`w-5 h-5 ${
                                activity.type === 'success' ? 'text-green-600' : 'text-blue-600'
                              }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            )}
                            {activity.icon === 'user' && (
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            )}
                            {activity.icon === 'currency' && (
                              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                              </svg>
                            )}
                            {activity.icon === 'exclamation' && (
                              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                              </svg>
                            )}
                            {activity.icon === 'shield-check' && (
                              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                              </svg>
                            )}
                            {activity.icon === 'academic-cap' && (
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                              </svg>
                            )}
                          </div>
                          
                          {/* tomiwa: Activity details with responsive text sizing */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">{activity.action}</h4>
                                <p className="text-sm text-gray-600 break-words">{activity.description}</p>
                              </div>
                              <div className="mt-2 sm:mt-0 sm:ml-4 flex-shrink-0">
                                <span className="text-xs text-gray-500 font-medium">{activity.timestamp}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* tomiwa: Load more activities button for future pagination */}
                    <div className="mt-6 text-center">
                      <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Load More Activities
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

              {/* tomiwa: Right Column - Verification, Security, and Danger Zone */}
            <div className="space-y-6 lg:space-y-8">
                
                {/* tomiwa: Verification Details Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-dark">Verification Details</h3>
                    </div>
                  </div>
                  <div className="p-6">
                {/* tomiwa: ID Type */}
                    <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">ID Type</label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.idType}</p>
                </div>

                    {/* tomiwa: ID Preview */}
                    <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Uploaded ID</label>
                      <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                    <Image
                      src={profileData.idImage}
                      alt="ID Document"
                          width={150}
                          height={100}
                          className="mx-auto rounded border border-gray-100 shadow-sm"
                    />
                  </div>
                </div>

                    {/* tomiwa: Verification Status */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Verification Status</label>
                      <div className="space-y-3">
                    <span className={getVerificationBadge()}>
                          {profileData.verificationStatus === 'Approved' && (
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                      {profileData.verificationStatus}
                    </span>
                    
                    {profileData.verificationStatus === 'Approved' && (
                          <p className="text-sm text-green-600">✓ Your identity has been verified successfully.</p>
                    )}
                    {profileData.verificationStatus === 'Pending' && (
                          <p className="text-sm text-amber-600">⏳ We're reviewing your ID. This usually takes 2-3 business days.</p>
                    )}
                    {profileData.verificationStatus === 'Rejected' && (
                          <p className="text-sm text-red-600">❌ Your ID was rejected. Please upload a clearer image.</p>
                        )}
                      </div>
                  </div>

                    {/* tomiwa: Submission Date */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Submission Date</label>
                      <p className="text-gray-900 bg-gray-50 p-3 rounded-lg text-sm">{profileData.submissionDate}</p>
                </div>

                    {/* tomiwa: Upload New ID */}
                <div>
                  <input
                    type="file"
                    id="id-upload"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleIdUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="id-upload"
                        className="w-full inline-flex items-center justify-center px-4 py-3 border border-primary text-primary bg-white hover:bg-primary hover:text-white rounded-lg transition-colors cursor-pointer text-sm font-medium"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    Upload New ID
                  </label>
                      <p className="text-xs text-gray-500 mt-2 text-center">JPG, PNG, or PDF. Max size 5MB.</p>
                    </div>
                </div>
              </div>

              {/* tomiwa: Account Security Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-dark">Account Security</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    {/* tomiwa: Password Change Section */}
                <div className="space-y-4 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                      placeholder="Enter current password"
                    />
                    {passwordErrors.currentPassword && (
                      <p className="text-red-500 text-xs mt-1">{passwordErrors.currentPassword}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                      placeholder="Enter new password"
                    />
                    {passwordErrors.newPassword && (
                      <p className="text-red-500 text-xs mt-1">{passwordErrors.newPassword}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-colors"
                      placeholder="Confirm new password"
                    />
                    {passwordErrors.confirmPassword && (
                      <p className="text-red-500 text-xs mt-1">{passwordErrors.confirmPassword}</p>
                    )}
                  </div>

                  <button
                    onClick={handleUpdatePassword}
                        className="w-full px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    Update Password
                  </button>
                </div>

                    {/* tomiwa: 2FA Toggle */}
                    <div className="border-t border-gray-200 pt-6">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h4>
                          <p className="text-xs text-gray-500">Add an extra layer of security</p>
                        </div>
                        <button
                          onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            twoFactorEnabled ? 'bg-primary' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* tomiwa: Danger Zone Card */}
                <div className="bg-white rounded-xl shadow-sm border border-red-200 overflow-hidden">
                  <div className="px-6 py-5 border-b border-red-200 bg-red-50">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-red-800">Danger Zone</h3>
                    </div>
                  </div>
                  <div className="p-6 bg-red-50">
                    <p className="text-sm text-red-700 mb-4">
                      Deactivating your account will temporarily disable access to all features. You can reactivate by contacting support.
                    </p>
                  <button
                    onClick={() => setShowDeactivateModal(true)}
                      className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                  Deactivate Account
                </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Deactivate account confirmation modal */}
      {showDeactivateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Deactivate Account</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to deactivate your account? This action can be reversed by contacting support.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeactivateModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // johnson: Handle account deactivation
                  console.log('Deactivating account');
                  setShowDeactivateModal(false);
                }}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Deactivate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
