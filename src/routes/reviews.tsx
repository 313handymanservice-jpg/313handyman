import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/reviews')({
  head: () => ({
    meta: [
      { title: 'Reviews | 313 Handyman Detroit | 4.9 Stars – 127 Google Reviews' },
      { name: 'description', content: 'Read what Detroit Metro homeowners say about 313 Handyman. 4.9 stars across 127 Google reviews. Serving Wayne, Oakland, Macomb & Washtenaw Counties.' },
    ],
  }),
  component: ReviewsPage,
})

function ReviewsPage() {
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
  .page-hero{background:var(--navy);padding:72px 0;text-align:center;position:relative;overflow:hidden;}
  .page-hero::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(214,40,40,0.04) 40px,rgba(214,40,40,0.04) 80px);}
  .page-hero h1{color:var(--white);position:relative;}
  .page-hero p{color:#8aa3bf;max-width:600px;margin:16px auto 0;position:relative;}
  .breadcrumb{font-family:var(--font-display);font-size:0.82rem;color:#8aa3bf;position:relative;margin-bottom:14px;}
  .breadcrumb a{color:#8aa3bf;text-decoration:none;}
  .rating-hero{display:flex;align-items:center;justify-content:center;gap:48px;background:var(--off);padding:40px;border-radius:var(--radius-lg);margin-bottom:48px;flex-wrap:wrap;}
  .rating-big{text-align:center;}
  .rating-num{font-family:var(--font-display);font-size:5rem;font-weight:900;color:var(--navy);line-height:1;}
  .rating-num span{color:var(--red);}
  .rating-stars{color:var(--gold);font-size:2rem;letter-spacing:4px;margin:6px 0;}
  .rating-count{font-family:var(--font-display);font-size:0.9rem;color:var(--gray);font-weight:600;}
  .rating-bar-wrap{flex:1;min-width:260px;max-width:400px;}
  .rating-bar-row{display:flex;align-items:center;gap:12px;margin-bottom:8px;}
  .bar-label{font-family:var(--font-display);font-size:0.82rem;font-weight:700;color:var(--gray);width:40px;flex-shrink:0;}
  .bar-track{flex:1;height:10px;background:var(--border);border-radius:5px;overflow:hidden;}
  .bar-fill{height:100%;background:var(--gold);border-radius:5px;}
  .bar-count{font-size:0.78rem;color:var(--gray);width:28px;text-align:right;}
  .reviews-masonry{columns:3;column-gap:24px;}
  .review-card{break-inside:avoid;background:var(--white);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;margin-bottom:24px;box-shadow:var(--shadow-sm);}
  .review-card .stars{color:var(--gold);font-size:0.95rem;margin-bottom:10px;display:block;}
  .review-card blockquote{font-size:0.88rem;font-style:italic;color:var(--text);line-height:1.7;margin-bottom:16px;}
  .reviewer{display:flex;align-items:center;gap:12px;}
  .reviewer-avatar{width:38px;height:38px;background:var(--navy);border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:800;color:#fff;font-size:0.9rem;flex-shrink:0;}
  .reviewer-name{font-weight:700;font-size:0.88rem;}
  .reviewer-loc{font-size:0.75rem;color:var(--gray);}
  .leave-review{background:var(--navy);border-radius:var(--radius-lg);padding:48px;text-align:center;margin-top:48px;}
  .leave-review h2{color:var(--white);margin-bottom:12px;}
  .leave-review p{color:#8aa3bf;max-width:520px;margin:0 auto 28px;}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  @media(max-width:900px){.reviews-masonry{columns:2;}}
  @media(max-width:600px){.reviews-masonry{columns:1;}}
</style>

<section class="page-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> › Reviews</div>
    <span class="section-label text-gold">What Customers Say</span>
    <h1>127 Five-Star Reviews<br>from Detroit Homeowners</h1>
    <p>Real reviews from real Detroit-area homeowners. We've earned a 4.9-star rating on Google by showing up, doing the work right, and standing behind every job.</p>
  </div>
</section>
<hr class="divider"/>

<section class="section">
  <div class="container">
    <div class="rating-hero">
      <div class="rating-big">
        <div class="rating-num">4.9<span>★</span></div>
        <div class="rating-stars">★★★★★</div>
        <div class="rating-count">Based on 127 Google Reviews</div>
      </div>
      <div class="rating-bar-wrap">
        <div class="rating-bar-row"><span class="bar-label">5 ★</span><div class="bar-track"><div class="bar-fill" style="width:92%"></div></div><span class="bar-count">117</span></div>
        <div class="rating-bar-row"><span class="bar-label">4 ★</span><div class="bar-track"><div class="bar-fill" style="width:6%"></div></div><span class="bar-count">7</span></div>
        <div class="rating-bar-row"><span class="bar-label">3 ★</span><div class="bar-track"><div class="bar-fill" style="width:2%"></div></div><span class="bar-count">2</span></div>
        <div class="rating-bar-row"><span class="bar-label">2 ★</span><div class="bar-track"><div class="bar-fill" style="width:1%"></div></div><span class="bar-count">1</span></div>
        <div class="rating-bar-row"><span class="bar-label">1 ★</span><div class="bar-track"><div class="bar-fill" style="width:0%"></div></div><span class="bar-count">0</span></div>
      </div>
      <div>
        <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-primary" target="_blank" rel="noopener" style="display:block;margin-bottom:12px;">📍 Read All on Google</a>
        <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-gold" target="_blank" rel="noopener" style="display:block;">✍️ Leave a Review</a>
      </div>
    </div>

    <div class="reviews-masonry">
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"Called 313 Handyman on a Monday and they had someone at my house by Wednesday. Fixed a leaking faucet, patched two drywall holes, and replaced a broken door hinge — all in one visit. Incredibly professional and the price was fair. Will 100% call again."</blockquote><div class="reviewer"><div class="reviewer-avatar">MR</div><div><div class="reviewer-name">Marcus R.</div><div class="reviewer-loc">Detroit, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"I've used a lot of handymen over the years and 313 Handyman is the best I've found in the metro area. They showed up on time, gave me a straight price before starting, and the drywall repair looks factory perfect. My go-to from now on."</blockquote><div class="reviewer"><div class="reviewer-avatar">TC</div><div><div class="reviewer-name">Tanya C.</div><div class="reviewer-loc">Southfield, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"Had them paint two rooms, replace some trim, and fix a sticky door. Everything looks great. They cleaned up after themselves completely which I really appreciated. Honest, skilled, and reliable — exactly what you want."</blockquote><div class="reviewer"><div class="reviewer-avatar">DW</div><div><div class="reviewer-name">Denise W.</div><div class="reviewer-loc">Warren, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"Super responsive. Got back to me within an hour of my request, scheduled for later that week, and the technician was professional from start to finish. Fixed a running toilet and installed a new light fixture. Fair price, great work."</blockquote><div class="reviewer"><div class="reviewer-avatar">JB</div><div><div class="reviewer-name">James B.</div><div class="reviewer-loc">Sterling Heights, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"The drywall patch they did is literally invisible. I had a large hole from a doorknob punch-through that I'd been ignoring for months. They matched the texture exactly and painted it out. You'd never know it happened. Worth every penny."</blockquote><div class="reviewer"><div class="reviewer-avatar">RL</div><div><div class="reviewer-name">Rachel L.</div><div class="reviewer-loc">Livonia, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"We hired 313 Handyman for a long punch list before listing our house. They knocked out 11 items in a single day — everything from caulking to cabinet door adjustments to painting touch-ups. The house sold in a week. These guys are solid."</blockquote><div class="reviewer"><div class="reviewer-avatar">KM</div><div><div class="reviewer-name">Kevin M.</div><div class="reviewer-loc">Dearborn, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"Really appreciate that they gave me a real quote before starting anything. No 'we'll see how it goes' — just a clear number and they stuck to it. Did ceiling fan installation in two rooms and put up some shelving. Clean, fast, professional."</blockquote><div class="reviewer"><div class="reviewer-avatar">SH</div><div><div class="reviewer-name">Sandra H.</div><div class="reviewer-loc">Troy, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"Used them for gutter cleaning and exterior caulking before winter. They found a few spots I hadn't noticed and addressed everything in one visit. This spring — no water in the basement for the first time in years. That alone was worth it."</blockquote><div class="reviewer"><div class="reviewer-avatar">PJ</div><div><div class="reviewer-name">Paul J.</div><div class="reviewer-loc">Clinton Township, MI · Google</div></div></div></div>
      <div class="review-card"><span class="stars">★★★★★</span><blockquote>"I manage several rental properties in the Detroit area and 313 Handyman is my go-to for turnover repairs. Reliable, consistent, and they understand what landlords need — quick turnaround and work that lasts. Highly recommend for property managers."</blockquote><div class="reviewer"><div class="reviewer-avatar">AM</div><div><div class="reviewer-name">Angela M.</div><div class="reviewer-loc">Detroit, MI · Google</div></div></div></div>
    </div>

    <div class="leave-review">
      <h2>Happy With Our Work?</h2>
      <p>Reviews help other Detroit homeowners find us — and they mean the world to a local small business. If we did good work for you, we'd be grateful for your honest feedback.</p>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-gold" target="_blank" rel="noopener" style="font-size:1.05rem;padding:16px 40px;">✍️ Leave a Google Review</a>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <span class="section-label text-gold">Join Our Customers</span>
    <h2>Ready for Your Own 5-Star Experience?</h2>
    <p>Get a free estimate today and see why Detroit homeowners keep coming back.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Get a Free Quote</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank">📍 Google Maps</a>
    </div>
  </div>
</section>
`
