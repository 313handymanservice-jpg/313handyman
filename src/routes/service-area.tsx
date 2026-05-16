import { createFileRoute } from '@tanstack/react-router'
import { TopBar } from '@/components/TopBar'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export const Route = createFileRoute('/service-area')({
  head: () => ({
    meta: [
      { title: 'Handyman Service Area – Detroit Metro | Wayne, Oakland, Macomb, Washtenaw | 313 Handyman' },
      { name: 'description', content: '313 Handyman serves 30+ cities across Detroit\'s Wayne, Oakland, Macomb, and Washtenaw Counties. Find your city: Detroit, Warren, Livonia, Dearborn, Troy, Sterling Heights, and more.' },
    ],
  }),
  component: ServiceAreaPage,
})

function ServiceAreaPage() {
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
  .page-hero{background:var(--navy);padding:64px 0;text-align:center;position:relative;overflow:hidden;}
  .page-hero::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(214,40,40,0.04) 40px,rgba(214,40,40,0.04) 80px);}
  .page-hero h1{color:var(--white);position:relative;}
  .page-hero p{color:#8aa3bf;max-width:600px;margin:16px auto 0;position:relative;}
  .breadcrumb{font-family:var(--font-display);font-size:0.82rem;color:#8aa3bf;position:relative;margin-bottom:14px;}
  .breadcrumb a{color:#8aa3bf;text-decoration:none;}
  #full-map{height:520px;border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow-lg);border:2px solid var(--border);}
  .county-section{padding:48px 0;border-bottom:1px solid var(--border);}
  .county-section:last-child{border-bottom:none;}
  .county-header{display:flex;align-items:center;gap:16px;margin-bottom:28px;}
  .county-badge{background:var(--red);color:var(--white);font-family:var(--font-display);font-weight:800;font-size:0.8rem;padding:4px 14px;border-radius:4px;letter-spacing:1px;text-transform:uppercase;}
  .county-header h2{font-size:2rem;}
  .cities-table{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
  .city-entry{background:var(--off);border:1px solid var(--border);border-radius:var(--radius);padding:18px 20px;transition:all 0.2s;}
  .city-entry:hover{border-color:var(--red);background:var(--white);box-shadow:var(--shadow-sm);}
  .city-entry h3{font-size:1.1rem;margin-bottom:4px;}
  .city-entry h3 a{color:var(--navy);text-decoration:none;}
  .city-entry h3 a:hover{color:var(--red);}
  .city-entry p{font-size:0.8rem;color:var(--gray);margin:0;}
  .city-coords{font-size:0.72rem;color:#aaa;font-family:monospace;margin-top:4px;}
  .not-listed{background:var(--navy);border-radius:var(--radius-lg);padding:36px;text-align:center;color:var(--white);margin-top:32px;}
  .not-listed h3{font-size:1.6rem;color:var(--white);margin-bottom:8px;}
  .not-listed p{color:#8aa3bf;margin-bottom:20px;}
  .cta-section{background:var(--navy);padding:80px 0;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(214,40,40,0.15) 0%,transparent 70%);}
  .cta-section h2{color:var(--white);margin-bottom:16px;position:relative;}
  .cta-section p{color:#8aa3bf;max-width:560px;margin:0 auto 32px;position:relative;}
  .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;position:relative;}
  @media(max-width:768px){.cities-table{grid-template-columns:1fr 1fr;}}
  @media(max-width:480px){.cities-table{grid-template-columns:1fr;}}
</style>

<section class="page-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> › Service Area</div>
    <span class="section-label text-gold">Where We Work</span>
    <h1>313 Handyman Service Area</h1>
    <p>We serve 30+ cities and townships across Wayne, Oakland, Macomb, and Washtenaw Counties. If you're in the Detroit Metro Area, we've got you covered.</p>
  </div>
</section>
<hr class="divider"/>

<section class="section-sm">
  <div class="container">
    <div id="full-map"></div>
    <p style="text-align:center;margin-top:14px;font-size:0.85rem;color:var(--gray);">Click any pin to see the city name · <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" target="_blank" rel="noopener">View on Google Maps →</a></p>
  </div>
</section>

<section class="section-sm">
  <div class="container">
    <div class="county-section">
      <div class="county-header"><span class="county-badge">Wayne County</span><h2>Wayne County Handyman Services</h2></div>
      <p style="color:var(--gray);margin-bottom:24px;max-width:720px;">Wayne County is home to Detroit and dozens of neighboring communities, representing the core of our service area. From established neighborhoods in Detroit proper to suburban cities like Livonia and Westland, we know Wayne County homes inside and out.</p>
      <div class="cities-table">
        <div class="city-entry"><h3><a href="/detroit">Detroit</a></h3><p>All neighborhoods served · Wayne County seat</p><div class="city-coords">42.3297°N, 83.0425°W</div></div>
        <div class="city-entry"><h3><a href="/dearborn">Dearborn</a></h3><p>Home repair & maintenance services</p><div class="city-coords">42.3223°N, 83.1763°W</div></div>
        <div class="city-entry"><h3><a href="/livonia">Livonia</a></h3><p>Residential handyman services</p><div class="city-coords">42.3684°N, 83.3527°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Westland</a></h3><p>Home repair and maintenance</p><div class="city-coords">42.3242°N, 83.4002°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Dearborn Heights</a></h3><p>Full handyman services</p><div class="city-coords">42.3313°N, 83.2792°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Taylor</a></h3><p>Home repairs and maintenance</p><div class="city-coords">42.2409°N, 83.2697°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Canton Township</a></h3><p>Charter township handyman services</p><div class="city-coords">42.3075°N, 83.4871°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Inkster</a></h3><p>Home repair services</p><div class="city-coords">42.2942°N, 83.3099°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Hamtramck</a></h3><p>Full service handyman</p><div class="city-coords">42.3928°N, 83.0496°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Highland Park</a></h3><p>Home maintenance services</p><div class="city-coords">42.4056°N, 83.0969°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Harper Woods</a></h3><p>Residential repairs</p><div class="city-coords">42.4331°N, 82.9241°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Grosse Pointe</a></h3><p>Premium home repair services</p><div class="city-coords">42.3861°N, 82.9119°W</div></div>
      </div>
    </div>

    <div class="county-section">
      <div class="county-header"><span class="county-badge">Oakland County</span><h2>Oakland County Handyman Services</h2></div>
      <p style="color:var(--gray);margin-bottom:24px;max-width:720px;">Oakland County is one of Michigan's most affluent counties and home to some of Detroit's most desirable suburbs. From the lakefront communities of West Bloomfield to the vibrant downtown of Royal Oak, we serve Oakland County homeowners with the same care and professionalism we bring to every job.</p>
      <div class="cities-table">
        <div class="city-entry"><h3><a href="/service-area">Troy</a></h3><p>Home repairs and installations</p><div class="city-coords">42.6064°N, 83.1498°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Farmington Hills</a></h3><p>Full handyman services</p><div class="city-coords">42.4990°N, 83.3677°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Pontiac</a></h3><p>Home repair and maintenance</p><div class="city-coords">42.6374°N, 83.2885°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Southfield</a></h3><p>Residential handyman services</p><div class="city-coords">42.4734°N, 83.2219°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Royal Oak</a></h3><p>Home repairs and upgrades</p><div class="city-coords">42.4895°N, 83.1446°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Waterford Township</a></h3><p>Charter township services</p><div class="city-coords">42.6601°N, 83.3862°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">West Bloomfield Township</a></h3><p>Premium handyman services</p><div class="city-coords">42.5575°N, 83.3614°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Rochester Hills</a></h3><p>Residential repairs and maintenance</p><div class="city-coords">42.6584°N, 83.1499°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Novi</a></h3><p>Home repair services</p><div class="city-coords">42.4806°N, 83.4755°W</div></div>
      </div>
    </div>

    <div class="county-section">
      <div class="county-header"><span class="county-badge">Macomb County</span><h2>Macomb County Handyman Services</h2></div>
      <p style="color:var(--gray);margin-bottom:24px;max-width:720px;">Macomb County is a fast-growing suburban county northeast of Detroit, home to Warren, Sterling Heights, and dozens of established and newer townships. We serve all of Macomb County with the same responsive, professional service.</p>
      <div class="cities-table">
        <div class="city-entry"><h3><a href="/warren">Warren</a></h3><p>Michigan's third-largest city</p><div class="city-coords">42.5145°N, 83.0147°W</div></div>
        <div class="city-entry"><h3><a href="/sterling-heights">Sterling Heights</a></h3><p>Home repairs and maintenance</p><div class="city-coords">42.5803°N, 83.0302°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Clinton Township</a></h3><p>Charter township services</p><div class="city-coords">42.6001°N, 82.9321°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Shelby Township</a></h3><p>Residential handyman</p><div class="city-coords">42.6841°N, 83.0344°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">St. Clair Shores</a></h3><p>Lakefront home repairs</p><div class="city-coords">42.4974°N, 82.8964°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Macomb Township</a></h3><p>Home repair and maintenance</p><div class="city-coords">42.6652°N, 82.9286°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Roseville</a></h3><p>Full handyman services</p><div class="city-coords">42.5157°N, 82.9274°W</div></div>
        <div class="city-entry"><h3><a href="/service-area">Eastpointe</a></h3><p>Home repairs and upgrades</p><div class="city-coords">42.4683°N, 82.9550°W</div></div>
      </div>
    </div>

    <div class="county-section">
      <div class="county-header"><span class="county-badge">Washtenaw County</span><h2>Washtenaw County Handyman Services</h2></div>
      <p style="color:var(--gray);margin-bottom:24px;max-width:720px;">We extend our service west to Ann Arbor and the Washtenaw County area. From University of Michigan faculty homes to Kerrytown craftsman bungalows, we bring the same Detroit-standard quality to every Ann Arbor job.</p>
      <div class="cities-table">
        <div class="city-entry"><h3><a href="/service-area">Ann Arbor</a></h3><p>Home repair services · U of M area</p><div class="city-coords">42.2808°N, 83.7430°W</div></div>
      </div>
    </div>

    <div class="not-listed">
      <h3>Don't See Your City?</h3>
      <p>We may still cover your area. Contact us with your zip code and we'll let you know — we're always expanding our service radius.</p>
      <a href="/contact" class="btn btn-gold">Ask About Your Area</a>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <span class="section-label text-gold">Book Now</span>
    <h2>Handyman Service Near You</h2>
    <p>Wherever you are in the Detroit Metro, we're ready to help. Free estimates, fast scheduling, quality work.</p>
    <div class="cta-btns">
      <a href="/contact" class="btn btn-gold">📋 Get a Free Quote</a>
      <a href="https://share.google/Fw5EHJ3BY0tN4ELRt" class="btn btn-outline" target="_blank">📍 Google Maps</a>
    </div>
  </div>
</section>

<script>
window.addEventListener('load',function(){
  if (typeof L === 'undefined') return;
  var map=L.map('full-map',{center:[42.45,-83.15],zoom:10});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
  var ri=L.divIcon({className:'',html:'<div style="width:16px;height:16px;background:#d62828;border:2.5px solid #fff;border-radius:50%;box-shadow:0 1px 5px rgba(0,0,0,0.4)"></div>',iconSize:[16,16],iconAnchor:[8,8]});
  var gi=L.divIcon({className:'',html:'<div style="width:20px;height:20px;background:#f7b731;border:3px solid #fff;border-radius:50%;box-shadow:0 2px 8px rgba(247,183,49,0.5)"></div>',iconSize:[20,20],iconAnchor:[10,10]});
  var GMAPS='https://share.google/Fw5EHJ3BY0tN4ELRt';
  var pins=[
    ['Detroit','Wayne County',42.3297,-83.0425,true],['Dearborn','Wayne County',42.3223,-83.1763,false],['Livonia','Wayne County',42.3684,-83.3527,false],['Westland','Wayne County',42.3242,-83.4002,false],['Dearborn Heights','Wayne County',42.3313,-83.2792,false],['Taylor','Wayne County',42.2409,-83.2697,false],['Canton Township','Wayne County',42.3075,-83.4871,false],['Inkster','Wayne County',42.2942,-83.3099,false],['Hamtramck','Wayne County',42.3928,-83.0496,false],['Highland Park','Wayne County',42.4056,-83.0969,false],['Harper Woods','Wayne County',42.4331,-82.9241,false],['Grosse Pointe','Wayne County',42.3861,-82.9119,false],
    ['Troy','Oakland County',42.6064,-83.1498,false],['Farmington Hills','Oakland County',42.499,-83.3677,false],['Pontiac','Oakland County',42.6374,-83.2885,false],['Southfield','Oakland County',42.4734,-83.2219,false],['Royal Oak','Oakland County',42.4895,-83.1446,false],['Waterford Twp','Oakland County',42.6601,-83.3862,false],['W. Bloomfield Twp','Oakland County',42.5575,-83.3614,false],['Rochester Hills','Oakland County',42.6584,-83.1499,false],['Novi','Oakland County',42.4806,-83.4755,false],
    ['Warren','Macomb County',42.5145,-83.0147,false],['Sterling Heights','Macomb County',42.5803,-83.0302,false],['Clinton Township','Macomb County',42.6001,-82.9321,false],['Shelby Township','Macomb County',42.6841,-83.0344,false],['St. Clair Shores','Macomb County',42.4974,-82.8964,false],['Macomb Township','Macomb County',42.6652,-82.9286,false],['Roseville','Macomb County',42.5157,-82.9274,false],['Eastpointe','Macomb County',42.4683,-82.955,false],
    ['Ann Arbor','Washtenaw County',42.2808,-83.743,false]
  ];
  pins.forEach(function(p){
    L.marker([p[2],p[3]],{icon:p[4]?gi:ri}).addTo(map)
      .bindPopup('<div style="font-family:sans-serif;min-width:160px"><strong style="font-size:1rem">'+p[0]+'</strong><br><span style="font-size:0.75rem;color:#888">'+p[1]+'</span><br><a href="'+GMAPS+'" target="_blank" style="display:block;margin-top:8px;background:#d62828;color:#fff;padding:6px 10px;border-radius:4px;text-align:center;text-decoration:none;font-size:0.8rem;font-weight:700">Book 313 Handyman</a></div>');
  });
  map.fitBounds(L.latLngBounds(pins.map(function(p){return[p[2],p[3]];})),{padding:[30,30]});
});
<\/script>
`
