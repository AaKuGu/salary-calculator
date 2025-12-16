// app/salary-calculator/components/FAQ.js

"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How accurate is this salary calculator?",
      answer:
        "This calculator provides estimates based on standard 2025 federal and state tax rates for a single filer with no dependents. Your actual take-home pay may vary based on factors like filing status, deductions (401k, HSA, health insurance), tax credits, and local taxes. For personalized calculations, consult a tax professional or use your employer's payroll calculator.",
      emoji: "🎯",
    },
    {
      question: "What is FICA tax and why do I pay it?",
      answer:
        "FICA (Federal Insurance Contributions Act) tax funds Social Security and Medicare. It's 7.65% of your wages: 6.2% for Social Security (up to $168,600 in 2024) and 1.45% for Medicare (no cap). If you earn over $200,000, you pay an additional 0.9% Medicare tax. Everyone who works in the US pays FICA, and it provides retirement and healthcare benefits later.",
      emoji: "🏥",
    },
    {
      question: "Which US states have no income tax?",
      answer:
        "Nine states have zero state income tax: Alaska, Florida, Nevada, South Dakota, Tennessee, Texas, Washington, and Wyoming. New Hampshire only taxes dividends and interest income (not wages). Living in these states can save you thousands per year compared to high-tax states like California (up to 13.3%) or New York (up to 10.9%).",
      emoji: "🗺️",
    },
    {
      question: "How much should I save from each paycheck?",
      answer:
        "Financial experts recommend the 50/30/20 rule: 50% of take-home for needs (rent, food, bills), 30% for wants (entertainment, dining), and 20% for savings and debt repayment. On a $75,000 salary (~$4,600/month take-home), aim to save $900-1,000 monthly. Start with an emergency fund (3-6 months expenses), then contribute to 401(k) and IRA.",
      emoji: "💰",
    },
    {
      question: "Does this include health insurance and 401(k) deductions?",
      answer:
        "No, this calculator only shows mandatory tax deductions (federal, state, FICA). Your actual paycheck will be lower after voluntary deductions like health insurance premiums ($200-600/month), dental/vision coverage, 401(k) contributions (aim for 10-15%), HSA/FSA contributions, and life/disability insurance. These are deducted pre-tax, which can lower your taxable income.",
      emoji: "🏥",
    },
    {
      question:
        "Why is my take-home pay different from what this calculator shows?",
      answer:
        "Several factors can cause differences: (1) The calculator uses standard tax brackets for single filers - married filing jointly has different rates. (2) It doesn't account for local city/county taxes (like NYC's 3.876%). (3) Pre-tax deductions (401k, health insurance) reduce your taxable income. (4) Tax credits (child tax credit, EITC) can increase take-home. (5) Bonuses and overtime are taxed differently than regular wages.",
      emoji: "🤔",
    },
    {
      question: "Can I negotiate salary based on state taxes?",
      answer:
        "Absolutely! When comparing job offers in different states, always calculate take-home pay, not just gross salary. A $100,000 offer in Texas ($77,000 take-home) is worth more than a $105,000 offer in California ($73,000 take-home). Also factor in cost of living - rent, gas, food prices vary significantly. Use this calculator to justify asking for higher compensation in high-tax states.",
      emoji: "💼",
    },
    {
      question: "What's the difference between gross and net salary?",
      answer:
        "Gross salary is your total annual pay before any deductions - the number in your offer letter. Net salary (take-home pay) is what actually hits your bank account after taxes and deductions. For example, $80,000 gross in California becomes ~$59,000 net after federal (22%), state (9.3%), and FICA (7.65%) taxes. Always budget based on net, not gross income.",
      emoji: "📊",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="flex items-center mb-6">
        <HelpCircle className="w-6 h-6 text-green-600 mr-2" />
        <h3 className="text-2xl font-bold text-gray-900">
          Frequently Asked Questions
        </h3>
      </div>

      <p className="text-gray-600 mb-6">
        Everything you need to know about salary calculations, taxes, and
        take-home pay
      </p>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`border-2 rounded-lg overflow-hidden transition-all ${
              openIndex === index
                ? "border-blue-300 bg-blue-50"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            {/* Question */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between p-4 text-left group"
            >
              <div className="flex items-center flex-1 pr-4">
                <span className="text-2xl mr-3">{faq.emoji}</span>
                <h4
                  className={`font-semibold text-lg transition-colors ${
                    openIndex === index
                      ? "text-blue-700"
                      : "text-gray-900 group-hover:text-blue-600"
                  }`}
                >
                  {faq.question}
                </h4>
              </div>
              <div className="flex-shrink-0">
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
                )}
              </div>
            </button>

            {/* Answer */}
            {openIndex === index && (
              <div className="px-4 pb-4 pt-2 border-t border-blue-200">
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200 text-center">
        <p className="text-gray-700 mb-3">
          <span className="font-semibold">Still have questions?</span>{" "}
          Understanding your salary is crucial for financial planning.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Try Different Scenarios
        </button>
      </div>

      {/* Trust Signal */}
      <div className="mt-6 bg-gray-50 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600">
          ℹ️ This calculator uses official 2025 IRS tax brackets and state tax
          rates. Last updated: December 2024
        </p>
      </div>
    </div>
  );
};

export default FAQ;
