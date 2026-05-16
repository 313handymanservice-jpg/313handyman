import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/sterling-heights')({
  head: () => ({
    meta: [
      { title: 'Handyman Sterling Heights MI | Home Repair Services Sterling Heights | 313 Handyman' },
      { name: 'description', content: '313 Handyman provides professional handyman services in Sterling Heights, MI. Drywall repair, painting, plumbing, electrical, carpentry and more. Licensed & insured. Call for a free estimate.' },
    ],
  }),
  component: SterlingHeightsPage,
})

function SterlingHeightsPage() {
  return (
    <>
      <TopBar />
      <SiteNav />
      <div dangerouslySetInnerHTML={{ __html: pageContent }} />
      <SiteFooter />
    </>
  )
}

const pageContent = `
<style>
  .page-hero{background:var(--navy);padding:72px 0;position:relative;overflow:hidden;}
  .page-hero::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(214,40,40,0.04) 40px,rgba(214,40,40,0.04) 80px);}
  .page-hero h1{color:var(--white);position:relative;}
  .page-hero p{color:#8aa3bf;max-width:640px;margin:16px 0 0;position:relative;}
  .breadcrumb{font-family:var(--font-display);font-size:0.82rem;color:#8aa3bf;position:relative;margin-bottom:14px;}
  .breadcrumb a{color:#8aa3bf;text-decoration:none;}
  .hero-badges{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px;position:relative;}
  .hero-badge-item{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#c8d8e8;padding:6px 14px;border-radius:30px;font-family:var(--font-display);font-size:0.82rem;font-weight:600;letter-spacing:0.5px;}
  .hero-badge-item .dot{width:8px;height:8px;background:#4caf50;border-radius:50%;}
  .hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:28px;position:relative;}
  .content-grid{display:grid;grid-template-columns:1fr 340px;gap:48px;align-items:start;}
  .main-content h2{font-size:2rem;margin-bottom:14px;}
  .main-content h3{font-size:1.4rem;margin:28px 0 10px;}
  .main-content p{color:var(--gray);font-size:0.95rem;line-height:1.8;}
  .service-list-city{list-style:none;margin:16px 0;}
  .service-list-city li{padding:10px 0;border-bottom:1px solid var(--border);font-size:0.9rem;display:flex;align-items:flex-start;gap:10px;color:var(--gray);}
  .service-list-city li::before{content:'✓';color:var(--red);font-weight:700;flex-shrink:0;}
  .callout-box{background:var(--off);border-left:4px solid var(--red);border-radius:0 var(--radius) var(--radius) 0;padding:18px 22px;margin:24px 0;font-size:0.9rem;color:var(--navy);font-weight:600;}
  .sticky-sidebar{position:sticky;top:88px;display:flex;flex-direction:column;gap:20px;}
  .quote-widget{background:var(--navy);border-radius:var(--radius-lg);padding:28px;color:var(--white);}
  .quote-widget h3{color:var(--white);font-size:1.5rem;margin-bottom:8px;}
  .quote-widget p{color:#8aa3bf;font-size:0.85rem;margin-bottom:20px;}
  .quote-widget .btn{display:block;text-align:center;margin-bottom:10px;}
  .info-widget{background:var(--white);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;box-shadow:var(--shadow-sm);}
  .info-widget h4{font-family:var(--font-display);font-size:1.1rem;font-weight:800;color:var(--navy);text-transform:uppercase;letter-spacing:1px;margin-bottom:16px;padding-bottom:10px;border-bottom:2px solid var(--red);}
  .info-row{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.85rem;}
  .info-row:last-child{border-bottom:none;}
  .info-row-label{color:var(--gray);}
  .info-row-val{font-weight:700;color:var(--navy);}
  .nearby-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;}
  .nearby-link{display:block;background:var(--off);border:1px solid var(--border);border-radius:var(--radius);padding:8px 12px;font-size:0.82rem;font-weight:600;color:var(--navy);text-decoration:none;text-align:center;transition:all 0.15s;}
  .nearby-link:hover{background:var(--red);color:#fff;border-color:var(--red);}
  .review-snippet{background:var(--off);border:1px solid var(--border);border-radius:var(--radius-lg);padding:20px;margin-top:8px;}
  .review-snippet .stars{color:var(--gold);font-size:1rem;margin-bottom:8px;}
  .review-snippet blockquote{font-size:0.85rem;font-style:italic;color:var(--gray);margin-bottom:10px;}
  .review-snippet .name{font-size:0.78rem;font-weight:700;color:var(--navy);}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  @media(max-width:900px){.content-grid{grid-template-columns:1fr;}.sticky-sidebar{position:static;}}
</style>

<section class="page-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> › <a href="/service-area">Service Area</a> › Sterling Heights</div>
    <span class="section-label text-gold">Sterling Heights, Michigan</span>
    <h1>Handyman Services in Sterling Heights, MI</h1>
    <p>313 Handyman provides professional home repair and maintenance services throughout Sterling Heights. One of Michigan's largest and most diverse cities, Sterling Heights is a sprawling suburban community of well-kept ranches, split-levels, and newer construction where homeownership pride runs high. Licensed, insured, and locally rooted in the Detroit metro community.</p>
    <div class="hero-badges">
      <div class="hero-badge-item"><span class="dot"></span>Currently Serving Sterling Heights</div>
      <div class="hero-badge-item">⭐ 4.9 Google Rating</div>
      <div class="hero-badge-item">✅ Licensed &amp; Insured</div>
      <div class="hero-badge-item">⚡ Same-Week Scheduling</div>
    </div>
    <div class="hero-actions">
      <a href="/contact" class="btn btn-primary">📋 Get a Free Sterling Heights Estimate</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank" rel="noopener">📍 Google Business</a>
    </div>
  </div>
</section>
<hr class="divider"/>

<section class="section">
  <div class="container">
    <div class="content-grid">
      <div class="main-content">
        <span class="section-label">Sterling Heights Handyman Services</span>
        <h2>Professional Handyman in Sterling Heights, MI</h2>
        <p>313 Handyman serves Sterling Heights homeowners with the same quality and professionalism we bring to every city in the Detroit metro. One of Michigan's largest and most diverse cities, Sterling Heights is a sprawling suburban community of well-kept ranches, split-levels, and newer construction where homeownership pride runs high. Sterling Heights homeowners expect professional results — and 313 Handyman delivers. Whether you're maintaining an established ranch home near 16 Mile or updating a newer build near Hall Road, we bring the same quality and reliability to every job.</p>

        <h3>Handyman Services We Offer in Sterling Heights</h3>
        <p>We handle the full range of home repair and maintenance needs for Sterling Heights homeowners:</p>
        <ul class="service-list-city">
          <li>Drywall repair and patching — from nail holes to full panel replacement</li>
          <li>Interior and exterior painting — rooms, trim, doors, exteriors</li>
          <li>Plumbing repairs — faucets, toilets, drains, garbage disposals</li>
          <li>Electrical repairs — outlets, fixtures, ceiling fans, GFCI installation</li>
          <li>Carpentry and trim — baseboards, crown molding, door frames, shelving</li>
          <li>Door and window repair — alignment, hardware, weatherstripping</li>
          <li>Gutter cleaning and exterior maintenance</li>
          <li>TV mounting, blind and curtain installation</li>
          <li>Tile repair and re-grouting</li>
          <li>Deck and fence repair</li>
          <li>Furniture assembly</li>
          <li>Lock replacement and security upgrades</li>
        </ul>

        <div class="callout-box">💡 Sterling Heights homeowners: the most cost-effective approach is batching multiple repairs into one visit. We can tackle a full list in a 2–3 hour block for significantly less than multiple separate service calls.</div>

        <h3>Areas We Serve in Sterling Heights</h3>
        <p>We serve all Sterling Heights neighborhoods and major corridors including Schoenherr, Van Dyke, Mound, Hall Road, 15 Mile, and 19 Mile areas throughout the city.</p>

        <h3>Why Sterling Heights Homeowners Choose 313 Handyman</h3>
        <p>We're not a gig-economy app that dispatches random contractors. Every 313 Handyman technician is vetted, background-checked, experienced, and committed to leaving your home better than they found it.</p>
        <p>Our 4.9-star Google rating across 127 verified reviews speaks for itself. Sterling Heights homeowners who use us once almost always become repeat customers — because reliable, honest home repair is hard to find, and worth keeping when you do.</p>

        <div style="margin-top:32px;">
          <a href="/contact" class="btn btn-primary">Get Your Free Sterling Heights Estimate</a>
          &nbsp;&nbsp;
          <a href="/services" class="btn btn-outline" style="color:var(--navy);border-color:var(--navy);">View All Services</a>
        </div>
      </div>

      <div class="sticky-sidebar">
        <div class="quote-widget">
          <h3>Free Sterling Heights Estimate</h3>
          <p>Tell us what you need and we'll respond within 2 hours with a clear, no-obligation quote.</p>
          <a href="/contact" class="btn btn-gold">📋 Request a Quote</a>
          <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" target="_blank" rel="noopener" class="btn btn-outline">📍 View on Google Maps</a>
        </div>

        <div class="info-widget">
          <h4>Sterling Heights Info</h4>
          <div class="info-row"><span class="info-row-label">County</span><span class="info-row-val">Macomb County</span></div>
          <div class="info-row"><span class="info-row-label">Coordinates</span><span class="info-row-val">42.5803°N, 83.0302°W</span></div>
          <div class="info-row"><span class="info-row-label">Response Time</span><span class="info-row-val">2 Hours</span></div>
          <div class="info-row"><span class="info-row-label">Scheduling</span><span class="info-row-val">Same Week</span></div>
          <div class="info-row"><span class="info-row-label">Insurance</span><span class="info-row-val">Fully Insured</span></div>
        </div>

        <div class="review-snippet">
          <div class="stars">★★★★★</div>
          <blockquote>"Called 313 Handyman for a repair in Sterling Heights and they were at my house within a few days. Professional, fair price, and the work was excellent. Highly recommend."</blockquote>
          <div class="name">Local Homeowner · Sterling Heights, MI</div>
        </div>

        <div class="info-widget">
          <h4>Nearby Cities</h4>
          <div class="nearby-grid">
            <a href="/warren" class="nearby-link">Warren</a>
            <a href="/service-area" class="nearby-link">Shelby Twp</a>
            <a href="/service-area" class="nearby-link">Clinton Twp</a>
            <a href="/detroit" class="nearby-link">Detroit</a>
            <a href="/service-area" class="nearby-link">All Cities</a>
            <a href="/contact" class="nearby-link" style="background:var(--red);color:#fff;border-color:var(--red);">Book Now</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <span class="section-label text-gold">Sterling Heights</span>
    <h2>Ready to Fix Something in Sterling Heights?</h2>
    <p>Detroit's own handyman service. Free estimates. Same-week scheduling. Quality guaranteed.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Get a Free Estimate</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank" rel="noopener">📍 Google Maps</a>
    </div>
  </div>
</section>
`
