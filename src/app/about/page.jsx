// app/about/page.js

import React from "react";
import {
  Calculator,
  Target,
  Users,
  TrendingUp,
  Heart,
  Shield,
  Zap,
  Award,
} from "lucide-react";

export const metadata = {
  title: "About Us - US Salary Calculator | Free Tax & Salary Tools",
  description:
    "Learn about our mission to help Americans make smarter financial decisions with accurate, free salary calculators and tax tools for all 50 states.",
};

export default function AboutPage() {
  const values = [
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Accurate & Reliable",
      description:
        "Our calculators use official 2025 IRS tax brackets and state tax rates, updated regularly to ensure you get precise results.",
    },
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: "Always Free",
      description:
        "No hidden fees, no premium tiers, no paywalls. Financial knowledge should be accessible to everyone, period.",
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: "Simple & Fast",
      description:
        "Get instant results without creating an account, downloading apps, or providing personal information.",
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "User-First Design",
      description:
        "Built for real people making real decisions - from job seekers to remote workers considering relocation.",
    },
  ];

  const stats = [
    { number: "50+", label: "States Covered", icon: "🗺️" },
    // { number: "100K+", label: "Calculations/Month", icon: "📊" },
    { number: "2025", label: "Latest Tax Data", icon: "📅" },
    { number: "100%", label: "Free Forever", icon: "💚" },
  ];

  const team = [
    {
      role: "Our Mission",
      description:
        "We believe everyone deserves clear, accurate information about their finances. Whether you're negotiating a salary, planning a move, or budgeting for the future, understanding your take-home pay is crucial.",
    },
    {
      role: "Why We Built This",
      description:
        "After seeing friends accept lower-paying jobs in high-tax states thinking they'd make more, we realized there's a gap in accessible financial tools. Many salary calculators are outdated, behind paywalls, or too complex. We set out to change that.",
    },
    {
      role: "What Makes Us Different",
      description:
        "Unlike other calculators that focus on selling financial products, our sole purpose is providing accurate information. No upsells, no data collection, no ulterior motives - just honest tools to help you make informed decisions.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-8 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center ">
          <div className={`flex gap-2 justify-center`}>
            <div className="inline-flex items-center justify-center w-10 h-10 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 ">
              About US Salary Calculator
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            We're on a mission to make financial clarity accessible to every
            American. Free tools, accurate data, zero BS.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Our Story Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
          <div className="flex items-center mb-6">
            <Target className="w-8 h-8 text-indigo-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
          </div>

          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              It started with a conversation between friends. Sarah had just
              received a job offer in California for $120,000 - exciting! But
              after calculating her actual take-home pay, she realized she'd net
              less than her current $105,000 job in Texas. That $15,000 salary
              bump? It disappeared in state taxes.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              We discovered this happens more often than you'd think. People
              compare gross salaries without considering the massive tax
              differences between states. A software engineer making $150K in
              New York takes home $105K. The same salary in Florida? $115K - a
              $10,000 difference annually.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              The existing salary calculators we found were either outdated,
              hidden behind paywalls, cluttered with ads, or designed to upsell
              financial services. We knew there had to be a better way.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              So we built US Salary Calculator - a completely free, accurate,
              and straightforward tool that does one thing exceptionally well:
              shows you exactly what you'll take home after taxes in any US
              state.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {stat.number}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            What We Stand For
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex items-start p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="mr-4 mt-1">{value.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission/Vision Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {team.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-purple-600 mr-2" />
                <h3 className="text-xl font-bold text-gray-900">{item.role}</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Who We Help Section */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl shadow-lg p-8 md:p-12 mb-8 border-2 border-indigo-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Who We Help
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-3">💼</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Job Seekers
              </h3>
              <p className="text-gray-700 text-sm">
                Compare offers from different states and negotiate with
                confidence knowing your true take-home pay.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-3">🏠</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                People Relocating
              </h3>
              <p className="text-gray-700 text-sm">
                See how moving to a different state affects your finances before
                making the decision.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-3">💻</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Remote Workers
              </h3>
              <p className="text-gray-700 text-sm">
                Find the best state for remote work by comparing tax savings
                across locations.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Budget Planners
              </h3>
              <p className="text-gray-700 text-sm">
                Create accurate budgets based on actual take-home pay, not
                misleading gross salary figures.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-3">🎓</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Recent Graduates
              </h3>
              <p className="text-gray-700 text-sm">
                Understand your first paycheck and make informed decisions about
                job locations.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Salary Negotiators
              </h3>
              <p className="text-gray-700 text-sm">
                Use data to justify compensation requests based on cost of
                living and tax differences.
              </p>
            </div>
          </div>
        </div>

        {/* Our Commitment Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Our Commitment to You
          </h2>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-green-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Always Updated
                </h3>
                <p className="text-gray-700">
                  We monitor IRS and state tax changes and update our
                  calculators within 24 hours of any official changes.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-green-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Privacy First
                </h3>
                <p className="text-gray-700">
                  We don't collect, store, or sell your data. Your salary
                  information never leaves your browser.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-green-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  No Hidden Agenda
                </h3>
                <p className="text-gray-700">
                  We're not selling financial products, insurance, or loans. Our
                  only goal is providing accurate information.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-green-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Continuously Improving
                </h3>
                <p className="text-gray-700">
                  We listen to user feedback and regularly add new features and
                  calculators based on your needs.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl shadow-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Calculate Your Take-Home Pay?
          </h2>
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of Americans making smarter financial decisions with
            accurate salary data.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/salary-calculator"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl inline-block"
            >
              Try Calculator Now
            </a>
            <a
              href="/contact"
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all border-2 border-white/30 inline-block"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <p className="text-sm text-yellow-900">
            <strong>Disclaimer:</strong> Our calculators provide estimates based
            on standard tax rates. Actual take-home pay may vary based on
            deductions, credits, and individual circumstances. Always consult
            with a qualified tax professional for personalized advice.
          </p>
        </div>
      </div>
    </div>
  );
}
