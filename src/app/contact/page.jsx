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
          <h2>Contact details</h2>
          <p>Our public email address is being set up. Please check back for email contact details.</p>
          <p>For updates, follow our official social channels below.</p>
          <a className="fs-button" href="https://www.instagram.com/finsalary/" target="_blank" rel="noopener noreferrer">
            FinSalary on Instagram
          </a>
          <p className="fs-spaced">Please do not share sensitive financial information through social media.</p>
        </div>
      </section>
    </main>
  );
}
