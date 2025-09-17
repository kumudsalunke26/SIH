// src/pages/RecentApplication.jsx
import React from "react";

const RecentApplications = () => {
  return (
    <div className="p-6">
      {/* Applicant Info */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-bold">Kavita Sharma</h2>
        <p className="text-gray-600">Application ID: LN-2024-007</p>
        <div className="mt-3 flex gap-3">
          <span className="px-3 py-1 text-sm bg-yellow-200 text-yellow-800 rounded-lg font-medium">
            MODERATE RISK
          </span>
          <span className="px-3 py-1 text-sm bg-green-200 text-green-800 rounded-lg font-medium">
            ELIGIBLE
          </span>
        </div>
      </div>

      {/* AI/ML Assessment */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">
          AI/ML Assessment Process
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Demographics */}
          <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
            <h4 className="font-semibold flex items-center gap-2 text-blue-600">
              <span>👤</span> Demographics
            </h4>
            <p className="mt-2 text-sm">Age: 34</p>
            <p className="text-sm">Location: Madhya Pradesh</p>
            <div className="mt-3">
              <p className="text-sm">Score: <span className="text-green-600 font-bold">85/100</span></p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
              </div>
            </div>
          </div>

          {/* Financial Info */}
          <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
            <h4 className="font-semibold flex items-center gap-2 text-blue-600">
              <span>💲</span> Financial Info
            </h4>
            <p className="mt-2 text-sm">Income: ₹140,000</p>
            <p className="text-sm">Business: Organic Farming</p>
            <div className="mt-3">
              <p className="text-sm">Score: <span className="text-yellow-600 font-bold">78/100</span></p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "78%" }}></div>
              </div>
            </div>
          </div>

          {/* Property Info */}
          <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
            <h4 className="font-semibold flex items-center gap-2 text-blue-600">
              <span>🏠</span> Property Info
            </h4>
            <p className="mt-2 text-sm">Type: Agricultural Land</p>
            <p className="text-sm">Value: ₹380,000</p>
            <div className="mt-3">
              <p className="text-sm">Score: <span className="text-green-600 font-bold">82/100</span></p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "82%" }}></div>
              </div>
            </div>
          </div>

          {/* Credit History */}
          <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
            <h4 className="font-semibold flex items-center gap-2 text-blue-600">
              <span>📑</span> Credit History
            </h4>
            <p className="mt-2 text-sm">Previous Loan: Yes</p>
            <p className="text-sm">Repayment: <span className="text-blue-600 font-medium">Good</span></p>
            <div className="mt-3">
              <p className="text-sm">Score: <span className="text-orange-600 font-bold">75/100</span></p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: "75%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Overall Score & Risk Analysis */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Overall Assessment Score */}
          <div>
            <h4 className="font-semibold mb-2">Overall Assessment Score</h4>
            <p className="text-3xl font-bold text-green-600">80/100</p>
            <p className="text-green-700 bg-green-100 px-3 py-1 rounded-lg inline-block mt-2">
              Excellent Score
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: "80%" }}
              ></div>
            </div>
          </div>

          {/* Risk Analysis */}
          <div>
            <h4 className="font-semibold mb-2">Risk Analysis</h4>
            <div className="flex justify-between items-center py-1">
              <span>Default Risk</span>
              <span className="px-2 py-1 bg-yellow-200 text-yellow-800 rounded-md text-sm">
                Moderate
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span>Repayment Capacity</span>
              <span className="px-2 py-1 bg-green-200 text-green-800 rounded-md text-sm">
                Strong
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span>Collateral Value</span>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-sm">
                Adequate
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span>Market Conditions</span>
              <span className="px-2 py-1 bg-teal-100 text-teal-700 rounded-md text-sm">
                Favorable
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Approval Section */}
      <div className="bg-green-50 border border-green-300 rounded-lg p-6 text-center">
        <h4 className="text-green-700 font-semibold text-lg flex items-center justify-center gap-2">
          ✅ Loan Approved
        </h4>
        <p className="text-gray-700 mt-2">Sanctioned Amount</p>
        <p className="text-3xl font-bold text-green-600">₹48,000</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4 text-gray-700">
          <div>
            <p className="font-medium">Interest Rate</p>
            <p>8.5% p.a.</p>
          </div>
          <div>
            <p className="font-medium">Tenure</p>
            <p>5 years</p>
          </div>
          <div>
            <p className="font-medium">Processing Time</p>
            <p>2.3 minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentApplications;
    
