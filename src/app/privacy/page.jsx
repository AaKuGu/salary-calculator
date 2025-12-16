// app/privacy/page.js

import React from "react";
import { Shield, Eye, Lock, Cookie, Mail, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - US Salary Calculator",
  description:
    "Learn how we protect your privacy and handle data on US Salary Calculator. We don't collect, store, or sell your personal information.",
};

export default function PrivacyPage() {
  const lastUpdated = "December 16, 2024";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-blue-100">
            Your privacy matters to us. Here's how we protect it.
          </p>
          <p className="text-sm text-blue-200 mt-4">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Quick Summary */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Eye className="w-6 h-6 text-green-600 mr-2" />
            Quick Summary
          </h2>
          <div className="space-y-3 text-gray-700">
            <p className="flex items-start">
              <span className="text-green-600 font-bold mr-2 mt-1">✓</span>
              <span>
                <strong>We don't collect your salary data.</strong> All
                calculations happen in your browser.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-green-600 font-bold mr-2 mt-1">✓</span>
              <span>
                <strong>No personal information required.</strong> Use our
                calculators without signing up.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-green-600 font-bold mr-2 mt-1">✓</span>
              <span>
                <strong>We use cookies for analytics only.</strong> To improve
                user experience, not to track you.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-green-600 font-bold mr-2 mt-1">✓</span>
              <span>
                <strong>Third-party ads may use cookies.</strong> Google AdSense
                and partners (standard practice).
              </span>
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <AlertCircle className="w-6 h-6 text-blue-600 mr-2" />
              1. Information We Collect
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Personal Information
              </h3>
              <p>
                <strong>
                  We do NOT collect any personal information from our
                  calculators.
                </strong>{" "}
                When you use our salary calculator:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Your salary inputs are processed entirely in your browser
                </li>
                <li>No data is sent to our servers</li>
                <li>
                  We cannot see what salary you entered or which state you
                  selected
                </li>
                <li>
                  All calculations are client-side (JavaScript in your browser)
                </li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mt-6">
                Information We DO Collect
              </h3>
              <p>
                We only collect anonymous usage data to improve our service:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Analytics Data:</strong> Page views, time on site,
                  browser type, device type (via Google Analytics)
                </li>
                <li>
                  <strong>Technical Data:</strong> IP address (anonymized),
                  approximate location (city/state level only)
                </li>
                <li>
                  <strong>Contact Form:</strong> If you contact us, we collect
                  your name and email (only when you voluntarily provide it)
                </li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Cookie className="w-6 h-6 text-orange-600 mr-2" />
              2. Cookies and Tracking
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                We use cookies and similar technologies for the following
                purposes:
              </p>

              <h3 className="text-lg font-semibold text-gray-900">
                Essential Cookies
              </h3>
              <p>
                Required for the website to function properly. These cannot be
                disabled.
              </p>

              <h3 className="text-lg font-semibold text-gray-900">
                Analytics Cookies
              </h3>
              <p>
                We use <strong>Google Analytics</strong> to understand how
                visitors use our site. This helps us:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Identify which calculators are most popular</li>
                <li>Find and fix technical issues</li>
                <li>Improve user experience</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900">
                Advertising Cookies
              </h3>
              <p>
                We use <strong>Google AdSense</strong> to display ads. Google
                and its partners may use cookies to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Show personalized ads based on your browsing history</li>
                <li>Measure ad effectiveness</li>
                <li>Prevent fraud</li>
              </ul>
              <p className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm">
                <strong>Note:</strong> You can opt out of personalized
                advertising by visiting{" "}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Google Ads Settings
                </a>{" "}
                or{" "}
                <a
                  href="http://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  aboutads.info
                </a>
                .
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Lock className="w-6 h-6 text-purple-600 mr-2" />
              3. How We Use Your Information
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>We use the limited data we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Improve our calculators:</strong> Identify bugs,
                  optimize performance
                </li>
                <li>
                  <strong>Analyze user behavior:</strong> Understand which
                  features are useful
                </li>
                <li>
                  <strong>Display ads:</strong> Generate revenue to keep the
                  service free
                </li>
                <li>
                  <strong>Respond to inquiries:</strong> Answer contact form
                  submissions
                </li>
                <li>
                  <strong>Comply with legal requirements:</strong> If required
                  by law
                </li>
              </ul>
              <p className="font-semibold">We will NEVER:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Sell your data to third parties</li>
                <li>
                  Share your salary information (we don't even collect it!)
                </li>
                <li>Send you spam or unsolicited emails</li>
                <li>Use your data for purposes other than listed above</li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Third-Party Services
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                We use the following third-party services that may collect data:
              </p>

              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div>
                  <p className="font-semibold text-gray-900">
                    Google Analytics
                  </p>
                  <p className="text-sm">
                    Tracks website usage and performance.
                  </p>
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View Google's Privacy Policy →
                  </a>
                </div>

                <div>
                  <p className="font-semibold text-gray-900">Google AdSense</p>
                  <p className="text-sm">
                    Displays advertisements on our site.
                  </p>
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View Google's Ad Policy →
                  </a>
                </div>

                <div>
                  <p className="font-semibold text-gray-900">
                    Vercel (Hosting)
                  </p>
                  <p className="text-sm">Hosts our website infrastructure.</p>
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View Vercel's Privacy Policy →
                  </a>
                </div>
              </div>

              <p className="text-sm bg-blue-50 border border-blue-200 rounded-lg p-4">
                <strong>Important:</strong> These third-party services have
                their own privacy policies. We recommend reviewing them to
                understand how they handle your data.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Data Security
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                We take data security seriously, even though we collect minimal
                information:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Our website uses HTTPS encryption for secure connections
                </li>
                <li>
                  Salary calculations happen entirely in your browser
                  (client-side)
                </li>
                <li>
                  We don't store financial or personal data on our servers
                </li>
                <li>Contact form submissions are transmitted securely</li>
              </ul>
              <p>
                While we implement security measures, no method of transmission
                over the internet is 100% secure. We cannot guarantee absolute
                security.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Your Rights and Choices
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>You have the following rights regarding your data:</p>

              <h3 className="text-lg font-semibold text-gray-900">
                Opt-Out of Analytics
              </h3>
              <p>
                Install{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
              </p>

              <h3 className="text-lg font-semibold text-gray-900">
                Opt-Out of Personalized Ads
              </h3>
              <p>
                Visit{" "}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Google Ads Settings
                </a>{" "}
                or{" "}
                <a
                  href="http://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Digital Advertising Alliance
                </a>
              </p>

              <h3 className="text-lg font-semibold text-gray-900">
                Clear Your Browser Data
              </h3>
              <p>
                You can clear cookies and browsing data from your browser
                settings at any time.
              </p>

              <h3 className="text-lg font-semibold text-gray-900">
                Contact Us
              </h3>
              <p>
                If you have questions about your data, email us at{" "}
                <a
                  href="mailto:privacy@ussalarycalculator.com"
                  className="text-blue-600 hover:underline"
                >
                  privacy@ussalarycalculator.com
                </a>
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Children's Privacy
            </h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                Our website is not intended for children under 13. We do not
                knowingly collect information from children. If you believe we
                have collected information from a child, please contact us
                immediately.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. International Users (GDPR & CCPA)
            </h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                For EU Users (GDPR)
              </h3>
              <p>
                If you're in the European Union, you have additional rights:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Right to access your data</li>
                <li>Right to rectification (correction)</li>
                <li>Right to erasure ("right to be forgotten")</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900">
                For California Users (CCPA)
              </h3>
              <p>If you're in California, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Know what personal information we collect</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of the sale of your data (we don't sell data)</li>
              </ul>

              <p>
                To exercise these rights, contact us at{" "}
                <a
                  href="mailto:privacy@ussalarycalculator.com"
                  className="text-blue-600 hover:underline"
                >
                  privacy@ussalarycalculator.com
                </a>
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Changes to This Policy
            </h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                We may update this Privacy Policy from time to time. Changes
                will be posted on this page with an updated "Last Updated" date.
                Significant changes will be highlighted at the top of this page.
              </p>
              <p>
                We encourage you to review this policy periodically to stay
                informed about how we protect your privacy.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Mail className="w-6 h-6 text-green-600 mr-2" />
              10. Contact Us
            </h2>
            <div className="prose max-w-none text-gray-700">
              <p>
                If you have questions or concerns about this Privacy Policy,
                please contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-6 space-y-2">
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:privacy@ussalarycalculator.com"
                    className="text-blue-600 hover:underline"
                  >
                    privacy@ussalarycalculator.com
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

        {/* Bottom CTA */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Your Privacy is Protected</h3>
          <p className="text-blue-100 mb-6">
            We're committed to transparency. Use our calculators with
            confidence.
          </p>
          <a
            href="/salary-calculator"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg"
          >
            Try Calculator Now
          </a>
        </div>
      </div>
    </div>
  );
}
