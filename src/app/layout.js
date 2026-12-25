import localFont from "next/font/local";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AnalyticsConsent from "./components/AnalyticsConsent";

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

export const metadata = { title: {default:"FinSalary | Understand Money. Build Wealth.",template:"%s | FinSalary"}, description:"Plain-English personal finance guides, real-life examples and practical tools for US workers and families.", authors:[{name:"FinSalary"}],openGraph:{title:"FinSalary | Understand Money. Build Wealth.",description:"Learn it. Calculate it. Apply it.",type:"website",locale:"en_US",siteName:"FinSalary"},robots:process.env.VERCEL_ENV==="preview"?{index:false,follow:false}:{index:true,follow:true}};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        <AnalyticsConsent enabled={process.env.VERCEL_ENV === "production"} />
      </body>
    </html>
  );
}
