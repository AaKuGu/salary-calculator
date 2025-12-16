import React from "react";
import { Calculator, TrendingUp, DollarSign } from "lucide-react";
import Calculator_Widget from "./components/Calculator_Widget";
import Why_This_Matters from "./components/Why_This_Matters/Why_This_Matters";
import FAQ from "./components/FAQ";

// SEO Metadata (only works in server components!)
export const metadata = {
  title:
    "US Salary Calculator 2025 - Calculate Take-Home Pay After Taxes | All 50 States",
  description:
    "Free salary calculator for all 50 US states. Calculate your exact take-home pay after federal and state taxes. Updated for 2025 tax brackets. Compare salaries across states instantly.",
  keywords:
    "salary calculator, take home pay calculator, salary after taxes, state tax calculator, federal tax calculator, income calculator, paycheck calculator",
  openGraph: {
    title: "US Salary Calculator 2025 - Free Take-Home Pay Calculator",
    description:
      "Calculate your exact take-home pay after taxes for all 50 US states. Free, accurate, and updated for 2025.",
    type: "website",
  },
};

export default function SalaryCalculatorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Ad Unit - Top Banner */}

      {/* Hero Section - SERVER RENDERED */}
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mb-4 shadow-lg">
            <Calculator className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4">
            US Salary Calculator 2025
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Calculate your{" "}
            <span className="text-green-600 font-semibold">
              exact take-home pay
            </span>{" "}
            after federal and state taxes. See what you'll actually earn in all
            50 states.
          </p>
        </div>

        {/* Feature Cards - SERVER RENDERED */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-3">
              <Calculator className="w-6 h-6 text-blue-500 mr-2" />
              <h3 className="font-bold text-gray-900 text-lg">100% Accurate</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Based on official 2025 IRS tax brackets and state rates
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-3">
              <TrendingUp className="w-6 h-6 text-green-500 mr-2" />
              <h3 className="font-bold text-gray-900 text-lg">All 50 States</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Compare salaries across every US state instantly
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-3">
              <DollarSign className="w-6 h-6 text-purple-500 mr-2" />
              <h3 className="font-bold text-gray-900 text-lg">Always Free</h3>
            </div>
            <p className="text-gray-600 text-sm">
              No signup, no credit card, no hidden fees
            </p>
          </div>
        </div>

        {/* CALCULATOR WIDGET - CLIENT COMPONENT */}
        <Calculator_Widget />

        {/* Ad Unit - Mid Content */}
        <div className="bg-gray-200 text-center py-6 text-gray-500 text-sm rounded-lg mb-8 shadow-sm">
          📢 Ad Space 336x280 - Rectangle (Mid Content)
        </div>

        {/* Why This Matters - SERVER RENDERED */}
        <div className="mb-8">
          <Why_This_Matters />
        </div>

        {/* Ad Unit - Before FAQ */}
        <div className="bg-gray-200 text-center py-6 text-gray-500 text-sm rounded-lg mb-8 shadow-sm">
          📢 Ad Space 300x250 - Before FAQ
        </div>

        {/* FAQ Section - SERVER RENDERED */}
        <div className="mb-8">
          <FAQ />
        </div>

        {/* Final CTA Section - SERVER RENDERED */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl shadow-2xl p-8 md:p-10 text-center text-white mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make Smarter Financial Decisions?
          </h2>
          <p className="text-xl mb-6 text-blue-100">
            Calculate your take-home pay for any salary or location. Knowledge
            is power.
          </p>
          <p className="text-sm text-blue-100">
            Scroll up to try different states and salary amounts
          </p>
        </div>

        {/* Ad Unit - Bottom Banner */}
        <div className="bg-gray-200 text-center py-4 text-gray-500 text-sm rounded-lg mb-8 shadow-sm">
          📢 Ad Space 728x90 - Bottom Banner
        </div>

        {/* Social Proof / Trust Signals - SERVER RENDERED */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-blue-600 mb-2">50+</p>
              <p className="text-gray-600 text-sm">States Covered</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-green-600 mb-2">2025</p>
              <p className="text-gray-600 text-sm">Tax Year Data</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-600 mb-2">100%</p>
              <p className="text-gray-600 text-sm">Free Forever</p>
            </div>
          </div>
        </div>

        {/* Related Calculators - SERVER RENDERED */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Related Calculators
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <a
              href="/hourly-to-salary"
              className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
            >
              <span className="text-2xl mr-3">💰</span>
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                  Hourly to Salary Calculator
                </p>
                <p className="text-xs text-gray-500">
                  Convert hourly wage to annual salary
                </p>
              </div>
            </a>
            <a
              href="/cost-of-living"
              className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
            >
              <span className="text-2xl mr-3">🏠</span>
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                  Cost of Living Calculator
                </p>
                <p className="text-xs text-gray-500">
                  Compare expenses by city
                </p>
              </div>
            </a>
            <a
              href="/budget-planner"
              className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
            >
              <span className="text-2xl mr-3">📊</span>
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                  Budget Planner
                </p>
                <p className="text-xs text-gray-500">
                  Plan your monthly expenses
                </p>
              </div>
            </a>
            <a
              href="/401k-calculator"
              className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
            >
              <span className="text-2xl mr-3">🎯</span>
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                  401(k) Calculator
                </p>
                <p className="text-xs text-gray-500">
                  Plan your retirement savings
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Footer - SERVER RENDERED */}
      {/* <footer className="bg-gray-900 text-white py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-6">
            <div>
              <h4 className="font-bold text-lg mb-3">US Salary Calculator</h4>
              <p className="text-gray-400 text-sm">
                Free salary and tax calculators for all 50 US states. Make
                informed financial decisions with accurate take-home pay
                estimates.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-3">Disclaimer</h4>
              <p className="text-gray-400 text-sm">
                This calculator provides estimates only. Actual take-home pay
                may vary. Consult a tax professional for personalized advice.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm">
            <p>
              © 2025 US Salary Calculator. All rights reserved. Last updated:
              December 2024
            </p>
          </div>
        </div>
      </footer> */}
    </div>
  );
}
