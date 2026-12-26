const base = "https://www.finsalary.com";

export default function sitemap() {
  return [
    "/",
    "/blogs",
    "/blogs/credit",
    "/blogs/credit/what-is-a-credit-score",
    "/blogs/credit/what-is-a-good-credit-score",
    "/tools",
    "/tools/loan-comparison-calculator",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({ url: base + path }));
}
