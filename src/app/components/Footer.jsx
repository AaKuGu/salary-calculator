// app/components/Footer.js

import React from "react";
import Link from "next/link";
import { Calculator, Mail, FileText, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center mb-4">
              <Calculator className="w-6 h-6 text-blue-400 mr-2" />
              <h4 className="font-bold text-lg">US Salary Calculator</h4>
            </div>
            <p className="text-gray-400 text-sm">
              Free salary and tax calculators for all 50 US states. Make
              informed financial decisions with accurate take-home pay
              estimates.
            </p>
          </div>

          {/* Quick Links */}
          {/* <div>
            <h4 className="font-bold text-lg mb-4">Calculators</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/salary-calculator"
                  className="hover:text-white transition-colors"
                >
                  Salary Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/salary-calculator"
                  className="hover:text-white transition-colors"
                >
                  Tax Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/salary-calculator"
                  className="hover:text-white transition-colors"
                >
                  State Comparison
                </Link>
              </li>
              <li>
                <Link
                  href="/salary-calculator"
                  className="hover:text-white transition-colors"
                >
                  Take-Home Pay Calculator
                </Link>
              </li>
            </ul>
          </div> */}

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors flex items-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors flex items-center"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-white transition-colors flex items-center"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors flex items-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-lg mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/salary-calculator"
                  className="hover:text-white transition-colors"
                >
                  How to Use
                </Link>
              </li>
              <li>
                <Link
                  href="/salary-calculator"
                  className="hover:text-white transition-colors"
                >
                  Tax Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/salary-calculator"
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hello@ussalarycalculator.com"
                  className="hover:text-white transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} US Salary Calculator. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
          <p className="text-gray-500 text-xs text-center mt-4">
            Disclaimer: Our calculators provide estimates based on standard tax
            rates. Actual take-home pay may vary. Consult a tax professional for
            personalized advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
