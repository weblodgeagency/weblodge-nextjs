"use client";

export default function SiteFooter() {
  return (
    <>
      {/* "Let's work together." marquee — the live site's footer ticker,
          repeated 6 times, each a link to /contact/. */}
      <section className="footer-marquee" aria-label="Let's work together">
        <div className="footer-marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <a key={i} href="/contact/" className="footer-marquee-item">
              Let&apos;s work together.
            </a>
          ))}
        </div>
      </section>
      <footer className="footer">
      <div className="container">
        <div className="footer-panel">
          <div className="container">
            <div className="footer-wordmark">MadeByShape</div>
            <div className="footer-cols">
              <div>
                <h4>Learn</h4>
                <ul>
                  <li><a href="/about/">About</a></li>
                  <li><a href="/culture/">Culture</a></li>
                  <li><a href="/testimonials/">Testimonials</a></li>
                  <li><a href="/processes/">Processes</a></li>
                  <li><a href="/frequently-asked-questions/">FAQs</a></li>
                  <li><a href="/branding-faqs/">Branding FAQs</a></li>
                  <li><a href="/web-design-blog/">Blog</a></li>
                </ul>
              </div>
              <div>
                <h4>Explore</h4>
                <ul>
                  <li><a href="/">Home</a></li>
                  <li><a href="/work/">Work <span className="nav-count">NEW</span></a></li>
                  <li><a href="/services/">Services</a></li>
                  <li><a href="/careers/">Careers</a></li>
                  <li><a href="/sectors/">Sectors</a></li>
                  <li><a href="/hex-test/">Hex Test</a></li>
                  <li><a href="https://2026.madebyshape.co.uk/" target="_blank" rel="noopener noreferrer">Shape Wrapped</a></li>
                  <li><a href="/contact/">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4>Get in touch</h4>
                <ul>
                  <li><a href="tel:01942894596">01942 894 596</a></li>
                  <li><a href="mailto:hello@madebyshape.co.uk">hello@madebyshape.co.uk</a></li>
                  <li>MadeByShape</li>
                  <li>1 Gibfield Park Avenue</li>
                  <li>Atherton Manchester</li>
                  <li>M46 0SU</li>
                  <li>
                    <a href="https://what3words.com/topped.little.pirate" target="_blank" rel="noopener noreferrer">
                      ///topped.little.pirate
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>Crafting since 2010</span>
              <span>© MadeByShape Ltd 2026 | Company Reg Number 10529058</span>
              <span>
                <a href="/">Web Design Manchester</a>
                {" · "}
                <a href="/privacy-policy/">Privacy Policy (you really care?)</a>
              </span>
              <span>All Rights Reserved</span>
            </div>
            <button
              type="button"
              className="back-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Sh*t I&apos;ve gone too far, send me back up 👆
            </button>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
