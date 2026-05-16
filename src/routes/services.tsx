import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/services')({
  head: () => ({
    meta: [
      { title: 'Handyman Services Detroit MI | Drywall, Plumbing, Electrical, Painting | 313 Handyman' },
      { name: 'description', content: '313 Handyman offers professional home repair services in Detroit MI — drywall repair, painting, plumbing fixes, electrical work, carpentry, and more. Licensed & insured. Free estimates.' },
    ],
  }),
  component: ServicesPage,
})

function ServicesPage() {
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
  .page-hero{background:var(--navy);padding:64px 0;text-align:center;position:relative;overflow:hidden;}
  .page-hero::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(214,40,40,0.04) 40px,rgba(214,40,40,0.04) 80px);}
  .page-hero h1{color:var(--white);position:relative;}
  .page-hero p{color:#8aa3bf;max-width:600px;margin:16px auto 0;position:relative;}
  .breadcrumb{font-family:var(--font-display);font-size:0.82rem;color:#8aa3bf;position:relative;margin-bottom:14px;}
  .breadcrumb a{color:#8aa3bf;text-decoration:none;}
  .breadcrumb a:hover{color:var(--gold);}
  .service-block{padding:80px 0;}
  .service-block:nth-child(even){background:var(--off);}
  .service-layout{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start;}
  .service-layout.reverse{direction:rtl;}
  .service-layout.reverse > *{direction:ltr;}
  .service-content h2{margin-bottom:16px;}
  .service-content p{color:var(--gray);font-size:0.95rem;margin-bottom:16px;}
  .service-list{list-style:none;margin:20px 0;}
  .service-list li{padding:10px 0;border-bottom:1px solid var(--border);font-size:0.9rem;display:flex;align-items:flex-start;gap:10px;}
  .service-list li:last-child{border-bottom:none;}
  .service-list li::before{content:'✓';color:var(--red);font-weight:700;flex-shrink:0;margin-top:1px;}
  .service-visual{background:var(--navy);border-radius:var(--radius-lg);padding:40px 36px;color:var(--white);position:sticky;top:88px;}
  .service-icon-lg{font-size:3.5rem;display:block;margin-bottom:20px;}
  .service-visual h3{font-size:1.8rem;color:var(--white);margin-bottom:12px;}
  .service-visual p{color:#8aa3bf;font-size:0.88rem;margin-bottom:24px;}
  .price-range{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:var(--radius);padding:16px 20px;margin-bottom:20px;}
  .price-label{font-family:var(--font-display);font-size:0.75rem;color:#8aa3bf;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;}
  .price-val{font-family:var(--font-display);font-size:2rem;font-weight:900;color:var(--gold);}
  .price-note{font-size:0.75rem;color:#8aa3bf;margin-top:4px;}
  .faq-section{background:var(--off);}
  .faq-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:32px;}
  .faq-item{background:var(--white);border-radius:var(--radius);padding:24px;border:1px solid var(--border);}
  .faq-item h4{font-size:1rem;margin-bottom:8px;color:var(--navy);}
  .faq-item p{font-size:0.88rem;color:var(--gray);margin:0;}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  @media(max-width:900px){.service-layout{grid-template-columns:1fr;}.service-layout.reverse{direction:ltr;}.service-visual{position:static;}.faq-grid{grid-template-columns:1fr;}}
</style>

<section class="page-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> › Services</div>
    <span class="section-label text-gold">What We Fix</span>
    <h1>Professional Handyman Services<br>in Detroit, MI</h1>
    <p>From a dripping faucet to a full room refresh — we handle the repairs, so you can handle life. Serving 30+ Detroit metro cities with licensed, insured tradespeople.</p>
  </div>
</section>
<hr class="divider"/>

<div id="repairs" class="service-block">
  <div class="container">
    <div class="service-layout">
      <div class="service-content">
        <span class="section-label">Service 01</span>
        <h2>General Home Repairs</h2>
        <p>The everyday wear and tear of owning a home in Detroit is real — harsh winters, aging infrastructure, and decades-old construction all add up. 313 Handyman is your reliable solution for the full range of general home repairs that keep your house safe, functional, and looking its best year-round.</p>
        <p>Whether you have a sticky door that won't latch, a broken window screen, cracked caulking around your tub, or a loose handrail on your stairs — these are exactly the kinds of jobs we love. Smaller fixes that are easy to ignore but slowly cost you more when left alone.</p>
        <ul class="service-list">
          <li>Door alignment, adjustment, and hardware replacement</li>
          <li>Window repair, screen replacement, and weatherstripping</li>
          <li>Stair handrail and baluster repair and tightening</li>
          <li>Caulking and sealant around tubs, showers, and windows</li>
          <li>Lock replacement, deadbolt installation, door security upgrades</li>
          <li>Tile repair and re-grouting in kitchens and bathrooms</li>
          <li>Attic hatch, crawlspace access door repair</li>
          <li>HVAC filter replacement and vent cleaning</li>
          <li>Furniture assembly and installation (IKEA, flat-pack, custom)</li>
          <li>TV mounting and media wall installation</li>
          <li>Curtain rod, shelving, and blind installation</li>
        </ul>
        <a href="/contact" class="btn btn-primary">Get a Free Quote</a>
      </div>
      <div class="service-visual">
        <span class="service-icon-lg">🪛</span>
        <h3>General Home Repairs</h3>
        <p>No job too small. If it's broken, loose, leaking, or just annoying — we fix it.</p>
        <div class="price-range"><div class="price-label">Typical Range</div><div class="price-val">$75–$350</div><div class="price-note">Per job · Most repairs completed in 1–2 hours</div></div>
        <a href="/contact" class="btn btn-gold" style="width:100%;text-align:center;display:block;">Book This Service</a>
      </div>
    </div>
  </div>
</div>

<div id="drywall" class="service-block">
  <div class="container">
    <div class="service-layout reverse">
      <div class="service-content">
        <span class="section-label">Service 02</span>
        <h2>Drywall Repair & Painting</h2>
        <p>Holes, cracks, water damage, and scuffed walls are among the most common home issues in Detroit — and also the ones that make a home feel worn down. Our drywall and painting services restore your walls to a flawless finish that looks like it was never touched.</p>
        <p>We match existing textures perfectly — orange peel, knockdown, smooth — and use professional-grade paints that hold up to Michigan's climate. Whether it's a nail hole from moving furniture or a full room repaint after a renovation, we deliver clean, precise results every time.</p>
        <ul class="service-list">
          <li>Small hole patching (nail holes, screw holes, anchors)</li>
          <li>Medium hole repair (doorknob punch-throughs, 4–8 inch patches)</li>
          <li>Large section replacement (water damage, full panel repair)</li>
          <li>Drywall tape, mud, and feathering for seamless blending</li>
          <li>Texture matching — orange peel, knockdown, skip trowel, smooth</li>
          <li>Interior room painting (walls, ceilings, trim, doors)</li>
          <li>Exterior painting and touch-up</li>
          <li>Popcorn ceiling removal and refinishing</li>
          <li>Primer application and surface prep</li>
          <li>Paint color consultation included</li>
        </ul>
        <a href="/contact" class="btn btn-primary">Get a Free Quote</a>
      </div>
      <div class="service-visual">
        <span class="service-icon-lg">🎨</span>
        <h3>Drywall & Painting</h3>
        <p>Perfect patches, flawless paint. We match textures and colors so repairs are invisible.</p>
        <div class="price-range"><div class="price-label">Typical Range</div><div class="price-val">$100–$600</div><div class="price-note">Depends on size · Room painting quoted per room</div></div>
        <a href="/contact" class="btn btn-gold" style="width:100%;text-align:center;display:block;">Book This Service</a>
      </div>
    </div>
  </div>
</div>

<div id="plumbing" class="service-block">
  <div class="container">
    <div class="service-layout">
      <div class="service-content">
        <span class="section-label">Service 03</span>
        <h2>Plumbing Repairs</h2>
        <p>A dripping faucet wastes up to 3,000 gallons of water per year. A running toilet can cost $200 extra on your water bill annually. Plumbing problems in Detroit homes are common — especially in older housing stock — and they compound fast when ignored.</p>
        <p>313 Handyman handles the most common plumbing repairs that don't require a full licensed plumber. We stop leaks, fix fixtures, clear drains, and replace aging hardware quickly and at a fraction of plumber rates.</p>
        <ul class="service-list">
          <li>Leaky faucet repair (kitchen, bathroom, utility)</li>
          <li>Running toilet diagnosis and repair (flapper, fill valve, handle)</li>
          <li>Toilet installation and replacement</li>
          <li>Showerhead and faucet fixture replacement</li>
          <li>Under-sink p-trap and drain repair</li>
          <li>Garbage disposal installation and replacement</li>
          <li>Dishwasher and washing machine supply line repair</li>
          <li>Slow drain clearing and maintenance</li>
          <li>Shut-off valve replacement</li>
          <li>Water heater anode rod and basic maintenance</li>
        </ul>
        <p style="font-size:0.82rem;color:var(--gray);font-style:italic;">Note: Major pipe rerouting and sewer line work requires a licensed plumber. We'll let you know if your job is beyond scope and refer you to a trusted professional.</p>
        <a href="/contact" class="btn btn-primary">Get a Free Quote</a>
      </div>
      <div class="service-visual">
        <span class="service-icon-lg">🚿</span>
        <h3>Plumbing Repairs</h3>
        <p>Stop that drip. Fix that running toilet. We handle common plumbing fast.</p>
        <div class="price-range"><div class="price-label">Typical Range</div><div class="price-val">$80–$400</div><div class="price-note">Most plumbing repairs done same visit</div></div>
        <a href="/contact" class="btn btn-gold" style="width:100%;text-align:center;display:block;">Book This Service</a>
      </div>
    </div>
  </div>
</div>

<div id="electrical" class="service-block">
  <div class="container">
    <div class="service-layout reverse">
      <div class="service-content">
        <span class="section-label">Service 04</span>
        <h2>Electrical Repairs & Installation</h2>
        <p>Outdated outlets, flickering lights, and missing GFCI protection are some of the most common electrical issues in Detroit-area homes — especially in houses built before 1980. Our electrical handyman services address the everyday fixes that keep your home safe and up to code.</p>
        <p>We handle outlet and switch work, fixture installation, and basic panel work that doesn't require a full licensed electrician callout — saving you significant money while keeping your home safe.</p>
        <ul class="service-list">
          <li>Electrical outlet replacement and installation</li>
          <li>GFCI outlet installation (kitchen, bathroom, garage, outdoor)</li>
          <li>Light switch replacement (standard, 3-way, dimmer)</li>
          <li>Light fixture removal and new fixture installation</li>
          <li>Ceiling fan installation (with or without existing wiring)</li>
          <li>Recessed lighting (can light) installation</li>
          <li>Under-cabinet LED strip lighting</li>
          <li>Doorbell replacement and smart doorbell installation</li>
          <li>Smoke detector and carbon monoxide detector installation</li>
          <li>Basic breaker tracing and circuit troubleshooting</li>
        </ul>
        <p style="font-size:0.82rem;color:var(--gray);font-style:italic;">Note: Panel upgrades, new circuit runs, and service entrance work require a licensed electrician. We'll refer you when needed.</p>
        <a href="/contact" class="btn btn-primary">Get a Free Quote</a>
      </div>
      <div class="service-visual">
        <span class="service-icon-lg">💡</span>
        <h3>Electrical Work</h3>
        <p>Safe, fast electrical repairs and installations for Detroit metro homes.</p>
        <div class="price-range"><div class="price-label">Typical Range</div><div class="price-val">$85–$450</div><div class="price-note">Fixtures, outlets, fans — same-day available</div></div>
        <a href="/contact" class="btn btn-gold" style="width:100%;text-align:center;display:block;">Book This Service</a>
      </div>
    </div>
  </div>
</div>

<div id="carpentry" class="service-block">
  <div class="container">
    <div class="service-layout">
      <div class="service-content">
        <span class="section-label">Service 05</span>
        <h2>Carpentry & Trim Work</h2>
        <p>Good carpentry is what separates a house that feels finished from one that feels rough. Detroit homes — particularly craftsman bungalows, colonials, and mid-century ranches — have beautiful woodwork that deserves proper care and repair.</p>
        <p>Whether you need crown molding installed, baseboards replaced after a flood, a custom closet shelf built, or a deck board swapped out, our carpenters bring precision and craftsmanship to every job.</p>
        <ul class="service-list">
          <li>Baseboard and door casing installation and replacement</li>
          <li>Crown molding and chair rail installation</li>
          <li>Interior door installation and prehung door fitting</li>
          <li>Closet shelving and organizer installation</li>
          <li>Custom shelf and storage unit building</li>
          <li>Deck board replacement and repair</li>
          <li>Fence picket, post, and gate repair</li>
          <li>Stair tread and riser replacement</li>
          <li>Cabinet door hinge adjustment and hardware replacement</li>
          <li>Wood rot repair and replacement on exterior trim</li>
        </ul>
        <a href="/contact" class="btn btn-primary">Get a Free Quote</a>
      </div>
      <div class="service-visual">
        <span class="service-icon-lg">🪵</span>
        <h3>Carpentry & Trim</h3>
        <p>Precision woodwork that makes your home feel finished and polished.</p>
        <div class="price-range"><div class="price-label">Typical Range</div><div class="price-val">$100–$800</div><div class="price-note">Quoted by project · Custom work available</div></div>
        <a href="/contact" class="btn btn-gold" style="width:100%;text-align:center;display:block;">Book This Service</a>
      </div>
    </div>
  </div>
</div>

<div id="exterior" class="service-block">
  <div class="container">
    <div class="service-layout reverse">
      <div class="service-content">
        <span class="section-label">Service 06</span>
        <h2>Exterior & Seasonal Maintenance</h2>
        <p>Michigan winters are brutal, and Detroit-area homes take a beating every year. Spring cleanup, fall weatherproofing, and year-round exterior maintenance are essential — not optional — for protecting your investment and keeping energy bills under control.</p>
        <p>313 Handyman handles the full range of exterior maintenance tasks that keep your home protected through every season, from spring gutter cleaning after the snow melts to fall caulking before the first freeze.</p>
        <ul class="service-list">
          <li>Gutter cleaning and downspout clearing</li>
          <li>Gutter guard installation</li>
          <li>Power washing (siding, driveway, deck, porch)</li>
          <li>Exterior caulking and weatherstripping</li>
          <li>Window and door weatherproofing</li>
          <li>Siding repair and panel replacement</li>
          <li>Fascia and soffit repair</li>
          <li>Exterior painting and staining</li>
          <li>Driveway crack filling and sealing</li>
          <li>Storm door and screen door installation</li>
          <li>Outdoor light fixture installation</li>
        </ul>
        <a href="/contact" class="btn btn-primary">Get a Free Quote</a>
      </div>
      <div class="service-visual">
        <span class="service-icon-lg">🏠</span>
        <h3>Exterior & Seasonal</h3>
        <p>Protect your home through Michigan's toughest seasons.</p>
        <div class="price-range"><div class="price-label">Typical Range</div><div class="price-val">$75–$500</div><div class="price-note">Seasonal packages available · Ask about bundles</div></div>
        <a href="/contact" class="btn btn-gold" style="width:100%;text-align:center;display:block;">Book This Service</a>
      </div>
    </div>
  </div>
</div>

<section class="section faq-section" aria-labelledby="faq-heading">
  <div class="container">
    <div class="text-center mb-3">
      <span class="section-label">Common Questions</span>
      <h2 id="faq-heading">Handyman Services FAQs</h2>
    </div>
    <div class="faq-grid">
      <div class="faq-item"><h4>How much does a handyman cost in Detroit?</h4><p>Most handyman jobs in the Detroit metro area range from $75–$450 depending on the task. We provide a clear estimate before starting any work. There are no surprise fees or hidden charges.</p></div>
      <div class="faq-item"><h4>Are you licensed and insured in Michigan?</h4><p>Yes. 313 Handyman is fully licensed in the state of Michigan and carries comprehensive liability insurance. All technicians are background-checked before working in your home.</p></div>
      <div class="faq-item"><h4>How quickly can you schedule a job?</h4><p>Most non-emergency jobs are scheduled within 2–5 business days. We also offer same-week scheduling for urgent repairs. Contact us and we'll find the earliest available slot.</p></div>
      <div class="faq-item"><h4>Do you offer free estimates?</h4><p>Yes — all estimates are free. For most standard jobs, we can give you a rough quote over the phone or email. For larger projects, we'll schedule a brief on-site assessment.</p></div>
      <div class="faq-item"><h4>What areas do you serve?</h4><p>We serve 30+ cities across Wayne, Oakland, Macomb, and Washtenaw Counties. This includes Detroit, Warren, Livonia, Dearborn, Troy, Southfield, Sterling Heights, and many more.</p></div>
      <div class="faq-item"><h4>Can you handle multiple repairs in one visit?</h4><p>Absolutely — and we encourage it. Batching multiple small repairs into one visit is more efficient and cost-effective. Many customers save significantly by booking a 2–3 hour block and knocking out a whole list.</p></div>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <span class="section-label text-gold">Ready?</span>
    <h2>Get Your Free Handyman Estimate</h2>
    <p>Tell us what you need fixed and we'll respond within 2 hours with a straightforward quote.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Request a Free Quote</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank">📍 Google Business</a>
    </div>
  </div>
</section>
`
