"use client";

import React from "react";

const Button = () => {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
    >
      Calculate Another Scenario
    </button>
  );
};

export default Button;
