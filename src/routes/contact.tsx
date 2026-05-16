import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact 313 Handyman Detroit | Free Estimates | Book a Handyman Near You' },
      { name: 'description', content: 'Contact 313 Handyman for a free estimate on home repairs in Detroit Metro Area. We respond within 2 hours. Serving Wayne, Oakland, Macomb & Washtenaw Counties.' },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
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
  .contact-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:48px;align-items:start;}
  .contact-info h2{font-size:1.8rem;margin-bottom:16px;}
  .contact-info p{color:var(--gray);font-size:0.93rem;margin-bottom:24px;}
  .info-card{background:var(--off);border:1px solid var(--border);border-radius:var(--radius);padding:20px;margin-bottom:14px;display:flex;align-items:flex-start;gap:16px;}
  .info-icon{font-size:1.5rem;flex-shrink:0;margin-top:2px;}
  .info-label{font-family:var(--font-display);font-size:0.75rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--gray);margin-bottom:3px;}
  .info-val{font-size:0.95rem;font-weight:600;color:var(--navy);}
  .info-val a{color:var(--red);text-decoration:none;}
  .info-val a:hover{text-decoration:underline;}
  .info-sub{font-size:0.8rem;color:var(--gray);margin-top:2px;}
  .google-btn{display:flex;align-items:center;gap:12px;background:var(--navy);color:var(--white);padding:16px 20px;border-radius:var(--radius);text-decoration:none;margin-top:20px;transition:all 0.2s;}
  .google-btn:hover{background:var(--steel);transform:translateY(-2px);text-decoration:none;color:var(--white);}
  .google-btn .g-icon{font-size:1.6rem;}
  .google-btn-text strong{display:block;font-family:var(--font-display);font-size:1rem;font-weight:700;}
  .google-btn-text span{font-size:0.78rem;color:#8aa3bf;}
  .contact-form-wrap{background:var(--white);border:1px solid var(--border);border-radius:var(--radius-lg);padding:40px;box-shadow:var(--shadow-md);}
  .contact-form-wrap h2{font-size:1.8rem;margin-bottom:6px;}
  .contact-form-wrap .sub{color:var(--gray);font-size:0.88rem;margin-bottom:28px;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
  .form-group{margin-bottom:18px;}
  .form-group label{display:block;font-family:var(--font-display);font-size:0.82rem;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;color:var(--navy);margin-bottom:6px;}
  .form-group input,.form-group select,.form-group textarea{width:100%;padding:12px 14px;border:1.5px solid var(--border);border-radius:var(--radius);font-family:var(--font-body);font-size:0.93rem;color:var(--text);background:var(--white);transition:border-color 0.15s;}
  .form-group input:focus,.form-group select:focus,.form-group textarea:focus{outline:none;border-color:var(--red);box-shadow:0 0 0 3px rgba(214,40,40,0.08);}
  .form-group textarea{height:120px;resize:vertical;}
  .form-note{font-size:0.78rem;color:var(--gray);margin-top:8px;}
  .submit-btn{width:100%;padding:16px;font-family:var(--font-display);font-size:1.1rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;background:var(--red);color:var(--white);border:none;border-radius:var(--radius);cursor:pointer;transition:all 0.2s;}
  .submit-btn:hover{background:var(--red-dark);transform:translateY(-2px);box-shadow:0 8px 24px rgba(214,40,40,0.3);}
  .success-msg{display:none;background:#e8f5e9;border:1px solid #a5d6a7;border-radius:var(--radius);padding:16px 20px;color:#2e7d32;font-weight:600;margin-top:16px;}
  .hour-row{display:flex;justify-content:space-between;font-size:0.82rem;padding:6px 0;border-bottom:1px solid var(--border);}
  .hour-row:last-child{border-bottom:none;}
  .hour-day{color:var(--gray);}
  .hour-time{font-weight:600;color:var(--navy);}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  @media(max-width:900px){.contact-grid{grid-template-columns:1fr;}.form-row{grid-template-columns:1fr;}}
</style>

<section class="page-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> › Contact</div>
    <span class="section-label text-gold">Get In Touch</span>
    <h1>Get Your Free Estimate</h1>
    <p>Tell us what needs fixing and we'll get back to you within 2 hours with a clear, honest quote. No obligation — just answers.</p>
  </div>
</section>
<hr class="divider"/>

<section class="section">
  <div class="container">
    <div class="contact-grid">
      <div class="contact-info">
        <span class="section-label">Reach Us</span>
        <h2>Contact 313 Handyman</h2>
        <p>We're real people who answer quickly. Reach out by form, Google Maps, or phone — we respond to all inquiries within 2 hours during business hours.</p>
        <div class="info-card"><span class="info-icon">📍</span><div><div class="info-label">Location</div><div class="info-val">Detroit, Michigan</div><div class="info-sub">Serving 30+ cities across the metro area</div></div></div>
        <div class="info-card"><span class="info-icon">📞</span><div><div class="info-label">Phone</div><div class="info-val"><a href="tel:+13130000000">(313) 000-0000</a></div><div class="info-sub">Mon–Sat, 7am–7pm</div></div></div>
        <div class="info-card"><span class="info-icon">✉️</span><div><div class="info-label">Email</div><div class="info-val"><a href="mailto:info@313handyman.com">info@313handyman.com</a></div><div class="info-sub">We respond within 2 hours</div></div></div>
        <div class="info-card"><span class="info-icon">🕐</span><div><div class="info-label">Business Hours</div><div style="margin-top:6px;"><div class="hour-row"><span class="hour-day">Monday–Friday</span><span class="hour-time">7:00 AM – 7:00 PM</span></div><div class="hour-row"><span class="hour-day">Saturday</span><span class="hour-time">8:00 AM – 5:00 PM</span></div><div class="hour-row"><span class="hour-day">Sunday</span><span class="hour-time">By Appointment</span></div></div></div></div>
        <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" target="_blank" rel="noopener" class="google-btn">
          <span class="g-icon">📍</span>
          <div class="google-btn-text"><strong>View on Google Maps</strong><span>See reviews, directions & business listing</span></div>
        </a>
      </div>
      <div class="contact-form-wrap">
        <h2>Request a Free Quote</h2>
        <p class="sub">Fill out the form and we'll respond within 2 hours with a clear estimate — no surprise fees.</p>
        <form id="quote-form" onsubmit="handleSubmit(event)" novalidate>
          <div class="form-row">
            <div class="form-group"><label for="fname">First Name *</label><input type="text" id="fname" name="fname" placeholder="John" required/></div>
            <div class="form-group"><label for="lname">Last Name *</label><input type="text" id="lname" name="lname" placeholder="Smith" required/></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label for="phone">Phone *</label><input type="tel" id="phone" name="phone" placeholder="(313) 000-0000" required/></div>
            <div class="form-group"><label for="email">Email</label><input type="email" id="email" name="email" placeholder="john@email.com"/></div>
          </div>
          <div class="form-group">
            <label for="city">Your City *</label>
            <select id="city" name="city" required>
              <option value="">Select your city...</option>
              <optgroup label="Wayne County"><option>Detroit</option><option>Dearborn</option><option>Livonia</option><option>Westland</option><option>Dearborn Heights</option><option>Taylor</option><option>Canton Township</option><option>Inkster</option><option>Hamtramck</option><option>Highland Park</option><option>Harper Woods</option><option>Grosse Pointe</option></optgroup>
              <optgroup label="Oakland County"><option>Troy</option><option>Farmington Hills</option><option>Pontiac</option><option>Southfield</option><option>Royal Oak</option><option>Waterford Township</option><option>West Bloomfield Township</option><option>Rochester Hills</option><option>Novi</option></optgroup>
              <optgroup label="Macomb County"><option>Warren</option><option>Sterling Heights</option><option>Clinton Township</option><option>Shelby Township</option><option>St. Clair Shores</option><option>Macomb Township</option><option>Roseville</option><option>Eastpointe</option></optgroup>
              <optgroup label="Washtenaw County"><option>Ann Arbor</option></optgroup>
              <option value="other">Other (please specify in message)</option>
            </select>
          </div>
          <div class="form-group">
            <label for="service">Type of Service *</label>
            <select id="service" name="service" required>
              <option value="">Select a service...</option>
              <option>General Home Repairs</option><option>Drywall Repair</option><option>Interior Painting</option><option>Exterior Painting</option><option>Plumbing Repair</option><option>Electrical Work</option><option>Carpentry / Trim Work</option><option>Exterior / Seasonal Maintenance</option><option>TV Mounting / Installation</option><option>Furniture Assembly</option><option>Multiple Services</option><option>Other (describe below)</option>
            </select>
          </div>
          <div class="form-group"><label for="message">Describe What Needs to Be Fixed *</label><textarea id="message" name="message" placeholder="Tell us what's broken, what you need installed, or what you'd like done. The more detail, the better our estimate will be..." required></textarea></div>
          <div class="form-group">
            <label for="timeline">When Do You Need This Done?</label>
            <select id="timeline" name="timeline">
              <option value="">Select timeline...</option>
              <option>As soon as possible (urgent)</option><option>Within this week</option><option>Within 2 weeks</option><option>This month</option><option>Just exploring / planning ahead</option>
            </select>
          </div>
          <button type="submit" class="submit-btn">📋 Send My Free Quote Request</button>
          <p class="form-note">* We respond within 2 hours during business hours. Your information is never shared or sold.</p>
          <div class="success-msg" id="success-msg">✅ Thank you! We received your request and will respond within 2 hours. Check your email and phone for our reply.</div>
        </form>
      </div>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <span class="section-label text-gold">Prefer Google?</span>
    <h2>Find Us Directly on Google Maps</h2>
    <p>Leave us a message, read our reviews, or get directions — all through our verified Google Business profile.</p>
    <div class="cta-btns"><a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-gold" target="_blank">📍 View Google Business Listing</a></div>
  </div>
</section>

<script>
function handleSubmit(e){
  e.preventDefault();
  document.getElementById('quote-form').style.opacity='0.5';
  setTimeout(function(){
    document.getElementById('quote-form').style.opacity='1';
    document.getElementById('success-msg').style.display='block';
    document.getElementById('quote-form').reset();
    document.getElementById('success-msg').scrollIntoView({behavior:'smooth',block:'nearest'});
  },800);
}
<\/script>
`
