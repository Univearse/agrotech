'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function AdminDashboard() {
  // tomiwa: State for managing work queue tabs and UI interactions
  const [activeTab, setActiveTab] = useState('agent-approvals');
  const [insightsCollapsed, setInsightsCollapsed] = useState(false);

  // tomiwa: Admin data - matching agent dashboard structure
  const adminData = {
    firstName: "Sarah",
    fullName: "Sarah Johnson",
    role: "System Admin",
    adminId: "ADM001"
  };

  return (
    <div className="space-y-8">
      {/* tomiwa: Welcome header with admin name and primary CTA - matching agent dashboard layout */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-8">
              <div className="mb-6 sm:mb-0">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                  Welcome back, {adminData.firstName} 👋
                </h1>
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800">
                  <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {adminData.role}
                </span>
                  <p className="text-gray-600 text-sm max-w-md">
                  Manage platform operations and oversee data collection across Nigeria.
                </p>
              </div>
            </div>
              <div className="flex-shrink-0">
            <Link 
              href="/dashboard/admin/data-submissions"
                  className="inline-flex items-center px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
            >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Review Submissions
            </Link>
              </div>
      </div>

            {/* tomiwa: Minimalist world-class metrics section - Apple/Google inspired design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 mb-8">
              {/* johnson: Total Submissions - minimalist card design */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 hover:bg-white hover:border-slate-300/80 transition-all duration-300 group">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-slate-200 transition-colors duration-200">
                      <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900 tracking-tight">12,847</p>
                    <p className="text-xs font-medium text-slate-500 mt-1">Total Submissions</p>
                  </div>
                </div>
              </div>

              {/* johnson: Pending Reviews - minimalist card design */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 hover:bg-white hover:border-slate-300/80 transition-all duration-300 group">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center group-hover:bg-amber-100 transition-colors duration-200">
                      <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                    </div>
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900 tracking-tight">156</p>
                    <p className="text-xs font-medium text-slate-500 mt-1">Pending Reviews</p>
                  </div>
                </div>
              </div>

              {/* johnson: Pending Agent Approvals - minimalist card design */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 hover:bg-white hover:border-slate-300/80 transition-all duration-300 group">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors duration-200">
                      <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900 tracking-tight">23</p>
                    <p className="text-xs font-medium text-slate-500 mt-1">Pending Approvals</p>
                  </div>
                </div>
              </div>

              {/* johnson: Active Agents - minimalist card design */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 hover:bg-white hover:border-slate-300/80 transition-all duration-300 group">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors duration-200">
                      <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900 tracking-tight">247</p>
                    <p className="text-xs font-medium text-slate-500 mt-1">Active Agents</p>
                  </div>
                </div>
              </div>

              {/* johnson: States Covered - minimalist card design */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 hover:bg-white hover:border-slate-300/80 transition-all duration-300 group">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 bg-violet-50 rounded-xl flex items-center justify-center group-hover:bg-violet-100 transition-colors duration-200">
                      <svg className="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900 tracking-tight">36</p>
                    <p className="text-xs font-medium text-slate-500 mt-1">States Covered</p>
                  </div>
                </div>
              </div>

              {/* johnson: Today's Activity - minimalist card design */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 hover:bg-white hover:border-slate-300/80 transition-all duration-300 group">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors duration-200">
                      <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900 tracking-tight">342</p>
                    <p className="text-xs font-medium text-slate-500 mt-1">Today's Activity</p>
                  </div>
                </div>
              </div>
            </div>

            {/* tomiwa: Admin Work Queue - Primary Focus Section with Enhanced Tabs */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
              {/* johnson: Enhanced tab navigation with better visual hierarchy */}
              <div className="border-b border-gray-200 bg-gray-50 rounded-t-xl">
                <div className="px-6 py-4">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Admin Work Queue</h2>
                  <nav className="flex space-x-1" aria-label="Tabs">
                <button
                  onClick={() => setActiveTab('agent-approvals')}
                      className={`relative px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                        activeTab === 'agent-approvals'
                          ? 'bg-primary text-white shadow-md'
                          : 'bg-white text-gray-600 hover:text-primary hover:bg-green-50 border border-gray-200'
                      }`}
                >
                      <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                  Agent Approvals
                        <span className={`ml-2 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                          activeTab === 'agent-approvals' 
                            ? 'bg-yellow-400 text-yellow-900' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                    23
                  </span>
                      </div>
                </button>
                <button
                  onClick={() => setActiveTab('data-reviews')}
                      className={`relative px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                        activeTab === 'data-reviews'
                          ? 'bg-primary text-white shadow-md'
                          : 'bg-white text-gray-600 hover:text-primary hover:bg-green-50 border border-gray-200'
                      }`}
                >
                      <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                  Data Reviews
                        <span className={`ml-2 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                          activeTab === 'data-reviews' 
                            ? 'bg-orange-400 text-orange-900' 
                            : 'bg-orange-100 text-orange-800'
                        }`}>
                    156
                  </span>
                      </div>
                </button>
              </nav>
                </div>
      </div>

              {/* johnson: Enhanced tab content with better styling */}
              <div className="p-6 lg:p-8">
              {activeTab === 'agent-approvals' ? (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Pending Agent Applications</h3>
                        <p className="text-sm text-gray-600">Review and approve new agent registrations</p>
                      </div>
                <Link 
                  href="/dashboard/admin/agents"
                        className="inline-flex items-center text-primary hover:text-primary-dark font-semibold text-sm mt-3 sm:mt-0"
                >
                        View All Applications
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                </Link>
              </div>
                  
                    {/* johnson: Enhanced agent approval items with better layout */}
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center mb-4 sm:mb-0">
                    <Image
                            src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=50&h=50&fit=crop&crop=center"
                      alt="Agent"
                            width={50}
                            height={50}
                            className="rounded-full mr-4 ring-2 ring-white shadow-sm"
                    />
                    <div>
                            <h4 className="font-semibold text-gray-900 text-lg">John Adebayo</h4>
                            <p className="text-sm text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              Lagos - Mile 12 Market
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Applied 2 days ago</p>
                    </div>
                  </div>
                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                          <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                      Approve
                    </button>
                          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                      Reject
                    </button>
                  </div>
                </div>
                
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center mb-4 sm:mb-0">
                    <Image
                            src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face"
                      alt="Agent"
                            width={50}
                            height={50}
                            className="rounded-full mr-4 ring-2 ring-white shadow-sm"
                    />
                    <div>
                            <h4 className="font-semibold text-gray-900 text-lg">Fatima Ibrahim</h4>
                            <p className="text-sm text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              Kano - Sabon Gari Market
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Applied 1 day ago</p>
                    </div>
                  </div>
                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                          <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                      Approve
                    </button>
                          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                      Reject
                    </button>
                  </div>
                </div>
                
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center mb-4 sm:mb-0">
                    <Image
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face"
                      alt="Agent"
                            width={50}
                            height={50}
                            className="rounded-full mr-4 ring-2 ring-white shadow-sm"
                    />
                    <div>
                            <h4 className="font-semibold text-gray-900 text-lg">Chidi Okafor</h4>
                            <p className="text-sm text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              Rivers - Mile 1 Market
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Applied 3 hours ago</p>
                    </div>
                  </div>
                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                          <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                      Approve
                    </button>
                          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                      Reject
                    </button>
                        </div>
                  </div>
                </div>
              </div>
              ) : (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Pending Data Reviews</h3>
                        <p className="text-sm text-gray-600">Review and approve data submission batches</p>
                      </div>
                <Link 
                  href="/dashboard/admin/data-submissions"
                        className="inline-flex items-center text-primary hover:text-primary-dark font-semibold text-sm mt-3 sm:mt-0"
                >
                        View All Submissions
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                </Link>
              </div>
                  
                    {/* johnson: Enhanced data review items with better layout */}
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center mb-4 sm:mb-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 shadow-sm">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                            <h4 className="font-semibold text-gray-900 text-lg">Batch #2024-001</h4>
                            <p className="text-sm text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              Lagos Markets - 45 items
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Submitted 2 hours ago</p>
                    </div>
                  </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                          <span className="px-3 py-1.5 bg-yellow-100 text-yellow-800 text-xs rounded-full font-semibold">Pending Review</span>
                          <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                        Review
                      </button>
                    </div>
                  </div>
                  
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl border border-purple-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center mb-4 sm:mb-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 shadow-sm">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                            <h4 className="font-semibold text-gray-900 text-lg">Batch #2024-003</h4>
                            <p className="text-sm text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              Abuja Markets - 28 items
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Submitted 4 hours ago</p>
                      </div>
                    </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                          <span className="px-3 py-1.5 bg-yellow-100 text-yellow-800 text-xs rounded-full font-semibold">Pending Review</span>
                          <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                      Review
                    </button>
                  </div>
                </div>
                
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center mb-4 sm:mb-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mr-4 shadow-sm">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                            <h4 className="font-semibold text-gray-900 text-lg">Batch #2024-002</h4>
                            <p className="text-sm text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              Kano Markets - 32 items
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Approved 1 day ago</p>
                    </div>
                  </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                          <span className="px-3 py-1.5 bg-green-100 text-green-800 text-xs rounded-full font-semibold">Approved</span>
                          <button className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                            View Details
                    </button>
                        </div>
                  </div>
                </div>
              </div>
              )}
            </div>
          </div>

            {/* tomiwa: Compact Insights Section - Collapsible with enhanced styling */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
              <div className="p-6 border-b border-gray-200">
              <button
                onClick={() => setInsightsCollapsed(!insightsCollapsed)}
                  className="flex items-center justify-between w-full text-left group"
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Market Insights</h3>
                      <p className="text-sm text-gray-600">Price trends and market analytics</p>
                    </div>
                  </div>
                  <svg 
                    className={`w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-all duration-200 ${insightsCollapsed ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            {!insightsCollapsed && (
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">+8.5%</div>
                      <div className="text-sm font-semibold text-gray-700">Rice Prices</div>
                    <div className="text-xs text-gray-500">vs last week</div>
                  </div>
                    <div className="text-center p-4 bg-gradient-to-br from-red-50 to-rose-50 rounded-xl border border-red-200">
                      <div className="text-2xl font-bold text-red-600 mb-1">-12.3%</div>
                      <div className="text-sm font-semibold text-gray-700">Tomato Prices</div>
                    <div className="text-xs text-gray-500">vs last week</div>
                  </div>
                    <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">15</div>
                      <div className="text-sm font-semibold text-gray-700">Trending Items</div>
                    <div className="text-xs text-gray-500">this week</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">₦2.4M</div>
                      <div className="text-sm font-semibold text-gray-700">Market Value</div>
                      <div className="text-xs text-gray-500">total tracked</div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-3 sm:mb-0">
                      Market data updated 15 minutes ago
                    </p>
                  <Link 
                    href="/dashboard/admin/insights"
                      className="inline-flex items-center text-primary hover:text-primary-dark font-semibold text-sm"
                  >
                      View Full Analytics Dashboard
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                  </Link>
                </div>
              </div>
            )}
          </div>

            {/* tomiwa: System Alerts & Notifications - Reduced Visual Weight with Better Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* johnson: System alerts - compact design with subtle styling */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">System Alerts</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                    <div className="flex-shrink-0 mr-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-red-900">High submission volume detected</p>
                      <p className="text-xs text-red-700">Lagos region experiencing 300% increase - 5 min ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                    <div className="flex-shrink-0 mr-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-yellow-900">Scheduled maintenance</p>
                      <p className="text-xs text-yellow-700">System will be offline tonight 11 PM - 2 AM</p>
                  </div>
                </div>
                
                  <div className="flex items-start p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                    <div className="flex-shrink-0 mr-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-green-900">Data backup completed</p>
                      <p className="text-xs text-green-700">All data successfully backed up - 1 hour ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                    <div className="flex-shrink-0 mr-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-blue-900">New agent registered</p>
                      <p className="text-xs text-blue-700">Chidi Okafor from Rivers State - 2 hours ago</p>
                </div>
              </div>
            </div>
          </div>

              {/* johnson: Quick actions - enhanced design with better visual hierarchy */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                <Link 
                  href="/dashboard/admin/agents"
                    className="flex flex-col items-center p-4 text-emerald-600 hover:bg-emerald-50 rounded-xl border border-emerald-200 hover:border-emerald-300 transition-all duration-200 group"
                >
                    <svg className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-sm font-semibold">Agents</span>
                </Link>
                <Link 
                  href="/dashboard/admin/data-submissions"
                    className="flex flex-col items-center p-4 text-blue-600 hover:bg-blue-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-200 group"
                >
                    <svg className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-sm font-semibold">Submissions</span>
                </Link>
                <Link 
                  href="/dashboard/admin/reports"
                    className="flex flex-col items-center p-4 text-purple-600 hover:bg-purple-50 rounded-xl border border-purple-200 hover:border-purple-300 transition-all duration-200 group"
                >
                    <svg className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-sm font-semibold">Reports</span>
                </Link>
                <Link 
                  href="/dashboard/admin/settings"
                    className="flex flex-col items-center p-4 text-gray-600 hover:bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 group"
                  >
                    <svg className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm font-semibold">Settings</span>
                </Link>
                </div>
            </div>
          </div>
    </div>
  );
}
