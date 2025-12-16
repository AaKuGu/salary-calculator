// app/salary-calculator/components/VisualChart.js

import React from "react";
import { BarChart3 } from "lucide-react";

const Visual_Chart = ({ result }) => {
  const chartData = [
    {
      label: "Take-Home Pay",
      amount: result.takeHome,
      percentage: (result.takeHome / result.gross) * 100,
      color: "bg-green-500",
      textColor: "text-green-700",
      bgColor: "bg-green-50",
    },
    {
      label: "Federal Tax",
      amount: result.federal,
      percentage: (result.federal / result.gross) * 100,
      color: "bg-red-500",
      textColor: "text-red-700",
      bgColor: "bg-red-50",
    },
    {
      label: "State Tax",
      amount: result.state,
      percentage: (result.state / result.gross) * 100,
      color: "bg-orange-500",
      textColor: "text-orange-700",
      bgColor: "bg-orange-50",
    },
    {
      label: "FICA Tax",
      amount: result.fica,
      percentage: (result.fica / result.gross) * 100,
      color: "bg-yellow-500",
      textColor: "text-yellow-700",
      bgColor: "bg-yellow-50",
    },
  ];

  const formatCurrency = (value) => {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="flex items-center mb-6">
        <BarChart3 className="w-6 h-6 text-purple-600 mr-2" />
        <h3 className="text-2xl font-bold text-gray-900">
          Where Your Money Goes
        </h3>
      </div>

      <p className="text-gray-600 mb-6">
        Visual breakdown of your ${formatCurrency(result.gross)} salary
      </p>

      {/* Bar Charts */}
      <div className="space-y-5">
        {chartData.map((item, index) => (
          <div
            key={index}
            className={`${item.bgColor} rounded-lg p-4 transition-all hover:shadow-md`}
          >
            {/* Label and Amount */}
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-gray-900">{item.label}</span>
              <div className="text-right">
                <span className={`font-bold ${item.textColor} text-lg`}>
                  {item.percentage.toFixed(1)}%
                </span>
                <p className="text-xs text-gray-600">
                  ${formatCurrency(item.amount)}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden shadow-inner">
              <div
                className={`${item.color} h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-3`}
                style={{ width: `${item.percentage}%` }}
              >
                {item.percentage > 15 && (
                  <span className="text-white text-xs font-semibold">
                    {item.percentage.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
          <p className="text-xs text-gray-600 mb-1">You Keep</p>
          <p className="text-2xl font-bold text-green-600">
            {((result.takeHome / result.gross) * 100).toFixed(1)}%
          </p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-4 border border-red-200">
          <p className="text-xs text-gray-600 mb-1">Goes to Taxes</p>
          <p className="text-2xl font-bold text-red-600">
            {((result.total / result.gross) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Insight Box */}
      <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-900">
          <span className="font-semibold">💡 Insight:</span> For every $100 you
          earn, you take home $
          {((result.takeHome / result.gross) * 100).toFixed(0)} and pay $
          {((result.total / result.gross) * 100).toFixed(0)} in taxes.
        </p>
      </div>
    </div>
  );
};

export default Visual_Chart;
