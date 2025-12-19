import React from "react";
import { Mail, MessageSquare, Clock } from "lucide-react";
import Contact_Form from "./components/Contact_Form";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the FinSalary team. We'd love to hear your feedback, questions, or suggestions about our salary calculators.",
};

export default function ContactPage() {
  const contactReasons = [
    {
      icon: <MessageSquare className="w-6 h-6 text-blue-600" />,
      title: "General Inquiry",
      description: "Questions about our calculators or features",
    },
    {
      icon: <Mail className="w-6 h-6 text-green-600" />,
      title: "Partnership",
      description: "Business collaborations and sponsorships",
    },
    {
      icon: <Clock className="w-6 h-6 text-purple-600" />,
      title: "Bug Report",
      description: "Found an error? Let us know to fix it",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-8 md:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className={`flex gap-2 items-center justify-center`}>
            <div className="inline-flex items-center justify-center w-10 h-10 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
              Get in Touch
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
            Have questions, feedback, or partnership inquiries? We'd love to
            hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Contact Reasons */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactReasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gray-100 rounded-full mb-4">
                {reason.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Contact_Form />

          {/* Contact Info & FAQ */}
          <div className="space-y-6">
            {/* Direct Email */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Direct Email
              </h3>
              <div className="flex items-center mb-4">
                <Mail className="w-5 h-5 text-blue-600 mr-3" />
                <a
                  href="mailto:hello@ussalarycalculator.com"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  hello@ussalarycalculator.com
                </a>
              </div>
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-gray-500 mr-3 mt-1" />
                <div>
                  <p className="text-sm text-gray-700 font-medium">
                    Response Time
                  </p>
                  <p className="text-sm text-gray-600">
                    We typically respond within 24-48 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Answers */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg p-8 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Quick Answers
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">
                    Is the calculator really free?
                  </p>
                  <p className="text-sm text-gray-700">
                    Yes! 100% free, no hidden costs, no signup required.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">
                    How accurate are the calculations?
                  </p>
                  <p className="text-sm text-gray-700">
                    We use official 2025 IRS and state tax rates, updated
                    regularly.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">
                    Can I use this for business?
                  </p>
                  <p className="text-sm text-gray-700">
                    Yes! The calculator is free for personal and commercial use.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">
                    Do you collect my data?
                  </p>
                  <p className="text-sm text-gray-700">
                    No. Your salary info stays in your browser, we don't store
                    anything.
                  </p>
                </div>
              </div>
            </div>

            {/* Partnership Info */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-8 border-2 border-green-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Partnership Opportunities
              </h3>
              <p className="text-sm text-gray-700 mb-4">
                We're open to collaborations with finance blogs, job boards, and
                HR platforms. Contact us to discuss integration options,
                affiliate partnerships, or sponsorships.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Widget/API Integration
                </li>
                <li className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Content Collaboration
                </li>
                <li className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Sponsorship Opportunities
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <p className="text-sm text-yellow-900">
            <strong>Note:</strong> For media inquiries or press requests, please
            mention "PRESS" in your subject line for priority handling.
          </p>
        </div>
      </div>
    </div>
  );
}
