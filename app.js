const toggle=document.querySelector('.menu-toggle');const links=document.querySelector('.nav-links');if(toggle&&links){toggle.addEventListener('click',()=>{links.classList.toggle('open');toggle.setAttribute('aria-expanded',links.classList.contains('open')?'true':'false')})}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));document.querySelectorAll('.faq-item').forEach(item=>item.addEventListener('toggle',()=>{}));

// Product category filter: PVC / WPC / Plywood
const categoryData={
 pvc:{kicker:'01 / PVC COLLECTION',title:'Premium PVC boards.',description:'Explore the EcoCraft PVC board range, with each collection and density shown as supplied.',total:'04 PRODUCTS',items:[
  {name:'Platinum',detail:'Premium PVC Boards',density:'0.60 Density',image:'pvc-platinum.webp',alt:'EcoCraft Platinum premium PVC board graphic'},
  {name:'Gold',detail:'Premium PVC Boards',density:'0.55 Density',image:'pvc-gold.webp',alt:'EcoCraft Gold premium PVC board graphic'},
  {name:'Thunder',detail:'Premium PVC Boards',density:'0.70 Density',image:'pvc-thunder.webp',alt:'EcoCraft Thunder premium PVC board graphic'},
  {name:'Magnum',detail:'Premium PVC Boards',density:'0.70 Density',image:'pvc-magnum.webp',alt:'Magnum premium PVC board graphic'}]},
 wpc:{kicker:'02 / WPC COLLECTION',title:'Premium WPC boards.',description:'Explore the supplied WPC board designs, including the Premium WPC and 3X Steel collections.',total:'02 PRODUCTS',items:[
  {name:'Premium WPC',detail:'Premium WPC',density:'0.70 Density',image:'wpc-premium.webp',alt:'EcoCraft Premium WPC board graphic'},
  {name:'3X Steel',detail:'3 Layer WPC Co Extruded Board',density:'0.70 Density',image:'wpc-3x-steel.webp',alt:'EcoCraft 3X Steel 3 Layer WPC Co Extruded Board graphic'}]},
 plywood:{kicker:'03 / PLYWOOD COLLECTION',title:'Plywood solutions.',description:'Explore the EcoCraft 710 BWP plywood range, with four supplied finishes and grades presented with their stated guarantees and panel details.',total:'04 PRODUCTS',items:[
  {name:'Silver',detail:'710 Plywood · BWP Grade · 8×4 size',density:'30 Years Guarantee',image:'plywood-silver.webp',alt:'EcoCraft Silver 710 BWP grade plywood artwork',features:'Both-side calibrated panel · Tetracycle advantage · Made with MAT PLY'},
  {name:'Platinum',detail:'710 Plywood · BWP Grade · 8×4 size',density:'Lifelong Guarantee',image:'plywood-platinum.webp',alt:'EcoCraft Platinum 710 BWP grade plywood artwork',features:'Both-side calibrated panel · Tetracycle advantage · 100% Gurjan made with MAT PLY'},
  {name:'Gold',detail:'710 Plywood · BWP Grade · 8×4 size',density:'35 Years Guarantee',image:'plywood-gold.webp',alt:'EcoCraft Gold 710 BWP grade plywood artwork',features:'Both-side calibrated panel · Tetracycle advantage · Gurjan inside'},
  {name:'Classic',detail:'710 Plywood · BWP Grade · 8×4 size',density:'25 Years Guarantee',image:'plywood-classic.webp',alt:'EcoCraft Classic 710 BWP grade plywood artwork',features:'Both-side calibrated panel · 100% face Gurjan · Made with MAT PLY'}]}
};
const categoryButtons=document.querySelectorAll('.material-tab');
const materialGrid=document.getElementById('material-grid');
if(categoryButtons.length&&materialGrid){categoryButtons.forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset.category,data=categoryData[key];
 categoryButtons.forEach(tab=>{const selected=tab===button;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',selected?'true':'false')});
 document.getElementById('category-kicker').textContent=data.kicker;
 document.getElementById('category-title').textContent=data.title;
 document.getElementById('category-description').textContent=data.description;
 document.getElementById('category-total').textContent=data.total;
 materialGrid.innerHTML=data.items.length?data.items.map((item,index)=>`<article class="material-card"><div class="material-image"><img src="${item.image}" alt="${item.alt}" loading="lazy"></div><div class="material-card-copy"><span class="material-index">${key.toUpperCase()} / ${String(index+1).padStart(2,'0')}</span><h3>${item.name}</h3><p>${item.detail}</p><strong>${item.density}</strong>${item.features?`<p class="material-features">${item.features}</p>`:''}</div></article>`).join(''):`<div class="empty-category"><div class="empty-mark">03</div><h3>Plywood collection</h3><p>Product artwork and specifications will appear here when supplied.</p></div>`;
 }));}

// Homepage collection filter: All / PVC / WPC / Plywood
const homeProducts=[
 {category:'pvc',name:'Platinum',detail:'Premium PVC Boards',spec:'0.60 Density',image:'pvc-platinum.webp',alt:'EcoCraft Platinum premium PVC board'},
 {category:'pvc',name:'Gold',detail:'Premium PVC Boards',spec:'0.55 Density',image:'pvc-gold.webp',alt:'EcoCraft Gold premium PVC board'},
 {category:'pvc',name:'Thunder',detail:'Premium PVC Boards',spec:'0.70 Density',image:'pvc-thunder.webp',alt:'EcoCraft Thunder premium PVC board'},
 {category:'pvc',name:'Magnum',detail:'Premium PVC Boards',spec:'0.70 Density',image:'pvc-magnum.webp',alt:'EcoCraft Magnum premium PVC board'},
 {category:'wpc',name:'Premium WPC',detail:'Premium WPC Boards',spec:'0.70 Density',image:'wpc-premium.webp',alt:'EcoCraft Premium WPC board'},
 {category:'wpc',name:'3X Steel',detail:'3 Layer WPC Co Extruded Board',spec:'0.70 Density',image:'wpc-3x-steel.webp',alt:'EcoCraft 3X Steel WPC board'},
 {category:'plywood',name:'Silver',detail:'710 Plywood · BWP Grade · 8×4 size',spec:'30 Years Guarantee',image:'plywood-silver.webp',alt:'EcoCraft Silver 710 BWP plywood'},
 {category:'plywood',name:'Platinum',detail:'710 Plywood · BWP Grade · 8×4 size',spec:'Lifelong Guarantee',image:'plywood-platinum.webp',alt:'EcoCraft Platinum 710 BWP plywood'},
 {category:'plywood',name:'Gold',detail:'710 Plywood · BWP Grade · 8×4 size',spec:'35 Years Guarantee',image:'plywood-gold.webp',alt:'EcoCraft Gold 710 BWP plywood'},
 {category:'plywood',name:'Classic',detail:'710 Plywood · BWP Grade · 8×4 size',spec:'25 Years Guarantee',image:'plywood-classic.webp',alt:'EcoCraft Classic 710 BWP plywood'}
];
const homeFilterButtons=document.querySelectorAll('.home-filter');
const homeProductGrid=document.getElementById('home-product-grid');
if(homeFilterButtons.length&&homeProductGrid){
 const renderHomeProducts=(filter='all')=>{
  const visible=filter==='all'?homeProducts:homeProducts.filter(product=>product.category===filter);
  document.getElementById('home-product-count').textContent=String(visible.length).padStart(2,'0');
  homeProductGrid.innerHTML=visible.map(product=>{
   const categoryLabel=product.category==='pvc'?'PVC':product.category==='wpc'?'WPC':'Plywood';
   const message=encodeURIComponent(`Hello EcoCraft, I would like details about the ${product.name} ${categoryLabel} product.`);
   return `<article class="home-product-card"><div class="home-product-image"><img src="${product.image}" alt="${product.alt}" loading="lazy"><span class="home-product-category">${categoryLabel} · Collection</span></div><div class="home-product-copy"><h3>${product.name}</h3><p>${product.detail}</p><strong>${product.spec}</strong><a href="https://wa.me/917736688827?text=${message}" target="_blank" rel="noopener">Enquire on WhatsApp <span>↗</span></a></div></article>`;
  }).join('');
 };
 homeFilterButtons.forEach(button=>button.addEventListener('click',()=>{
  homeFilterButtons.forEach(tab=>{const selected=tab===button;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',selected?'true':'false')});
  renderHomeProducts(button.dataset.homeCategory);
 }));
 renderHomeProducts('all');
}

// Homepage hero campaign slider
(()=>{const slider=document.querySelector('.hero-slider');if(!slider)return;
const slides=[...slider.querySelectorAll('.hero-slide')],dots=[...slider.querySelectorAll('.hero-slider-dots button')],current=slider.querySelector('.hero-slider-current'),progress=slider.querySelector('.hero-slider-track i'),prev=slider.querySelector('.hero-slide-prev'),next=slider.querySelector('.hero-slide-next');
if(!slides.length)return;let active=0,timer=null;
const show=i=>{active=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===active));dots.forEach((d,n)=>{d.classList.toggle('active',n===active);d.setAttribute('aria-current',n===active?'true':'false')});if(current)current.textContent=String(active+1).padStart(2,'0');if(progress)progress.style.width=((active+1)/slides.length*100)+'%'};
const stop=()=>{if(timer)clearInterval(timer);timer=null},start=()=>{stop();timer=setInterval(()=>show(active+1),5000)};
prev?.addEventListener('click',()=>{show(active-1);start()});next?.addEventListener('click',()=>{show(active+1);start()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);start()}));
slider.addEventListener('mouseenter',stop);slider.addEventListener('mouseleave',start);slider.addEventListener('focusin',stop);slider.addEventListener('focusout',start);document.addEventListener('visibilitychange',()=>document.hidden?stop():start());show(0);start()})();


// Contact form: send all submitted details to EcoCraft WhatsApp
(()=>{
 const form=document.getElementById('ecocraft-enquiry-form');
 if(!form)return;
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const value=id=>document.getElementById(id).value.trim();
  const message=[
   'Hello EcoCraft, I would like to make a product enquiry.',
   '',
   '*Name:* '+value('name'),
   '*Phone Number:* '+value('phone'),
   '*Email Address:* '+value('email'),
   '*Product Category:* '+value('interest'),
   '*Project Details:* '+(value('message')||'Not provided')
  ].join('\n');
  const url='https://wa.me/917736688827?text='+encodeURIComponent(message);
  window.open(url,'_blank','noopener,noreferrer');
 });
})();
