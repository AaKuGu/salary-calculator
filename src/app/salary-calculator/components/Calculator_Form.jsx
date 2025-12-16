import React from "react";
import { taxData } from "./taxData";

const Calculator_Form = ({ salary, setSalary, state, setState }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 text-black">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Calculate Your Take-Home Pay
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Salary Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Annual Salary
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg font-medium">
              $
            </span>
            <input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg text-lg focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="75000"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Enter your gross annual salary
          </p>
        </div>

        {/* State Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Select State
          </label>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-lg focus:border-blue-500 focus:outline-none transition-colors appearance-none bg-white cursor-pointer"
          >
            {Object.entries(taxData).map(([key, data]) => (
              <option key={key} value={key}>
                {data.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Choose your work location
          </p>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">💡 Tip:</span> Try different states to
          see how location affects your take-home pay!
        </p>
      </div>
    </div>
  );
};

export default Calculator_Form;
