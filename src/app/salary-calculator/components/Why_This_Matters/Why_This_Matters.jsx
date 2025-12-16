// app/salary-calculator/components/WhyThisMatters.js

import React from "react";
import { Info, TrendingUp, Home, PiggyBank } from "lucide-react";
import Button from "./Button";

const Why_This_Matters = () => {
  const insights = [
    {
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      title: "Job Offer Negotiations",
      description:
        "Don't just look at the salary number. A $100K offer in California ($70K take-home) vs $95K in Texas ($73K take-home) - Texas wins by $3K/year despite lower gross salary.",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: <Home className="w-6 h-6 text-green-600" />,
      title: "Location Decisions",
      description:
        "Moving from NYC to Florida with the same $120K salary? You'll save ~$10,000/year in state taxes alone. That's $833/month extra for housing, savings, or lifestyle.",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      icon: <PiggyBank className="w-6 h-6 text-purple-600" />,
      title: "Budget Planning",
      description:
        "Financial advisors recommend spending no more than 30% of take-home on rent. On $75K salary, that's $1,380/month max - not the $1,875 you'd calculate from gross income.",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="flex items-center mb-6">
        <Info className="w-6 h-6 text-indigo-600 mr-2" />
        <h3 className="text-2xl font-bold text-gray-900">Why This Matters</h3>
      </div>

      {/* Introduction */}
      <div className="prose max-w-none mb-8">
        <p className="text-lg text-gray-700 leading-relaxed">
          Understanding your take-home pay isn't just about numbers—it's about
          making informed financial decisions that impact your entire life. Many
          people are shocked when their first paycheck is 25-30% lower than
          expected.
        </p>
      </div>

      {/* Key Insights Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`${insight.bgColor} rounded-lg p-5 border-2 ${insight.borderColor} hover:shadow-lg transition-all`}
          >
            <div className="mb-3">{insight.icon}</div>
            <h4 className="font-bold text-gray-900 mb-2">{insight.title}</h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              {insight.description}
            </p>
          </div>
        ))}
      </div>

      {/* Detailed Content Sections */}
      <div className="space-y-8">
        {/* Section 1: The Real Cost of Living */}
        <div className="border-l-4 border-orange-500 pl-6">
          <h4 className="text-xl font-bold text-gray-900 mb-3">
            The Real Cost of Living Varies Dramatically
          </h4>
          <p className="text-gray-700 leading-relaxed mb-4">
            A $100,000 salary sounds impressive anywhere, but the reality
            changes based on location. In California, you'll take home
            approximately $70,000 after taxes. In Texas or Florida? That jumps
            to $77,000—an extra $7,000 annually, or $583 per month.
          </p>
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <p className="text-sm text-orange-900">
              <span className="font-semibold">Real Example:</span> Software
              engineer making $120K in San Francisco takes home $84K. Same
              salary in Austin, Texas? Take-home is $92K—that's $8,000 more per
              year for the exact same work.
            </p>
          </div>
        </div>

        {/* Section 2: State Tax Differences */}
        <div className="border-l-4 border-green-500 pl-6">
          <h4 className="text-xl font-bold text-gray-900 mb-3">
            State Tax Differences Can Make or Break Your Budget
          </h4>
          <p className="text-gray-700 leading-relaxed mb-4">
            The United States has wildly different tax systems by state. Nine
            states have zero income tax, while California's top rate hits 13.3%.
            For a $150,000 salary, that's a difference of nearly $20,000 per
            year between living in Texas vs California.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-green-100 rounded-lg p-4 border border-green-300">
              <p className="font-semibold text-green-900 mb-1">
                🏆 Zero-Tax States
              </p>
              <p className="text-sm text-green-800">
                Alaska, Florida, Nevada, South Dakota, Tennessee, Texas,
                Washington, Wyoming (+ New Hampshire for wages)
              </p>
            </div>
            <div className="bg-red-100 rounded-lg p-4 border border-red-300">
              <p className="font-semibold text-red-900 mb-1">
                📈 Highest-Tax States
              </p>
              <p className="text-sm text-red-800">
                California (13.3%), Hawaii (11%), New York (10.9%), New Jersey
                (10.75%)
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Moving from a high-tax to no-tax state can be equivalent to getting
            a 5-10% raise without negotiating a single dollar more in salary.
          </p>
        </div>

        {/* Section 3: Financial Planning */}
        <div className="border-l-4 border-purple-500 pl-6">
          <h4 className="text-xl font-bold text-gray-900 mb-3">
            Proper Financial Planning Requires Knowing Your True Income
          </h4>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every financial goal—buying a home, saving for retirement, paying
            off debt—should be calculated based on take-home pay, not gross
            salary. Here's why it matters:
          </p>

          <div className="space-y-3 mb-4">
            <div className="flex items-start">
              <span className="text-2xl mr-3">🏠</span>
              <div>
                <p className="font-semibold text-gray-900">Housing Budget</p>
                <p className="text-sm text-gray-700">
                  Mortgage lenders may approve you based on gross income, but
                  you'll be living on take-home. Spend 25-30% of take-home on
                  housing to stay comfortable.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">💰</span>
              <div>
                <p className="font-semibold text-gray-900">Emergency Fund</p>
                <p className="text-sm text-gray-700">
                  Financial advisors recommend 3-6 months of expenses. Calculate
                  this using your monthly take-home, not gross salary. On $75K
                  salary, that's $13,800-27,600 saved.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">📊</span>
              <div>
                <p className="font-semibold text-gray-900">
                  Retirement Planning
                </p>
                <p className="text-sm text-gray-700">
                  Most people need 70-80% of pre-retirement income. But that's
                  based on spending, not earning. Focus on replacing your
                  take-home income, which makes the target more achievable.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <p className="text-sm text-purple-900">
              <span className="font-semibold">💡 Pro Tip:</span> Use the
              50/30/20 rule with take-home pay: 50% needs, 30% wants, 20%
              savings. On $60K take-home, that's $1,000/month to savings
              minimum.
            </p>
          </div>
        </div>

        {/* Section 4: Common Misconceptions */}
        <div className="border-l-4 border-red-500 pl-6">
          <h4 className="text-xl font-bold text-gray-900 mb-3">
            Common Salary Misconceptions to Avoid
          </h4>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold text-gray-900 mb-2">
                ❌ "I make $80,000 per year"
              </p>
              <p className="text-sm text-gray-700">
                No, you earn $80,000 gross. You make closer to $60,000 net.
                Always think in net terms for spending decisions.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold text-gray-900 mb-2">
                ❌ "A higher salary is always better"
              </p>
              <p className="text-sm text-gray-700">
                $95K in Texas (take-home: $73K) beats $100K in California
                (take-home: $70K). Location and taxes matter as much as the
                number.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold text-gray-900 mb-2">
                ❌ "My paycheck will be salary divided by 24"
              </p>
              <p className="text-sm text-gray-700">
                Forgot about taxes! $75K salary = $3,125 per paycheck before
                taxes, but only ~$2,300 after. That's a $825 difference that
                shocks new employees.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white text-center">
        <h4 className="text-2xl font-bold mb-2">
          Knowledge is Financial Power
        </h4>
        <p className="mb-4 text-indigo-100">
          Now that you understand how taxes impact your income, use this
          calculator for every major financial decision.
        </p>
        <Button />
      </div>
    </div>
  );
};

export default Why_This_Matters;
