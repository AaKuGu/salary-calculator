import Link from "next/link";
import styles from "../../../tools/loan-comparison-calculator/loan.module.css";
import guide from "./credit-score.module.css";

const sources = {
  score: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-score-en-315/",
  range: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/understand-your-credit-score/",
  report: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-credit-report-and-a-credit-score-en-2069/",
  offers: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/",
  habits: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-and-keep-a-good-credit-score-en-318/",
  timing: "https://www.consumerfinance.gov/ask-cfpb/will-paying-off-my-credit-card-balance-every-month-improve-my-score-en-1293/",
  noScore: "https://files.consumerfinance.gov/f/documents/cfpb_building-a-bridge-to-credit-visibility_report.pdf",
  scores: "https://www.consumerfinance.gov/ask-cfpb/where-can-i-get-my-credit-scores-en-316/",
  reports: "https://consumer.ftc.gov/articles/free-credit-reports",
  errors: "https://consumer.ftc.gov/articles/disputing-errors-your-credit-reports"
};

function Source({href, children}) {
  return <a className={guide.source} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

export const metadata = {
  title: "What Is a Credit Score? A Beginner's Guide",
  description: "Understand how US credit scores work, why loan offers can cost different amounts, and how to check your credit reports with a worked car-loan example.",
  alternates: {canonical: "https://www.finsalary.com/blogs/credit/what-is-a-credit-score"},
  openGraph: {title: "What Is a Credit Score? A Beginner's Guide", description: "One car loan, two rates, nearly $3,500 in extra interest. Understand what your credit score means.", type: "article", locale: "en_US", siteName: "FinSalary"}
};

export default function CreditScoreGuide() {
  return <main className="fs-main">
    <header className={styles.hero}>
      <div className={styles.articleWidth}>
        <Link className="fs-textlink" href="/blogs/credit">← Credit &amp; Borrowing</Link>
        <div className="fs-kicker fs-spaced">FINANCE LIBRARY · CREDIT BASICS</div>
        <h1>What Is a Credit Score?</h1>
        <p>One number can matter when you borrow money. Here is what it tells lenders, what it does not tell them, and how to make sense of it.</p>
        <div className={guide.meta}>FinSalary · US personal finance education · Beginner guide</div>
        <Link className={styles.jump} href="/tools/loan-comparison-calculator#loan-calculator">Just want the loan calculator? <span aria-hidden="true">→</span></Link>
      </div>
    </header>
    <article className={styles.articleWidth+" "+styles.article+" "+guide.guide}>
      <section id="video" className={guide.videoSection} aria-labelledby="video-heading">
        <h2 id="video-heading">Prefer to watch? Start here.</h2>
        <p>Watch our full credit score explainer, or keep reading for the examples and practical next steps.</p>
        <div className={guide.videoFrame}>
          <iframe src="https://www.youtube-nocookie.com/embed/ZqP2WayLMwM" title="Credit Score: What It Is and Why It Matters | FinSalary" width="560" height="315" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowFullScreen />
        </div>
        <a className={guide.source} href="https://www.youtube.com/watch?v=ZqP2WayLMwM" target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
      </section>
      <nav className={guide.contents} aria-label="In this guide"><strong>In this guide</strong><div>
        <a href="#meaning">What a score means</a><a href="#reports">Where it comes from</a><a href="#cost">A $20,000 loan example</a><a href="#factors">What affects your score</a><a href="#myths">Two common myths</a><a href="#check">Check your credit</a>
      </div></nav>
      <section id="meaning">
        <h2>Imagine walking into a bank.</h2>
        <p>You're looking to borrow money. The person reviewing your application may never have met you. They need a way to estimate whether you are likely to repay what you borrow. Your credit score is one piece of that picture.</p>
        <p>A credit score is a number derived from information about your borrowing and repayment history. It is used to estimate lending risk. Many commonly used US scoring models have a range of 300 to 850, although not all models use that range.</p>
        <div className={guide.scoreGraphic} aria-label="Common credit score scale from 300 to 850"><div><span>300</span><span>850</span></div><div className={guide.scale}/><div><span>Generally higher estimated risk</span><span>Generally lower estimated risk</span></div></div>
        <p>A higher score may help you qualify for more favorable borrowing terms, but it does not guarantee an approval or a particular rate. Lenders can consider other information about your application as well. The Consumer Financial Protection Bureau (CFPB) explains these basics in its <Source href={sources.range}>credit score guide</Source>.</p>
      </section>
      <section id="reports">
        <h2>Where does the number come from?</h2>
        <p>Think of a credit report as a record of your credit accounts, not a grade. It can show loans, card balances, limits and repayment history, among other information. A scoring model uses information in that report to produce a number.</p>
        <div className={guide.flow}><div><span>01 · Data</span><strong>Credit report</strong><small>Your borrowing and repayment information</small></div><div aria-hidden="true" className={guide.arrow}>→</div><div><span>02 · Calculation</span><strong>Scoring model</strong><small>A formula evaluates reported information</small></div><div aria-hidden="true" className={guide.arrow}>→</div><div><span>03 · Result</span><strong>Credit score</strong><small>A numerical estimate of risk</small></div></div>
        <p>That distinction matters when you spot a problem. Checking a score shows you a result; checking your report helps you identify the underlying information. Read the <Source href={sources.report}>CFPB's explanation of reports versus scores</Source>.</p>
        <h3>Why might two apps show different scores?</h3>
        <p>Imagine one bank app displays 710 and another displays 725. Neither number is automatically wrong. They may use different models, different credit bureau information, or information from different dates. The score a lender uses may not be the same as the score you see in an app. The <Source href={sources.score}>CFPB's credit score overview</Source> explains why this happens.</p>
      </section>
      <section id="cost">
        <h2>Why should you care? Let's look at a car loan.</h2>
        <p>Suppose you're financing the same $20,000 car loan for five years. Two lenders quote fixed annual interest rates of 6% and 12%. Both examples use 60 monthly payments and no additional fees.</p>
        <div className={styles.story}><div><span>OFFER A · 6% fixed rate</span><strong>$386.66</strong><small>Estimated monthly payment</small></div><div><span>OFFER B · 12% fixed rate</span><strong>$444.89</strong><small>Estimated monthly payment</small></div></div>
        <div className={guide.cost}><span>EXTRA INTEREST OVER 5 YEARS</span><strong>≈ $3,494</strong><small>About $58 more per month. Calculated using unrounded monthly payments.</small></div>
        <p>Why does a $58 difference matter? It repeats 60 times. Offer A costs about $3,199 in interest, while Offer B costs about $6,693. These are illustrative rates, not quotes based on any specific credit score. A score is only one of the factors affecting the terms you might receive.</p>
        <aside className={guide.tool}><div className="fs-kicker">MAKE THE NUMBERS YOUR OWN</div><h3>Try the Loan Comparison Calculator</h3><p>Open our existing calculator, load the car example, or change the amount, term and rates to compare two offers of your own. You do not need to enter a credit score or sign in.</p><Link className="fs-button" href="/tools/loan-comparison-calculator#loan-calculator">Open calculator →</Link></aside>
        <p>When you have real quotes, check the loan's annual percentage rate (APR), fees, term and total repayment, rather than judging by the monthly payment alone. For a practical checklist, see the <Source href={sources.offers}>CFPB's guide to comparing auto loan offers</Source>.</p>
      </section>
      <section id="factors">
        <h2>What affects a credit score?</h2>
        <p>Different scoring models weigh information differently. Instead of memorizing one set of percentages as universal, focus on the underlying habits.</p>
        <dl className={styles.definitions}><div><dt>Repayment history</dt><dd>Paying accounts on schedule matters. Late payments reported to the credit bureaus can negatively affect scores.</dd></div><div><dt>Balances relative to limits</dt><dd>Models can consider how much available revolving credit you are using. Lower reported balances generally help.</dd></div><div><dt>Account history</dt><dd>The age of your credit accounts and recent credit applications can matter, as can the types of accounts in your report. You do not need to borrow just to add another account type.</dd></div></dl>
        <p>See the <Source href={sources.habits}>CFPB's guidance on getting and keeping a good credit score</Source> for more about these habits.</p>
        <h3>What is credit utilization?</h3><p>Imagine a credit card with a $3,000 limit and a $600 reported balance. Credit utilization is the share of available revolving credit represented by that balance.</p>
        <div className={guide.util}><strong>$600 ÷ $3,000 = 20%</strong><div aria-label="20 percent of available credit used"><span/></div><small>Illustrative single-card utilization; a scoring model may also consider other accounts.</small></div>
        <p>A balance can be reported before your payment goes through. That is one reason a score can move even when you pay on time. The <Source href={sources.timing}>CFPB explains how reporting timing and card payments can affect scores</Source>.</p>
      </section>
      <section id="myths">
        <h2>Two myths worth clearing up.</h2>
        <div className={guide.myth}><span>MYTH 01</span><h3>“I need to pay credit card interest to build credit.”</h3><p>Not true. You do not need to carry a balance from month to month to build credit. Paying your statement balance in full when due, when possible, can reduce interest costs. See the <Source href={sources.habits}>CFPB's credit habits guidance</Source>.</p></div>
        <div className={guide.myth}><span>MYTH 02</span><h3>“If I've never borrowed, my credit score is zero.”</h3><p>Not necessarily. A person may have too little credit history for a particular model to produce a score at all. That is different from receiving a low score. The CFPB discusses <Source href={sources.noScore}>credit files with insufficient scoring information</Source> in its credit visibility research.</p></div>
        <p>Your score is not a measurement of your income, wealth or worth as a person. It is a financial estimate based on specific reported data.</p>
      </section>
      <section id="check">
        <h2>Where can you check your credit?</h2>
        <p>Start with your credit reports. In the US, you can get free online reports from the three nationwide credit bureaus each week through <Source href="https://www.annualcreditreport.com/">AnnualCreditReport.com</Source>. The <Source href={sources.reports}>Federal Trade Commission's free credit report guide</Source> explains how to use the authorized site and avoid impostors.</p>
        <p>For a numerical credit score, check whether your bank or card issuer offers one. A report and a score are not the same product. Review the <Source href={sources.scores}>CFPB's list of ways to obtain a score</Source> before purchasing any service.</p>
        <h3>What should you look for?</h3><ul className={guide.list}><li>Accounts you do not recognize.</li><li>Incorrect balances, payment history or account status.</li><li>Information belonging to someone else.</li></ul><p>If you find something inaccurate, the <Source href={sources.errors}>FTC's guide to disputing credit report errors</Source> explains the next steps.</p>
      </section>
      <section className={styles.takeaway}><h2>Your next step</h2><p>Check your credit reports, keep track of payments and compare real offers before borrowing. A credit score is useful information, not your identity.</p><Link className="fs-textlink" href="/tools/loan-comparison-calculator">Explore the Loan Comparison Calculator →</Link></section>
      <section className={styles.references}><h2>About this guide</h2><p>FinSalary creates beginner-friendly educational content using original examples and authoritative public sources. This guide was prepared with AI-assisted drafting and checked against CFPB and FTC resources; the example assumes standard fixed-rate amortization with no extra fees. It is educational information, not individualized financial advice.</p><p>Sources checked December 23, 2026. We link directly to the applicable official information throughout the guide.</p></section>
    </article>
  </main>;
}
