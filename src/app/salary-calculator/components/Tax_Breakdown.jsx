// app/salary-calculator/components/TaxBreakdown.js

import React from "react";
import { Receipt, TrendingDown } from "lucide-react";
import { taxData } from "./taxData";

const Tax_Breakdown = ({ result, state }) => {
  const formatCurrency = (value) => {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  const taxItems = [
    {
      label: "Federal Tax",
      rate: taxData[state].federal,
      amount: result.federal,
      color: "red",
      icon: "🏛️",
    },
    {
      label: "State Tax",
      rate: taxData[state].state,
      amount: result.state,
      color: "orange",
      icon: "🏛️",
    },
    {
      label: "FICA (Social Security + Medicare)",
      rate: taxData[state].fica,
      amount: result.fica,
      color: "yellow",
      icon: "🏥",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="flex items-center mb-6">
        <Receipt className="w-6 h-6 text-blue-600 mr-2" />
        <h3 className="text-2xl font-bold text-gray-900">Tax Breakdown</h3>
      </div>

      {/* Gross Salary */}
      <div className="flex justify-between items-center py-4 border-b-2 border-gray-200">
        <div className="flex items-center">
          <span className="text-2xl mr-2">💰</span>
          <span className="text-gray-700 font-medium">Gross Salary</span>
        </div>
        <span className="text-xl font-bold text-gray-900">
          ${formatCurrency(result.gross)}
        </span>
      </div>

      {/* Tax Items */}
      <div className="space-y-3 my-6">
        {taxItems.map((item, index) => (
          <div key={index} className="group">
            <div className="flex justify-between items-center py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors">
              <div className="flex items-center flex-1">
                <span className="text-xl mr-2">{item.icon}</span>
                <div>
                  <p className="text-gray-700 font-medium">{item.label}</p>
                  <p className="text-xs text-gray-500">
                    {item.rate}% of gross salary
                  </p>
                </div>
              </div>
              <span className={`text-lg font-semibold text-${item.color}-600`}>
                -${formatCurrency(item.amount)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Total Tax */}
      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <TrendingDown className="w-5 h-5 text-red-600 mr-2" />
            <span className="font-bold text-gray-900 text-lg">
              Total Tax Deducted
            </span>
          </div>
          <span className="text-2xl font-bold text-red-600">
            -${formatCurrency(result.total)}
          </span>
        </div>
        <p className="text-xs text-red-700 mt-2">
          {((result.total / result.gross) * 100).toFixed(1)}% of your gross
          salary goes to taxes
        </p>
      </div>

      {/* Net Take-Home */}
      <div className="bg-green-100 border-2 border-green-300 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-2xl mr-2">✅</span>
            <span className="font-bold text-gray-900 text-lg">
              Your Take-Home Pay
            </span>
          </div>
          <span className="text-2xl font-bold text-green-700">
            ${formatCurrency(result.takeHome)}
          </span>
        </div>
        <p className="text-xs text-green-800 mt-2">
          This is what actually hits your bank account
        </p>
      </div>

      {/* Info Box */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">ℹ️ Note:</span> This calculation
          doesn't include deductions like 401(k), health insurance, or HSA
          contributions. Your actual paycheck may be lower.
        </p>
      </div>
    </div>
  );
};

export default Tax_Breakdown;
