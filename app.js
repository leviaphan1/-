const icons={
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
heart:'<path d="M20.5 9c0 4.5-8.5 10-8.5 10S3.5 13.5 3.5 9a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2Z"/>',
bag:'<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
menu:'<path d="M3 7h18M3 12h18M3 17h18"/>'
};
function icon(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n]+'</svg>'}
const $=s=>document.querySelector(s);
function read(k,f){try{return JSON.parse(localStorage.getItem('list.'+k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem('list.'+k,JSON.stringify(v))}catch{}}
let theme=read('theme','light'); if(theme!=='dark')theme='light';document.documentElement.dataset.theme=theme;
let language=read('lang','ru'); if(!words[language])language='ru';
let cart=read('cart',{}), favorites=read('favorites',[]), lite=read('lite',false);
cart=Object.fromEntries(Object.entries(cart).filter(([id,n])=>teas.some(t=>t.id===id)&&Number.isInteger(n)&&n>0&&n<=99));
favorites=Array.isArray(favorites)?favorites.filter(id=>teas.some(t=>t.id===id)):[];
// Удаляем из сохранённых списков товары, которых больше нет в каталоге.
save('cart',cart);save('favorites',favorites);
let slide=0, drawer='', lastFocus=null, introTimer, toastTimer, route='', filters={q:'',type:'',sort:'default'}, order=null;
const w=()=>words[language], loc=a=>language==='uk'?(ukrainian.get(a)||a[0]):a[language==='ru'?0:1];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=(n,q=1)=>formatShopPrice(n,language,q);
const photo=id=>'assets/'+id+'.jpg';
const tea=id=>teas.find(t=>t.id===id);
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const total=()=>Object.entries(cart).reduce((a,[id,n])=>a+tea(id).price*n,0);
function notify(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2100)}
function header(){
 const t=w();$('.skip').textContent=t.skip;document.documentElement.lang=language;document.title=t.brand+' — '+t.sub;
 $('.brand-type').innerHTML=logoWordmark(language)+'<small>'+esc(t.sub)+'</small>';
 $('.brand').setAttribute('aria-label',t.brand+' — '+t.home);
 $('#nav').innerHTML=['catalog','collections','about'].map(k=>'<a href="#/'+k+'" '+(route.startsWith('/'+k)?'aria-current="page"':'')+'>'+t[k]+'</a>').join('');
 for(const [id,n,k] of [['search','search','search'],['favorites','heart','favorites'],['cart','bag','cart'],['menu','menu','menu']]){
  $('#'+id).innerHTML=icon(n)+(id==='cart'?'<span class="count">'+count()+'</span>':'');
  $('#'+id).setAttribute('aria-label',t[k]);
 }
 $('#quick-menu').innerHTML=icon('menu');$('#quick-menu').setAttribute('aria-label',uiControls[language].quick);$('#menu').setAttribute('aria-label',uiControls[language].navigation);
 $('#lang').value=language;$('#lang').setAttribute('aria-label',t.language);updateThemeButton();
 document.body.classList.toggle('lite',lite);
 $('#footer').innerHTML='<div>'+t.foot+'</div><div class="footer-links"><a href="#/catalog">'+t.catalog+'</a><a href="#/about">'+t.about+'</a><button data-act="lite" aria-pressed="'+lite+'">'+t.light+' '+(lite?'✓':'')+'</button></div>';
}
function card(t){const f=favorites.includes(t.id);return '<article class="product-card"><div class="product-image"><a href="#/product/'+t.id+'" aria-label="'+esc(loc(t.name))+'"><img loading="lazy" src="'+photo(t.img)+'" alt="'+esc(loc(t.name))+'"></a><button class="fav '+(f?'active':'')+'" data-act="favorite" data-id="'+t.id+'" aria-label="'+w().favorites+'" aria-pressed="'+f+'">'+icon('heart')+'</button></div><div class="product-info"><div class="product-type">'+w()[t.type]+'</div><a class="product-title" href="#/product/'+t.id+'">'+esc(loc(t.name))+'</a><div class="product-bottom"><span class="price">'+money(t.price)+'</span><button class="add" data-act="add" data-id="'+t.id+'" aria-label="'+w().add+' '+esc(loc(t.name))+'">+ '+interfaceText[language].add+'</button></div></div></article>'}
function collectionCards(){let t=w();return '<div class="collections">'+collectionTypes.map((types,i)=>'<a class="collection" href="#/collection/'+i+'"><img loading="lazy" src="'+photo(collectionImgs[i])+'" alt=""><span class="collection-index">0'+(i+1)+'</span><span class="collection-meta"><small>'+teas.filter(x=>types.includes(x.type)).length+' '+t.countWord+'</small><strong>'+[t.black,t.green,t.oolong+' & '+t.puer][i]+'</strong></span></a>').join('')+'</div>'}
function emptyStore(showHome=true){
 const e=emptyStoreText[language];
 const link=showHome?'<a class="text-link" href="#/">'+e.home+' ↗</a>':'';
 return '<div class="empty-catalog"><div class="empty-catalog-mark" aria-hidden="true">◇</div><h2>'+e.title+'</h2><p>'+e.description+'</p>'+link+'</div>';
}
function home(){
 if(!teas.length){
  const t=w(),e=emptyStoreText[language];
  return '<section class="hero"><div class="hero-image hero-scene" style="background-image:url('+photo(heroImgs[0])+')"></div><div class="hero-content"><div class="eyebrow">'+t.sub+'</div><h1>'+t.hero[0].split(String.fromCharCode(10)).join('<br>')+'</h1><p>'+e.hero+'</p><div class="hero-actions"><a class="primary" href="#/catalog">'+t.catalog+' ↗</a></div></div></section><section class="section">'+emptyStore(false)+'</section>';
 }
 const t=w();return '<section class="hero"><div class="hero-image '+(slide===0?'hero-scene':'')+'" style="background-image:url('+photo(heroImgs[slide])+')"></div><div class="hero-content"><div class="eyebrow">'+t.heroTag+'</div><h1>'+t.hero[slide].replace('\n','<br>')+'</h1><p>'+t.heroText[slide]+'</p><div class="hero-actions"><a class="primary" href="#/catalog">'+t.explore+' <span class="arrow">↗</span></a></div></div><div class="hero-bottom"><div class="slides"><button data-act="prev" aria-label="'+t.prev+'">‹</button><span>0'+(slide+1)+'</span><span class="slide-line"></span><span>03</span><button data-act="next" aria-label="'+t.next+'">›</button></div><span class="hero-caption">'+t.captions[slide]+'</span></div></section>'+
 '<section class="section"><div class="section-head"><div><div class="eyebrow">'+t.collectionTag+'</div><h2>'+t.collectionTitle+'</h2></div><a class="text-link" href="#/collections">'+t.view+' ↗</a></div>'+collectionCards()+'</section>'+
 '<div class="popular"><section class="section"><div class="section-head"><div><div class="eyebrow">'+t.popularTag+'</div><h2>'+t.popular+'</h2></div><a class="text-link" href="#/catalog">'+t.all+' ↗</a></div><div class="product-grid">'+teas.slice(0,4).map(card).join('')+'</div></section></div>'+
 '<section class="section story"><img loading="lazy" src="'+photo('7970242')+'" alt=""><div><div class="eyebrow">'+t.storyTag+'</div><h2>'+t.story+'</h2><p>'+t.storyText+'</p><a class="text-link" href="#/about">'+t.read+' ↗</a></div></section>';
}
function catalogue(collection){
 if(!teas.length)return '<section class="section catalog-page"><div class="page-head"><h1>'+w().catalog+'</h1></div>'+emptyStore()+'</section>'; 
 const t=w(),u=interfaceText[language],isCollection=collection!==undefined;
 const title=isCollection?[t.black,t.green,t.oolong+' & '+t.puer][collection]:t.catalog;
 const type=isCollection?'':'<label class="filter-field"><span>'+t.type+'</span><select id="filter-type"><option value="">'+t.allTypes+'</option>'+['black','green','oolong','puer','herbal'].map(k=>'<option value="'+k+'" '+(filters.type===k?'selected':'')+'>'+t[k]+'</option>').join('')+'</select></label>';
 return '<section class="section catalog-page"><div class="page-head">'+(isCollection?'<a class="text-link" href="#/collections">← '+u.backCollections+'</a>':'<div class="eyebrow">'+t.collectionTag+'</div>')+'<h1>'+title+'</h1></div>'+
 '<div class="filters"><label class="filter-field filter-search"><span>'+u.searchLabel+'</span><input id="filter-q" type="search" placeholder="'+t.searchHint+'" value="'+esc(filters.q)+'"></label>'+type+
 '<label class="filter-field"><span>'+t.sort+'</span><select id="filter-sort">'+[['default',t.defaultSort],['cheap',t.cheap],['expensive',t.expensive]].map(([k,v])=>'<option value="'+k+'" '+(filters.sort===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label></div>'+
 '<div class="results-bar"><span id="results-count" aria-live="polite"></span><button class="text-link" data-act="reset">'+u.reset+'</button></div><div id="results" class="product-grid"></div></section>';
}
function matches(q){q=q.trim().toLowerCase();return teas.filter(x=>[...x.name,...x.origin,loc(x.name),loc(x.origin),w()[x.type]].join(' ').toLowerCase().includes(q))}
function results(){
 const el=$('#results');if(!el)return;let items=matches(filters.q);
 if(filters.type)items=items.filter(x=>x.type===filters.type);
 if(route.startsWith('/collection/')){let types=collectionTypes[Number(route.split('/')[2])];if(types)items=items.filter(x=>types.includes(x.type))}
 if(filters.sort!=='default')items.sort((a,b)=>(a.price-b.price)*(filters.sort==='cheap'?1:-1));
 $('#results-count').textContent=interfaceText[language].found+': '+items.length;
 el.dataset.count=String(items.length);
 el.innerHTML=items.length?items.map(card).join(''):'<div class="empty">'+w().noResults+' <button class="text-link" data-act="reset">'+w().reset+'</button></div>';
}
function detail(x){
 let t=w();return '<section class="section"><a class="text-link" href="#/catalog">← '+t.back+'</a><div class="detail" style="margin-top:24px"><img class="detail-photo" src="'+photo(x.img)+'" alt="'+esc(loc(x.name))+'"><div><div class="eyebrow">'+t[x.type]+'</div><h1>'+esc(loc(x.name))+'</h1><div class="product-type">'+t.origin+' · '+esc(loc(x.origin))+'</div><p>'+esc(loc(x.desc))+'</p><h3>'+t.brew+'</h3><div class="brew"><div><small>'+t.water+'</small><strong>'+x.temp+' °C</strong></div><div><small>'+t.time+'</small><strong>'+x.time+' '+t.minutes+'</strong></div><div><small>'+t.dose+'</small><strong>'+x.dose+' '+t.grams+'</strong></div></div><div class="price" style="font-size:24px;margin-bottom:14px">'+money(x.price)+'</div><div class="hero-actions"><button class="primary" data-act="add" data-id="'+x.id+'">'+t.add+' ↗</button><button class="secondary" data-act="favorite" data-id="'+x.id+'">'+(favorites.includes(x.id)?'♥':'♡')+' '+t.favorites+'</button></div></div></div></section>';
}
function summary(){return Object.entries(cart).map(([id,n])=>'<div class="summary-row"><span>'+esc(loc(tea(id).name))+' × '+n+'</span><strong>'+money(tea(id).price,n)+'</strong></div>').join('')+'<div class="summary-row"><strong>'+w().total+'</strong><strong>'+formatShopTotal(cart,language)+'</strong></div>'}
function render(){
 route=(location.hash.slice(1)||'/');if(!route.startsWith('/'))route='/';
 let html='', t=w(), parts=route.split('/');
 if(route==='/')html=home();
 else if(parts[1]==='catalog'||parts[1]==='collection'&&collectionTypes[Number(parts[2])])html=catalogue(parts[1]==='collection'?Number(parts[2]):undefined);
 else if(route==='/collections')html='<section class="section"><div class="page-head"><div class="eyebrow">'+t.collectionTag+'</div><h1>'+t.collectionTitle+'</h1></div>'+(teas.length?collectionCards():emptyStore())+'</section>';
 else if(parts[1]==='product'&&tea(parts[2]))html=detail(tea(parts[2]));
 else if(route==='/about')html='<section class="section"><div class="page-head"><div class="eyebrow">'+t.storyTag+'</div><h1>'+t.story+'</h1></div><div class="story"><img src="'+photo('7970242')+'" alt=""><div><h2>'+t.brand+'</h2><p>'+t.storyText+'</p><a class="text-link" href="#/catalog">'+t.explore+' ↗</a></div></div></section>';
 else if(route==='/checkout')html=checkout();
 else if(route==='/confirmed')html=orderReady();
 else html='<section class="section"><h1>'+t.noResults+'</h1><a class="text-link" href="#/">'+t.home+'</a></section>';
 $('#main').innerHTML='<div class="reveal">'+html+'</div>';results();header();observeReveals();
}
function closeDrawer(restore=true){$('#overlay').innerHTML='';document.body.style.overflow='';drawer='';if(restore&&lastFocus&&lastFocus.isConnected)lastFocus.focus()}
function openDrawer(kind){
 if(!drawer)lastFocus=document.activeElement;drawer=kind;const t=w();let body='',foot='',title=t[kind]||t.menu;
 if(kind==='cart'){
  body=count()?Object.entries(cart).map(([id,n])=>{let x=tea(id);return '<div class="cart-item"><a href="#/product/'+id+'"><img src="'+photo(x.img)+'" alt=""></a><div><a href="#/product/'+id+'"><strong>'+esc(loc(x.name))+'</strong></a><div>'+money(x.price,n)+'</div><div class="quantity"><button data-act="minus" data-id="'+id+'" aria-label="−">−</button><span>'+n+'</span><button data-act="plus" data-id="'+id+'" aria-label="+">+</button><button class="remove" data-act="remove" data-id="'+id+'">'+t.remove+'</button></div></div></div>'}).join(''):'<div class="empty">'+t.emptyCart+'</div>';
  foot=count()?'<div class="drawer-foot"><div class="summary-row"><strong>'+t.total+'</strong><strong>'+formatShopTotal(cart,language)+'</strong></div><a class="primary" href="#/checkout">'+t.checkout+' ↗</a></div>':'<div class="drawer-foot"><a class="primary" href="#/catalog">'+t.continue+'</a></div>';
 }else if(kind==='favorites'){
  body=favorites.length?favorites.map(id=>'<a class="search-result" href="#/product/'+id+'">'+esc(loc(tea(id).name))+' · '+money(tea(id).price)+'</a>').join(''):'<div class="empty">'+t.emptyFav+'</div>';
 }else if(kind==='search'){
  body='<input class="search-input" type="search" id="quick-search" placeholder="'+t.searchHint+'" aria-label="'+t.find+'"><div id="quick-results"></div>';
 }else if(kind==='quick'){
  const u=uiControls[language];title=u.quick;
  body=[['search',t.search],['favorites',t.favorites],['cart',t.cart]].map(([k,label])=>'<button class="search-result" data-act="quick-'+k+'">'+label+'</button>').join('')+
  '<button class="search-result" data-act="quick-theme">'+u.theme+' · '+(theme==='dark'?u.dark:u.light)+'</button>'+
  '<label class="drawer-language">'+t.language+'<select id="drawer-lang"><option value="ru" '+(language==='ru'?'selected':'')+'>Русский</option><option value="uk" '+(language==='uk'?'selected':'')+'>Українська</option><option value="en" '+(language==='en'?'selected':'')+'>English</option></select></label>';
 }else if(kind==='menu'){
  body=['home','catalog','collections','about','favorites'].map(k=>k==='favorites'?'<button class="search-result" data-act="open-favorites">'+t[k]+'</button>':'<a class="search-result" href="#/'+(k==='home'?'':k)+'">'+t[k]+'</a>').join('');
 }
 $('#overlay').innerHTML='<div class="backdrop" data-act="close"></div><aside class="drawer '+ (kind==='menu'?'drawer-left':'') +'" role="dialog" aria-modal="true" aria-label="'+title+'"><div class="drawer-head"><h2>'+title+'</h2><button class="close" data-act="close" aria-label="'+t.close+'">×</button></div><div class="drawer-body">'+body+'</div>'+foot+'</aside>';
 document.body.style.overflow='hidden';if(kind==='search'){$('#quick-search').focus();quickResults()}else $('.drawer .close').focus();
}
function quickResults(){let q=$('#quick-search');if(!q)return;let items=matches(q.value);$('#quick-results').innerHTML=items.length?items.map(x=>'<a class="search-result" href="#/product/'+x.id+'">'+esc(loc(x.name))+' · '+money(x.price)+'</a>').join(''):'<div class="empty">'+w().noResults+'</div>'}
function updateCart(){save('cart',cart);header();if(drawer==='cart')openDrawer('cart')}
function toggleFavorite(id){if(!tea(id))return;let has=favorites.includes(id);favorites=has?favorites.filter(x=>x!==id):[...favorites,id];save('favorites',favorites);if(drawer==='favorites')openDrawer('favorites');else{let y=scrollY;render();scrollTo(0,y)}notify(has?w().favRemoved:w().favAdded)}
function changeSlide(n){slide=(slide+n+3)%3;let y=scrollY;render();$('.hero')?.classList.add('slide-enter');scrollTo(0,y)}
document.addEventListener('click',e=>{
 let a=e.target.closest('a');if(a&&a.getAttribute('href')?.startsWith('#/')){closeDrawer(false);if(a.getAttribute('href')===location.hash){render();scrollTo(0,0)}return}
 let b=e.target.closest('[data-act]');if(!b)return;let act=b.dataset.act,id=b.dataset.id;
 if(act==='close')closeDrawer();
 else if(act==='open-favorites')openDrawer('favorites');
 else if(['quick-search','quick-favorites','quick-cart'].includes(act))openDrawer(act.slice(6));
 else if(act==='quick-theme'){setTheme(theme==='light'?'dark':'light')}
 else if(act==='favorite')toggleFavorite(id);
 else if(act==='add'&&tea(id)){cart[id]=Math.min(99,(cart[id]||0)+1);updateCart();notify(w().added)}
 else if(['plus','minus','remove'].includes(act)&&tea(id)){cart[id]=act==='remove'?0:Math.min(99,(cart[id]||0)+(act==='plus'?1:-1));if(cart[id]<=0)delete cart[id];updateCart()}
 else if(act==='next'||act==='prev')changeSlide(act==='next'?1:-1);
 else if(act==='reset'){filters={q:'',type:'',sort:'default'};render()}
 else if(act==='lite'){lite=!lite;save('lite',lite);header();if(lite)endIntro()}
});
$('#search').onclick=()=>openDrawer('search');$('#favorites').onclick=()=>openDrawer('favorites');$('#cart').onclick=()=>openDrawer('cart');$('#menu').onclick=()=>openDrawer('menu');
$('#lang').onchange=e=>{language=e.target.value;save('lang',language);let y=scrollY;render();if(drawer)openDrawer(drawer);scrollTo(0,y);notify(w().langChanged)};
$('#theme').onclick=()=>setTheme(theme==='light'?'dark':'light');
$('#quick-menu').onclick=()=>openDrawer('quick');
document.addEventListener('input',e=>{if(e.target.id==='filter-q'){filters.q=e.target.value;results()}if(e.target.id==='quick-search')quickResults()});
document.addEventListener('change',e=>{if(e.target.id==='drawer-lang'){$('#lang').value=e.target.value;$('#lang').dispatchEvent(new Event('change'));return}if(e.target.id==='filter-type'){filters.type=e.target.value;results()}if(e.target.id==='filter-sort'){filters.sort=e.target.value;results()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(drawer)closeDrawer();else endIntro()}
 if(e.key==='Tab'&&drawer){let els=[...document.querySelectorAll('.drawer button,.drawer a,.drawer input,.drawer select')].filter(x=>!x.disabled);if(!els.length)return;let first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
});
window.addEventListener('hashchange',()=>{closeDrawer(false);filters={q:'',type:'',sort:'default'};render();$('.reveal').classList.add('page-enter');scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true})});
function endIntro(){let el=$('.intro');if(!el)return;clearTimeout(introTimer);el.classList.add('leaving');let v=el.querySelector('video');if(v)v.pause();document.body.style.overflow='';setTimeout(()=>{$('#intro').innerHTML=''},700)}
function startIntro(){
 if(read('seen',false)||lite||matchMedia('(prefers-reduced-motion: reduce)').matches||route!=='/')return;
 save('seen',true);let t=w();
 $('#intro').innerHTML='<div class="intro" role="dialog" aria-modal="true" aria-label="'+t.intro+'"><div class="intro-still" style="background-image:url('+photo('31959376')+')"></div><video src="assets/tea-ritual.mp4" muted autoplay playsinline></video><div class="intro-title">'+t.intro+'</div><button class="intro-skip">'+t.introSkip+' →</button></div>';
 document.body.style.overflow='hidden';$('.intro-skip').onclick=endIntro;$('.intro-skip').focus();
 let v=$('.intro video');v.addEventListener('ended',endIntro);v.addEventListener('error',()=>{v.style.display='none'});v.play().catch(()=>{v.style.display='none'});introTimer=setTimeout(endIntro,5200);
}
render();startIntro();




function observeReveals(){
 if(lite||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('will-reveal');e.target.classList.add('arrive');observer.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll('.collection,.product-card,.story').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight+20)el.classList.add('will-reveal');observer.observe(el)});
}
let ticking=false;
window.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const el=$('.hero-image');if(el&&!lite&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&scrollY<800)el.style.setProperty('--drift',Math.min(14,scrollY*.035)+'px');ticking=false})},{passive:true});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();$('#main').focus();$('#main').scrollIntoView()});



function updateThemeButton(){const dark=theme==='dark',b=$('#theme');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>':'<path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z"/>')+'</svg>';b.setAttribute('aria-label',w().theme);b.setAttribute('aria-pressed',String(dark))}

let themeTransition=null;
function setTheme(next){
 const apply=()=>{theme=next;document.documentElement.dataset.theme=theme;save('theme',theme);updateThemeButton();if(drawer==='quick')openDrawer('quick');const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#111411':'#faf8f3'};
 if(document.startViewTransition&&!lite&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  themeTransition?.skipTransition();
  themeTransition=document.startViewTransition(apply);
  themeTransition.finished.catch(()=>{});
 }else apply();
}
