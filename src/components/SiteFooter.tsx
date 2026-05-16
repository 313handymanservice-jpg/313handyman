export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3><span>313</span>HANDYMAN</h3>
            <p>Detroit's trusted home repair and handyman service. Licensed, insured, and locally owned. Serving 30+ cities across Wayne, Oakland, Macomb &amp; Washtenaw Counties.</p>
            <p>📞 <strong><a href="tel:3130000000">(313) 000-0000</a></strong><br/>
            ✉️ <a href="mailto:info@313handyman.com">info@313handyman.com</a><br/>
            ⏰ Mon–Sat 7am–7pm</p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="/services">All Services</a></li>
              <li><a href="/services#drywall">Drywall Repair</a></li>
              <li><a href="/services#painting">Interior Painting</a></li>
              <li><a href="/services#plumbing">Plumbing Fixes</a></li>
              <li><a href="/services#electrical">Electrical Repairs</a></li>
              <li><a href="/services#carpentry">Carpentry</a></li>
              <li><a href="/services#assembly">Furniture Assembly</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Cities</h4>
            <ul>
              <li><a href="/detroit">Detroit</a></li>
              <li><a href="/warren">Warren</a></li>
              <li><a href="/sterling-heights">Sterling Heights</a></li>
              <li><a href="/livonia">Livonia</a></li>
              <li><a href="/dearborn">Dearborn</a></li>
              <li><a href="/service-area">All Cities →</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/reviews">Reviews</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/contact">Free Estimate</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 313 Handyman · Detroit Metro Area · All Rights Reserved</p>
          <p>Licensed &amp; Insured · <a href="/service-area">Service Area</a> · <a href="/contact">Contact</a></p>
        </div>
      </div>
    </footer>
  )
}
