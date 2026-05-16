import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/detroit')({
  head: () => ({
    meta: [
      { title: 'Handyman Detroit MI | Home Repair Services Detroit | 313 Handyman' },
      { name: 'description', content: '313 Handyman provides professional handyman services in Detroit, MI. Drywall repair, painting, plumbing, electrical, carpentry and more. Licensed & insured. Call for a free estimate.' },
    ],
  }),
  component: DetroitPage,
})

function DetroitPage() {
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
    <div class="breadcrumb"><a href="/">Home</a> › <a href="/service-area">Service Area</a> › Detroit</div>
    <span class="section-label text-gold">Detroit, Michigan</span>
    <h1>Handyman Services in Detroit, MI</h1>
    <p>313 Handyman provides professional home repair and maintenance services throughout all Detroit neighborhoods — from Midtown and Corktown to East English Village and Jefferson-Chalmers. Licensed, insured, and deeply rooted in the Detroit community.</p>
    <div class="hero-badges">
      <div class="hero-badge-item"><span class="dot"></span>Currently Serving Detroit</div>
      <div class="hero-badge-item">⭐ 4.9 Google Rating</div>
      <div class="hero-badge-item">✅ Licensed &amp; Insured</div>
      <div class="hero-badge-item">⚡ Same-Week Scheduling</div>
    </div>
    <div class="hero-actions">
      <a href="/contact" class="btn btn-primary">📋 Get a Free Detroit Estimate</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank" rel="noopener">📍 Google Business</a>
    </div>
  </div>
</section>
<hr class="divider"/>

<section class="section">
  <div class="container">
    <div class="content-grid">
      <div class="main-content">
        <span class="section-label">Detroit Handyman Services</span>
        <h2>Your Detroit Neighborhood Handyman</h2>
        <p>Detroit is a city of character — and character homes. From the ornate craftsman bungalows of Woodbridge to the brick colonials of Indian Village, from the mid-century ranch homes of Rosedale Park to the Victorian-era houses of Boston-Edison, Detroit's housing stock is rich, varied, and demands tradespeople who understand its unique quirks.</p>
        <p>313 Handyman has been working in Detroit homes for over a decade. We know that a pre-1950 Detroit home means knob-and-tube wiring might still be hiding in some walls. We know that Detroit's clay soil causes foundation movement that cracks drywall in predictable patterns. We know that the city's harsh winters turn poor caulking jobs into expensive water damage. This local knowledge is what makes us different from a national service app that dispatches whoever is closest.</p>

        <h3>Handyman Services We Offer in Detroit</h3>
        <p>We handle the full range of home repair and maintenance needs for Detroit homeowners and landlords:</p>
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

        <div class="callout-box">💡 Detroit Landlord? We work with property owners managing multiple units across the city. Ask about our recurring maintenance packages — regular scheduled visits that keep your properties in top condition and tenants happy.</div>

        <h3>Detroit Neighborhoods We Serve</h3>
        <p>We serve all Detroit neighborhoods, including but not limited to: Midtown, Downtown, Corktown, Mexicantown, Southwest Detroit, Woodbridge, New Center, North End, Boston-Edison, Sherwood Forest, Palmer Woods, Rosedale Park, Grandmont-Rosedale, Brightmoor, Westside, Bagley, Marygrove, Davison, Old Redford, Northwest Detroit, Indian Village, Jefferson-Chalmers, East English Village, Morningside, East Village, Islandview, Poletown East, Hamtown, Vernor/Springwells, and all points in between.</p>

        <h3>Why Detroit Homeowners Choose 313 Handyman</h3>
        <p>Detroit is having a moment — and longtime residents and new homeowners alike are investing in their properties. Whether you're renovating a historic home in a revitalizing neighborhood or maintaining a family home your parents bought in the 1960s, you deserve a handyman service that takes the work seriously.</p>
        <p>We're not a gig-economy app that dispatches random contractors. Every 313 Handyman technician is vetted, background-checked, experienced, and proud to work in this city. We show up when we say we will, we do what we quoted, and we clean up before we leave. That's the standard we hold ourselves to — because Detroit deserves better than anything less.</p>

        <div style="margin-top:32px;">
          <a href="/contact" class="btn btn-primary">Get Your Free Detroit Estimate</a>
          &nbsp;&nbsp;
          <a href="/services" class="btn btn-outline" style="color:var(--navy);border-color:var(--navy);">View All Services</a>
        </div>
      </div>

      <div class="sticky-sidebar">
        <div class="quote-widget">
          <h3>Free Detroit Estimate</h3>
          <p>Tell us what you need and we'll respond within 2 hours with a clear, no-obligation quote.</p>
          <a href="/contact" class="btn btn-gold">📋 Request a Quote</a>
          <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" target="_blank" rel="noopener" class="btn btn-outline">📍 View on Google Maps</a>
        </div>

        <div class="info-widget">
          <h4>Detroit Service Info</h4>
          <div class="info-row"><span class="info-row-label">County</span><span class="info-row-val">Wayne County</span></div>
          <div class="info-row"><span class="info-row-label">Coordinates</span><span class="info-row-val">42.3297°N, 83.0425°W</span></div>
          <div class="info-row"><span class="info-row-label">Response Time</span><span class="info-row-val">2 Hours</span></div>
          <div class="info-row"><span class="info-row-label">Scheduling</span><span class="info-row-val">Same Week</span></div>
          <div class="info-row"><span class="info-row-label">Insurance</span><span class="info-row-val">Fully Insured</span></div>
        </div>

        <div class="review-snippet">
          <div class="stars">★★★★★</div>
          <blockquote>"313 Handyman patched drywall in three rooms and repainted. You'd never know the damage was there. Professional, clean, and fair price."</blockquote>
          <div class="name">Marcus R. · Detroit, MI</div>
        </div>

        <div class="info-widget">
          <h4>Nearby Cities</h4>
          <div class="nearby-grid">
            <a href="/dearborn" class="nearby-link">Dearborn</a>
            <a href="/warren" class="nearby-link">Warren</a>
            <a href="/livonia" class="nearby-link">Livonia</a>
            <a href="/sterling-heights" class="nearby-link">Sterling Hts</a>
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
    <span class="section-label text-gold">Detroit</span>
    <h2>Ready to Fix Something in Detroit?</h2>
    <p>Detroit's own handyman service. Free estimates. Same-week scheduling. Quality guaranteed.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Get a Free Estimate</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank" rel="noopener">📍 Google Maps</a>
    </div>
  </div>
</section>
`
