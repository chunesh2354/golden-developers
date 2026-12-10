/* Golden Developers company site. No external framework, analytics or form storage. */
'use strict';
const WA_NUMBER = '918988949494';
const PROJECT = 'Vijaya Ganapathi Nagar, Velagaleru, Vijayawada';
const byId = id => document.getElementById(id);
const asset = path => window.GOLDEN_ASSETS?.[path] || path;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const PLOTS = [{"number":1,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":2,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":3,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":4,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":5,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":6,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":7,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":8,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":9,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":10,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":11,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":12,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":13,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":14,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":15,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":16,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":17,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":18,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":19,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":20,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":21,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":22,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":23,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":24,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":25,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":26,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":27,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":28,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":29,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":30,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":31,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":32,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":33,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":34,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":35,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":36,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":37,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":38,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":39,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":40,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":41,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":42,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":43,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":44,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":45,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":46,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":47,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":48,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":49,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":50,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":51,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":52,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":53,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":54,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":55,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":56,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":57,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":58,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":59,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":60,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":61,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":62,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":63,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":64,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":65,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":66,"widthFt":50,"depthFt":33,"type":"standard","availability":"Enquire with Golden Developers"},{"number":67,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":68,"widthFt":50,"depthFt":40,"type":"standard","availability":"Enquire with Golden Developers"},{"number":69,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":70,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":71,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"},{"number":72,"widthFt":null,"depthFt":null,"type":"boundary","availability":"Enquire with Golden Developers"}];
const PORTFOLIO = window.GOLDEN_PORTFOLIO || [];
const cdn = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3IxeOzEq17UOpiOVtBJSkZnWrDP/';
const makeWhatsApp = message => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
const messages = {
  company: 'Hello Golden Developers, I would like to know more about your company, ongoing projects and earlier developments. Please share the details.',
  vgn: `Hello Golden Developers, I would like details of ${PROJECT}. Please share the plot sizes, current availability, pricing and brochure.`,
  visit: `Hello Golden Developers, I would like to book a site visit to ${PROJECT}. Please share a suitable time and directions.`
};

/* The portable edition embeds the original brochures and local images. */
document.querySelectorAll('[data-local-asset]').forEach(el => el.src = asset(el.dataset.localAsset));
document.querySelectorAll('[data-wa]').forEach(el => el.href = makeWhatsApp(messages[el.dataset.wa] || messages.company));
const blobURLs = [];
const downloadCache = new Map();
function dataToBlob(data) {
  const comma = data.indexOf(',');
  const mime = data.slice(5, data.indexOf(';'));
  const binary = atob(data.slice(comma + 1));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}
document.querySelectorAll('[data-download]').forEach(a => {
  const path = a.getAttribute('href'); const source = asset(path);
  a.download = path.split('/').pop();
  if (source.startsWith('data:')) {
    if (!downloadCache.has(path)) {
      const url = URL.createObjectURL(dataToBlob(source));
      downloadCache.set(path, url); blobURLs.push(url);
    }
    a.href = downloadCache.get(path);
  }
});
window.addEventListener('pagehide', () => blobURLs.forEach(url => URL.revokeObjectURL(url)));
function attachImageFallback(img, fallback) {
  if (!fallback) return;
  const remote = img.getAttribute('src');
  const local = asset(fallback);
  img.onerror = null;
  // Show a bundled preview immediately; never leave a blank while offline.
  img.src = local;
  img.dataset.usedFallback = 'true';
  img.dataset.remoteSource = remote || '';
  if (remote && /^https?:/.test(remote)) {
    const fullSize = new Image();
    fullSize.onload = () => {
      if (img.dataset.remoteSource !== remote) return;
      img.src = remote;
      delete img.dataset.usedFallback;
    };
    fullSize.onerror = () => { /* Keep the bundled image when offline. */ };
    fullSize.src = remote;
  }
}
document.querySelectorAll('img[data-fallback]').forEach(img => attachImageFallback(img, img.dataset.fallback));

/* Mobile navigation. */
const menu = byId('mobile-nav'), menuButton = byId('menu-btn');
function closeMenu() { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); }
menuButton.addEventListener('click', () => {
  const opening = menu.hidden;
  menu.hidden = !opening;
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* Company introduction slideshow. No individual project takes over the homepage. */
const slides = [
 { eyebrow:'WELCOME TO GOLDEN DEVELOPERS', title:'Your land. Your future.<br><em>A golden beginning.</em>', copy:'Layouts and plotted developments.<br>Explore our ongoing projects and discover our earlier portfolio.' },
 { eyebrow:'LAYOUTS & PLOTTED DEVELOPMENTS', title:'Space for your plans.<br><em>A place to begin.</em>', copy:'Get to know Golden Developers.<br>Browse the projects, explore the details and meet our team.' },
 { eyebrow:'OUR COMPANY. OUR DEVELOPMENTS.', title:'More than one project.<br><em>Many new beginnings.</em>', copy:'Our ongoing development and earlier-project portfolio,<br>together under Golden Developers.' }
];
const slideImages = [...document.querySelectorAll('.company-hero .hero-image')];
let slideIndex = 0, paused = reducedMotion.matches, slideTimer = null, heroVisible = true;
function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slideImages.forEach((el,i) => { el.classList.toggle('active', i === slideIndex); el.setAttribute('aria-hidden', String(i !== slideIndex)); });
  byId('hero-eyebrow').textContent = slides[slideIndex].eyebrow;
  byId('hero-title').innerHTML = slides[slideIndex].title;
  byId('hero-copy').innerHTML = slides[slideIndex].copy;
  byId('hero-context-caption').textContent = slideImages[slideIndex].dataset.contextCaption || 'Brochure entrance illustration · Vijaya Ganapathi Nagar';
  byId('slide-current').textContent = String(slideIndex + 1).padStart(2, '0');
  byId('hero-progress').style.width = `${(slideIndex + 1) * 100 / slides.length}%`;
}
function updatePlayback() {
  clearInterval(slideTimer); slideTimer = null;
  const stopped = paused || reducedMotion.matches;
  byId('pause-slides').textContent = stopped ? '▶' : 'Ⅱ';
  byId('pause-slides').setAttribute('aria-label', stopped ? 'Play slideshow' : 'Pause slideshow');
  if (!stopped && heroVisible && !document.hidden && !document.querySelector('dialog[open]') && !byId('company-view').hidden)
    slideTimer = setInterval(() => showSlide(slideIndex + 1), 7200);
}
byId('previous-slide').addEventListener('click', () => { showSlide(slideIndex - 1); updatePlayback(); });
byId('next-slide').addEventListener('click', () => { showSlide(slideIndex + 1); updatePlayback(); });
byId('pause-slides').addEventListener('click', () => { paused = !paused; updatePlayback(); });
document.addEventListener('visibilitychange', updatePlayback);
reducedMotion.addEventListener('change', updatePlayback);
if ('IntersectionObserver' in window) new IntersectionObserver(entries => { heroVisible = entries[0].isIntersecting; updatePlayback(); }, {threshold:.05}).observe(byId('home'));

/* Company enquiry and project-specific enquiry share one real WhatsApp destination. */
const projectSelect = byId('enquiry-project'), enquiryPlot = byId('enquiry-plot');
function updateEnquiryProject() {
  const isVGN = projectSelect.value === 'vgn';
  byId('enquiry-plot-field').hidden = !isVGN;
  enquiryPlot.disabled = !isVGN;
  byId('enquiry-interest-field').classList.toggle('full', !isVGN);
  byId('form-result').hidden = true;
  if (projectSelect.value.startsWith('completed-')) byId('enquiry-interest').value = 'Earlier project information';
}
projectSelect.addEventListener('change', updateEnquiryProject);
function setEnquiryProject(key) {
  if (![...projectSelect.options].some(o => o.value === key)) return;
  projectSelect.value = key; updateEnquiryProject();
}
document.querySelectorAll('[data-form-project]').forEach(a => a.addEventListener('click', () => setEnquiryProject(a.dataset.formProject)));

/* Hash routes preserve a portable single-file website and browser Back/Forward. */
const routeMap = {
 '#project-vgn':'project-overview', '#project-vgn-film':'project-film', '#project-vgn-layout':'layout',
 '#project-vgn-location':'location', '#project-vgn-gallery':'project-gallery',
 '#project-vgn-contact':'contact', '#layout':'layout', '#location':'location'
};
let currentView = 'company';
function goToSection(id, initial=false) {
  const target = byId(id); if (!target) return;
  const headerHeight = document.querySelector('.header').offsetHeight;
  const subnavHeight = currentView === 'project' && id !== 'project-overview' ? document.querySelector('.project-subnav').offsetHeight : 0;
  const top = id === 'home' ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - subnavHeight - 17);
  window.scrollTo({ top, behavior: initial || reducedMotion.matches ? 'instant' : 'smooth' });
}
function route(initial=false) {
  document.querySelectorAll('video').forEach(v => v.pause());
  const hash = location.hash || '#home';
  if(window.gdJournalRoute && window.gdJournalRoute(hash, initial)) {currentView='journal';closeMenu();updatePlayback();return;}
  byId('journal-view').hidden=true;byId('journal-reader').hidden=true;byId('contact').hidden=false;byId('j-progress').style.width='0';
  const projectRoute = Object.hasOwn(routeMap, hash);
  currentView = projectRoute ? 'project' : 'company';
  byId('company-view').hidden = projectRoute; byId('project-view').hidden = !projectRoute;
  document.body.classList.toggle('project-mode', projectRoute);
  document.title = projectRoute ? 'Vijaya Ganapathi Nagar | Open Plots in Velagaleru, Vijayawada | Golden Developers' : 'Golden Developers | Open Plots & Layouts in Vijayawada, Andhra Pradesh';
  if (projectRoute) setEnquiryProject('vgn');
  const target = projectRoute ? routeMap[hash] : (hash.slice(1) || 'home');
  document.querySelectorAll('.nav a').forEach(a => {
    const active = a.getAttribute('href') === (projectRoute ? '#ongoing' : '#'+target);
    a.classList.toggle('active', active); if (active) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('.project-subnav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === hash));
  closeMenu(); updatePlayback();
  requestAnimationFrame(() => requestAnimationFrame(() => goToSection(target, initial)));
}
window.addEventListener('hashchange', () => route(false));
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  if (a.getAttribute('href') === location.hash) { e.preventDefault(); route(false); }
}));

/* Plot data and original drawing are retained from the prior version. */
const plotSelect = byId('plot-select'); plotSelect.replaceChildren();
PLOTS.forEach(plot => {
  const label = `Plot ${plot.number}`;
  plotSelect.add(new Option(label, String(plot.number)));
  enquiryPlot.add(new Option(label, String(plot.number)));
  const button = document.createElement('button'); button.type = 'button'; button.className = 'plot-number';
  button.textContent = String(plot.number); button.dataset.selectPlot = String(plot.number);
  button.setAttribute('aria-label', `Enquire about plot ${plot.number}`); button.setAttribute('aria-pressed','false');
  byId('plot-numbers').append(button);
});
function describePlot(plot) {
  if (plot.type !== 'standard') return 'Boundary / other plot: refer to the original plan for dimensions.';
  const sqft = plot.widthFt * plot.depthFt;
  return `${plot.widthFt} ft × ${plot.depthFt} ft; ${sqft.toLocaleString('en-IN')} sq ft; approximately ${(sqft/9).toFixed(2)} sq yd, calculated from the plan dimensions.`;
}
function setPlot(number, syncForm=true) {
  const plot = PLOTS.find(p => p.number === Number(number)); if (!plot) return;
  plotSelect.value = String(plot.number);
  if (syncForm) { setEnquiryProject('vgn'); enquiryPlot.value = String(plot.number); }
  if (plot.type === 'standard') {
    const sqft = plot.widthFt * plot.depthFt;
    byId('plot-dimensions').textContent = `${plot.widthFt}′ × ${plot.depthFt}′`;
    byId('plot-area').textContent = `${sqft.toLocaleString('en-IN')} sq ft · approximately ${(sqft/9).toFixed(2)} sq yd`;
  } else {
    byId('plot-dimensions').textContent = 'Dimensions vary';
    byId('plot-area').textContent = 'Refer to the dimensions printed for this plot in the original brochure plan.';
  }
  byId('plot-whatsapp').textContent = `Ask About Plot ${plot.number} ↗`;
  byId('plot-whatsapp').href = makeWhatsApp(`Hello Golden Developers, I am interested in Plot ${plot.number} at ${PROJECT}. ${describePlot(plot)} Please confirm its dimensions, current availability and pricing, and share the project documents and site-visit details.`);
  document.querySelectorAll('.plot-number').forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.selectPlot)===plot.number)));
}
plotSelect.addEventListener('change', () => setPlot(plotSelect.value));
document.querySelectorAll('[data-select-plot]').forEach(b => b.addEventListener('click', () => {
  setPlot(b.dataset.selectPlot);
  document.querySelector('.plot-selector').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'center'});
}));
setPlot(5, false); updateEnquiryProject();

/* Original project gallery and documents, with keyboard-accessible tabs. */
const tabs = [...document.querySelectorAll('[data-tab]')];
function selectTab(key, focus=false) {
  tabs.forEach(t => {
    const active = t.dataset.tab === key; t.setAttribute('aria-selected',String(active)); t.tabIndex = active?0:-1;
    byId('panel-'+t.dataset.tab).hidden = !active; if (active && focus) t.focus();
  });
}
tabs.forEach((tab,i) => {
  tab.addEventListener('click',() => selectTab(tab.dataset.tab));
  tab.addEventListener('keydown',e => {
    let next;
    if(e.key==='ArrowRight') next=(i+1)%tabs.length;
    else if(e.key==='ArrowLeft') next=(i-1+tabs.length)%tabs.length;
    else if(e.key==='Home') next=0;
    else if(e.key==='End') next=tabs.length-1;
    else return;
    e.preventDefault(); selectTab(tabs[next].dataset.tab,true);
  });
});

/* Original high-resolution image viewer; drawings are not redrawn. */
const views = {
 plan:{src:'assets/layout-plan.webp',title:'Vijaya Ganapathi Nagar · Original Layout',caption:'Original brochure layout in R.S. No. 260(P), Velagaleru. Tentative, not final, not to scale and subject to change. Confirm dimensions and availability with Golden Developers.'},
 entry:{src:'assets/entry-visual.webp',title:'Entrance Artist’s Impression',caption:'Entrance concept from the supplied project brochure. An illustration, not a construction-progress photograph.'},
 location:{src:'assets/location-map.webp',title:'Project Location · Velagaleru',caption:'Original brochure location map, not to scale. Site Directions follows the destination encoded in the supplied brochure QR code.'},
 capital:{src:'assets/capital-visual.webp',title:'Amaravati Capital Region',caption:'Regional context illustration from the supplied brochure.'},
 medical:{src:'assets/medical.webp',title:'Nimra Medical College',caption:'Landmark photograph from the supplied brochure.'},
 railway:{src:'assets/railway.webp',title:'Railway Connections',caption:'Photograph labelled Rayanapadu Satellite Railway Station in the supplied brochure.'},
 road:{src:'assets/ring-road.webp',title:'Inner Ring Road',caption:'Regional road photograph from the supplied brochure.'},
 junction:{src:'assets/junction.webp',title:'Ibrahimpatnam Ring Road',caption:'Regional landmark photograph from the supplied brochure.'},
 'brochure-cover':{src:'assets/brochure-cover-page.webp',title:'Original Brochure · Cover & Location',caption:'The complete original cover/location page. Read printed estimates and notes in the context of the brochure.'},
 'brochure-plan':{src:'assets/brochure-layout-page.webp',title:'Original Brochure · Layout Page',caption:'Complete original layout page, with its numbered plots and regional visuals retained.'},
 development:{"src": "https://d2ol7oe51mr4n9.cloudfront.net/user_3IxeOzEq17UOpiOVtBJSkZnWrDP/260d3372-a6ea-4903-a166-d384ec1066f9.webp", "fallback": "assets/regional-image-offline.svg", "title": "Seed Access Road, Amaravati", "caption": "Seed Access Road from Vijayawada West Bypass. Photograph: iMahesh / I.Mahesh, 20 June 2025, Wikimedia Commons, CC BY-SA 4.0. Regional context only—not Golden Developers project photography. Resized and converted to WebP. Source and licence links: Image Credits in the footer."},
 aerial:{"src": "https://d2ol7oe51mr4n9.cloudfront.net/user_3IxeOzEq17UOpiOVtBJSkZnWrDP/495405d3-a046-4257-8668-4d0ec2bfd829.webp", "fallback": "assets/regional-image-offline.svg", "title": "Amaravati Open-Land Aerial", "caption": "Aerial view of Land-pooled region in Amaravati and Vijayawada city. Photograph: iMahesh / I.Mahesh, 12 August 2022, Wikimedia Commons, CC BY-SA 4.0. Regional context only—not Golden Developers project photography. Resized and converted to WebP. Source and licence links: Image Credits in the footer."},
};
let zoom = 1;
function openDialog(id) { const d=byId(id); if(d.open)return; d.showModal(); document.body.classList.add('modal-open'); updatePlayback(); }
function setZoom(value) {
  zoom=Math.max(1,Math.min(4,value)); const stage=byId('viewer-stage');
  stage.classList.toggle('zoomed',zoom>1); stage.style.setProperty('--viewer-width',`${Math.max(1,stage.clientWidth-30)*zoom}px`);
  if(zoom===1){stage.scrollTop=0;stage.scrollLeft=0;}
  byId('zoom-out').disabled=zoom===1; byId('zoom-in').disabled=zoom===4;
  byId('zoom-fit').textContent=zoom===1?'Fit':`${Math.round(zoom*100)}% · Fit`;
}
function openViewer(key) {
  const v=views[key];if(!v)return;
  const img=byId('viewer-image');img.onerror=null;delete img.dataset.usedFallback;
  img.alt=v.title;img.src=asset(v.src); if(v.fallback)attachImageFallback(img,v.fallback);
  byId('viewer-title').textContent=v.title;byId('viewer-caption').textContent=v.caption;
  openDialog('viewer');setZoom(1);
}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>openViewer(b.dataset.view)));
byId('zoom-in').addEventListener('click',()=>setZoom(zoom+.5));byId('zoom-out').addEventListener('click',()=>setZoom(zoom-.5));
byId('zoom-fit').addEventListener('click',()=>setZoom(1));byId('viewer-image').addEventListener('click',()=>{if(zoom===1)setZoom(2);});
window.addEventListener('resize',()=>{if(byId('viewer').open)setZoom(zoom);});

/* Three earlier-project cards: populated from the supplied Golden Developers archive. */
function openPortfolio(key) {
  const p=PORTFOLIO.find(p=>p.id===key);if(!p)return;
  byId('portfolio-title').textContent=p.name||p.title;
  const img=byId('portfolio-image');img.onerror=null;delete img.dataset.usedFallback;
  img.alt=p.imageAlt || `Portfolio presentation for ${p.name||p.title}`;img.src=asset(p.image);attachImageFallback(img,p.fallback);
  byId('portfolio-dialog').querySelector('.portfolio-detail-image > span').textContent=p.imageContext || 'Completed-project archive preview';
  byId('portfolio-description').textContent=p.placeholder?'This space is reserved for one of Golden Developers’ earlier projects. The actual project name, location and completion details have not yet been supplied.':(p.description||'Contact Golden Developers for the project details.');
  const values=[p.name,p.location,p.completionYear];
  byId('portfolio-dialog').querySelectorAll('.portfolio-detail-facts b').forEach((b,i)=>b.textContent=values[i]||'To be provided');
  byId('portfolio-enquiry').dataset.project=key;openDialog('portfolio-dialog');
}
document.querySelectorAll('[data-portfolio]').forEach(b=>b.addEventListener('click',()=>openPortfolio(b.dataset.portfolio)));
byId('portfolio-enquiry').addEventListener('click',()=>{
  setEnquiryProject(byId('portfolio-enquiry').dataset.project);byId('portfolio-dialog').close();
});
/* Keep the original Helvetica cards synchronized with the supplied completed-project data. */
PORTFOLIO.forEach(p=>{
  const card=document.querySelector(`.portfolio-card:has([data-portfolio="${p.id}"])`);
  if(!card)return;
  if(p.name)card.querySelector('h3').textContent=p.name;
  if(p.name||p.location)card.querySelector('.pending-name').textContent=p.location||'Location to be added';
  const option=[...projectSelect.options].find(o=>o.value===p.id);
  if(option&&p.name)option.textContent=`${p.name} · Earlier project`;
});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>{
  d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open');updatePlayback();});
  d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});
});
byId('open-privacy').addEventListener('click',()=>openDialog('privacy-dialog'));
document.querySelectorAll('[data-open-credits]').forEach(button=>button.addEventListener('click',()=>openDialog('image-credits')));

/* The visitor reviews and presses Send in WhatsApp. No automatic messaging. */
const form=byId('enquiry-form'),phone=byId('enquiry-phone'),nameField=byId('enquiry-name');
form.addEventListener('input',()=>{phone.setCustomValidity('');nameField.setCustomValidity('');byId('form-result').hidden=true;});
form.addEventListener('change',()=>{byId('form-result').hidden=true;});
form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!nameField.value.trim()){nameField.setCustomValidity('Please enter your name.');nameField.reportValidity();return;}
  const digits=phone.value.replace(/\D/g,'');
  if(digits.length<10||digits.length>15){phone.setCustomValidity('Please enter 10 to 15 digits, including the country code when used.');phone.reportValidity();return;}
  phone.setCustomValidity('');if(!form.reportValidity())return;
  const data=new FormData(form), project=String(data.get('project')), isVGN=project==='vgn';
  const previous=PORTFOLIO.find(p=>p.id===project);
  let intro='Hello Golden Developers, I have an enquiry about your company and developments.';
  if(isVGN) intro=`Hello Golden Developers, I would like to enquire about ${PROJECT}.`;
  else if(previous) intro=previous.name?`Hello Golden Developers, I would like details of your earlier project ${previous.name}.`:`Hello Golden Developers, I would like information about earlier-project portfolio card ${previous.id.slice(-2)}. Its actual project name is not yet listed on the website.`;
  const lines=[intro,'',`Name: ${String(data.get('name')).trim()}`,`Mobile: ${String(data.get('phone')).trim()}`,`Interest: ${data.get('interest')}`];
  if(isVGN){const plot=PLOTS.find(p=>p.number===Number(data.get('plot')));if(plot)lines.push(`Preferred plot: ${plot.number}`,describePlot(plot));else lines.push('Preferred plot: No preference yet');}
  const extra=String(data.get('message')||'').trim();if(extra)lines.push('',`Message: ${extra}`);
  lines.push('','Please share the relevant details. Thank you.');
  const url=makeWhatsApp(lines.join('\n'));byId('form-whatsapp-link').href=url;byId('form-result').hidden=false;
  window.open(url,'_blank','noopener,noreferrer');
});
showSlide(0);route(true);updatePlayback();

/* Both players share a single embedded/local video. Playback is always user initiated. */
(()=>{
 const mediaCache=new Map();
 const resolve=p=>window.GOLDEN_ASSETS?.[p]||p;
 const playable=p=>{const src=resolve(p);if(!src.startsWith('data:'))return src;if(!mediaCache.has(p)){const u=URL.createObjectURL(dataToBlob(src));mediaCache.set(p,u);blobURLs.push(u);}return mediaCache.get(p);};
 document.querySelectorAll('video[data-film-src]').forEach(v=>{
  v.poster=resolve(v.dataset.filmPoster);v.src=playable(v.dataset.filmSrc);
  v.addEventListener('play',()=>{document.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause();});});
 });
 document.querySelectorAll('[data-download="film"]').forEach(a=>{a.href=playable('media/Vijaya_Ganapathi_Nagar_Project_Ad.mp4');a.download='Vijaya_Ganapathi_Nagar_Project_Ad.mp4';});
})();
