import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: '313 Handyman Detroit | #1 Local Handyman Service – Wayne, Oakland & Macomb County' },
      { name: 'description', content: '313 Handyman is Detroit\'s trusted handyman service. We repair, fix, and maintain homes across 30+ cities in Wayne, Oakland, Macomb & Washtenaw Counties. Licensed, insured, fast response. Book today!' },
    ],
  }),
  component: HomePage,
})

function HomePage() {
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
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"/>
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js" defer><\/script>
<style>
  .hero{background:var(--navy);position:relative;overflow:hidden;padding:100px 0 80px;}
  .hero::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(214,40,40,0.03) 40px,rgba(214,40,40,0.03) 80px);}
  .hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;position:relative;z-index:2;}
  .hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(247,183,49,0.15);border:1px solid rgba(247,183,49,0.4);color:var(--gold);padding:6px 16px;border-radius:30px;font-family:var(--font-display);font-size:0.82rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:20px;}
  .hero h1{color:var(--white);margin-bottom:20px;}
  .hero h1 span{color:var(--red);display:block;}
  .hero-sub{color:#8aa3bf;font-size:1.05rem;margin-bottom:32px;line-height:1.7;}
  .hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:40px;}
  .trust-row{display:flex;gap:24px;flex-wrap:wrap;}
  .trust-item{display:flex;align-items:center;gap:8px;color:#8aa3bf;font-family:var(--font-display);font-size:0.85rem;font-weight:600;letter-spacing:0.5px;}
  .trust-item .icon{color:var(--gold);font-size:1rem;}
  .hero-map-wrap{position:relative;border-radius:var(--radius-lg);overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,0.4);border:3px solid rgba(255,255,255,0.08);}
  #hero-map{height:420px;}
  .map-overlay-badge{position:absolute;top:14px;left:14px;background:var(--navy);color:var(--white);font-family:var(--font-display);font-size:0.78rem;font-weight:700;letter-spacing:1px;padding:6px 14px;border-radius:6px;z-index:500;border-left:3px solid var(--red);}
  .stats-bar{background:var(--red);padding:24px 0;}
  .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0;}
  .stat-item{text-align:center;padding:8px 16px;border-right:1px solid rgba(255,255,255,0.2);}
  .stat-item:last-child{border-right:none;}
  .stat-num{font-family:var(--font-display);font-size:2.6rem;font-weight:900;color:var(--white);line-height:1;}
  .stat-label{font-family:var(--font-display);font-size:0.8rem;font-weight:600;color:rgba(255,255,255,0.75);letter-spacing:1px;text-transform:uppercase;margin-top:4px;}
  .services-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
  .service-card{background:var(--white);border-radius:var(--radius-lg);border:1px solid var(--border);padding:32px 28px;box-shadow:var(--shadow-sm);transition:all 0.25s;position:relative;overflow:hidden;}
  .service-card::before{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:var(--red);transform:scaleX(0);transition:transform 0.25s;}
  .service-card:hover::before{transform:scaleX(1);}
  .service-card:hover{box-shadow:var(--shadow-md);transform:translateY(-4px);}
  .service-icon{font-size:2.2rem;margin-bottom:16px;display:block;}
  .service-card h3{font-size:1.35rem;margin-bottom:10px;color:var(--navy);}
  .service-card p{font-size:0.88rem;color:var(--gray);margin:0;line-height:1.6;}
  .service-link{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:700;font-size:0.85rem;letter-spacing:0.5px;color:var(--red);text-transform:uppercase;margin-top:16px;text-decoration:none;}
  .service-link:hover{text-decoration:underline;}
  .why-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;}
  .why-content h2{margin-bottom:20px;}
  .why-list{list-style:none;margin-top:24px;}
  .why-item{display:flex;gap:16px;padding:16px 0;border-bottom:1px solid var(--border);}
  .why-item:last-child{border-bottom:none;}
  .why-check{width:32px;height:32px;background:var(--red);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.9rem;flex-shrink:0;margin-top:2px;}
  .why-text h4{font-size:1.05rem;margin-bottom:4px;}
  .why-text p{font-size:0.85rem;color:var(--gray);margin:0;}
  .why-visual{background:var(--off);border-radius:var(--radius-lg);padding:40px;text-align:center;border:1px solid var(--border);}
  .big-rating{font-family:var(--font-display);font-size:6rem;font-weight:900;color:var(--navy);line-height:1;}
  .big-rating span{color:var(--red);}
  .rating-label{font-family:var(--font-display);font-size:1.1rem;color:var(--gray);font-weight:600;}
  .reviews-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
  .review-card{background:var(--white);border-radius:var(--radius-lg);padding:28px;border:1px solid var(--border);box-shadow:var(--shadow-sm);}
  .review-card .stars{margin-bottom:14px;display:block;}
  .review-card blockquote{font-size:0.9rem;line-height:1.7;color:var(--text);font-style:italic;margin-bottom:18px;}
  .reviewer{display:flex;align-items:center;gap:12px;}
  .reviewer-avatar{width:42px;height:42px;background:var(--navy);border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:800;color:var(--white);font-size:1rem;flex-shrink:0;}
  .reviewer-name{font-weight:700;font-size:0.9rem;}
  .reviewer-loc{font-size:0.78rem;color:var(--gray);}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  .cities-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;}
  .city-pill{display:block;background:var(--off);border:1px solid var(--border);border-radius:30px;padding:8px 16px;font-family:var(--font-display);font-size:0.85rem;font-weight:600;color:var(--navy);text-align:center;text-decoration:none;transition:all 0.15s;}
  .city-pill:hover{background:var(--red);color:var(--white);border-color:var(--red);}
  @media(max-width:900px){.hero-grid{grid-template-columns:1fr;}.hero{padding:60px 0;}#hero-map{height:320px;}.stats-grid{grid-template-columns:repeat(2,1fr);}.services-grid{grid-template-columns:repeat(2,1fr);}.why-grid{grid-template-columns:1fr;gap:40px;}.reviews-grid{grid-template-columns:1fr;}.cities-grid{grid-template-columns:repeat(3,1fr);}}
  @media(max-width:480px){.services-grid{grid-template-columns:1fr;}.cities-grid{grid-template-columns:repeat(2,1fr);}}
</style>

<section class="hero" aria-label="Hero section">
  <div class="container">
    <div class="hero-grid">
      <div class="hero-content">
        <div class="hero-badge">⭐ 4.9 Stars · 127 Google Reviews</div>
        <h1>Detroit's Trusted <span>Handyman Service</span></h1>
        <p class="hero-sub">From drywall to plumbing, painting to carpentry — 313 Handyman fixes it fast, right, and affordably across 30+ cities in the Detroit Metro Area. Licensed · Insured · Locally Owned.</p>
        <div class="hero-actions">
          <a href="/contact" class="btn btn-primary">📋 Get a Free Quote</a>
          <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank" rel="noopener">📍 Google Business</a>
        </div>
        <div class="trust-row">
          <div class="trust-item"><span class="icon">✅</span> Licensed & Insured</div>
          <div class="trust-item"><span class="icon">⚡</span> Fast Response</div>
          <div class="trust-item"><span class="icon">💰</span> Fair Pricing</div>
          <div class="trust-item"><span class="icon">🏠</span> Locally Owned</div>
        </div>
      </div>
      <div class="hero-map-wrap">
        <div class="map-overlay-badge">📍 30+ Cities Served</div>
        <div id="hero-map"></div>
      </div>
    </div>
  </div>
</section>
<hr class="divider"/>

<section class="stats-bar" aria-label="Business statistics">
  <div class="container">
    <div class="stats-grid">
      <div class="stat-item"><div class="stat-num">30+</div><div class="stat-label">Cities Served</div></div>
      <div class="stat-item"><div class="stat-num">4.9★</div><div class="stat-label">Google Rating</div></div>
      <div class="stat-item"><div class="stat-num">500+</div><div class="stat-label">Jobs Completed</div></div>
      <div class="stat-item"><div class="stat-num">10+</div><div class="stat-label">Years Experience</div></div>
    </div>
  </div>
</section>

<section class="section bg-off" aria-labelledby="services-heading">
  <div class="container">
    <div class="text-center mb-3">
      <span class="section-label">What We Do</span>
      <h2 id="services-heading">Professional Handyman Services<br>Across Detroit Metro</h2>
      <p class="text-gray" style="max-width:580px;margin:12px auto 0;">From small repairs to big projects, we handle the work so you don't have to. Every job done right the first time.</p>
    </div>
    <div class="services-grid mt-4">
      <div class="service-card"><span class="service-icon">🪛</span><h3>General Home Repairs</h3><p>Doors, windows, locks, hinges, caulking, weatherstripping, minor structural fixes — the everyday fixes that keep your home in top shape.</p><a href="/services#repairs" class="service-link">Learn More →</a></div>
      <div class="service-card"><span class="service-icon">🎨</span><h3>Drywall & Painting</h3><p>Hole patching, crack repair, full drywall installation, texture matching, and interior/exterior painting with clean professional results.</p><a href="/services#drywall" class="service-link">Learn More →</a></div>
      <div class="service-card"><span class="service-icon">🚿</span><h3>Plumbing Repairs</h3><p>Leaky faucets, running toilets, slow drains, pipe repairs, fixture installation, and water pressure issues resolved quickly.</p><a href="/services#plumbing" class="service-link">Learn More →</a></div>
      <div class="service-card"><span class="service-icon">💡</span><h3>Electrical Work</h3><p>Outlet installation, switch replacement, light fixture mounting, ceiling fan installation, and GFCI upgrades done safely.</p><a href="/services#electrical" class="service-link">Learn More →</a></div>
      <div class="service-card"><span class="service-icon">🪵</span><h3>Carpentry & Trim</h3><p>Baseboards, crown molding, door frames, custom shelving, deck repairs, fence fixes, and furniture assembly handled with care.</p><a href="/services#carpentry" class="service-link">Learn More →</a></div>
      <div class="service-card"><span class="service-icon">🏠</span><h3>Exterior & Seasonal</h3><p>Gutter cleaning, power washing, caulking, weatherproofing, storm prep, siding repairs, and exterior maintenance year-round.</p><a href="/services#exterior" class="service-link">Learn More →</a></div>
    </div>
    <div class="text-center mt-4"><a href="/services" class="btn btn-primary">View All Services</a></div>
  </div>
</section>

<section class="section" aria-labelledby="why-heading">
  <div class="container">
    <div class="why-grid">
      <div class="why-content">
        <span class="section-label">Why Choose Us</span>
        <h2 id="why-heading">Detroit Homeowners Trust 313 Handyman</h2>
        <p class="text-gray">We're not a national chain. We're your neighbors — local Detroit-area tradespeople who take pride in the work and stand behind every job.</p>
        <ul class="why-list">
          <li class="why-item"><div class="why-check">✓</div><div class="why-text"><h4>Fully Licensed & Insured</h4><p>Every technician is background-checked, licensed in Michigan, and fully insured for your protection.</p></div></li>
          <li class="why-item"><div class="why-check">✓</div><div class="why-text"><h4>Upfront, Honest Pricing</h4><p>No surprise charges. You get a clear estimate before we start — and that's what you pay.</p></div></li>
          <li class="why-item"><div class="why-check">✓</div><div class="why-text"><h4>Same-Week Scheduling</h4><p>We know you're busy. Most jobs are scheduled within 2–5 days. Emergency appointments available.</p></div></li>
          <li class="why-item"><div class="why-check">✓</div><div class="why-text"><h4>Satisfaction Guaranteed</h4><p>If you're not happy, we come back and make it right. No questions, no hassle.</p></div></li>
          <li class="why-item"><div class="why-check">✓</div><div class="why-text"><h4>Detroit Born & Raised</h4><p>We've served Detroit metro families for over a decade. This community is our home too.</p></div></li>
        </ul>
      </div>
      <div class="why-visual">
        <div class="big-rating">4.9<span>★</span></div>
        <div class="stars" style="font-size:1.8rem;margin:12px 0;">★★★★★</div>
        <div class="rating-label">127 Verified Google Reviews</div>
        <div style="margin:28px 0;border-top:1px solid var(--border);padding-top:28px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
            <div style="text-align:center;"><div style="font-family:var(--font-display);font-size:2.2rem;font-weight:900;color:var(--navy);">500+</div><div style="font-size:0.8rem;color:var(--gray);font-weight:600;">Jobs Completed</div></div>
            <div style="text-align:center;"><div style="font-family:var(--font-display);font-size:2.2rem;font-weight:900;color:var(--navy);">10+</div><div style="font-size:0.8rem;color:var(--gray);font-weight:600;">Yrs Experience</div></div>
            <div style="text-align:center;"><div style="font-family:var(--font-display);font-size:2.2rem;font-weight:900;color:var(--navy);">30+</div><div style="font-size:0.8rem;color:var(--gray);font-weight:600;">Cities Served</div></div>
            <div style="text-align:center;"><div style="font-family:var(--font-display);font-size:2.2rem;font-weight:900;color:var(--navy);">100%</div><div style="font-size:0.8rem;color:var(--gray);font-weight:600;">Satisfaction</div></div>
          </div>
        </div>
        <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-primary" target="_blank" rel="noopener" style="width:100%;text-align:center;">Read Our Google Reviews</a>
      </div>
    </div>
  </div>
</section>

<section class="section bg-off" aria-labelledby="reviews-heading">
  <div class="container">
    <div class="text-center mb-3">
      <span class="section-label">Customer Reviews</span>
      <h2 id="reviews-heading">What Detroit Homeowners Say</h2>
    </div>
    <div class="reviews-grid mt-4">
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"Called 313 Handyman on a Monday and they had someone at my house by Wednesday. Fixed a leaking faucet, patched two drywall holes, and replaced a broken door hinge — all in one visit. Incredibly professional and the price was fair. Will 100% call again."</blockquote><div class="reviewer"><div class="reviewer-avatar">MR</div><div><div class="reviewer-name">Marcus R.</div><div class="reviewer-loc">Detroit, MI · Google Review</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"I've used a lot of handymen over the years and 313 Handyman is the best I've found in the metro area. They showed up on time, gave me a straight price before starting, and the drywall repair looks factory perfect. My go-to from now on."</blockquote><div class="reviewer"><div class="reviewer-avatar">TC</div><div><div class="reviewer-name">Tanya C.</div><div class="reviewer-loc">Southfield, MI · Google Review</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"Had them paint two rooms, replace some trim, and fix a sticky door. Everything looks great. They cleaned up after themselves completely which I really appreciated. Honest, skilled, and reliable — exactly what you want in a handyman."</blockquote><div class="reviewer"><div class="reviewer-avatar">DW</div><div><div class="reviewer-name">Denise W.</div><div class="reviewer-loc">Warren, MI · Google Review</div></div></div></div>
    </div>
    <div class="text-center mt-4">
      <a href="/reviews" class="btn btn-primary">Read All Reviews</a>
      &nbsp;&nbsp;
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" style="color:var(--navy);border-color:var(--navy);" target="_blank">Leave a Review</a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="cities-heading">
  <div class="container">
    <div class="text-center mb-3">
      <span class="section-label">Where We Work</span>
      <h2 id="cities-heading">Handyman Services Near You</h2>
      <p class="text-gray" style="max-width:560px;margin:12px auto 0;">We serve the entire Detroit Metro. Don't see your city? <a href="/contact">Ask us</a> — chances are we cover it.</p>
    </div>
    <div class="cities-grid mt-4">
      <a href="/detroit" class="city-pill">Detroit</a>
      <a href="/warren" class="city-pill">Warren</a>
      <a href="/sterling-heights" class="city-pill">Sterling Heights</a>
      <a href="/livonia" class="city-pill">Livonia</a>
      <a href="/dearborn" class="city-pill">Dearborn</a>
      <a href="/service-area" class="city-pill">Troy</a>
      <a href="/service-area" class="city-pill">Farmington Hills</a>
      <a href="/service-area" class="city-pill">Pontiac</a>
      <a href="/service-area" class="city-pill">Southfield</a>
      <a href="/service-area" class="city-pill">Royal Oak</a>
      <a href="/service-area" class="city-pill">Dearborn Heights</a>
      <a href="/service-area" class="city-pill">Taylor</a>
      <a href="/service-area" class="city-pill">Westland</a>
      <a href="/service-area" class="city-pill">Ann Arbor</a>
      <a href="/service-area" class="city-pill">Rochester Hills</a>
      <a href="/service-area" class="city-pill">Novi</a>
      <a href="/service-area" class="city-pill">Clinton Township</a>
      <a href="/service-area" class="city-pill">Shelby Township</a>
      <a href="/service-area" class="city-pill">St. Clair Shores</a>
      <a href="/service-area" class="city-pill">+ 11 More →</a>
    </div>
  </div>
</section>

<section class="cta-section" aria-labelledby="cta-heading">
  <div class="container">
    <span class="section-label text-gold">Ready to Get Started?</span>
    <h2 id="cta-heading">Get Your Free Estimate Today</h2>
    <p>Tell us what needs fixing and we'll give you a straightforward quote — no obligation, no runaround. Most responses within 2 hours.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Request a Free Quote</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank" rel="noopener">📍 Find Us on Google Maps</a>
    </div>
  </div>
</section>

<script>
  window.addEventListener('load', function() {
    if (typeof L === 'undefined') return;
    var map = L.map('hero-map', { center:[42.45,-83.15], zoom:9, zoomControl:false, scrollWheelZoom:false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19, attribution:'© OpenStreetMap' }).addTo(map);
    var icon = L.divIcon({ className:'', html:'<div style="width:14px;height:14px;background:#d62828;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.4)"></div>', iconSize:[14,14], iconAnchor:[7,7] });
    var pins=[['Detroit',42.3297,-83.0425],['Warren',42.5145,-83.0147],['Sterling Heights',42.5803,-83.0302],['Livonia',42.3684,-83.3527],['Dearborn',42.3223,-83.1763],['Troy',42.6064,-83.1498],['Farmington Hills',42.499,-83.3677],['Pontiac',42.6374,-83.2885],['Southfield',42.4734,-83.2219],['Royal Oak',42.4895,-83.1446],['Dearborn Heights',42.3313,-83.2792],['Taylor',42.2409,-83.2697],['Westland',42.3242,-83.4002],['Ann Arbor',42.2808,-83.743],['Rochester Hills',42.6584,-83.1499],['Novi',42.4806,-83.4755],['Clinton Twp',42.6001,-82.9321],['Shelby Twp',42.6841,-83.0344],['St. Clair Shores',42.4974,-82.8964],['Macomb Twp',42.6652,-82.9286],['Roseville',42.5157,-82.9274],['Eastpointe',42.4683,-82.955],['Inkster',42.2942,-83.3099],['Harper Woods',42.4331,-82.9241],['Hamtramck',42.3928,-83.0496],['Highland Park',42.4056,-83.0969],['Grosse Pointe',42.3861,-82.9119],['Waterford Twp',42.6601,-83.3862],['W. Bloomfield Twp',42.5575,-83.3614],['Canton Twp',42.3075,-83.4871]];
    pins.forEach(function(p){ L.marker([p[1],p[2]],{icon:icon}).addTo(map).bindPopup('<b>'+p[0]+'</b><br><a href="https://share.google/Fw5EHJ3BY0tN4ELRt" target="_blank">Book 313 Handyman</a>'); });
    map.fitBounds(L.latLngBounds(pins.map(function(p){return[p[1],p[2]];})),{padding:[30,30]});
  });
<\/script>
`
