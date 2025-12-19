import localFont from "next/font/local";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: {
    default: "FinSalary - Free US Salary & Finance Calculators",
    template: "%s | FinSalary",
  },
  description:
    "Free salary calculator for all 50 US states. Calculate your take-home pay after federal, state, and FICA taxes. Instant, accurate, and 100% free.",
  keywords: [
    "salary calculator",
    "take home pay calculator",
    "paycheck calculator",
    "tax calculator",
    "US salary",
    "net pay calculator",
  ],
  authors: [{ name: "FinSalary" }],
  openGraph: {
    title: "FinSalary - Free US Salary Calculator",
    description:
      "Calculate your take-home pay across all 50 US states. Fast, accurate, and completely free.",
    type: "website",
    locale: "en_US",
    siteName: "FinSalary",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
