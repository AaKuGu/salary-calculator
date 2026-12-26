import Link from "next/link";
import LoanCalculator from "../../../tools/loan-comparison-calculator/LoanCalculator";
import styles from "../../../tools/loan-comparison-calculator/loan.module.css";
import guide from "../what-is-a-credit-score/credit-score.module.css";
import bands from "./score-bands.module.css";

const sources = {
  fico: "https://www.myfico.com/credit-education/what-is-a-fico-score",
  vantage: "https://www.vantagescore.com/consumers/blog/the-complete-guide-to-your-vantagescore/",
  multiple: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/understand-your-credit-score/",
  rates: "https://www.consumerfinance.gov/ask-cfpb/how-does-a-lender-decide-what-interest-rate-to-offer-me-on-an-auto-loan-en-765/",
  denial: "https://www.consumerfinance.gov/ask-cfpb/my-credit-application-was-denied-because-of-my-credit-report-what-can-i-do-en-1253/",
  offers: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/",
  habits: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-and-keep-a-good-credit-score-en-318/"
};

const ficoBands = [
  ["300–579", "Poor", "low"],
  ["580–669", "Fair", "fair"],
  ["670–739", "Good", "good"],
  ["740–799", "Very good", "veryGood"],
  ["800–850", "Exceptional", "excellent"],
];
const vantageBands = [
  ["300–600", "Subprime", "low"],
  ["601–660", "Near prime", "fair"],
  ["661–780", "Prime", "good"],
  ["781–850", "Superprime", "excellent"],
];

function Source({href, children}) {
  return <a className={guide.source} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

function ScoreBands({items, label}) {
  return <div className={bands.bandList} role="group" aria-label={label}>
    <div className={bands.bandHeading}><span>Score range</span><span>Rating</span></div>
    {items.map(([range, name, tone]) => <div className={bands.bandRow} key={range}>
      <span className={bands.range}>{range}</span>
      <span className={bands.rating}><i aria-hidden="true" className={bands[tone]}/>{name}</span>
    </div>)}
  </div>;
}

export const metadata = {
  title: "What Is a Good Credit Score? FICO and VantageScore Explained",
  description: "A base FICO score of 670–739 is good. Learn how the credit score ranges differ, why an 800 score is not a guarantee, and compare two car loan offers.",
  alternates: {canonical:"https://www.finsalary.com/blogs/credit/what-is-a-good-credit-score"},
  openGraph: {title:"What Is a Good Credit Score?",description:"Understand the score ranges, realistic borrowing expectations and how to compare loan costs.",type:"article",locale:"en_US",siteName:"FinSalary"}
};

export default function GoodCreditScoreGuide() {
  return <main className="fs-main">
    <header className={styles.hero}><div className={styles.articleWidth}>
      <Link className="fs-textlink" href="/blogs/credit">← Credit &amp; Borrowing</Link>
      <div className="fs-kicker fs-spaced">FINANCE LIBRARY · CREDIT SCORES</div>
      <h1>What Is a Good Credit Score?</h1>
      <p>In the commonly used base FICO® model, <strong>670–739 is a good credit score.</strong> But even an 800 score cannot guarantee a loan approval. Here is what the score actually means for your next money decision.</p>
      <div className={guide.meta}>FinSalary · US personal finance education · Beginner guide</div>
      <a className={styles.jump} href="#loan-calculator">Compare your loan offers <span aria-hidden="true">↓</span></a>
    </div></header>
    <article className={styles.articleWidth+" "+styles.article+" "+guide.guide}>
      <section id="video" className={guide.videoSection} aria-labelledby="video-heading">
        <h2 id="video-heading">Prefer to watch?</h2>
        <p>Watch our companion video for the score ranges and real-world examples, or keep reading below. Playback is available once the video is published on YouTube.</p>
        <div className={guide.videoFrame}>
          <iframe src="https://www.youtube-nocookie.com/embed/_wWRB15FV7w" title="What Is a Good Credit Score? | FinSalary" width="560" height="315" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowFullScreen />
        </div>
        <a className={guide.source} href="https://www.youtube.com/watch?v=_wWRB15FV7w" target="_blank" rel="noopener noreferrer">Open the video on YouTube <span aria-hidden="true">↗</span></a>
      </section>
      <nav className={guide.contents} aria-label="In this guide"><strong>In this guide</strong><div>
        <a href="#ranges">The FICO score ranges</a><a href="#models">FICO vs. VantageScore</a><a href="#perfect">Do you need an 850?</a><a href="#approval">Why high scores can be denied</a><a href="#cost">Compare two car loans</a><a href="#next">Practical next steps</a>
      </div></nav>
      <section id="ranges">
        <h2>First, find where your score fits.</h2>
        <p>Imagine opening your banking app and seeing a score of 720. Is that good? If the app is showing a base FICO score, yes. FICO groups scores on its 300–850 scale into five bands.</p>
        <ScoreBands items={ficoBands} label="Base FICO credit score ranges"/>
        <p>At 720 you are in the Good band. At 750 you are in the Very Good band. These bands help you interpret your score, but they are not universal approval requirements. See <Source href={sources.fico}>FICO's official credit score ranges</Source>.</p>
      </section>
      <section id="models">
        <h2>Which score are you looking at?</h2>
        <p>Another common model is VantageScore 4.0. Its scale also runs from 300 to 850, but it uses different labels and thresholds.</p>
        <ScoreBands items={vantageBands} label="VantageScore 4.0 credit score ranges"/>
        <p>For example, 700 is Good under base FICO and Prime under VantageScore 4.0. A 760 is Very Good under base FICO but Prime under VantageScore 4.0. See <Source href={sources.vantage}>VantageScore's own explanation of its score bands</Source>.</p>
        <p>Different lenders use different models, versions and information sources. Two apps can give you different numbers even when you have not missed a payment. The <Source href={sources.multiple}>CFPB's guide to understanding credit scores</Source> explains why you have more than one score.</p>
        <aside className={guide.tool}><div className="fs-kicker">NEW TO CREDIT SCORES?</div><h3>Start with the basics.</h3><p>Learn what the number measures, where it comes from and how it differs from your credit report.</p><Link className="fs-textlink" href="/blogs/credit/what-is-a-credit-score">Read What Is a Credit Score? →</Link></aside>
      </section>
      <section id="perfect">
        <h2>Do you really need a perfect 850?</h2>
        <p>Suppose two friends apply for similar car loans. One has a score of 760 and the other has 850. Does the person with 850 automatically get a cheaper loan?</p>
        <div className={styles.story}><div><span>BORROWER A</span><strong>760</strong><small>Very good base FICO score</small></div><div><span>BORROWER B</span><strong>850</strong><small>Exceptional base FICO score</small></div></div>
        <p>Not necessarily. A lender may use pricing tiers, so two eligible borrowers above a cutoff can receive the same rate. The cutoff and rate depend on the lender and loan product, not a universal score rule. A stronger score can help, but chasing a perfect score at the expense of your finances is not a useful goal.</p>
        <p>Do not take out an unnecessary loan just for a few extra points. Focus on on-time payments, manageable balances and credit you genuinely need. Consult the <Source href={sources.habits}>CFPB's guidance on building and keeping good credit</Source>.</p>
      </section>
      <section id="approval">
        <h2>Why can an 800 score still be denied?</h2>
        <p>A score estimates credit risk based on credit information. A lender may also look at your income, existing debts, credit history, the amount you want to borrow and other criteria. A borrower with a high score and heavy monthly debt might not qualify, while another with a lower score and more manageable obligations may receive an offer. Neither outcome is guaranteed.</p>
        <div className={guide.flow}><div><span>01</span><strong>Credit score</strong><small>Estimated credit risk</small></div><div className={guide.arrow} aria-hidden="true">+</div><div><span>02</span><strong>Income &amp; debt</strong><small>Ability to repay</small></div><div className={guide.arrow} aria-hidden="true">→</div><div><span>03</span><strong>Lender review</strong><small>Product-specific requirements</small></div></div>
        <p>The <Source href={sources.rates}>CFPB explains the factors auto lenders consider</Source> when setting rates. If an application is rejected, read the adverse action notice: lenders generally must provide the main reasons or explain how to request them. Rather than guessing what went wrong, use the <Source href={sources.denial}>CFPB's guidance on credit application denials</Source>.</p>
      </section>
      <section id="cost">
        <h2>What does a better rate actually save you?</h2>
        <p>Now imagine you need to borrow $15,000 for a car and repay it over five years. Two lenders give you hypothetical offers: a fixed annual interest rate of 7% and one of 9%. Both assume 60 monthly payments, equal principal, and no extra fees.</p>
        <div className={styles.story}><div><span>OFFER A · 7% fixed rate</span><strong>$297.02</strong><small>Estimated monthly payment</small></div><div><span>OFFER B · 9% fixed rate</span><strong>$311.38</strong><small>Estimated monthly payment</small></div></div>
        <div className={guide.cost}><span>EXTRA INTEREST OVER FIVE YEARS</span><strong>$861.44</strong><small>Offer A: $2,821.08 interest. Offer B: $3,682.52 interest. Calculated before rounding.</small></div>
        <p>The monthly difference is about $14.36, but it adds up over 60 payments. These rates are not predictions based on any credit score. They simply show why comparing actual offers matters.</p>
        <p>Find the amount financed, repayment term and fixed interest rates in your own written offers. Compare APR, fees and total repayment too: a smaller payment can sometimes come with a longer and more expensive loan. See the <Source href={sources.offers}>CFPB's auto-loan comparison guidance</Source>.</p>
      </section>
      <LoanCalculator primaryExample={{amount:"15000",months:"60",rateA:"7",rateB:"9"}}/>
      <section id="next" className={styles.takeaway}>
        <h2>What should you do next?</h2>
        <p>Know which scoring model you are looking at. Pay bills on time, keep balances manageable, and check your credit reports for errors. When you borrow, compare real offers and the total cost instead of chasing a perfect score.</p>
        <Link className="fs-textlink" href="/blogs/credit/what-is-a-credit-score">Explore the first credit score guide →</Link>
      </section>
      <section className={styles.references}><h2>About this guide</h2><p>FinSalary creates beginner-friendly educational content using original examples and authoritative US sources. This guide was prepared with AI-assisted drafting and checked against FICO, VantageScore and CFPB resources on December 26, 2026. The loan example assumes a standard fixed-rate amortizing loan and no additional fees. This is educational information, not individualized financial advice.</p></section>
    </article>
  </main>;
}
