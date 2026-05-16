import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/blog')({
  head: () => ({
    meta: [
      { title: 'Home Repair Tips & Handyman Blog | Detroit MI | 313 Handyman' },
      { name: 'description', content: 'Home repair tips, maintenance guides, and handyman advice for Detroit Metro homeowners. Learn when to DIY, when to call a pro, and how to protect your Michigan home.' },
    ],
  }),
  component: BlogPage,
})

function BlogPage() {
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
  .blog-layout{display:grid;grid-template-columns:1fr 320px;gap:48px;align-items:start;}
  .article-card{background:var(--white);border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;margin-bottom:32px;box-shadow:var(--shadow-sm);transition:box-shadow 0.2s;}
  .article-card:hover{box-shadow:var(--shadow-md);}
  .article-header{background:var(--navy);padding:28px 32px 24px;position:relative;}
  .article-cat{font-family:var(--font-display);font-size:0.72rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:8px;}
  .article-header h2{color:var(--white);font-size:1.6rem;line-height:1.2;margin-bottom:10px;}
  .article-meta{font-size:0.78rem;color:#8aa3bf;display:flex;gap:16px;flex-wrap:wrap;}
  .article-body{padding:32px;}
  .article-body p{font-size:0.93rem;color:var(--gray);line-height:1.8;margin-bottom:16px;}
  .article-body h3{font-size:1.2rem;margin:28px 0 10px;color:var(--navy);}
  .article-body ul{margin:0 0 16px 0;padding-left:0;list-style:none;}
  .article-body ul li{font-size:0.9rem;color:var(--gray);padding:6px 0 6px 22px;position:relative;border-bottom:1px solid var(--border);}
  .article-body ul li:last-child{border-bottom:none;}
  .article-body ul li::before{content:'→';position:absolute;left:0;color:var(--red);font-weight:700;}
  .article-body .callout{background:var(--off);border-left:4px solid var(--red);border-radius:0 var(--radius) var(--radius) 0;padding:16px 20px;margin:20px 0;font-size:0.9rem;color:var(--navy);font-weight:600;}
  .sidebar{position:sticky;top:88px;}
  .sidebar-widget{background:var(--white);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;margin-bottom:24px;box-shadow:var(--shadow-sm);}
  .widget-title{font-family:var(--font-display);font-size:1.1rem;font-weight:800;color:var(--navy);text-transform:uppercase;letter-spacing:1px;margin-bottom:16px;padding-bottom:10px;border-bottom:2px solid var(--red);}
  .sidebar-cta{background:var(--navy);color:var(--white);border-radius:var(--radius-lg);padding:28px;text-align:center;margin-bottom:24px;}
  .sidebar-cta h3{color:var(--white);font-size:1.4rem;margin-bottom:8px;}
  .sidebar-cta p{color:#8aa3bf;font-size:0.82rem;margin-bottom:16px;}
  .checklist-item{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.85rem;}
  .checklist-item:last-child{border-bottom:none;}
  .checklist-item input[type=checkbox]{width:16px;height:16px;flex-shrink:0;margin-top:3px;accent-color:var(--red);}
  .topic-tag{display:inline-block;background:var(--off);border:1px solid var(--border);border-radius:20px;padding:4px 12px;font-size:0.78rem;margin:3px;text-decoration:none;color:var(--navy);font-weight:600;transition:all 0.15s;}
  .topic-tag:hover{background:var(--red);color:white;border-color:var(--red);}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  @media(max-width:900px){.blog-layout{grid-template-columns:1fr;}.sidebar{position:static;}}
</style>

<section class="page-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> › Home Repair Tips</div>
    <span class="section-label text-gold">Detroit Homeowner Resources</span>
    <h1>Home Repair Tips & Guides</h1>
    <p>Practical advice from Detroit's local handyman pros. Learn what to fix yourself, what to call us for, and how to protect your home year-round.</p>
  </div>
</section>
<hr class="divider"/>

<section class="section">
  <div class="container">
    <div class="blog-layout">
      <div class="articles">
        <article class="article-card" itemscope itemtype="https://schema.org/Article">
          <meta itemprop="author" content="313 Handyman"/>
          <meta itemprop="datePublished" content="2026-04-15"/>
          <div class="article-header">
            <div class="article-cat">Home Maintenance</div>
            <h2 itemprop="headline">The Detroit Homeowner's Seasonal Maintenance Checklist (Spring & Fall)</h2>
            <div class="article-meta"><span>📅 April 15, 2026</span><span>⏱ 8 min read</span><span>🏠 Wayne, Oakland & Macomb County Homes</span></div>
          </div>
          <div class="article-body" itemprop="articleBody">
            <p>Detroit's climate is one of the toughest on residential housing in the country. With temperatures swinging from -10°F in January to 90°F in August, and annual snowfall averaging 43 inches in many parts of the metro, your home's envelope takes a beating every single year. Staying on top of seasonal maintenance isn't just smart — it's the difference between a $150 caulking job and a $4,000 water damage repair.</p>
            <p>After a decade of servicing homes across Wayne, Oakland, and Macomb Counties, we've compiled the essential checklist that Detroit-area homeowners should run through every spring and fall.</p>
            <h3>🌱 Spring Checklist (March–May)</h3>
            <p>Spring is your opportunity to assess winter damage and prepare for summer. Do these in order — some tasks reveal problems that others will then fix.</p>
            <ul>
              <li><strong>Inspect your roof and gutters.</strong> Winter ice dams, fallen branches, and freeze-thaw cycles all damage shingles and gutters. Look for missing shingles, lifted flashing, and sagging gutter sections.</li>
              <li><strong>Clean and test your gutters and downspouts.</strong> Debris-filled gutters are the #1 cause of foundation water intrusion in Detroit-area homes. Flush them completely and verify downspouts drain at least 4 feet from the foundation.</li>
              <li><strong>Check window and door caulking.</strong> Michigan winters crack and shrink caulk aggressively. Any gaps let in water, insects, and cost you on your energy bill all summer long.</li>
              <li><strong>Inspect your basement and crawlspace for water intrusion.</strong> Look for efflorescence (white powder on block walls), staining, or standing water — all signs of foundation seepage.</li>
              <li><strong>Test your sump pump.</strong> Pour a bucket of water into the pit. If it doesn't kick on within seconds, call a technician before summer storm season.</li>
              <li><strong>Service your A/C.</strong> Replace the filter, clear debris from around the condenser unit, and schedule an HVAC tune-up before the first heat wave.</li>
              <li><strong>Check exterior wood for rot.</strong> Fascia boards, window sills, door frames, and deck boards all take on moisture over winter. Soft or spongy wood needs immediate repair to prevent structural issues.</li>
              <li><strong>Power wash your driveway, deck, and siding.</strong> Remove salt, grime, and mold that accumulated over winter before it permanently stains or degrades surfaces.</li>
            </ul>
            <div class="callout">💡 Pro Tip: Tackle your gutter cleaning and caulking in the same visit — it's much more efficient, and we offer discounted bundled pricing when you book multiple exterior services together.</div>
            <h3>🍂 Fall Checklist (September–November)</h3>
            <p>Fall is your last chance to weatherproof before the freeze. These tasks are non-negotiable for Detroit-area homeowners.</p>
            <ul>
              <li><strong>Clean gutters after leaf fall (late October).</strong> Don't clean them in early fall — wait until most leaves are down. One good clean in late October beats two rushed jobs.</li>
              <li><strong>Inspect and seal exterior caulking.</strong> Particularly around windows, doors, penetrations (pipes, cables), and where different siding materials meet.</li>
              <li><strong>Check weatherstripping on all exterior doors.</strong> If you can see daylight around a closed door, you're losing hundreds of dollars in heat every winter.</li>
              <li><strong>Drain and winterize outdoor faucets.</strong> Burst pipes from frozen hose bibs are extremely common in Detroit. Shut off the supply valve inside, drain the line, and disconnect hoses.</li>
              <li><strong>Service your furnace and replace filters.</strong> A dirty furnace in a Michigan winter isn't just expensive — it's dangerous.</li>
              <li><strong>Check attic insulation and ventilation.</strong> Inadequate attic insulation causes ice dams, which cause roof and gutter damage, which causes water intrusion. It's a chain reaction that starts with a cold attic.</li>
              <li><strong>Inspect your chimney before first use.</strong> If you have a fireplace or wood stove, have it inspected and swept annually before lighting the first fire of the season.</li>
            </ul>
            <p>Most of these tasks can be done in a single half-day visit with the right tools and experience. Many Detroit homeowners find it cost-effective to schedule a 3-hour seasonal maintenance block with us rather than buying specialty tools for one-time use.</p>
            <a href="/contact" class="btn btn-primary" style="margin-top:8px;">Schedule Seasonal Maintenance</a>
          </div>
        </article>

        <article class="article-card" itemscope itemtype="https://schema.org/Article">
          <meta itemprop="author" content="313 Handyman"/>
          <meta itemprop="datePublished" content="2026-03-28"/>
          <div class="article-header">
            <div class="article-cat">DIY vs. Pro</div>
            <h2 itemprop="headline">Drywall Repair in Detroit Homes: What You Can DIY and When to Call a Pro</h2>
            <div class="article-meta"><span>📅 March 28, 2026</span><span>⏱ 6 min read</span><span>🏠 Detroit Metro Area Homes</span></div>
          </div>
          <div class="article-body" itemprop="articleBody">
            <p>Drywall damage is one of the most common home repair issues we see across the Detroit metro — from the craftsman bungalows of Corktown to the colonials of Grosse Pointe, every home eventually gets a hole in a wall. The question most Detroit homeowners ask us is: can I fix this myself, or do I need a pro?</p>
            <p>The answer depends on the size of the damage, the texture of your walls, and how visible the repair will be. Here's the complete breakdown.</p>
            <h3>Nail Holes & Tiny Dents (DIY-Friendly)</h3>
            <p>For holes smaller than a dime — nail holes, screw holes, small anchor holes — this is genuinely easy DIY territory. A $6 tube of spackle, a putty knife, fine sandpaper, and a bit of touch-up paint will make these disappear. Apply the spackle in two thin coats (first coat shrinks as it dries), sand flush when dry, and paint. Done.</p>
            <h3>Medium Holes 2–5 Inches (Borderline — Skill Required)</h3>
            <p>The doorknob punch-through. The kid who put a foot through the wall. These require a proper drywall patch — either a mesh patch kit from the hardware store or a California patch cut from scrap drywall. This is doable DIY but requires patience with the mudding and feathering process. Most first-timers produce a noticeable hump. If the wall has texture, matching it adds significant difficulty.</p>
            <div class="callout">🔧 The texture matching problem: Detroit homes have a huge variety of wall textures — orange peel, knockdown, skip trowel, sand texture, and smooth. Matching an existing texture requires the right spray equipment and significant experience. A mismatched texture repair is often more noticeable than the original hole.</div>
            <h3>Large Holes Over 6 Inches (Call a Pro)</h3>
            <p>Anything larger than a grapefruit requires cutting back to studs, cutting and securing a new drywall panel, taping, mudding in multiple coats, and finishing to match the existing texture. This is a multi-day process for even experienced DIYers, and a bad job on a large, visible wall repair will bother you every time you see it for years. The cost difference between a poor DIY job and a professional repair is smaller than most people expect.</p>
            <h3>Water Damage Drywall (Always Call a Pro)</h3>
            <p>If your drywall damage came from water — a roof leak, burst pipe, or flooding — you cannot simply patch the visible damage. You need to identify and fix the source, assess for mold growth behind the drywall, remove all affected material, and rebuild. Water-damaged drywall that gets patched over without addressing moisture is a mold problem waiting to happen.</p>
            <h3>The Real Cost Comparison in Detroit</h3>
            <ul>
              <li>Small hole DIY: $10–15 in materials, 2–4 hours of your time</li>
              <li>Small hole professional: $75–$150, done in 30 minutes, invisible result</li>
              <li>Large hole DIY (with mistakes): $50–80 in materials, 6–8 hours, visible result</li>
              <li>Large hole professional: $150–$350, done in 2 hours, seamless result</li>
              <li>Water damage DIY: High risk — hidden mold costs $2,000–$15,000 to remediate</li>
            </ul>
            <p>For most Detroit homeowners, the math on professional drywall repair is clear for anything beyond the simplest nail holes. And the texture matching alone — especially in older homes — makes professional service worthwhile.</p>
            <a href="/contact" class="btn btn-primary" style="margin-top:8px;">Get a Drywall Repair Quote</a>
          </div>
        </article>

        <article class="article-card" itemscope itemtype="https://schema.org/Article">
          <meta itemprop="author" content="313 Handyman"/>
          <meta itemprop="datePublished" content="2026-03-10"/>
          <div class="article-header">
            <div class="article-cat">Home Repair Cost Guide</div>
            <h2 itemprop="headline">How Much Does a Handyman Cost in Detroit? 2026 Price Guide</h2>
            <div class="article-meta"><span>📅 March 10, 2026</span><span>⏱ 5 min read</span><span>💰 Pricing Guide · Wayne, Oakland & Macomb County</span></div>
          </div>
          <div class="article-body" itemprop="articleBody">
            <p>One of the most common questions we get from Detroit-area homeowners is simple: how much is this going to cost? Pricing transparency matters to us, so here's the most honest breakdown of handyman costs in the Detroit metro market for 2026.</p>
            <h3>Hourly Rates vs. Project Rates</h3>
            <p>Most handyman services in Detroit operate on either an hourly rate or a per-project flat rate. Hourly rates in the Detroit metro currently range from <strong>$60–$110 per hour</strong> depending on the complexity of the work and the company. 313 Handyman typically quotes by project rather than by the hour for most jobs — which protects you from unexpected charges if a job takes longer than expected.</p>
            <h3>Typical Job Costs in Detroit Metro (2026)</h3>
            <ul>
              <li><strong>Small hole drywall patch:</strong> $75–$150</li>
              <li><strong>Large drywall section repair:</strong> $200–$500</li>
              <li><strong>Interior room painting (12x12):</strong> $250–$550</li>
              <li><strong>Leaky faucet repair:</strong> $80–$175</li>
              <li><strong>Toilet repair (flapper, fill valve):</strong> $85–$150</li>
              <li><strong>Toilet replacement (labor + standard toilet):</strong> $200–$400</li>
              <li><strong>Ceiling fan installation (existing wiring):</strong> $100–$200</li>
              <li><strong>Light fixture replacement:</strong> $75–$150</li>
              <li><strong>GFCI outlet installation:</strong> $80–$150 per outlet</li>
              <li><strong>TV mounting (standard):</strong> $100–$200</li>
              <li><strong>Door adjustment/repair:</strong> $75–$175</li>
              <li><strong>Baseboard installation (per linear foot):</strong> $4–$8</li>
              <li><strong>Gutter cleaning (standard home):</strong> $100–$200</li>
              <li><strong>Weatherstripping (exterior door):</strong> $80–$150</li>
              <li><strong>Furniture assembly (flat-pack, per piece):</strong> $50–$150</li>
            </ul>
            <h3>What Affects Handyman Pricing in Detroit?</h3>
            <ul>
              <li><strong>Age of the home:</strong> Older Detroit housing stock (pre-1970) often has surprises inside walls — outdated wiring, cast iron pipes, lath and plaster — that affect labor time</li>
              <li><strong>Materials included or not:</strong> Always clarify whether your quote includes materials. We always specify this upfront.</li>
              <li><strong>Multiple jobs in one visit:</strong> Booking several small tasks together is significantly more economical than booking separate visits</li>
              <li><strong>Accessibility:</strong> High ceilings, tight spaces, and second-floor exterior work can add time</li>
            </ul>
            <div class="callout">💡 Money-saving tip: The most cost-effective way to use a handyman service in Detroit is to make a list of everything that needs doing in your home and book them all in one visit. A 3-hour block handles 5–8 small repairs for far less per job than five separate service calls.</div>
            <h3>Red Flags to Watch For</h3>
            <p>Not all handyman pricing in Detroit is equal. Watch for services that charge a high "dispatch fee" separate from labor, require full payment upfront before any work is done, can't provide proof of insurance, or give quotes without seeing the job. A legitimate, professional handyman service provides written estimates and can show proof of licensing and insurance on request.</p>
            <a href="/contact" class="btn btn-primary" style="margin-top:8px;">Get Your Free Estimate</a>
          </div>
        </article>
      </div>

      <aside class="sidebar">
        <div class="sidebar-cta">
          <h3>Need a Handyman?</h3>
          <p>Get a free estimate within 2 hours. Serving all of Detroit Metro.</p>
          <a href="/contact" class="btn btn-gold" style="width:100%;text-align:center;display:block;">📋 Free Quote</a>
          <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" style="width:100%;text-align:center;display:block;margin-top:10px;" target="_blank">📍 Google Maps</a>
        </div>
        <div class="sidebar-widget">
          <div class="widget-title">Seasonal Checklist</div>
          <p style="font-size:0.82rem;color:var(--gray);margin-bottom:12px;">Check off your spring maintenance tasks:</p>
          <div class="checklist-item"><input type="checkbox" id="c1"/><label for="c1" style="font-size:0.83rem;cursor:pointer;">Clean gutters & downspouts</label></div>
          <div class="checklist-item"><input type="checkbox" id="c2"/><label for="c2" style="font-size:0.83rem;cursor:pointer;">Inspect roof for winter damage</label></div>
          <div class="checklist-item"><input type="checkbox" id="c3"/><label for="c3" style="font-size:0.83rem;cursor:pointer;">Re-caulk windows & doors</label></div>
          <div class="checklist-item"><input type="checkbox" id="c4"/><label for="c4" style="font-size:0.83rem;cursor:pointer;">Test sump pump</label></div>
          <div class="checklist-item"><input type="checkbox" id="c5"/><label for="c5" style="font-size:0.83rem;cursor:pointer;">Check exterior wood for rot</label></div>
          <div class="checklist-item"><input type="checkbox" id="c6"/><label for="c6" style="font-size:0.83rem;cursor:pointer;">Power wash deck & siding</label></div>
          <div class="checklist-item"><input type="checkbox" id="c7"/><label for="c7" style="font-size:0.83rem;cursor:pointer;">A/C filter & service</label></div>
          <div class="checklist-item"><input type="checkbox" id="c8"/><label for="c8" style="font-size:0.83rem;cursor:pointer;">Check weatherstripping</label></div>
        </div>
        <div class="sidebar-widget">
          <div class="widget-title">Browse Topics</div>
          <div style="margin-top:4px;">
            <a href="/blog" class="topic-tag">Drywall Repair</a>
            <a href="/blog" class="topic-tag">Plumbing Tips</a>
            <a href="/blog" class="topic-tag">Seasonal Maintenance</a>
            <a href="/blog" class="topic-tag">DIY vs Pro</a>
            <a href="/blog" class="topic-tag">Pricing Guide</a>
            <a href="/blog" class="topic-tag">Painting</a>
            <a href="/blog" class="topic-tag">Electrical Safety</a>
            <a href="/blog" class="topic-tag">Carpentry</a>
            <a href="/blog" class="topic-tag">Michigan Homes</a>
          </div>
        </div>
        <div class="sidebar-widget">
          <div class="widget-title">Our Services</div>
          <ul style="list-style:none;">
            <li style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.85rem;"><a href="/services#repairs" style="color:var(--navy);text-decoration:none;">🪛 General Repairs</a></li>
            <li style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.85rem;"><a href="/services#drywall" style="color:var(--navy);text-decoration:none;">🎨 Drywall & Painting</a></li>
            <li style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.85rem;"><a href="/services#plumbing" style="color:var(--navy);text-decoration:none;">🚿 Plumbing</a></li>
            <li style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.85rem;"><a href="/services#electrical" style="color:var(--navy);text-decoration:none;">💡 Electrical</a></li>
            <li style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.85rem;"><a href="/services#carpentry" style="color:var(--navy);text-decoration:none;">🪵 Carpentry</a></li>
            <li style="padding:6px 0;font-size:0.85rem;"><a href="/services#exterior" style="color:var(--navy);text-decoration:none;">🏠 Exterior</a></li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <span class="section-label text-gold">Book Now</span>
    <h2>Ready to Get Something Fixed?</h2>
    <p>Detroit's most trusted handyman service. Free estimates. Fast scheduling. Quality guaranteed.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Get a Free Quote</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank">📍 Google Maps</a>
    </div>
  </div>
</section>
`
