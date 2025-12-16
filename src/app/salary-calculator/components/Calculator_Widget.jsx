"use client";

import React, { useState } from "react";
import { calculateTakeHome } from "./taxData";
import Calculator_Form from "./Calculator_Form";
import Results_Display from "./Results_Display";
import Tax_Breakdown from "./Tax_Breakdown";
import Visual_Chart from "./Visual_Chart";
import State_Comparison from "./State_Comparison";

export default function CalculatorWidget() {
  // State management
  const [salary, setSalary] = useState("75000");
  const [state, setState] = useState("california");

  // Calculate results
  const result = calculateTakeHome(salary, state);

  return (
    <>
      {/* Calculator Form */}
      <div className="mb-8">
        <Calculator_Form
          salary={salary}
          setSalary={setSalary}
          state={state}
          setState={setState}
        />
      </div>

      {/* Results Display */}
      <div className="mb-8">
        <Results_Display result={result} />
      </div>

      {/* Ad Unit - After Results */}
      <div className="bg-gray-200 text-center py-4 text-gray-500 text-sm rounded-lg mb-8 shadow-sm">
        📢 Ad Space 728x90 - After Results
      </div>

      {/* Tax Breakdown */}
      <div className="mb-8">
        <Tax_Breakdown result={result} state={state} />
      </div>

      {/* Visual Chart */}
      <div className="mb-8">
        <Visual_Chart result={result} />
      </div>

      {/* State Comparison */}
      <div className="mb-8">
        <State_Comparison salary={salary} currentState={state} />
      </div>
    </>
  );
}
