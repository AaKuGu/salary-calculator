export const metadata = {
  title: "Contact FinSalary",
  description: "Contact information and official social profiles for FinSalary.",
};

export default function Contact() {
  return (
    <main className="fs-main">
      <section className="fs-pagehero">
        <div className="fs-wrap">
          <div className="fs-kicker">CONTACT</div>
          <h1>Get in touch.</h1>
          <p>Questions, feedback and partnership inquiries are welcome.</p>
        </div>
      </section>
      <section className="fs-wrap fs-section">
        <div className="fs-card fs-readable">
          <h2>Email FinSalary</h2>
          <p>Have a question, feedback about a guide or tool, a correction, or a partnership inquiry? Email us directly.</p>
          <a className="fs-button" href="mailto:contact@finsalary.com">contact@finsalary.com ↗</a>
          <p className="fs-spaced">This opens your email app. Please do not include sensitive personal or financial information.</p>
          <p>For updates, follow our official social channels below.</p>
        </div>
      </section>
    </main>
  );
}
