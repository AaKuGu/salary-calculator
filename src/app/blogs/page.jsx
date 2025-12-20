import React from "react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Salary & Finance Blogs | Expert Career Advice - FinSalary",
  description:
    "Expert advice on salary negotiations, taxes, personal finance, and career growth. Free guides to help you maximize your take-home pay.",
};

const blogs = [
  {
    slug: "how-to-negotiate-salary-2024",
    title: "How to Negotiate Your Salary: 10 Proven Strategies for 2024",
    excerpt:
      "Master the art of salary negotiation with these proven tactics that helped professionals earn 15-30% more in their new roles.",
    date: "December 15, 2024",
    category: "Salary Negotiation",
    image: "/blog/salary-negotiation.jpg",
    readTime: "8 min read",
  },
  {
    slug: "understanding-federal-tax-brackets",
    title: "Understanding Federal Tax Brackets: Complete Guide for 2024",
    excerpt:
      "Decode the US tax system and learn how federal tax brackets actually work to optimize your take-home pay.",
    date: "December 12, 2024",
    category: "Taxes",
    image: "/blog/tax-brackets.jpg",
    readTime: "6 min read",
  },
  {
    slug: "state-income-tax-comparison",
    title: "Best States for Take-Home Pay: Complete Tax Comparison 2024",
    excerpt:
      "Discover which US states let you keep more of your paycheck and how relocating could boost your income by thousands.",
    date: "December 10, 2024",
    category: "Taxes",
    image: "/blog/state-taxes.jpg",
    readTime: "10 min read",
  },
  {
    slug: "maximize-401k-contributions",
    title: "How to Maximize Your 401(k) Contributions in 2024",
    excerpt:
      "Learn the updated contribution limits and smart strategies to build wealth while reducing your taxable income.",
    date: "December 8, 2024",
    category: "Retirement",
    image: "/blog/401k.jpg",
    readTime: "7 min read",
  },
  {
    slug: "side-hustle-tax-guide",
    title: "Side Hustle Taxes: What Every Freelancer Needs to Know",
    excerpt:
      "Navigate self-employment taxes, quarterly payments, and deductions to keep more of your side income.",
    date: "December 5, 2024",
    category: "Taxes",
    image: "/blog/side-hustle.jpg",
    readTime: "9 min read",
  },
  {
    slug: "salary-vs-hourly-which-is-better",
    title: "Salary vs Hourly Pay: Which Option Pays More in 2024?",
    excerpt:
      "Compare the real costs and benefits of salary versus hourly employment to make the best decision for your career.",
    date: "December 3, 2024",
    category: "Career",
    image: "/blog/salary-vs-hourly.jpg",
    readTime: "6 min read",
  },
];

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Salary & Finance Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Expert insights on salary negotiation, tax optimization, and career
            growth. Learn how to maximize your take-home pay and build long-term
            wealth.
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
            >
              {/* Featured Image */}
              <div className="relative h-48 bg-gradient-to-br from-green-100 to-green-200">
                {/* Placeholder - Replace with actual images */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Category & Read Time */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-green-600 uppercase tracking-wide">
                    {blog.category}
                  </span>
                  <span className="text-sm text-gray-500">{blog.readTime}</span>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-green-600 transition-colors">
                  <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
                  {blog.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">{blog.date}</span>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors"
                  >
                    Read More
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State if no blogs */}
        {blogs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No blog posts yet. Check back soon!
            </p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-green-600 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Calculate Your Take-Home Pay
          </h2>
          <p className="text-green-50 text-lg mb-6">
            Use our free salary calculator to see exactly how much you'll earn
            after taxes.
          </p>
          <Link
            href="/salary-calculator"
            className="inline-block bg-white text-green-600 font-bold px-8 py-3 rounded-lg hover:bg-green-50 transition-colors"
          >
            Try Calculator Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
