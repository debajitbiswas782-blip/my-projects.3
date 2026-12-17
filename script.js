/* ============ IMAGE SOURCES ============
   One place to control every photo. Value = direct image URL (Unsplash/Pexels) or a local/data URI.
   Any slot left empty or that fails to load shows a warm gradient with its label, never a grey box. */
const P = (id,w=900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const IMG = {
  hero:P('1705359573325-f2006d5e459f',1800), interior:P('1767041140131-b6cb2c40c00e',1100), ambience:P('1762806883627-4bcbfad98a2c',1600),
  chef:P('1723107995020-ecf4e410c4b6',900), prep:P('1788843304145-bec146aa83c5',700), spices:P('1736680056444-02b10f16a245',700),
  butterchicken:P('1603894584373-5ac82b2ae398',1100), paneertikka:P('1793093399980-78c115de8377'), hyderabadi:P('1782541370275-6761522e39d1',1100),
  dum:P('1631515243349-e0cb75fb8d3a'), naan:P('1772730065344-4cf131b39951'), tandoori:P('1617692855027-33b14f061079',1100),
  dal:P('1789983665266-f1a6ea13b311'), thali:P('1680993032090-1ef7ea9b51e5'), gulab:P('1593701461250-d7b22dfd3a77',1100), mithai:P('1758910536889-43ce7b3199fd'),
  g1:P('1772730064951-89b427965dbc',700), g2:P('1772730064970-a7b2735c93b9',700), g3:P('1788843303849-40b7eea25824',700), g4:P('1781332146569-9c5093bc2ca5',700),
  g5:P('1680359873943-fe4eeafcd9b8',700), g6:P('1666190092159-3171cf0fbb12',700), g7:P('1565557623262-b51c2513a641',700), g8:P('1666001120694-3ebe8fd207be',700),
  g9:P('1563310761-f8d8ed164063',700), g10:P('1788604619692-120407b7207c',700), g11:P('1610057099431-d73a1c9d2f2f',700), g12:P('1742599361539-f096753d1100',700)
};
const HUES = {butterchicken:['#7a2d10','#e08a2b'],paneertikka:['#8a2a14','#d9622b'],hyderabadi:['#6b3a12','#d9a441'],dum:['#5a2a14','#c8872e'],naan:['#6b4a22','#e3b66a'],tandoori:['#7a1f12','#e0572b'],dal:['#2e1a10','#8a4a1e'],thali:['#6a2a12','#e8a33d'],dosa:['#7a5222','#e8c27a'],gulab:['#4a1c10','#b8541f'],rasmalai:['#8a6a40','#f0dcb0'],mocktail:['#7a1f3a','#e86a4a']};

const DISHES=[
 ['butterchicken','Butter Chicken','Tandoori chicken in a silky tomato, butter and cream gravy.',620,'Mains'],
 ['paneertikka','Paneer Tikka','Charred cottage cheese, mint chutney, smoked peppers.',480,'Starters'],
 ['hyderabadi','Hyderabadi Chicken Biryani','Saffron rice, bone-in chicken, mirchi ka salan.',640,'Biryani'],
 ['dum','Dum Biryani','Sealed under dough and steamed slowly in the handi.',580,'Biryani'],
 ['naan','Garlic Butter Naan','Blistered in the tandoor, brushed with garlic butter.',140,'Breads'],
 ['tandoori','Tandoori Chicken','Yoghurt and Kashmiri chilli marinade, 24 hours.',560,'Starters'],
 ['dal','Dal Makhani','Black lentils simmered overnight with butter and cream.',420,'Mains'],
 ['thali','Royal Thali','Curries, rice, bread, raita and a sweet on one platter.',760,'Mains'],
 ['gulab','Gulab Jamun','Warm milk dumplings in cardamom syrup.',220,'Desserts'],
 ['mithai','Mithai Platter','Assorted Indian sweets, made fresh daily.',340,'Desserts']
];
const GAL=[['g1','Creamy tikka masala','4/5'],['g2','Tikka masala with naan','1/1'],['g3','Paneer skewers','3/2'],['g4','Paneer and naan','4/5'],['g5','Spiced bowl','1/1'],['g6','Indian sweets','3/2'],['g7','Roti and grilled meat','4/5'],['g8','Tikka platter','1/1'],['g9','Grill','3/2'],['g10','Two curries with rice','4/5'],['g11','Tandoori plate','1/1'],['g12','Chicken curry and rice','3/2']];

function ph(key,label,cls='',style=''){
  const h=HUES[key]||['#5a2a14','#c0651f'];
  const src=IMG[key];
  return `<div class="ph ${cls}" data-key="${key}" data-label="${label}" style="--h1:${h[0]};--h2:${h[1]};${style}">${src?`<img src="${src}" alt="${label}" loading="lazy" referrerpolicy="no-referrer">`:''}</div>`;
}
/* hero + static slots */
document.querySelectorAll('[data-img]').forEach(el=>{
  const s=IMG[el.dataset.img];
  if(s){const i=new Image();i.alt=el.dataset.label;i.src=s;i.referrerPolicy='no-referrer';if(el.dataset.img!=='hero')i.loading='lazy';else{i.fetchPriority='high';i.loading='eager'}el.prepend(i)}
});
/* signature */
document.getElementById('sig').innerHTML=['butterchicken','hyderabadi','tandoori','gulab'].map(k=>{
  const d=DISHES.find(x=>x[0]===k);
  return `<figure>${ph(k,d[1])}<figcaption><h3>${d[1]}</h3><span>${d[2]}</span></figcaption></figure>`}).join('');
/* menu */
const cats=['All',...new Set(DISHES.map(d=>d[4]))];
const tabs=document.getElementById('tabs'),grid=document.getElementById('menuGrid');
grid.innerHTML=DISHES.map(d=>`<article class="item" data-c="${d[4]}">${ph(d[0],d[1])}<h3>${d[1]}<em>₹${d[3]}</em></h3><p>${d[2]}</p><button class="add" data-k="${d[0]}">Add to order</button></article>`).join('');
tabs.innerHTML=cats.map((c,i)=>`<button aria-pressed="${i==0}">${c}</button>`).join('');
tabs.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  grid.querySelectorAll('.item').forEach(i=>i.hidden=b.textContent!=='All'&&i.dataset.c!==b.textContent)};
/* gallery */
document.getElementById('gal').innerHTML=GAL.map(g=>ph(g[0],g[1],'',`aspect-ratio:${g[2]}`)).join('');
/* any failed image → keep gradient + label */
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'){e.target.parentElement.classList.add('fail');e.target.remove()}},true);
/* reservation */
document.getElementById('rf').onsubmit=e=>{e.preventDefault();
  document.getElementById('done').textContent='Request received. We will call to confirm your table.';e.target.reset()};

/* ---- 3D tilt ---- */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.sig figure,.item,.gal .ph').forEach(el=>{
  el.classList.add('tilt');
  if(reduce)return;
  el.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.classList.add('on');
    el.style.transform=`perspective(900px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(18px)`});
  el.addEventListener('pointerleave',()=>{el.classList.remove('on');el.style.transform=''});
});
/* hero parallax */
const hl=document.querySelector('.hero .layer'),hb=document.querySelector('.hero>.ph');
if(!reduce)document.querySelector('.hero').addEventListener('pointermove',e=>{
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  hl.style.transform=`rotateY(${x*10}deg) rotateX(${-y*8}deg) translateZ(30px)`;
  hb.style.transform=`scale(1.08) translate(${-x*18}px,${-y*18}px)`});
/* 3D scroll reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);setTimeout(()=>x.target.classList.remove('rv','in'),1100)}}),{threshold:.15});
document.querySelectorAll('.about>*,.sig figure,.chef>*,.res form').forEach(el=>{el.classList.add('rv');io.observe(el)});

/* ---- cart + WhatsApp ---- */
const WA='91XXXXXXXXXX'; /* replace with the restaurant WhatsApp number, country code first, digits only */
const cart={};
const cartEl=document.getElementById('cart');
function renderCart(){
  const ids=Object.keys(cart);let t=0,n=0,msg='Hello Kesar Darbar, I would like to order:%0A';
  document.getElementById('ci').innerHTML=ids.map(k=>{const d=DISHES.find(x=>x[0]===k);t+=d[3]*cart[k];n+=cart[k];msg+=`${cart[k]} x ${d[1]} (₹${d[3]*cart[k]})%0A`;
    return `<div class="ci"><span>${d[1]}</span><span><button data-m="${k}" aria-label="Remove one">−</button> ${cart[k]} <button data-p="${k}" aria-label="Add one">+</button></span></div>`}).join('')||'<p style="color:var(--mut)">Nothing added yet.</p>';
  document.getElementById('tot').textContent='₹'+t;
  document.getElementById('cartBtn').textContent='Your order ('+n+')';
  document.getElementById('wa').href=`https://wa.me/${WA}?text=${msg}Total: ₹${t}`;
}
document.addEventListener('click',e=>{
  const a=e.target.closest('.add');if(a){cart[a.dataset.k]=(cart[a.dataset.k]||0)+1;renderCart();cartEl.classList.add('open')}
  const p=e.target.closest('[data-p]');if(p){cart[p.dataset.p]++;renderCart()}
  const m=e.target.closest('[data-m]');if(m){if(--cart[m.dataset.m]<=0)delete cart[m.dataset.m];renderCart()}
  if(e.target.id==='cartBtn')cartEl.classList.toggle('open');
  if(e.target.id==='closeCart'){e.preventDefault();cartEl.classList.remove('open')}
});
renderCart();
document.getElementById('rf').addEventListener('submit',()=>{
  const f=new FormData(document.getElementById('rf'));
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Table request: ${f.get('n')}, ${f.get('p')}, ${f.get('d')}, ${f.get('g')} guests`)}`,'_blank');
},true);
