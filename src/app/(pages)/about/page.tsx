import {
  Dna,
  Microscope,
  ShieldCheck,
  FileCheck2,
  Headphones,
  FlaskConical,
  ClipboardCheck,
  Globe2,
  Lightbulb,
  BookOpenCheck,
  ArrowUpRight,
} from "lucide-react";

const capabilities = [
  {
    icon: Microscope,
    title: "Research context",
    text: "Product information presented for qualified research professionals.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear documentation",
    text: "Policies and available documentation are easier to find and review.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible communication",
    text: "Careful wording that distinguishes verified details from sample content.",
  },
  {
    icon: FlaskConical,
    title: "Organized catalogue",
    text: "A structured browsing experience for exploring research supply information.",
  },
  {
    icon: Headphones,
    title: "Helpful support",
    text: "A clear path to ask questions about products, policies, and orders.",
  },
];

export default function AboutPage() {
  return (
    <main className="nelvo-about">
      <section className="about-hero">
        <div className="hero-copy">
          <span className="eyebrow">About Nelvo Peptides</span>
          <h1>
            Research supply
            <br />
            made <em>clearer.</em>
          </h1>
          <p>
            We are building an information-first experience for laboratory
            research supply in India, designed to make product and support
            details easier to find.
          </p>
          <a className="primary-button" href="/contact">
            Talk to our team <span aria-hidden="true">→</span>
          </a>

          <div className="hero-trust">
            <span><Microscope /> Research context</span>
            <span><ShieldCheck /> Clear policies</span>
            <span><Headphones /> Helpful support</span>
          </div>
        </div>
      </section>

      <section className="about-intro">
        <div className="intro-image" role="img" aria-label="Laboratory equipment">
          <div className="image-caption">
            <Dna size={18} /> INFORMATION BUILT AROUND RESEARCH
          </div>
        </div>

        <div className="intro-copy">
          <span className="eyebrow">Our approach</span>
          <h2>
            Clarity at every
            <br />
            step of the <em>journey.</em>
          </h2>
          <p>
            Research professionals need useful information before they make
            decisions. Our goal is to make catalogue details, policies, and
            support information easier to navigate in one place.
          </p>
          <p>
            We aim to communicate carefully, keep information organized, and
            make it clear when a detail needs to be confirmed directly.
          </p>
          <p className="notice">
            Company, product, quality, and regulatory statements must be
            verified and approved before publication.
          </p>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="section-heading">
          <span className="eyebrow">How we work</span>
          <h2>Our <em>capabilities</em></h2>
          <p>
            A practical foundation for clear information and responsive support.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <article className="capability-card" key={title}>
              <span className="capability-icon"><Icon size={21} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="innovation-section">
        <div className="innovation-image" role="img" aria-label="Research laboratory">
          <div className="image-tag"><Lightbulb size={16} /> LEARN & EXPLORE</div>
        </div>
        <div className="innovation-copy">
          <span className="eyebrow">Progress through clarity</span>
          <h2>Innovation &amp; <em>information</em></h2>
          <p>
            A useful research supply experience starts with information that is
            organized and understandable. We are shaping the site to help
            visitors move from catalogue browsing to relevant documentation and
            support.
          </p>
          <p>
            As the catalogue grows, each published detail should be reviewed
            for accuracy, context, and clarity.
          </p>
          <a className="text-link" href="/products">
            Explore the catalogue <ArrowUpRight size={16} />
          </a>

          <div className="editorial-note">
            <BookOpenCheck size={20} />
            <div>
              <h3>Clear information, carefully presented</h3>
              <p>
                We separate confirmed details from information that still
                requires verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="reach-section">
        <div className="reach-copy">
          <span className="eyebrow">A connected experience</span>
          <h2>Support for research professionals</h2>
          <p>
            Browse information online and contact our team when you need help
            understanding catalogue details or policies.
          </p>
        </div>
        <div className="reach-panel">
          <Globe2 size={34} />
          <div>
            <span className="reach-label">NELVO PEPTIDES</span>
            <h3>Clear information.<br />Helpful conversations.</h3>
          </div>
          <div className="reach-footer">
            <span>Catalogue</span>
            <span>Documentation</span>
            <span>Support</span>
          </div>
        </div>
      </section>

      <section className="standards-section">
        <div className="standards-copy">
          <span className="eyebrow">Accuracy matters</span>
          <h2>Standards &amp; <em>documentation</em></h2>
          <p>
            We intend to publish only the certifications, quality records, and
            regulatory information that apply to the specific company and
            products, after those details have been checked.
          </p>
        </div>
        <div className="standards-list">
          <div><FileCheck2 /><span><strong>Verified details</strong><small>Publish after review</small></span></div>
          <div><ShieldCheck /><span><strong>Clear policies</strong><small>Easy to locate and understand</small></span></div>
          <div><ClipboardCheck /><span><strong>Careful updates</strong><small>Keep public information current</small></span></div>
        </div>
      </section>

      <section className="leadership-section">
        <div className="leadership-image" role="img" aria-label="Professional team portrait" />
        <div className="leadership-copy">
          <span className="eyebrow">Our commitment</span>
          <h2>Responsible communication, <em>every step.</em></h2>
          <p>
            We want every visitor to understand what information is available,
            what needs confirmation, and how to reach the team. That commitment
            guides how we present our catalogue and support content.
          </p>
          <a className="text-link" href="/contact">
            Contact Nelvo Peptides <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="about-cta">
        <div>
          <span className="eyebrow">Need assistance?</span>
          <h2>Let’s make the next step clearer.</h2>
          <p>Contact us with questions about the catalogue, policies, or support.</p>
        </div>
        <a className="light-button" href="/contact">
          Contact us <span aria-hidden="true">→</span>
        </a>
      </section>

      <style>{`
        .nelvo-about {
          --ink: #102534;
          --muted: #526675;
          --cyan: #34c5d2;
          --line: #dce7eb;
          color: var(--ink);
          background: #f5f9fa;
        }

        .about-hero {
          min-height: 500px;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          color: #fff;
          background:
            linear-gradient(90deg, rgba(7,28,40,.92) 0%, rgba(7,28,40,.68) 48%, rgba(7,28,40,.16) 100%),
            url("/About1.png") center / cover no-repeat;
        }

        .hero-copy {
          position: relative;
          z-index: 1;
          width: min(100%, 700px);
          padding: 76px max(calc((100vw - 1180px) / 2), 32px);
          padding-right: 20px;
        }

        .eyebrow {
          display: inline-block;
          color: #168f9e;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .17em;
          text-transform: uppercase;
        }

        .about-hero .eyebrow,
        .about-cta .eyebrow { color: #8be5ec; }

        .about-hero h1 {
          margin: 18px 0 15px;
          font-size: clamp(44px, 6vw, 72px);
          line-height: .99;
          letter-spacing: -.055em;
          font-weight: 750;
        }

        .about-hero h1 em,
        .intro-copy h2 em,
        .section-heading h2 em,
        .innovation-copy h2 em,
        .standards-copy h2 em,
        .leadership-copy h2 em {
          color: #35bdca;
          font-style: normal;
        }

        .hero-copy > p {
          max-width: 470px;
          color: #e0eaed;
          font-size: 15px;
          line-height: 1.7;
        }

        .primary-button, .light-button {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          margin-top: 18px;
          padding: 13px 18px;
          border-radius: 7px;
          background: #48d1dc;
          color: #08202a;
          text-decoration: none;
          font-size: 12px;
          font-weight: 750;
          transition: transform .2s ease, background .2s ease;
        }

        .primary-button:hover, .light-button:hover {
          transform: translateY(-2px);
          background: #75e4eb;
        }

        .hero-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 36px;
        }

        .hero-trust span {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #e2edf0;
          font-size: 10px;
        }

        .hero-trust svg { width: 17px; color: #67d9e2; }

        .about-intro, .innovation-section, .standards-section, .leadership-section {
          max-width: 1180px;
          margin: 0 auto;
          padding: 82px 28px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
        }

        .intro-image, .innovation-image, .leadership-image {
          min-height: 370px;
          position: relative;
          border-radius: 10px;
          overflow: hidden;
          background-color: #d7e7eb;
          background-position: center;
          background-size: cover;
        }

        .intro-image {
          display: flex;
          align-items: flex-end;
          padding: 20px;
          background-image:
            linear-gradient(0deg, rgba(5,28,39,.66), transparent 40%),
            url("/About.png");
        }

        .image-caption {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .12em;
        }

        .intro-copy h2, .section-heading h2, .innovation-copy h2,
        .standards-copy h2, .leadership-copy h2 {
          margin: 13px 0 18px;
          font-size: clamp(32px, 4vw, 46px);
          line-height: 1.08;
          letter-spacing: -.045em;
        }

        .intro-copy p, .innovation-copy p, .standards-copy p,
        .leadership-copy p {
          max-width: 540px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .intro-copy .notice {
          padding: 13px 15px;
          border-left: 3px solid #42c8d4;
          background: #eaf5f6;
          font-size: 12px;
        }

        .capabilities-section {
          padding: 70px max(calc((100vw - 1124px) / 2), 28px) 80px;
          background: #eaf3f5;
        }

        .section-heading { text-align: center; }
        .section-heading > p { margin: -20px 0 32px; color: var(--muted); font-size: 13px; }
        .section-heading h2 { margin-bottom: 30px; }

        .capability-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 13px;
        }

        .capability-card {
          min-height: 180px;
          padding: 20px 16px;
          border: 1px solid #d7e5e8;
          border-radius: 9px;
          background: rgba(255,255,255,.88);
          box-shadow: 0 8px 22px rgba(24,65,76,.04);
        }

        .capability-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 8px;
          color: #1199a9;
          background: #e2f7f8;
        }

        .capability-card h3 { margin: 16px 0 7px; font-size: 13px; }
        .capability-card p { margin: 0; color: var(--muted); font-size: 11px; line-height: 1.6; }

        .innovation-section { grid-template-columns: .85fr 1.15fr; }
        .innovation-image {
          min-height: 440px;
          background-image:
            linear-gradient(0deg, rgba(5,28,39,.3), transparent 45%),
            url("/About.png");
        }

        .image-tag {
          position: absolute;
          left: 16px;
          bottom: 16px;
          display: inline-flex;
          gap: 8px;
          align-items: center;
          padding: 9px 12px;
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 5px;
          color: white;
          background: rgba(8,37,49,.75);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .1em;
        }

        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 8px;
          color: #118b9a;
          text-decoration: none;
          font-size: 12px;
          font-weight: 750;
        }

        .text-link:hover { color: #075965; }

        .editorial-note {
          display: flex;
          gap: 13px;
          margin-top: 27px;
          padding: 17px;
          border: 1px solid var(--line);
          border-radius: 8px;
          background: white;
          color: #168f9e;
        }

        .editorial-note h3 { margin: 0 0 5px; color: var(--ink); font-size: 13px; }
        .editorial-note p { margin: 0; font-size: 11px; }

        .reach-section {
          padding: 68px max(calc((100vw - 1124px) / 2), 28px);
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: 48px;
          align-items: center;
          color: #fff;
          background: #0d2937;
        }

        .reach-copy h2 { max-width: 420px; margin: 13px 0; font-size: clamp(30px, 4vw, 43px); line-height: 1.08; letter-spacing: -.04em; }
        .reach-copy p { max-width: 430px; color: #c5d8de; font-size: 13px; line-height: 1.75; }

        .reach-panel {
          min-height: 250px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid rgba(255,255,255,.16);
          border-radius: 10px;
          background: radial-gradient(circle at 80% 20%, rgba(46,190,205,.2), transparent 42%), #123849;
          color: #7be2e8;
        }

        .reach-label { display: block; margin-top: 23px; color: #8ab5c1; font-size: 9px; font-weight: 800; letter-spacing: .18em; }
        .reach-panel h3 { margin: 9px 0 0; color: #fff; font-size: clamp(23px, 3vw, 34px); line-height: 1.15; }
        .reach-footer { display: flex; flex-wrap: wrap; gap: 9px; }
        .reach-footer span { padding: 7px 10px; border: 1px solid rgba(255,255,255,.18); border-radius: 20px; color: #d3e7eb; font-size: 10px; }

        .standards-section { grid-template-columns: 1.1fr .9fr; }
        .standards-list { display: grid; gap: 12px; }
        .standards-list > div {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 15px;
          border: 1px solid var(--line);
          border-radius: 8px;
          background: #fff;
          color: #1597a5;
        }

        .standards-list span { display: grid; gap: 4px; }
        .standards-list strong { color: var(--ink); font-size: 12px; }
        .standards-list small { color: var(--muted); font-size: 10px; }

        .leadership-section { grid-template-columns: .75fr 1.25fr; padding-top: 20px; }
        .leadership-image {
          min-height: 310px;
          background-image:
            linear-gradient(0deg, rgba(5,28,39,.16), transparent 45%),
            url("/About1.png");
        }

        .about-cta {
          min-height: 230px;
          padding: 44px max(calc((100vw - 1124px) / 2), 28px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          color: #fff;
          background:
            linear-gradient(90deg, rgba(8,37,49,.97), rgba(8,37,49,.77)),
            url("/About1.png") center 45% / cover no-repeat;
        }

        .about-cta h2 { max-width: 560px; margin: 10px 0; font-size: clamp(25px, 3vw, 36px); letter-spacing: -.035em; }
        .about-cta p { margin: 0; color: #d0e0e5; font-size: 13px; }
        .light-button { flex: 0 0 auto; background: #fff; color: #0b2935; }

        @media (max-width: 900px) {
          .capability-grid { grid-template-columns: repeat(3, 1fr); }
          .about-intro, .innovation-section, .standards-section, .leadership-section { gap: 35px; }
        }

        @media (max-width: 680px) {
          .about-hero { min-height: 560px; align-items: flex-end; }
          .hero-copy { padding: 220px 22px 32px; }
          .hero-trust { gap: 12px; }
          .about-intro, .innovation-section, .standards-section, .leadership-section {
            padding: 54px 20px;
            grid-template-columns: 1fr;
            gap: 25px;
          }
          .intro-image, .innovation-image { min-height: 270px; }
          .leadership-image { min-height: 250px; }
          .capabilities-section { padding: 55px 20px; }
          .capability-grid { grid-template-columns: 1fr 1fr; }
          .reach-section { padding: 52px 20px; grid-template-columns: 1fr; gap: 26px; }
          .about-cta { padding: 42px 21px; align-items: flex-start; flex-direction: column; }
        }

        @media (max-width: 420px) {
          .capability-grid { grid-template-columns: 1fr; }
          .hero-trust { flex-direction: column; }
        }

        @media (prefers-reduced-motion: reduce) {
          .primary-button, .light-button { transition: none; }
        }
      `}</style>
    </main>
  );
}