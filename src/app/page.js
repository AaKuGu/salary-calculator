import React from "react";
import { Calculator, Shield, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "FinSalary - Free US Salary Calculator | Calculate Your Take Home Pay",
  description:
    "Free salary calculator for all 50 US states. Calculate your take-home pay after federal, state, and FICA taxes. Instant results in under 10 seconds.",
  keywords:
    "salary calculator, take home pay, tax calculator, paycheck calculator, US salary",
};

export default function Homepage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Calculate Your{" "}
          <span className="text-green-600">Take Home Salary</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Free salary calculator for all 50 US states. Get instant results on
          your take-home pay after federal, state, and FICA taxes.
        </p>
        <Link
          href="/salary-calculator"
          className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Start Calculating <ArrowRight size={20} />
        </Link>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-green-600 mb-2">51</div>
            <div className="text-gray-600">States Covered</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
            <div className="text-gray-600">Free Forever</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-green-600 mb-2">
              &lt;10s
            </div>
            <div className="text-gray-600">Instant Results</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Why Choose FinSalary?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
              <Zap className="text-green-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Lightning Fast
            </h3>
            <p className="text-gray-600">
              Get instant results in under 10 seconds. No registration, no
              waiting, no hassle.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
              <Calculator className="text-green-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Accurate Calculations
            </h3>
            <p className="text-gray-600">
              Up-to-date tax rates for all 50 states plus DC. Federal, state,
              and FICA taxes included.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
              <Shield className="text-green-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">100% Free</h3>
            <p className="text-gray-600">
              No hidden fees, no credit card required. Professional-grade
              calculator, completely free.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Calculate Your Take Home Pay?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of Americans making smarter financial decisions
          </p>
          <Link
            href="/salary-calculator"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get Started Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
