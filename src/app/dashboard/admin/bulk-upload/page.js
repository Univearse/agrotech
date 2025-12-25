'use client';

import { useState } from 'react';

export default function AdminBulkUploadPage() {
  const [uploadStep, setUploadStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [validationResults, setValidationResults] = useState(null);

  // tomiwa: Sample validation results
  const sampleValidationResults = {
    totalRows: 150,
    validRows: 142,
    errorRows: 8,
    warnings: 12,
    errors: [
      { row: 5, field: 'price', message: 'Price seems unusually high (₦85,000 for tomatoes)', type: 'warning' },
      { row: 12, field: 'gps_coordinates', message: 'Invalid GPS format', type: 'error' },
      { row: 23, field: 'product_name', message: 'Product not found in database', type: 'error' },
      { row: 34, field: 'market_name', message: 'Market not registered', type: 'warning' },
      { row: 45, field: 'price', message: 'Missing price value', type: 'error' }
    ]
  };

  // johnson: Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setUploadStep(2);
      // Simulate validation process
      setTimeout(() => {
        setValidationResults(sampleValidationResults);
        setUploadStep(3);
      }, 2000);
    }
  };

  // tomiwa: Reset upload process
  const resetUpload = () => {
    setUploadStep(1);
    setUploadedFile(null);
    setValidationResults(null);
  };

  return (
    <div>
      {/* tomiwa: Upload progress steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="p-6">
          <div className="flex items-center justify-between">
            {[
              { step: 1, title: 'Upload File', icon: '📁' },
              { step: 2, title: 'Validate Data', icon: '🔍' },
              { step: 3, title: 'Review & Fix', icon: '✏️' },
              { step: 4, title: 'Publish', icon: '🚀' }
            ].map((item, index) => (
              <div key={item.step} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium ${
                  uploadStep >= item.step 
                    ? 'bg-emerald-600 text-white' 
                    : uploadStep === item.step 
                      ? 'bg-emerald-100 text-emerald-600 border-2 border-emerald-600'
                      : 'bg-gray-100 text-gray-400'
                }`}>
                  {uploadStep > item.step ? '✓' : item.step}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    uploadStep >= item.step ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {item.title}
                  </p>
                </div>
                {index < 3 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    uploadStep > item.step ? 'bg-emerald-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* tomiwa: Step 1 - File Upload */}
      {uploadStep === 1 && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Upload Data File</h3>
              <p className="text-sm text-gray-600 mt-1">
                Supported formats: CSV, Excel (.xlsx, .xls). Maximum file size: 10MB
              </p>
            </div>
            <div className="p-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">Drop your file here or click to browse</h4>
                  <p className="text-gray-600">CSV, Excel files up to 10MB</p>
                </label>
              </div>
            </div>
          </div>

          {/* johnson: Sample template download */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Download Template</h3>
              <p className="text-sm text-gray-600 mt-1">
                Use our template to ensure your data is formatted correctly
              </p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button className="flex items-center justify-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">CSV Template</p>
                    <p className="text-sm text-gray-600">Standard format</p>
                  </div>
                </button>
                
                <button className="flex items-center justify-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Excel Template</p>
                    <p className="text-sm text-gray-600">With validation rules</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* tomiwa: Required fields info */}
          <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
            <h4 className="font-medium text-blue-900 mb-3">Required Fields</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-blue-800">
              <div>• Product Name</div>
              <div>• Market Name</div>
              <div>• Price (₦)</div>
              <div>• Unit/Measurement</div>
              <div>• Date Collected</div>
              <div>• GPS Coordinates</div>
              <div>• Agent Name</div>
              <div>• State/Location</div>
              <div>• Quality Grade (Optional)</div>
            </div>
          </div>
        </div>
      )}

      {/* tomiwa: Step 2 - Validation in progress */}
      {uploadStep === 2 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Validating Data...</h3>
            <p className="text-gray-600">
              Checking {uploadedFile?.name} for errors and inconsistencies
            </p>
            <div className="mt-6 bg-gray-100 rounded-lg p-4">
              <div className="text-sm text-gray-600 space-y-1">
                <p>✓ File format validation</p>
                <p>✓ Required fields check</p>
                <p>⏳ Data quality analysis</p>
                <p>⏳ Price outlier detection</p>
                <p>⏳ GPS coordinate validation</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* tomiwa: Step 3 - Validation Results */}
      {uploadStep === 3 && validationResults && (
        <div className="space-y-6">
          {/* johnson: Validation summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{validationResults.totalRows}</p>
                  <p className="text-sm text-gray-600">Total Rows</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{validationResults.validRows}</p>
                  <p className="text-sm text-gray-600">Valid Rows</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{validationResults.warnings}</p>
                  <p className="text-sm text-gray-600">Warnings</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{validationResults.errorRows}</p>
                  <p className="text-sm text-gray-600">Errors</p>
                </div>
              </div>
            </div>
          </div>

          {/* tomiwa: Issues list */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Issues Found</h3>
                <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                  Download Error Report
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {validationResults.errors.map((error, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${
                    error.type === 'error' 
                      ? 'bg-red-50 border-red-200' 
                      : 'bg-yellow-50 border-yellow-200'
                  }`}>
                    <div className="flex items-start">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 ${
                        error.type === 'error' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}>
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {error.type === 'error' ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                          )}
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${
                          error.type === 'error' ? 'text-red-800' : 'text-yellow-800'
                        }`}>
                          Row {error.row}: {error.field}
                        </p>
                        <p className={`text-sm ${
                          error.type === 'error' ? 'text-red-700' : 'text-yellow-700'
                        }`}>
                          {error.message}
                        </p>
                      </div>
                      <button className={`text-sm font-medium ${
                        error.type === 'error' ? 'text-red-600 hover:text-red-800' : 'text-yellow-600 hover:text-yellow-800'
                      }`}>
                        Fix
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* tomiwa: Action buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={resetUpload}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Upload Different File
            </button>
            <button className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-3 px-6 rounded-lg font-medium transition-colors">
              Fix Issues & Retry
            </button>
            <button 
              onClick={() => setUploadStep(4)}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Proceed with Valid Data
            </button>
          </div>
        </div>
      )}

      {/* tomiwa: Step 4 - Publish */}
      {uploadStep === 4 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Publish</h3>
            <p className="text-gray-600 mb-6">
              {validationResults?.validRows} valid records will be added to the system
            </p>
            
            <div className="space-y-4">
              <button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-8 rounded-lg font-medium transition-colors">
                Publish Data to System
              </button>
              <div className="text-sm text-gray-500">
                <p>This action will:</p>
                <ul className="mt-2 space-y-1">
                  <li>• Add {validationResults?.validRows} new price records</li>
                  <li>• Update market data analytics</li>
                  <li>• Notify relevant agents</li>
                  <li>• Generate audit logs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
