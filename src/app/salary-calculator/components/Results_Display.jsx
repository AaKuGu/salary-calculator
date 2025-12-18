// // app/salary-calculator/components/ResultsDisplay.js

// "use client";

// import React, { useState } from "react";
// import { DollarSign } from "lucide-react";

// const Results_Display = ({ result }) => {
//   const [activeTab, setActiveTab] = useState("annual");

//   const tabs = [
//     { key: "annual", label: "Annual", suffix: "year" },
//     { key: "monthly", label: "Monthly", suffix: "month" },
//     { key: "biweekly", label: "Bi-Weekly", suffix: "paycheck" },
//     { key: "weekly", label: "Weekly", suffix: "week" },
//   ];

//   const formatCurrency = (value) => {
//     // Safety check to prevent errors
//     if (!value || isNaN(value)) return "0";

//     return value.toLocaleString("en-US", {
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     });
//   };

//   // Safety checks for result object
//   if (!result) {
//     return (
//       <div className="bg-gray-100 rounded-xl shadow-lg p-6 md:p-8 text-center">
//         <p className="text-gray-500">Enter salary to see results</p>
//       </div>
//     );
//   }

//   const { takeHome = 0, monthly = 0, gross = 0 } = result;

//   return (
//     <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 md:p-8 border-2 border-green-200">
//       {/* Main Result */}
//       <div className="text-center mb-6">
//         <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-3">
//           <DollarSign className="w-8 h-8 text-white" />
//         </div>

//         <p className="text-gray-600 text-sm font-medium mb-2">
//           Your Annual Take-Home Pay
//         </p>

//         <p className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
//           ${formatCurrency(takeHome)}
//         </p>

//         <p className="text-gray-500 text-sm">
//           That's{" "}
//           <span className="font-semibold text-gray-700">
//             ${formatCurrency(monthly)}
//           </span>{" "}
//           per month
//         </p>
//       </div>

//       {/* Tabs */}
//       <div className="flex flex-wrap gap-2 justify-center mb-6">
//         {tabs.map((tab) => (
//           <button
//             key={tab.key}
//             onClick={() => setActiveTab(tab.key)}
//             className={`px-4 py-2 rounded-lg font-medium text-sm md:text-base transition-all duration-200 ${
//               activeTab === tab.key
//                 ? "bg-green-600 text-white shadow-md scale-105"
//                 : "bg-white text-gray-600 hover:bg-gray-100 hover:shadow-sm"
//             }`}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Active Tab Display */}
//       <div className="bg-white rounded-lg p-6 text-center shadow-inner">
//         <p className="text-gray-500 text-sm font-medium mb-2 capitalize">
//           {activeTab === "annual"
//             ? "Yearly"
//             : `Per ${tabs.find((t) => t.key === activeTab)?.suffix}`}
//         </p>
//         <p className="text-3xl md:text-4xl font-bold text-gray-900">
//           {/* at this place, for yearly, it shows 0 $ */}
//           {formatCurrency(result[activeTab] || 0)}
//         </p>

//         {/* Percentage of Gross */}
//         <div className="mt-4 pt-4 border-t border-gray-200">
//           <p className="text-xs text-gray-500">
//             You keep{" "}
//             <span className="font-semibold text-green-600">
//               {gross > 0 ? ((takeHome / gross) * 100).toFixed(1) : "0"}%
//             </span>{" "}
//             of your gross salary
//           </p>
//         </div>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-2 gap-3 mt-6">
//         <div className="bg-white/60 rounded-lg p-3 text-center">
//           <p className="text-xs text-gray-600 mb-1">Daily Pay</p>
//           <p className="text-lg font-bold text-gray-900">
//             ${formatCurrency(takeHome / 365)}
//           </p>
//         </div>
//         <div className="bg-white/60 rounded-lg p-3 text-center">
//           <p className="text-xs text-gray-600 mb-1">Hourly (40h/week)</p>
//           <p className="text-lg font-bold text-gray-900">
//             ${formatCurrency(takeHome / 2080)}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Results_Display;

"use client";

import React, { useState } from "react";
import { DollarSign } from "lucide-react";

const Results_Display = ({ result }) => {
  const [activeTab, setActiveTab] = useState("annual");

  const tabs = [
    { key: "annual", label: "Annual", suffix: "year" },
    { key: "monthly", label: "Monthly", suffix: "month" },
    { key: "biweekly", label: "Bi-Weekly", suffix: "paycheck" },
    { key: "weekly", label: "Weekly", suffix: "week" },
  ];

  const formatCurrency = (value) => {
    if (!value || isNaN(value)) return "0";
    return value.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  if (!result) {
    return (
      <div className="bg-gray-100 rounded-xl shadow-lg p-6 md:p-8 text-center">
        <p className="text-gray-500">Enter salary to see results</p>
      </div>
    );
  }

  const { takeHome = 0, monthly = 0, gross = 0 } = result;

  // Calculate all periods from takeHome (annual)
  const getValueForTab = (tabKey) => {
    switch (tabKey) {
      case "annual":
        return takeHome; // This is already annual
      case "monthly":
        return takeHome / 12;
      case "biweekly":
        return takeHome / 26;
      case "weekly":
        return takeHome / 52;
      default:
        return 0;
    }
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 md:p-8 border-2 border-green-200">
      {/* Main Result */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-3">
          <DollarSign className="w-8 h-8 text-white" />
        </div>

        <p className="text-gray-600 text-sm font-medium mb-2">
          Your Annual Take-Home Pay
        </p>

        <p className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
          ${formatCurrency(takeHome)}
        </p>

        <p className="text-gray-500 text-sm">
          That's{" "}
          <span className="font-semibold text-gray-700">
            ${formatCurrency(takeHome / 12)}
          </span>{" "}
          per month
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg font-medium text-sm md:text-base transition-all duration-200 ${
              activeTab === tab.key
                ? "bg-green-600 text-white shadow-md scale-105"
                : "bg-white text-gray-600 hover:bg-gray-100 hover:shadow-sm"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Tab Display */}
      <div className="bg-white rounded-lg p-6 text-center shadow-inner">
        <p className="text-gray-500 text-sm font-medium mb-2 capitalize">
          {activeTab === "annual"
            ? "Yearly"
            : `Per ${tabs.find((t) => t.key === activeTab)?.suffix}`}
        </p>
        <p className="text-3xl md:text-4xl font-bold text-gray-900">
          ${formatCurrency(getValueForTab(activeTab))}
        </p>

        {/* Percentage of Gross */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            You keep{" "}
            <span className="font-semibold text-green-600">
              {gross > 0 ? ((takeHome / gross) * 100).toFixed(1) : "0"}%
            </span>{" "}
            of your gross salary
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="bg-white/60 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-600 mb-1">Daily Pay</p>
          <p className="text-lg font-bold text-gray-900">
            ${formatCurrency(takeHome / 365)}
          </p>
        </div>
        <div className="bg-white/60 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-600 mb-1">Hourly (40h/week)</p>
          <p className="text-lg font-bold text-gray-900">
            ${formatCurrency(takeHome / 2080)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results_Display;
