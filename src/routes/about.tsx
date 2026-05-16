import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'About 313 Handyman | Detroit\'s Locally Owned Home Repair Service' },
      { name: 'description', content: '313 Handyman is Detroit\'s locally owned, licensed and insured handyman service. Serving 30+ cities across Wayne, Oakland, Macomb & Washtenaw Counties for over 10 years.' },
    ],
  }),
  component: AboutPage,
})

function AboutPage() {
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
  .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;}
  .about-visual{background:var(--off);border-radius:var(--radius-lg);padding:48px;border:1px solid var(--border);}
  .big-stat{text-align:center;padding:20px 0;border-bottom:1px solid var(--border);}
  .big-stat:last-child{border-bottom:none;}
  .big-stat-num{font-family:var(--font-display);font-size:3.5rem;font-weight:900;color:var(--red);line-height:1;}
  .big-stat-label{font-family:var(--font-display);font-size:0.9rem;font-weight:600;color:var(--gray);letter-spacing:0.5px;margin-top:4px;}
  .values-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:40px;}
  .value-card{background:var(--white);border:1px solid var(--border);border-radius:var(--radius-lg);padding:28px;text-align:center;box-shadow:var(--shadow-sm);}
  .value-icon{font-size:2.2rem;margin-bottom:14px;display:block;}
  .value-card h3{font-size:1.2rem;margin-bottom:8px;color:var(--navy);}
  .value-card p{font-size:0.85rem;color:var(--gray);margin:0;}
  .credentials-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:32px;}
  .credential{display:flex;gap:14px;align-items:flex-start;background:var(--off);border:1px solid var(--border);border-radius:var(--radius);padding:18px;}
  .cred-icon{font-size:1.8rem;flex-shrink:0;}
  .cred-label{font-family:var(--font-display);font-size:0.75rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--gray);}
  .cred-val{font-size:0.95rem;font-weight:700;color:var(--navy);}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  @media(max-width:900px){.about-grid{grid-template-columns:1fr;}.values-grid{grid-template-columns:1fr 1fr;}.credentials-grid{grid-template-columns:1fr;}}
  @media(max-width:480px){.values-grid{grid-template-columns:1fr;}}
</style>

<section class="page-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> › About</div>
    <span class="section-label text-gold">Our Story</span>
    <h1>Detroit's Locally Owned<br>Handyman Service</h1>
    <p>We're not a national franchise or a gig-economy app. We're a Detroit-area company built on showing up, doing the work right, and standing behind every job.</p>
  </div>
</section>
<hr class="divider"/>

<section class="section">
  <div class="container">
    <div class="about-grid">
      <div>
        <span class="section-label">Who We Are</span>
        <h2>Born and Built in Detroit</h2>
        <p style="color:var(--gray);font-size:0.95rem;line-height:1.8;margin-bottom:16px;">313 Handyman started the way most Detroit businesses do — with a truck, a toolbox, and a commitment to doing right by the neighbors. Over a decade later, we've grown into one of the Detroit metro's most trusted home repair services, serving 30+ communities across four counties and earning over 127 verified five-star Google reviews.</p>
        <p style="color:var(--gray);font-size:0.95rem;line-height:1.8;margin-bottom:16px;">We chose the name 313 deliberately. It's Detroit's area code — the original one, the one that belongs to the city itself. It's our declaration that we're from here, we work here, and we're proud to be part of this community.</p>
        <p style="color:var(--gray);font-size:0.95rem;line-height:1.8;margin-bottom:24px;">Detroit homes are unique. The craftsman bungalows, the brick colonials, the mid-century ranches — they're beautiful, they're built to last, and they require tradespeople who understand their quirks. We've spent years learning every common issue in Detroit-area housing stock so we can work faster, smarter, and better than someone who's never opened a wall in a 1940s Detroit bungalow.</p>
        <a href="/contact" class="btn btn-primary">Work With Us</a>
      </div>
      <div class="about-visual">
        <div class="big-stat"><div class="big-stat-num">10+</div><div class="big-stat-label">Years Serving Detroit Metro</div></div>
        <div class="big-stat"><div class="big-stat-num">30+</div><div class="big-stat-label">Cities in Our Service Area</div></div>
        <div class="big-stat"><div class="big-stat-num">500+</div><div class="big-stat-label">Jobs Completed</div></div>
        <div class="big-stat"><div class="big-stat-num">4.9★</div><div class="big-stat-label">Average Google Rating (127 Reviews)</div></div>
      </div>
    </div>
  </div>
</section>

<section class="section bg-off">
  <div class="container">
    <div class="text-center">
      <span class="section-label">How We Work</span>
      <h2>The 313 Handyman Standard</h2>
      <p class="text-gray" style="max-width:560px;margin:12px auto 0;">These aren't marketing words. They're the actual principles we hold ourselves to on every single job.</p>
    </div>
    <div class="values-grid">
      <div class="value-card"><span class="value-icon">📋</span><h3>Straight Estimates</h3><p>You get a clear price before we start. No hourly surprises, no add-ons, no "we found something worse." What we quote is what you pay.</p></div>
      <div class="value-card"><span class="value-icon">⏰</span><h3>We Show Up</h3><p>We give you a real appointment window and we keep it. If something changes, we call you before you're left waiting. Respect for your time is non-negotiable.</p></div>
      <div class="value-card"><span class="value-icon">🧹</span><h3>Clean Jobsites</h3><p>We bring drop cloths, we contain our mess, and we clean up completely before we leave. Your home is left better than we found it — always.</p></div>
      <div class="value-card"><span class="value-icon">✅</span><h3>Guaranteed Work</h3><p>If you're not satisfied with the result, we come back and make it right. No arguing, no excuses. That's our guarantee on every job.</p></div>
      <div class="value-card"><span class="value-icon">🔒</span><h3>Background Checked</h3><p>Every technician who enters your home is background-checked, vetted, and trained. You're not getting a random app dispatch — you're getting a trusted professional.</p></div>
      <div class="value-card"><span class="value-icon">🤝</span><h3>Honest Referrals</h3><p>If a job is beyond what a handyman should handle, we tell you upfront and refer you to the right licensed specialist. We never take on work that's unsafe or outside our scope.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="text-center mb-3">
      <span class="section-label">Licensed & Insured</span>
      <h2>Credentials You Can Trust</h2>
      <p class="text-gray" style="max-width:560px;margin:12px auto 0;">Before any 313 Handyman technician enters your home, these boxes are checked — every time.</p>
    </div>
    <div class="credentials-grid">
      <div class="credential"><span class="cred-icon">📜</span><div><div class="cred-label">Licensing</div><div class="cred-val">Licensed in the State of Michigan</div></div></div>
      <div class="credential"><span class="cred-icon">🛡️</span><div><div class="cred-label">Insurance</div><div class="cred-val">Full Liability Insurance Coverage</div></div></div>
      <div class="credential"><span class="cred-icon">🔍</span><div><div class="cred-label">Background Check</div><div class="cred-val">All Technicians Vetted & Cleared</div></div></div>
      <div class="credential"><span class="cred-icon">⭐</span><div><div class="cred-label">Google Rating</div><div class="cred-val">4.9 Stars · 127 Verified Reviews</div></div></div>
    </div>
    <div class="text-center" style="margin-top:40px;">
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-primary" target="_blank" rel="noopener">Read Our Google Reviews</a>
      &nbsp;&nbsp;
      <a href="/contact" class="btn btn-outline" style="color:var(--navy);border-color:var(--navy);">Get a Free Quote</a>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <span class="section-label text-gold">Ready?</span>
    <h2>Let's Fix Something Together</h2>
    <p>Detroit's most trusted handyman service. Free estimates, same-week scheduling, satisfaction guaranteed.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Get a Free Quote</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank">📍 Google Maps</a>
    </div>
  </div>
</section>
`
