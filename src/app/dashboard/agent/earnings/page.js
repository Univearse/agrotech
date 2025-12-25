'use client';

import { useState, useEffect } from 'react';
import { 
  CalendarIcon, 
  BanknotesIcon, 
  ClockIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  EyeSlashIcon,
  DocumentArrowDownIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ArrowPathIcon,
  CreditCardIcon,
  DevicePhoneMobileIcon
} from '@heroicons/react/24/outline';

export default function EarningsPage() {
  // tomiwa: State management for all earnings data and UI controls
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [customDateRange, setCustomDateRange] = useState({ start: '', end: '' });
  const [showCustomDate, setShowCustomDate] = useState(false);
  const [earningsData, setEarningsData] = useState(null);
  const [batchesData, setBatchesData] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [payoutMethods, setPayoutMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSensitiveData, setShowSensitiveData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [showAddPayoutMethod, setShowAddPayoutMethod] = useState(false);
  const [newPayoutMethod, setNewPayoutMethod] = useState({
    type: 'bank',
    bankName: '',
    accountName: '',
    accountNumber: '',
    mobileProvider: '',
    mobileNumber: ''
  });

  // tomiwa: Mock data - replace with actual API calls
  useEffect(() => {
    fetchEarningsData();
    fetchBatchesData();
    fetchPaymentHistory();
    fetchPayoutMethods();
  }, [selectedPeriod]);

  // tomiwa: API functions - these will connect to your backend
  const fetchEarningsData = async () => {
    setLoading(true);
    try {
      // const response = await fetch(`/api/agent/earnings?period=${selectedPeriod}`);
      // const data = await response.json();
      
      // johnson: Mock data for demonstration
      const mockData = {
        totalEarnings: 125000,
        pendingPayouts: 45000,
        availableBalance: 80000,
        minimumPayout: 10000
      };
      setEarningsData(mockData);
    } catch (error) {
      console.error('Error fetching earnings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBatchesData = async () => {
    try {
      // const response = await fetch(`/api/agent/earnings/batches?agent_id=${agentId}`);
      // const data = await response.json();
      
      // johnson: Mock batch data
      const mockBatches = [
        {
          id: 'BATCH001',
          date: '2024-12-08',
          market: 'Mile 12 Market',
          itemsCount: 45,
          approvedAmount: 25000,
          status: 'approved',
          type: 'batch'
        },
        {
          id: 'BONUS001',
          date: '2024-12-07',
          market: 'Performance Bonus',
          itemsCount: null,
          approvedAmount: 5000,
          status: 'approved',
          type: 'bonus'
        },
        {
          id: 'PENALTY001',
          date: '2024-12-06',
          market: 'Late Submission',
          itemsCount: null,
          approvedAmount: -2000,
          status: 'applied',
          type: 'penalty'
        }
      ];
      setBatchesData(mockBatches);
    } catch (error) {
      console.error('Error fetching batches:', error);
    }
  };

  const fetchPaymentHistory = async () => {
    try {
      // const response = await fetch('/api/agent/payouts');
      // const data = await response.json();
      
      // johnson: Mock payment history
      const mockHistory = [
        {
          id: 1,
          date: '2024-12-05',
          method: 'Bank',
          accountDetails: '****1234',
          amount: 50000,
          status: 'Paid'
        },
        {
          id: 2,
          date: '2024-12-01',
          method: 'Mobile Money',
          accountDetails: '****5678',
          amount: 30000,
          status: 'Pending'
        }
      ];
      setPaymentHistory(mockHistory);
    } catch (error) {
      console.error('Error fetching payment history:', error);
    }
  };

  const fetchPayoutMethods = async () => {
    try {
      // const response = await fetch('/api/agent/payout-methods');
      // const data = await response.json();
      
      // johnson: Mock payout methods
      const mockMethods = [
        {
          id: 1,
          type: 'bank',
          bankName: 'First Bank',
          accountName: 'John Doe',
          accountNumber: '1234567890',
          isPreferred: true
        },
        {
          id: 2,
          type: 'mobile',
          mobileProvider: 'MTN',
          mobileNumber: '08012345678',
          isPreferred: false
        }
      ];
      setPayoutMethods(mockMethods);
    } catch (error) {
      console.error('Error fetching payout methods:', error);
    }
  };

  // tomiwa: Handle payout request
  const handleRequestPayout = async () => {
    if (earningsData?.availableBalance < earningsData?.minimumPayout) {
      alert('Insufficient balance for payout');
      return;
    }

    try {
      // const response = await fetch('/api/agent/payouts', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ amount: earningsData.availableBalance })
      // });
      
      alert('Payout requested — pending approval');
      fetchEarningsData();
    } catch (error) {
      console.error('Error requesting payout:', error);
    }
  };

  // tomiwa: Toggle sensitive data visibility
  const toggleSensitiveData = (id) => {
    setShowSensitiveData(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // tomiwa: Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(amount);
  };

  // tomiwa: Mask account details
  const maskAccountDetails = (details, show = false) => {
    if (show) return details;
    return details.replace(/\d(?=\d{4})/g, '*');
  };

  // tomiwa: Export to CSV
  const exportToCSV = () => {
    const csvData = paymentHistory.map(payment => ({
      Date: payment.date,
      Method: payment.method,
      'Account Details': payment.accountDetails,
      Amount: payment.amount,
      Status: payment.status
    }));
    
    // johnson: Simple CSV export logic
    const csvContent = "data:text/csv;charset=utf-8," 
      + Object.keys(csvData[0]).join(",") + "\n"
      + csvData.map(row => Object.values(row).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "payment_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* tomiwa: Header section with navigation breadcrumb */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Earnings</h1>
              <p className="text-sm text-gray-600 mt-1">Track your earnings, payouts, and payment methods</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => fetchEarningsData()}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <ArrowPathIcon className="h-4 w-4 mr-2" />
                Sync Balance
              </button>
              <button
                onClick={handleRequestPayout}
                disabled={earningsData?.availableBalance < earningsData?.minimumPayout}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <BanknotesIcon className="h-4 w-4 mr-2" />
                Request Payout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* tomiwa: Summary Section with Period Selector */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 lg:mb-0">Earnings Summary</h2>
            
            {/* tomiwa: Period selector - responsive for all screen sizes */}
            <div className="flex flex-wrap gap-2">
              {['Today', '7d', '30d', 'Custom'].map((period) => (
                <button
                  key={period}
                  onClick={() => {
                    setSelectedPeriod(period.toLowerCase());
                    setShowCustomDate(period === 'Custom');
                  }}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedPeriod === period.toLowerCase()
                      ? 'bg-green-100 text-green-800 border border-green-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          {/* tomiwa: Custom date range picker */}
          {showCustomDate && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    value={customDateRange.start}
                    onChange={(e) => setCustomDateRange(prev => ({ ...prev, start: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input
                    type="date"
                    value={customDateRange.end}
                    onChange={(e) => setCustomDateRange(prev => ({ ...prev, end: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* tomiwa: Summary cards - fully responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
              <div className="flex items-center">
                <BanknotesIcon className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-green-800">Total Earnings</p>
                  <p className="text-2xl font-bold text-green-900">{formatCurrency(earningsData?.totalEarnings || 0)}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg border border-yellow-200">
              <div className="flex items-center">
                <ClockIcon className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-yellow-800">Pending Payouts</p>
                  <p className="text-2xl font-bold text-yellow-900">{formatCurrency(earningsData?.pendingPayouts || 0)}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center">
                <CheckCircleIcon className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-blue-800">Available Balance</p>
                  <p className="text-2xl font-bold text-blue-900">{formatCurrency(earningsData?.availableBalance || 0)}</p>
                  <p className="text-xs text-blue-600 mt-1">
                    Min. payout: {formatCurrency(earningsData?.minimumPayout || 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* tomiwa: Earnings Breakdown Section */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Earnings Breakdown</h2>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Batch/Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Market/Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {batchesData.map((batch) => (
                  <tr key={batch.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {batch.type === 'batch' && (
                          <div className="flex-shrink-0 h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                            <BanknotesIcon className="h-4 w-4 text-green-600" />
                          </div>
                        )}
                        {batch.type === 'bonus' && (
                          <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <CheckCircleIcon className="h-4 w-4 text-blue-600" />
                          </div>
                        )}
                        {batch.type === 'penalty' && (
                          <div className="flex-shrink-0 h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                            <ExclamationTriangleIcon className="h-4 w-4 text-red-600" />
                          </div>
                        )}
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{batch.id}</p>
                          <p className="text-xs text-gray-500 capitalize">{batch.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(batch.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {batch.market}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {batch.itemsCount || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${
                        batch.approvedAmount >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatCurrency(batch.approvedAmount)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        batch.status === 'approved' 
                          ? 'bg-green-100 text-green-800'
                          : batch.status === 'applied'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {batch.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {batch.type === 'batch' && (
                        <button className="text-green-600 hover:text-green-900">
                          View Batch
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* tomiwa: Payment History Section */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-0">Payment History</h2>
            <button
              onClick={exportToCSV}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
              Export CSV
            </button>
          </div>

          {/* tomiwa: Search and filter controls - responsive layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search payments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Method
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Account Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paymentHistory.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(payment.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {payment.method === 'Bank' ? (
                          <CreditCardIcon className="h-5 w-5 text-gray-400 mr-2" />
                        ) : (
                          <DevicePhoneMobileIcon className="h-5 w-5 text-gray-400 mr-2" />
                        )}
                        <span className="text-sm text-gray-900">{payment.method}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-900 mr-2">
                          {maskAccountDetails(payment.accountDetails, showSensitiveData[payment.id])}
                        </span>
                        <button
                          onClick={() => toggleSensitiveData(payment.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {showSensitiveData[payment.id] ? (
                            <EyeSlashIcon className="h-4 w-4" />
                          ) : (
                            <EyeIcon className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        payment.status === 'Paid' 
                          ? 'bg-green-100 text-green-800'
                          : payment.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* tomiwa: Payout Settings Section */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Payout Settings</h2>
              <p className="text-sm text-gray-600 mt-1">
                Manage your payout methods. Payouts are processed within 2-3 business days.
              </p>
            </div>
            <button
              onClick={() => setShowAddPayoutMethod(true)}
              className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Method
            </button>
          </div>

          {/* tomiwa: Existing payout methods */}
          <div className="space-y-4 mb-6">
            {payoutMethods.map((method) => (
              <div key={method.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {method.type === 'bank' ? (
                      <CreditCardIcon className="h-8 w-8 text-gray-400 mr-3" />
                    ) : (
                      <DevicePhoneMobileIcon className="h-8 w-8 text-gray-400 mr-3" />
                    )}
                    <div>
                      {method.type === 'bank' ? (
                        <>
                          <p className="text-sm font-medium text-gray-900">{method.bankName}</p>
                          <p className="text-sm text-gray-600">{method.accountName}</p>
                          <div className="flex items-center">
                            <span className="text-sm text-gray-600 mr-2">
                              {maskAccountDetails(method.accountNumber, showSensitiveData[`method-${method.id}`])}
                            </span>
                            <button
                              onClick={() => toggleSensitiveData(`method-${method.id}`)}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              {showSensitiveData[`method-${method.id}`] ? (
                                <EyeSlashIcon className="h-4 w-4" />
                              ) : (
                                <EyeIcon className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="text-sm font-medium text-gray-900">{method.mobileProvider}</p>
                          <div className="flex items-center">
                            <span className="text-sm text-gray-600 mr-2">
                              {maskAccountDetails(method.mobileNumber, showSensitiveData[`method-${method.id}`])}
                            </span>
                            <button
                              onClick={() => toggleSensitiveData(`method-${method.id}`)}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              {showSensitiveData[`method-${method.id}`] ? (
                                <EyeSlashIcon className="h-4 w-4" />
                              ) : (
                                <EyeIcon className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {method.isPreferred && (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        Preferred
                      </span>
                    )}
                    <button className="text-green-600 hover:text-green-900 text-sm font-medium">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* tomiwa: Add new payout method form */}
          {showAddPayoutMethod && (
            <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add Payout Method</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Method Type</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="bank"
                        checked={newPayoutMethod.type === 'bank'}
                        onChange={(e) => setNewPayoutMethod(prev => ({ ...prev, type: e.target.value }))}
                        className="mr-2"
                      />
                      Bank Account
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="mobile"
                        checked={newPayoutMethod.type === 'mobile'}
                        onChange={(e) => setNewPayoutMethod(prev => ({ ...prev, type: e.target.value }))}
                        className="mr-2"
                      />
                      Mobile Money
                    </label>
                  </div>
                </div>

                {newPayoutMethod.type === 'bank' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Bank Name</label>
                      <select
                        value={newPayoutMethod.bankName}
                        onChange={(e) => setNewPayoutMethod(prev => ({ ...prev, bankName: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">Select Bank</option>
                        <option value="First Bank">First Bank</option>
                        <option value="GTBank">GTBank</option>
                        <option value="Access Bank">Access Bank</option>
                        <option value="UBA">UBA</option>
                        <option value="Zenith Bank">Zenith Bank</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                      <input
                        type="text"
                        value={newPayoutMethod.accountName}
                        onChange={(e) => setNewPayoutMethod(prev => ({ ...prev, accountName: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter account name"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                      <input
                        type="text"
                        value={newPayoutMethod.accountNumber}
                        onChange={(e) => setNewPayoutMethod(prev => ({ ...prev, accountNumber: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter 10-digit account number"
                        maxLength="10"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Provider</label>
                      <select
                        value={newPayoutMethod.mobileProvider}
                        onChange={(e) => setNewPayoutMethod(prev => ({ ...prev, mobileProvider: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">Select Provider</option>
                        <option value="MTN">MTN</option>
                        <option value="Airtel">Airtel</option>
                        <option value="Glo">Glo</option>
                        <option value="9mobile">9mobile</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                      <input
                        type="tel"
                        value={newPayoutMethod.mobileNumber}
                        onChange={(e) => setNewPayoutMethod(prev => ({ ...prev, mobileNumber: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="08012345678"
                        maxLength="11"
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setShowAddPayoutMethod(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      // johnson: Add validation and API call here
                      alert('Payout method added successfully');
                      setShowAddPayoutMethod(false);
                      setNewPayoutMethod({
                        type: 'bank',
                        bankName: '',
                        accountName: '',
                        accountNumber: '',
                        mobileProvider: '',
                        mobileNumber: ''
                      });
                    }}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Add Method
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* tomiwa: Help text about payout cycle */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex">
              <div className="flex-shrink-0">
                <CalendarIcon className="h-5 w-5 text-blue-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">Payout Information</h3>
                <div className="mt-2 text-sm text-blue-700">
                  <ul className="list-disc list-inside space-y-1">
                    <li>Payouts are processed within 2-3 business days</li>
                    <li>Minimum payout amount is {formatCurrency(earningsData?.minimumPayout || 0)}</li>
                    <li>Bank transfers are free, mobile money may incur charges</li>
                    <li>You can request a payout once per day</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}






