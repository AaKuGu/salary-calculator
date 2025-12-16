// app/terms/page.js

import React from "react";
import {
  Scale,
  FileText,
  Shield,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export const metadata = {
  title: "Terms of Service - US Salary Calculator",
  description:
    "Terms and conditions for using US Salary Calculator. Read our user agreement and service guidelines.",
};

export default function TermsPage() {
  const lastUpdated = "December 16, 2024";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <Scale className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms of Service
          </h1>
          <p className="text-xl text-blue-100">
            Please read these terms carefully before using our calculators.
          </p>
          <p className="text-sm text-blue-200 mt-4">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Quick Summary */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <FileText className="w-6 h-6 text-blue-600 mr-2" />
            Quick Summary
          </h2>
          <div className="space-y-3 text-gray-700">
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2 mt-1">→</span>
              <span>
                <strong>Our calculators are free educational tools.</strong> Use
                them to estimate take-home pay.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2 mt-1">→</span>
              <span>
                <strong>Not professional advice.</strong> Results are estimates
                only, not tax or financial advice.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2 mt-1">→</span>
              <span>
                <strong>Use at your own risk.</strong> We're not liable for
                decisions made based on our calculators.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2 mt-1">→</span>
              <span>
                <strong>Respect the rules.</strong> Don't abuse, hack, or misuse
                our service.
              </span>
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
              1. Acceptance of Terms
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                By accessing or using US Salary Calculator ("the Service", "our
                website", "we", "us"), you agree to be bound by these Terms of
                Service ("Terms"). If you do not agree to these Terms, please do
                not use our Service.
              </p>
              <p>
                These Terms constitute a legally binding agreement between you
                ("User", "you", "your") and US Salary Calculator. We reserve the
                right to update these Terms at any time. Continued use of the
                Service after changes constitutes acceptance of the new Terms.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Shield className="w-6 h-6 text-blue-600 mr-2" />
              2. Description of Service
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                US Salary Calculator provides free online tools to estimate
                take-home pay after federal, state, and FICA taxes. Our Service
                includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Salary calculators for all 50 US states and Washington D.C.
                </li>
                <li>Tax breakdown visualizations</li>
                <li>State-by-state salary comparisons</li>
                <li>Educational content about taxes and personal finance</li>
                <li>Related financial calculators and tools</li>
              </ul>
              <p>
                We reserve the right to modify, suspend, or discontinue any part
                of the Service at any time without notice.
              </p>
            </div>
          </section>

          {/* Section 3 - CRITICAL */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <AlertTriangle className="w-6 h-6 text-red-600 mr-2" />
              3. Disclaimer of Professional Advice
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6">
                <p className="font-bold text-red-900 mb-3">
                  IMPORTANT - PLEASE READ CAREFULLY:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-red-900">
                  <li>
                    Our calculators provide <strong>estimates only</strong>, not
                    actual tax calculations
                  </li>
                  <li>
                    We are <strong>NOT</strong> tax professionals, financial
                    advisors, or legal experts
                  </li>
                  <li>
                    Results are for <strong>educational purposes only</strong>
                  </li>
                  <li>
                    Do <strong>NOT</strong> rely solely on our calculators for
                    financial decisions
                  </li>
                  <li>
                    <strong>Always consult</strong> a qualified tax professional
                    or CPA for personalized advice
                  </li>
                </ul>
              </div>
              <p>
                Our calculators use simplified tax calculations based on
                standard rates and assumptions. Your actual take-home pay will
                vary based on:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Filing status (single, married, head of household)</li>
                <li>Number of dependents and exemptions</li>
                <li>Tax deductions (401k, IRA, HSA, mortgage interest)</li>
                <li>Tax credits (child tax credit, EITC, education credits)</li>
                <li>Local/city taxes (not included in our calculations)</li>
                <li>
                  Additional income sources (bonuses, investments, side income)
                </li>
                <li>
                  Pre-tax benefit deductions (health insurance, FSA, etc.)
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Accuracy and Limitations
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                While we strive for accuracy and update our calculators
                regularly:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Tax laws change frequently - we update as soon as possible but
                  may have delays
                </li>
                <li>
                  Our calculations use simplified, flat-rate approximations
                </li>
                <li>Progressive tax brackets are simplified for ease of use</li>
                <li>
                  Standard deductions are assumed but may not apply to everyone
                </li>
                <li>
                  We cannot account for every individual's unique tax situation
                </li>
              </ul>
              <p className="font-semibold">
                We make no warranties or guarantees about the accuracy,
                completeness, or reliability of our calculators. Use at your own
                risk.
              </p>
            </div>
          </section>

          {/* Section 5 - LIABILITY */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Limitation of Liability
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6">
                <p className="font-bold text-yellow-900 mb-2">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW:
                </p>
                <p className="text-yellow-900">
                  US Salary Calculator, its owners, operators, employees, and
                  affiliates shall NOT be liable for any direct, indirect,
                  incidental, consequential, or punitive damages arising from:
                </p>
              </div>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use or inability to use our Service</li>
                <li>Errors, inaccuracies, or omissions in our calculators</li>
                <li>Financial decisions made based on our results</li>
                <li>
                  Tax penalties, fines, or additional payments due to inaccurate
                  estimates
                </li>
                <li>Lost income, profits, or opportunities</li>
                <li>
                  Any damages whatsoever, even if we've been advised of the
                  possibility
                </li>
              </ul>
              <p className="font-semibold">
                Your sole remedy for dissatisfaction with the Service is to stop
                using it.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. User Responsibilities
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>By using our Service, you agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Use legally:</strong> Comply with all applicable laws
                  and regulations
                </li>
                <li>
                  <strong>Not abuse:</strong> Don't attempt to harm, hack, or
                  disrupt our Service
                </li>
                <li>
                  <strong>No scraping:</strong> Don't use automated tools to
                  extract data without permission
                </li>
                <li>
                  <strong>Respect limits:</strong> Don't overload our servers
                  with excessive requests
                </li>
                <li>
                  <strong>No misrepresentation:</strong> Don't claim our
                  calculations as professional advice
                </li>
                <li>
                  <strong>Attribute properly:</strong> If sharing our content,
                  provide proper attribution
                </li>
              </ul>
            </div>
          </section>

          {/* Section 7 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Intellectual Property
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                All content on US Salary Calculator, including but not limited
                to text, graphics, logos, calculator code, and design, is owned
                by us or our licensors and is protected by copyright, trademark,
                and other intellectual property laws.
              </p>
              <p>
                <strong>You may:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Use our calculators for personal, non-commercial purposes
                </li>
                <li>Share links to our website</li>
                <li>
                  Embed our calculators with proper attribution (if we provide
                  embed code)
                </li>
              </ul>
              <p>
                <strong>You may NOT:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Copy, reproduce, or redistribute our calculator code</li>
                <li>Create derivative works without permission</li>
                <li>Remove copyright or attribution notices</li>
                <li>Use our branding or logos without written consent</li>
              </ul>
            </div>
          </section>

          {/* Section 8 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Third-Party Links and Services
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                Our website may contain links to third-party websites,
                advertisements, or services. We are not responsible for:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  The content, privacy policies, or practices of third-party
                  sites
                </li>
                <li>Products or services offered by third parties</li>
                <li>Accuracy of information on external websites</li>
                <li>Any damages arising from third-party interactions</li>
              </ul>
              <p>
                Third-party links are provided for convenience only. Use them at
                your own risk.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Advertising and Sponsorships
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                Our Service displays advertisements through Google AdSense and
                may feature sponsored content. Please note:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Ads are served by third parties and may use cookies for
                  personalization
                </li>
                <li>
                  We do not endorse products or services advertised on our site
                </li>
                <li>Sponsored content will be clearly labeled as such</li>
                <li>
                  We may receive compensation for affiliate links or
                  partnerships
                </li>
              </ul>
              <p>
                See our{" "}
                <a href="/privacy" className="text-blue-600 hover:underline">
                  Privacy Policy
                </a>{" "}
                for more information about advertising cookies.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Termination
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>We reserve the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Terminate or suspend access to our Service immediately,
                  without notice
                </li>
                <li>Block users who violate these Terms</li>
                <li>Remove or modify any content at our discretion</li>
                <li>Discontinue the Service at any time</li>
              </ul>
              <p>
                Upon termination, your right to use the Service will immediately
                cease. Sections regarding disclaimers, limitations of liability,
                and intellectual property survive termination.
              </p>
            </div>
          </section>

          {/* Section 11 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              11. Indemnification
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                You agree to indemnify, defend, and hold harmless US Salary
                Calculator and its affiliates from any claims, damages, losses,
                liabilities, and expenses (including legal fees) arising from:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Your use or misuse of the Service</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any third-party rights</li>
                <li>Financial decisions you make based on our calculators</li>
              </ul>
            </div>
          </section>

          {/* Section 12 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              12. Governing Law and Disputes
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                These Terms are governed by and construed in accordance with the
                laws of the United States, without regard to conflict of law
                principles.
              </p>
              <p>
                Any disputes arising from these Terms or use of the Service
                shall be resolved through binding arbitration, except where
                prohibited by law. You waive the right to participate in class
                action lawsuits.
              </p>
            </div>
          </section>

          {/* Section 13 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              13. Changes to Terms
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                We may update these Terms at any time. Changes will be posted on
                this page with an updated "Last Updated" date. Material changes
                will be highlighted at the top of this page.
              </p>
              <p>
                Your continued use of the Service after changes constitutes
                acceptance of the new Terms. If you disagree with changes, stop
                using the Service.
              </p>
            </div>
          </section>

          {/* Section 14 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              14. Severability
            </h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                If any provision of these Terms is found to be invalid or
                unenforceable, the remaining provisions will continue in full
                force and effect. Invalid provisions will be modified to the
                minimum extent necessary to make them valid.
              </p>
            </div>
          </section>

          {/* Section 15 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              15. Entire Agreement
            </h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                These Terms, along with our Privacy Policy, constitute the
                entire agreement between you and US Salary Calculator regarding
                use of the Service. They supersede all prior agreements or
                understandings.
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              16. Contact Information
            </h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                If you have questions about these Terms of Service, please
                contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-6 space-y-2">
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:legal@ussalarycalculator.com"
                    className="text-blue-600 hover:underline"
                  >
                    legal@ussalarycalculator.com
                  </a>
                </p>
                <p>
                  <strong>General Inquiries:</strong>{" "}
                  <a
                    href="mailto:hello@ussalarycalculator.com"
                    className="text-blue-600 hover:underline"
                  >
                    hello@ussalarycalculator.com
                  </a>
                </p>
                <p>
                  <strong>Contact Form:</strong>{" "}
                  <a href="/contact" className="text-blue-600 hover:underline">
                    Visit our Contact Page
                  </a>
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Acknowledgment Box */}
        <div className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-8 text-center">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            By Using Our Service
          </h3>
          <p className="text-gray-700 mb-6">
            You acknowledge that you have read, understood, and agree to be
            bound by these Terms of Service. You also acknowledge that our
            calculators provide estimates only and should not replace
            professional advice.
          </p>
          <a
            href="/salary-calculator"
            className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg"
          >
            I Understand - Use Calculator
          </a>
        </div>
      </div>
    </div>
  );
}
