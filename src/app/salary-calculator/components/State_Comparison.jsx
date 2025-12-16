// app/salary-calculator/components/StateComparison.js

"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, MapPin, Award } from "lucide-react";
import { taxData, calculateTakeHome } from "./taxData";

const State_Comparison = ({ salary, currentState }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Top states to compare (no tax states + current state if not in list)
  const comparisonStates = [
    "texas",
    "florida",
    "washington",
    "california",
    "newyork",
  ];

  // Ensure current state is in the list
  if (!comparisonStates.includes(currentState)) {
    comparisonStates.push(currentState);
  }

  const formatCurrency = (value) => {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  // Calculate results for all comparison states
  const comparisonResults = comparisonStates.map((stateKey) => {
    const result = calculateTakeHome(salary, stateKey);
    return {
      stateKey,
      name: taxData[stateKey].name,
      stateTax: taxData[stateKey].state,
      totalTax: result.total,
      takeHome: result.takeHome,
      isCurrentState: stateKey === currentState,
    };
  });

  // Sort by take-home (highest first)
  comparisonResults.sort((a, b) => b.takeHome - a.takeHome);

  // Find best and worst
  const bestState = comparisonResults[0];
  const worstState = comparisonResults[comparisonResults.length - 1];
  const savings = bestState.takeHome - worstState.takeHome;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      {/* Header with Toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full group"
      >
        <div className="flex items-center">
          <MapPin className="w-6 h-6 text-indigo-600 mr-2" />
          <h3 className="text-2xl font-bold text-gray-900">
            Compare Across States
          </h3>
        </div>
        <div className="flex items-center">
          {!isExpanded && (
            <span className="text-sm text-gray-500 mr-3 hidden md:block">
              Click to compare
            </span>
          )}
          {isExpanded ? (
            <ChevronUp className="w-6 h-6 text-gray-500 group-hover:text-gray-700 transition-colors" />
          ) : (
            <ChevronDown className="w-6 h-6 text-gray-500 group-hover:text-gray-700 transition-colors" />
          )}
        </div>
      </button>

      {/* Preview Stats (when collapsed) */}
      {!isExpanded && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center mb-1">
              <Award className="w-4 h-4 text-green-600 mr-1" />
              <p className="text-xs text-gray-600">Best State</p>
            </div>
            <p className="text-lg font-bold text-green-700">{bestState.name}</p>
            <p className="text-xs text-gray-600">
              ${formatCurrency(bestState.takeHome)}
            </p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <p className="text-xs text-gray-600 mb-1">Potential Savings</p>
            <p className="text-lg font-bold text-orange-700">
              ${formatCurrency(savings)}
            </p>
            <p className="text-xs text-gray-600">per year</p>
          </div>
        </div>
      )}

      {/* Expanded Comparison Table */}
      {isExpanded && (
        <div className="mt-6 space-y-6">
          {/* Key Insight */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-200">
            <p className="text-sm text-indigo-900">
              <span className="font-semibold">🎯 Key Finding:</span> Moving from{" "}
              {worstState.name} to {bestState.name} could save you{" "}
              <span className="font-bold">${formatCurrency(savings)}/year</span>{" "}
              ({formatCurrency(savings / 12)}/month)
            </p>
          </div>

          {/* Comparison Table - Desktop */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">
                    Rank
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">
                    State
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">
                    State Tax
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">
                    Total Tax
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">
                    Take-Home
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">
                    vs Best
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonResults.map((state, index) => (
                  <tr
                    key={state.stateKey}
                    className={`border-b border-gray-100 transition-colors ${
                      state.isCurrentState
                        ? "bg-blue-50 hover:bg-blue-100"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <td className="py-3 px-4">
                      {index === 0 ? (
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-yellow-400 text-yellow-900 rounded-full text-xs font-bold">
                          1
                        </span>
                      ) : (
                        <span className="text-gray-600 font-medium">
                          #{index + 1}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <span className="font-medium text-gray-900">
                          {state.name}
                        </span>
                        {state.isCurrentState && (
                          <span className="ml-2 text-xs bg-blue-500 text-white px-2 py-1 rounded-full">
                            You
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`font-medium ${
                          state.stateTax === 0
                            ? "text-green-600"
                            : "text-gray-700"
                        }`}
                      >
                        {state.stateTax}%
                      </span>
                      {state.stateTax === 0 && (
                        <span className="ml-1 text-xs text-green-600">✓</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right text-red-600 font-medium">
                      ${formatCurrency(state.totalTax)}
                    </td>
                    <td className="py-3 px-4 text-right text-green-600 font-bold">
                      ${formatCurrency(state.takeHome)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {index === 0 ? (
                        <span className="text-green-600 font-semibold">
                          Best
                        </span>
                      ) : (
                        <span className="text-red-600 font-medium">
                          -$
                          {formatCurrency(bestState.takeHome - state.takeHome)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Comparison Cards - Mobile */}
          <div className="md:hidden space-y-3">
            {comparisonResults.map((state, index) => (
              <div
                key={state.stateKey}
                className={`rounded-lg p-4 border-2 ${
                  state.isCurrentState
                    ? "bg-blue-50 border-blue-300"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    {index === 0 && <span className="mr-2 text-xl">🏆</span>}
                    <span className="font-bold text-gray-900">
                      {state.name}
                    </span>
                    {state.isCurrentState && (
                      <span className="ml-2 text-xs bg-blue-500 text-white px-2 py-1 rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-gray-500">#{index + 1}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">State Tax:</span>
                    <span className="font-medium">{state.stateTax}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Tax:</span>
                    <span className="font-medium text-red-600">
                      ${formatCurrency(state.totalTax)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-900 font-semibold">
                      Take-Home:
                    </span>
                    <span className="font-bold text-green-600">
                      ${formatCurrency(state.takeHome)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Insight */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-900">
              <span className="font-semibold">💰 Pro Tip:</span> States with 0%
              income tax (like Texas, Florida, Washington) can save you
              thousands annually compared to high-tax states.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default State_Comparison;
