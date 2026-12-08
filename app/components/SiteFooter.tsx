export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-panel">
          <div className="container">
            <div className="footer-wordmark">MadeByShape.</div>
            <div className="footer-cols">
              <div>
                <h4>Learn</h4>
                <ul>
                  <li><a href="/processes/">Processes</a></li>
                  <li><a href="/frequently-asked-questions/">FAQs</a></li>
                  <li><a href="/branding-faqs/">Branding FAQs</a></li>
                </ul>
              </div>
              <div>
                <h4>Explore</h4>
                <ul>
                  <li><a href="/">Home</a></li>
                  <li><a href="/work/">Work</a></li>
                  <li><a href="/services/">Services</a></li>
                  <li><a href="/about/">About</a></li>
                  <li><a href="/web-design-blog/">Blog</a></li>
                  <li><a href="/contact/">Contact</a></li>
                  <li><a href="/careers/">Careers</a></li>
                  <li><a href="/sectors/">Sectors</a></li>
                  <li><a href="/project-planner/">Start a project</a></li>
                </ul>
              </div>
              <div>
                <h4>Get in touch</h4>
                <ul>
                  <li><a href="tel:01942894596">01942 894 596</a></li>
                  <li><a href="mailto:hello@madebyshape.co.uk">hello@madebyshape.co.uk</a></li>
                  <li>1 Gibfield Park Avenue</li>
                  <li>Atherton Manchester</li>
                  <li>M46 0SU</li>
                  <li>
                    <a href="https://what3words.com/topped.little.pirate" target="_blank" rel="noopener noreferrer">
                      ///topped.little.pirate
                    </a>
                  </li>
                </ul>
                <div className="footer-socials">
                  <a href="https://www.linkedin.com/company/madebyshape/mycompany/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
                  <a href="https://twitter.com/madebyshape" target="_blank" rel="noopener noreferrer" aria-label="X">X</a>
                  <a href="https://github.com/madebyshape/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
                  <a href="https://instagram.com/madebyshape" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
                  <a href="https://www.behance.net/madebyshape" target="_blank" rel="noopener noreferrer" aria-label="Behance">Be</a>
                </div>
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
          </div>
        </div>
      </div>
    </footer>
  );
}
