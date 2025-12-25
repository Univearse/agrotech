'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function AdminSupportPage() {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');

  // tomiwa: Sample support tickets data
  const tickets = [
    {
      id: 'TICKET-001',
      subject: 'Unable to submit data - GPS error',
      agent: {
        name: 'John Adebayo',
        email: 'john.adebayo@email.com',
        avatar: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=40&h=40&fit=crop&crop=center'
      },
      priority: 'high',
      status: 'open',
      category: 'technical',
      created: '2024-12-24 09:30 AM',
      lastUpdate: '2024-12-24 11:15 AM',
      messages: [
        {
          id: 1,
          sender: 'John Adebayo',
          message: 'I am unable to submit my data collection. The app keeps showing GPS error even though my location is enabled.',
          timestamp: '2024-12-24 09:30 AM',
          isAgent: true
        },
        {
          id: 2,
          sender: 'Support Team',
          message: 'Hi John, thank you for reaching out. Can you please try clearing the app cache and restarting your device? Also, ensure you have given location permissions to the app.',
          timestamp: '2024-12-24 10:45 AM',
          isAgent: false
        },
        {
          id: 3,
          sender: 'John Adebayo',
          message: 'I tried that but still getting the same error. The GPS works fine in other apps.',
          timestamp: '2024-12-24 11:15 AM',
          isAgent: true
        }
      ]
    },
    {
      id: 'TICKET-002',
      subject: 'Payment not received for last week',
      agent: {
        name: 'Fatima Ibrahim',
        email: 'fatima.ibrahim@email.com',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
      },
      priority: 'medium',
      status: 'in_progress',
      category: 'payment',
      created: '2024-12-23 02:15 PM',
      lastUpdate: '2024-12-24 08:30 AM',
      messages: [
        {
          id: 1,
          sender: 'Fatima Ibrahim',
          message: 'Hello, I have not received my payment for last week. I submitted 45 data entries and they were all approved.',
          timestamp: '2024-12-23 02:15 PM',
          isAgent: true
        },
        {
          id: 2,
          sender: 'Support Team',
          message: 'Hi Fatima, I am checking your payment status. Your submissions have been verified and payment is being processed. You should receive it within 24 hours.',
          timestamp: '2024-12-24 08:30 AM',
          isAgent: false
        }
      ]
    },
    {
      id: 'TICKET-003',
      subject: 'How to add new market location?',
      agent: {
        name: 'Chidi Okafor',
        email: 'chidi.okafor@email.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
      },
      priority: 'low',
      status: 'resolved',
      category: 'general',
      created: '2024-12-22 11:20 AM',
      lastUpdate: '2024-12-22 03:45 PM',
      messages: [
        {
          id: 1,
          sender: 'Chidi Okafor',
          message: 'I found a new market that is not in the system. How can I add it to collect data from there?',
          timestamp: '2024-12-22 11:20 AM',
          isAgent: true
        },
        {
          id: 2,
          sender: 'Support Team',
          message: 'Hi Chidi, you can request to add a new market by going to Settings > Request New Market in the app. Fill in the market details and we will review and add it within 2 business days.',
          timestamp: '2024-12-22 03:45 PM',
          isAgent: false
        }
      ]
    }
  ];

  // johnson: Filter tickets based on status
  const filteredTickets = tickets.filter(ticket => {
    return selectedStatus === 'all' || ticket.status === selectedStatus;
  });

  // tomiwa: Get priority badge styling
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // johnson: Get status badge styling
  const getStatusBadge = (status) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      {/* tomiwa: Support stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">47</p>
              <p className="text-sm text-gray-600">Open Tickets</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">2.4h</p>
              <p className="text-sm text-gray-600">Avg Response Time</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">94.2%</p>
              <p className="text-sm text-gray-600">Resolution Rate</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">156</p>
              <p className="text-sm text-gray-600">Total This Month</p>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            
            {/* johnson: Status filters */}
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
              {[
                { key: 'all', label: 'All Tickets' },
                { key: 'open', label: 'Open' },
                { key: 'in_progress', label: 'In Progress' },
                { key: 'resolved', label: 'Resolved' }
              ].map((status) => (
                <button
                  key={status.key}
                  onClick={() => setSelectedStatus(status.key)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedStatus === status.key
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>

            {/* tomiwa: Actions */}
            <div className="flex space-x-3">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Export Tickets
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* tomiwa: Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* johnson: Tickets list */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Support Tickets</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {filteredTickets.map((ticket) => (
                <div 
                  key={ticket.id} 
                  className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                    selectedTicket?.id === ticket.id ? 'bg-emerald-50 border-l-4 border-emerald-500' : ''
                  }`}
                  onClick={() => setSelectedTicket(ticket)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <Image
                        src={ticket.agent.avatar}
                        alt={ticket.agent.name}
                        width={40}
                        height={40}
                        className="rounded-full mr-3"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-gray-900">{ticket.subject}</h4>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityBadge(ticket.priority)}`}>
                            {ticket.priority}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{ticket.agent.name} • {ticket.agent.email}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>#{ticket.id}</span>
                          <span>Created: {ticket.created}</span>
                          <span>Updated: {ticket.lastUpdate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(ticket.status)}`}>
                        {ticket.status.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-gray-500 capitalize">{ticket.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* tomiwa: Ticket details panel */}
        <div>
          {selectedTicket ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Ticket Details</h3>
                  <button 
                    onClick={() => setSelectedTicket(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  
                  {/* johnson: Ticket info */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">{selectedTicket.subject}</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Ticket ID:</strong> {selectedTicket.id}</p>
                      <p><strong>Agent:</strong> {selectedTicket.agent.name}</p>
                      <p><strong>Email:</strong> {selectedTicket.agent.email}</p>
                      <p><strong>Category:</strong> {selectedTicket.category}</p>
                      <p><strong>Created:</strong> {selectedTicket.created}</p>
                    </div>
                  </div>

                  {/* tomiwa: Status and priority */}
                  <div className="flex space-x-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(selectedTicket.status)}`}>
                      {selectedTicket.status.replace('_', ' ')}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityBadge(selectedTicket.priority)}`}>
                      {selectedTicket.priority} priority
                    </span>
                  </div>

                  {/* johnson: Messages */}
                  <div>
                    <h5 className="font-medium text-gray-900 mb-3">Conversation</h5>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {selectedTicket.messages.map((message) => (
                        <div key={message.id} className={`p-3 rounded-lg ${
                          message.isAgent ? 'bg-gray-100 ml-4' : 'bg-emerald-100 mr-4'
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-gray-900">{message.sender}</span>
                            <span className="text-xs text-gray-500">{message.timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-700">{message.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* tomiwa: Reply form */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reply to {selectedTicket.agent.name}
                    </label>
                    <textarea
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Type your response..."
                    />
                  </div>

                  {/* johnson: Actions */}
                  <div className="space-y-3">
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                        Send Reply
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                        Mark In Progress
                      </button>
                      <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                        Mark Resolved
                      </button>
                    </div>

                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm">
                      <option>Change Priority</option>
                      <option value="low">Low Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Ticket</h3>
              <p className="text-gray-600">Click on a ticket from the list to view details and respond to agent inquiries.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
