// ============================================
// FILE: app/components/Navbar.js
// ============================================
// Sticky navbar with dropdown menu
// Mobile responsive with hamburger menu

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calculator, Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              US Salary<span className="text-blue-600">Calc</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Calculators Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                <span>Calculators</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                  className="absolute top-full left-0 mt-0 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
                >
                  <Link
                    href="/salary-calculator"
                    className="block px-4 py-3 hover:bg-blue-50 transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">💰</span>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                          Salary Calculator
                        </p>
                        <p className="text-xs text-gray-500">
                          Calculate take-home pay
                        </p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    href="/hourly-to-salary"
                    className="block px-4 py-3 hover:bg-blue-50 transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">⏰</span>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                          Hourly to Salary
                        </p>
                        <p className="text-xs text-gray-500">
                          Convert hourly to annual
                        </p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    href="/cost-of-living"
                    className="block px-4 py-3 hover:bg-blue-50 transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🏠</span>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                          Cost of Living
                        </p>
                        <p className="text-xs text-gray-500">
                          Compare city expenses
                        </p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    href="/401k-calculator"
                    className="block px-4 py-3 hover:bg-blue-50 transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🎯</span>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                          401(k) Calculator
                        </p>
                        <p className="text-xs text-gray-500">
                          Plan retirement savings
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Blog
            </Link>

            <Link
              href="/about"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Contact
            </Link>

            {/* CTA Button */}
            <Link
              href="/salary-calculator"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
            >
              Calculate Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="space-y-3">
              {/* Mobile Calculators Section */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase px-4">
                  Calculators
                </p>
                <Link
                  href="/salary-calculator"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  💰 Salary Calculator
                </Link>
                <Link
                  href="/hourly-to-salary"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  ⏰ Hourly to Salary
                </Link>
                <Link
                  href="/cost-of-living"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  🏠 Cost of Living
                </Link>
                <Link
                  href="/401k-calculator"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  🎯 401(k) Calculator
                </Link>
              </div>

              {/* Mobile Other Links */}
              <div className="border-t border-gray-100 pt-3 space-y-2">
                <Link
                  href="/blog"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  Blog
                </Link>
                <Link
                  href="/about"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  Contact
                </Link>
              </div>

              {/* Mobile CTA */}
              <div className="px-4 pt-3">
                <Link
                  href="/salary-calculator"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-lg font-semibold text-center hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md"
                >
                  Calculate Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ============================================
// HOW TO USE THIS NAVBAR
// ============================================

/*
STEP 1: Add to your root layout
-----------------------------------
File: app/layout.js

import Navbar from "./components/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}


STEP 2: Remove the sticky ad from calculator page
---------------------------------------------------
File: app/salary-calculator/page.js

Delete or comment out this section:
<div className="bg-gray-200 text-center py-4 text-gray-500 text-sm sticky top-0 z-50 shadow-sm">
  📢 Ad Space 728x90 - Top Banner (Sticky)
</div>

(Because navbar is now sticky at top)


STEP 3: Optional - Add ad below navbar instead
------------------------------------------------
You can add a horizontal ad right below the navbar in layout.js:

<Navbar />
<div className="bg-gray-200 text-center py-3 text-gray-500 text-sm">
  📢 Ad Space 728x90 - Top Banner
</div>
{children}
*/
