// "use client";

// import React, { useState } from "react";
// import {
//   DollarSign,
//   TrendingUp,
//   Calculator,
//   Info,
//   ChevronDown,
//   ChevronUp,
// } from "lucide-react";

// const SalaryCalculator = () => {
//   const [salary, setSalary] = useState("75000");
//   const [state, setState] = useState("california");
//   const [showComparison, setShowComparison] = useState(false);
//   const [activeTab, setActiveTab] = useState("annual");

//   // Tax rates by state (simplified - you'll need to use actual tax brackets)
//   const taxData = {
//     california: { state: 9.3, federal: 22, fica: 7.65, name: "California" },
//     texas: { state: 0, federal: 22, fica: 7.65, name: "Texas" },
//     newyork: { state: 6.85, federal: 22, fica: 7.65, name: "New York" },
//     florida: { state: 0, federal: 22, fica: 7.65, name: "Florida" },
//     washington: { state: 0, federal: 22, fica: 7.65, name: "Washington" },
//     massachusetts: {
//       state: 5.0,
//       federal: 22,
//       fica: 7.65,
//       name: "Massachusetts",
//     },
//     pennsylvania: {
//       state: 3.07,
//       federal: 22,
//       fica: 7.65,
//       name: "Pennsylvania",
//     },
//     illinois: { state: 4.95, federal: 22, fica: 7.65, name: "Illinois" },
//     ohio: { state: 3.99, federal: 22, fica: 7.65, name: "Ohio" },
//     georgia: { state: 5.75, federal: 22, fica: 7.65, name: "Georgia" },
//   };

//   const calculateTakeHome = (grossSalary, stateKey) => {
//     const gross = parseFloat(grossSalary) || 0;
//     const taxes = taxData[stateKey];

//     const federalTax = gross * (taxes.federal / 100);
//     const stateTax = gross * (taxes.state / 100);
//     const ficaTax = gross * (taxes.fica / 100);
//     const totalTax = federalTax + stateTax + ficaTax;
//     const takeHome = gross - totalTax;

//     return {
//       gross,
//       federal: federalTax,
//       state: stateTax,
//       fica: ficaTax,
//       total: totalTax,
//       takeHome,
//       monthly: takeHome / 12,
//       biweekly: takeHome / 26,
//       weekly: takeHome / 52,
//     };
//   };

//   const result = calculateTakeHome(salary, state);
//   const comparisonStates = [
//     "texas",
//     "florida",
//     "california",
//     "newyork",
//     "washington",
//   ];

//   const faqs = [
//     {
//       q: "How accurate is this calculator?",
//       a: "This calculator provides estimates based on standard federal and state tax rates. Your actual take-home pay may vary based on deductions, credits, and other factors. Consult a tax professional for personalized advice.",
//     },
//     {
//       q: "What is FICA tax?",
//       a: "FICA (Federal Insurance Contributions Act) includes Social Security (6.2%) and Medicare (1.45%) taxes. Everyone pays 7.65% total on their wages up to certain limits.",
//     },
//     {
//       q: "Which states have no income tax?",
//       a: "Nine states have no state income tax: Alaska, Florida, Nevada, South Dakota, Tennessee, Texas, Washington, and Wyoming. New Hampshire only taxes dividends and interest.",
//     },
//     {
//       q: "How much should I save from my paycheck?",
//       a: "Financial experts recommend the 50/30/20 rule: 50% for needs, 30% for wants, and 20% for savings. On a $75,000 salary, aim to save at least $1,000-1,500 monthly.",
//     },
//     {
//       q: "Does this include health insurance deductions?",
//       a: "No, this calculator only shows tax deductions. Your actual take-home will be lower after health insurance, 401(k) contributions, and other benefits are deducted.",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
//       {/* Ad Unit Placeholder - Top Banner */}
//       <div className="bg-gray-200 text-center py-4 text-gray-500 text-sm">
//         Ad Space 728x90 - Top Banner
//       </div>

//       {/* Header */}
//       <div className="max-w-6xl mx-auto px-4 py-8">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             US Salary Calculator 2025
//           </h1>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//             Calculate your exact take-home pay after federal and state taxes.
//             See what you'll actually earn in all 50 states.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-4 mb-8">
//           <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
//             <div className="flex items-center mb-2">
//               <Calculator className="w-6 h-6 text-blue-500 mr-2" />
//               <h3 className="font-semibold text-gray-900">Accurate</h3>
//             </div>
//             <p className="text-gray-600 text-sm">Based on 2025 tax rates</p>
//           </div>
//           <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
//             <div className="flex items-center mb-2">
//               <TrendingUp className="w-6 h-6 text-green-500 mr-2" />
//               <h3 className="font-semibold text-gray-900">All 50 States</h3>
//             </div>
//             <p className="text-gray-600 text-sm">Compare any location</p>
//           </div>
//           <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
//             <div className="flex items-center mb-2">
//               <DollarSign className="w-6 h-6 text-purple-500 mr-2" />
//               <h3 className="font-semibold text-gray-900">Free Forever</h3>
//             </div>
//             <p className="text-gray-600 text-sm">No signup required</p>
//           </div>
//         </div>

//         {/* Calculator Section */}
//         <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
//           <h2 className="text-2xl font-bold text-gray-900 mb-6">
//             Calculate Your Take-Home Pay
//           </h2>

//           <div className="grid md:grid-cols-2 gap-6 mb-8">
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">
//                 Annual Salary
//               </label>
//               <div className="relative">
//                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">
//                   $
//                 </span>
//                 <input
//                   type="number"
//                   value={salary}
//                   onChange={(e) => setSalary(e.target.value)}
//                   className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg text-lg focus:border-blue-500 focus:outline-none"
//                   placeholder="75000"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">
//                 Select State
//               </label>
//               <select
//                 value={state}
//                 onChange={(e) => setState(e.target.value)}
//                 className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-lg focus:border-blue-500 focus:outline-none"
//               >
//                 {Object.entries(taxData).map(([key, data]) => (
//                   <option key={key} value={key}>
//                     {data.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Results */}
//           <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 mb-6 border-2 border-green-200">
//             <div className="text-center mb-4">
//               <p className="text-gray-600 text-sm font-medium mb-1">
//                 Your Annual Take-Home Pay
//               </p>
//               <p className="text-5xl font-bold text-green-600">
//                 $
//                 {result.takeHome?.toLocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}
//               </p>
//               <p className="text-gray-500 text-sm mt-2">
//                 That's $
//                 {result.monthly?.tolocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}{" "}
//                 per month
//               </p>
//             </div>

//             {/* Tabs */}
//             <div className="flex gap-2 justify-center mb-4">
//               {["annual", "monthly", "biweekly", "weekly"].map((tab) => (
//                 <button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
//                     activeTab === tab
//                       ? "bg-green-600 text-white"
//                       : "bg-white text-gray-600 hover:bg-gray-100"
//                   }`}
//                 >
//                   {tab}
//                 </button>
//               ))}
//             </div>

//             <div className="text-center">
//               <p className="text-3xl font-bold text-gray-900">
//                 $
//                 {result[activeTab]?.tolocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}
//               </p>
//               <p className="text-gray-500 text-sm capitalize">
//                 per{" "}
//                 {activeTab === "annual" ? "year" : activeTab.replace("ly", "")}
//               </p>
//             </div>
//           </div>

//           {/* Tax Breakdown */}
//           <div className="space-y-3">
//             <h3 className="font-semibold text-gray-900 mb-3">Tax Breakdown</h3>

//             <div className="flex justify-between items-center py-2 border-b">
//               <span className="text-gray-600">Gross Salary</span>
//               <span className="font-semibold text-gray-900">
//                 $
//                 {result.gross?.tolocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}
//               </span>
//             </div>

//             <div className="flex justify-between items-center py-2">
//               <span className="text-gray-600">Federal Tax (22%)</span>
//               <span className="font-medium text-red-600">
//                 -$
//                 {result.federal?.tolocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}
//               </span>
//             </div>

//             <div className="flex justify-between items-center py-2">
//               <span className="text-gray-600">
//                 State Tax ({taxData[state].state}%)
//               </span>
//               <span className="font-medium text-red-600">
//                 -$
//                 {result.state?.tolocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}
//               </span>
//             </div>

//             <div className="flex justify-between items-center py-2 border-b">
//               <span className="text-gray-600">FICA Tax (7.65%)</span>
//               <span className="font-medium text-red-600">
//                 -$
//                 {result.fica?.tolocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}
//               </span>
//             </div>

//             <div className="flex justify-between items-center py-3 bg-gray-50 px-4 rounded-lg">
//               <span className="font-semibold text-gray-900">Total Tax</span>
//               <span className="font-bold text-red-600 text-lg">
//                 -$
//                 {result.total?.tolocaleString("en-US", {
//                   maximumFractionDigits: 0,
//                 })}
//               </span>
//             </div>
//           </div>

//           {/* Visual Chart */}
//           <div className="mt-8">
//             <h3 className="font-semibold text-gray-900 mb-4">
//               Where Your Money Goes
//             </h3>
//             <div className="space-y-3">
//               <div>
//                 <div className="flex justify-between text-sm mb-1">
//                   <span className="text-gray-600">Take-Home Pay</span>
//                   <span className="font-medium">
//                     {((result.takeHome / result.gross) * 100).toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
//                   <div
//                     className="h-full bg-green-500"
//                     style={{
//                       width: `${(result.takeHome / result.gross) * 100}%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between text-sm mb-1">
//                   <span className="text-gray-600">Federal Tax</span>
//                   <span className="font-medium">
//                     {((result.federal / result.gross) * 100).toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
//                   <div
//                     className="h-full bg-red-500"
//                     style={{
//                       width: `${(result.federal / result.gross) * 100}%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between text-sm mb-1">
//                   <span className="text-gray-600">State Tax</span>
//                   <span className="font-medium">
//                     {((result.state / result.gross) * 100).toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
//                   <div
//                     className="h-full bg-orange-500"
//                     style={{ width: `${(result.state / result.gross) * 100}%` }}
//                   ></div>
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between text-sm mb-1">
//                   <span className="text-gray-600">FICA Tax</span>
//                   <span className="font-medium">
//                     {((result.fica / result.gross) * 100).toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
//                   <div
//                     className="h-full bg-yellow-500"
//                     style={{ width: `${(result.fica / result.gross) * 100}%` }}
//                   ></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Ad Unit Placeholder - Mid Content */}
//         <div className="bg-gray-200 text-center py-4 text-gray-500 text-sm mb-8 rounded-lg">
//           Ad Space 728x90 - Mid Content
//         </div>

//         {/* Why This Matters Section */}
//         <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
//           <div className="flex items-center mb-4">
//             <Info className="w-6 h-6 text-blue-500 mr-2" />
//             <h2 className="text-2xl font-bold text-gray-900">
//               Why This Matters
//             </h2>
//           </div>

//           <div className="prose max-w-none text-gray-600">
//             <p className="mb-4">
//               Understanding your take-home pay is crucial when evaluating job
//               offers, planning your budget, or considering a move to a different
//               state. Many people are surprised to learn how much taxes reduce
//               their gross salary.
//             </p>

//             <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
//               The Real Cost of Living
//             </h3>
//             <p className="mb-4">
//               A $100,000 salary in California might seem impressive, but after
//               taxes, you'll take home about $70,000. Compare that to Texas or
//               Florida, where the same salary nets you $77,000 - that's an extra
//               $7,000 per year, or $583 per month.
//             </p>

//             <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
//               State Tax Differences
//             </h3>
//             <p className="mb-4">
//               Nine US states have no income tax: Alaska, Florida, Nevada, South
//               Dakota, Tennessee, Texas, Washington, and Wyoming. Living in these
//               states can save you thousands annually compared to high-tax states
//               like California (13.3% top rate) or New York (10.9% top rate).
//             </p>

//             <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
//               Planning Your Finances
//             </h3>
//             <p>
//               Knowing your exact take-home pay helps you budget for rent,
//               savings, investments, and lifestyle expenses. Financial advisors
//               recommend spending no more than 30% of your take-home pay on
//               housing.
//             </p>
//           </div>
//         </div>

//         {/* State Comparison */}
//         <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
//           <button
//             onClick={() => setShowComparison(!showComparison)}
//             className="flex items-center justify-between w-full mb-4"
//           >
//             <h2 className="text-2xl font-bold text-gray-900">
//               Compare Across States
//             </h2>
//             {showComparison ? (
//               <ChevronUp className="w-6 h-6 text-gray-500" />
//             ) : (
//               <ChevronDown className="w-6 h-6 text-gray-500" />
//             )}
//           </button>

//           {showComparison && (
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead>
//                   <tr className="border-b-2 border-gray-200">
//                     <th className="text-left py-3 px-4 font-semibold text-gray-900">
//                       State
//                     </th>
//                     <th className="text-right py-3 px-4 font-semibold text-gray-900">
//                       State Tax
//                     </th>
//                     <th className="text-right py-3 px-4 font-semibold text-gray-900">
//                       Total Tax
//                     </th>
//                     <th className="text-right py-3 px-4 font-semibold text-gray-900">
//                       Take-Home
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {comparisonStates.map((stateKey) => {
//                     const calc = calculateTakeHome(salary, stateKey);
//                     const isHighlighted = stateKey === state;
//                     return (
//                       <tr
//                         key={stateKey}
//                         className={`border-b border-gray-100 ${
//                           isHighlighted ? "bg-blue-50" : ""
//                         }`}
//                       >
//                         <td className="py-3 px-4 font-medium text-gray-900">
//                           {taxData[stateKey].name}
//                         </td>
//                         <td className="py-3 px-4 text-right text-gray-600">
//                           {taxData[stateKey].state}%
//                         </td>
//                         <td className="py-3 px-4 text-right text-red-600 font-medium">
//                           $
//                           {calc.total?.tolocaleString("en-US", {
//                             maximumFractionDigits: 0,
//                           })}
//                         </td>
//                         <td className="py-3 px-4 text-right text-green-600 font-bold">
//                           $
//                           {calc.takeHome?.tolocaleString("en-US", {
//                             maximumFractionDigits: 0,
//                           })}
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//               <p className="text-sm text-gray-500 mt-4 text-center">
//                 See how the same salary compares across different states
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Ad Unit Placeholder - Before FAQ */}
//         <div className="bg-gray-200 text-center py-4 text-gray-500 text-sm mb-8 rounded-lg">
//           Ad Space 336x280 - Rectangle
//         </div>

//         {/* FAQ Section */}
//         <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
//           <h2 className="text-2xl font-bold text-gray-900 mb-6">
//             Frequently Asked Questions
//           </h2>

//           <div className="space-y-4">
//             {faqs.map((faq, index) => (
//               <details
//                 key={index}
//                 className="group border-b border-gray-200 pb-4"
//               >
//                 <summary className="flex justify-between items-center cursor-pointer list-none">
//                   <h3 className="font-semibold text-gray-900 text-lg">
//                     {faq.q}
//                   </h3>
//                   <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
//                 </summary>
//                 <p className="text-gray-600 mt-3 leading-relaxed">{faq.a}</p>
//               </details>
//             ))}
//           </div>
//         </div>

//         {/* CTA Section */}
//         <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-center text-white mb-8">
//           <h2 className="text-3xl font-bold mb-4">
//             Ready to Negotiate Your Salary?
//           </h2>
//           <p className="text-xl mb-6 text-blue-100">
//             Know your worth. Calculate your take-home pay for any job offer.
//           </p>
//           <button
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
//           >
//             Try Another State
//           </button>
//         </div>

//         {/* Ad Unit Placeholder - Bottom */}
//         <div className="bg-gray-200 text-center py-4 text-gray-500 text-sm rounded-lg">
//           Ad Space 728x90 - Bottom Banner
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="bg-gray-900 text-white py-8 mt-12">
//         <div className="max-w-6xl mx-auto px-4 text-center">
//           <p className="text-gray-400 text-sm">
//             © 2025 US Salary Calculator. Estimates based on 2025 tax rates.
//             Consult a tax professional for personalized advice.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SalaryCalculator;


import React from 'react'

const page = () => {
  return (
    <div>
      
    </div>
  )
}

export default page
