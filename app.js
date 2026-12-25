const T={
fr:{ship:"Livraison partout au Maroc",search:"Rechercher un produit...",sale:"SOLDES JUSQU'À",saleSub:"Électronique, Maison & plus",go:"J'en profite",cats:"Catégories",all:"Tout voir",offers:"Offres du moment",tous:"Tous",elec:"Électronique",home:"Maison",beauty:"Beauté",fashion:"Mode",n:"produits",pop:"Popularité",low:"Prix croissant",high:"Prix décroissant",accueil:"Accueil",products:"Produits",favs:"Favoris",cart:"Panier",mycart:"Mon Panier",items:"articles",summary:"Résumé",sub:"Sous-total",del:"Livraison",free:"Offerte",total:"Total",order:"Commander",cod:"Paiement à la livraison",empty:"Rien ici pour le moment",added:"Ajouté au panier",name:"Nom complet",phone:"Téléphone",city:"Ville",addr:"Adresse",send:"Confirmer sur WhatsApp",nowa:"Commandes pas encore activées : numéro WhatsApp manquant",fill:"Remplissez tous les champs",hello:"Nouvelle commande",discover:"Découvrir",bBeauty:"Coin Beauté",bBeautyS:"Parfums et soins",bHome:"Pour la maison",bHomeS:"Lampes, diffuseurs et plus",p1:"Livraison",p1S:"Partout au Maroc",p2:"Paiement",p2S:"À la livraison",p3:"Commande",p3S:"Via WhatsApp",more:"À découvrir aussi",how:"Comment commander ?",s1:"Choisissez votre produit",s2:"Remplissez vos informations",s3:"Confirmez sur WhatsApp et payez à la livraison",buy:"Acheter maintenant",sortby:"Trier",from:"Livraison dès",fast:"Maroc • Livraison rapide"},
ar:{ship:"التوصيل لجميع أنحاء المغرب",search:"قلب على منتج...",sale:"تخفيضات حتى",saleSub:"إلكترونيات، منزل وأكثر",go:"استافد دابا",cats:"الأقسام",all:"شوف الكل",offers:"عروض اليوم",tous:"الكل",elec:"إلكترونيات",home:"المنزل",beauty:"الجمال",fashion:"الموضة",n:"منتج",pop:"الأكثر طلبا",low:"الأرخص أولا",high:"الأغلى أولا",accueil:"الرئيسية",products:"المنتجات",favs:"المفضلة",cart:"السلة",mycart:"سلتي",items:"منتجات",summary:"الملخص",sub:"المجموع الفرعي",del:"التوصيل",free:"مجاني",total:"المجموع",order:"اطلب دابا",cod:"الدفع عند الاستلام",empty:"ما كاين والو دابا",added:"تزاد للسلة",name:"الاسم الكامل",phone:"الهاتف",city:"المدينة",addr:"العنوان",send:"أكد الطلب فالواتساب",nowa:"الطلبات مازال ما تفعلاتش: رقم الواتساب ناقص",fill:"عمر جميع الخانات",hello:"طلب جديد",discover:"اكتشف",bBeauty:"ركن الجمال",bBeautyS:"عطور ومنتجات العناية",bHome:"لدارك",bHomeS:"مصابيح، معطرات وأكثر",p1:"التوصيل",p1S:"لجميع المدن",p2:"الدفع",p2S:"عند الاستلام",p3:"الطلب",p3S:"عبر الواتساب",more:"اكتشف حتى هادو",how:"كيفاش تطلب؟",s1:"ختار المنتج ديالك",s2:"عمر المعلومات ديالك",s3:"أكد فالواتساب وخلص عند الاستلام",buy:"اشتري الآن",sortby:"ترتيب",from:"التوصيل ابتداء من",fast:"المغرب • توصيل سريع"}};
const I=(n,f)=>`<svg class="i${f?' fill':''}" viewBox="0 0 24 24" aria-hidden="true">${{
cart:'<path d="M2 3h3l2.6 12h10.8L21 7H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>',
pin:'<path d="M12 22s-7-7-7-12.5a7 7 0 0 1 14 0C19 15 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.3" style="fill:#fff"/>',
search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
sliders:'<path d="M3 7h9m6 0h3M3 17h3m6 0h9"/><circle cx="15" cy="7" r="2.6"/><circle cx="9" cy="17" r="2.6"/>',
heart:'<path d="M12 20s-9-5.3-9-11.5A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.500C21 14.700 12 20 12 20z"/>',
home:'<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',
grid:'<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.500" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.500" width="7.5" height="7.5" rx="1.5"/>',
trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
truck:'<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/>',
cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
chat:'<path d="M4 20l1.5-4A8 8 0 1 1 9 19z"/>',
left:'<path d="m15 4-8 8 8 8"/>'}[n]}</svg>`;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=()=>{try{for(const k of ['lang','cart','favs'])localStorage.setItem('asma_'+k,JSON.stringify(S[k]))}catch(e){}};
const S={buy:null,form:{},lang:load('asma_lang','fr'),cart:load('asma_cart',{}),favs:load('asma_favs',[]),page:'accueil',cat:'tous',q:'',sort:'pop'};
const $=s=>document.querySelector(s), t=k=>T[S.lang][k], dh=n=>`<bdi>${n} ${S.lang=='ar'?'درهم':'DH'}</bdi>`;
const P=id=>PRODUCTS.find(p=>p.id==id);
const src=p=>(window.IMG&&IMG[p.img])||(p.img.includes('.')?p.img:`images/${p.img}.jpg`);
const count=()=>Object.entries(S.cart).reduce((a,[id,q])=>a+(P(id)?q:0),0);
const icons={elec:'🎧',home:'🛋️',beauty:'💄',fashion:'👕'};
function card(p){const fav=S.favs.includes(p.id);return `<div class="card"><div class="pic"><img src="${src(p)}" alt="${p[S.lang]}">
${p.old?`<span class="off">-${Math.round((1-p.price/p.old)*100)}%</span>`:''}
<button class="fav ${fav?'on':''}" data-a="fav" data-v="${p.id}" aria-label="favori">${I('heart',fav)}</button></div>
<div class="info"><div class="name">${p[S.lang]}</div>${p.rating?`<div class="stars"><span style="--r:${p.rating/5*100}%">★★★★★</span> ${p.rating}</div>`:''}
<div class="buy"><div class="pr ${S.page=='accueil'?'stack':''}">${p.old?`<s>${dh(p.old)}</s>`:'<span></span>'}<span class="price">${dh(p.price)}</span></div><button class="add" data-a="add" data-v="${p.id}" aria-label="ajouter">+</button></div><button class="now" data-a="buy" data-v="${p.id}">${t('buy')}</button></div></div>`}
const grid=l=>l.length?`<div class="grid">${l.map(card).join('')}</div>`:`<div class="empty">${t('empty')}</div>`;
const search=()=>`<div class="sbar"><label class="search">${I('search')}<input id="q" type="search" placeholder="${t('search')}" value="${S.q.replace(/"/g,'&quot;')}"></label><button class="filter" data-a="filter" aria-label="filtres">${I('sliders')}</button></div>`;
const list=()=>{let l=PRODUCTS.filter(p=>(S.cat=='tous'||p.cat==S.cat)&&(p.fr+p.ar).toLowerCase().includes(S.q.toLowerCase()));
 const pop=[5,6,7,8,9,1,10,3,2,4];if(S.sort=="pop")l.sort((a,b)=>(pop.indexOf(a.id)+1||99)-(pop.indexOf(b.id)+1||99));
 if(S.sort!="pop")l=[...l].sort((a,b)=>S.sort=='low'?a.price-b.price:b.price-a.price);return l};
const order=()=>S.page=='checkout'&&S.buy?S.buy:S.cart;
function totals(){const sub=Object.entries(order()).reduce((a,[id,q])=>a+(P(id)?P(id).price*q:0),0);
 const ship=sub>=CONFIG.freeShippingFrom?0:CONFIG.shippingFee;return{sub,ship,total:sub+ship}}
const summary=()=>{const x=totals();return `<div class="sum"><h3>${t('summary')}</h3><div><span>${t('sub')}</span>${dh(x.sub)}</div><div><span>${t('del')}</span>${x.ship?dh(x.ship):`<span class="end">${t('from')} ${dh(CONFIG.shippingFee)}<b class="free">${t('free')}</b></span>`}</div>
<div class="tot"><span>${t('total')}</span><span class="price" style="font-size:24px">${dh(x.total)}</span></div></div>`};
const title=(h,s='',r='')=>`<div class="title"><button class="back" data-a="go" data-v="accueil" aria-label="retour">${I('left')}</button>${r}<h2>${h}</h2><small>${s}</small></div>`;
const views={
accueil(){const im=n=>(window.IMG&&IMG[n])||`images/${n}.jpg`;
 const slide=(c,h,n,cls)=>`<div class="promo-slide ${cls}" data-a="cat" data-v="${c}"><div><h2>${t(h)}</h2><p>${t(h+'S')}</p><span class="pill">${t('discover')}</span></div><img src="${im(n)}" alt=""></div>`;
 const extra=slide('beauty','bBeauty','parfum','pink')+slide('home','bHome','lampe','sand');
 const banners=CONFIG.banners.length?CONFIG.banners.map(b=>`<img src="${b}" alt="Soldes" data-a="go" data-v="products">`).join(''):
 `<div class="slide"><h2>${t('sale')}</h2><strong>-${CONFIG.sale}%</strong><p>${t('saleSub')}</p><button data-a="go" data-v="products">${t('go')} ${S.lang=='ar'?'←':'→'}</button><img src="${(window.IMG&&IMG.hero)||'images/hero.jpg'}" alt=""></div>`;
 return `${search()}<div class="hero">${banners}${extra}</div><div class="dots">${'<i></i>'.repeat((CONFIG.banners.length||1)+2)}</div>
 <div class="perks">${[['truck','p1'],['cash','p2'],['chat','p3']].map(([i,k])=>`<div>${I(i)}<b>${t(k)}</b><small>${t(k+'S')}</small></div>`).join('')}</div><div class="h"><h3>${t('cats')}</h3><button data-a="go" data-v="products">${t('all')} ›</button></div>
 <div class="cats">${Object.keys(icons).map(c=>`<button data-a="cat" data-v="${c}"><img src="${(window.IMG&&IMG['cat-'+c])||`images/cat-${c}.jpg`}" alt="">${t(c)}</button>`).join('')}</div>
 <div class="h"><h3>${t('offers')}</h3><button data-a="go" data-v="products">${t('all')} ›</button></div>${grid(PRODUCTS.slice(0,4))}
 <div class="duo">${[['elec','casque'],['fashion','sac']].map(([c,n])=>`<button data-a="cat" data-v="${c}"><img src="${im(n)}" alt=""><b>${t(c)}</b><span>${t('discover')} ${S.lang=='ar'?'←':'→'}</span></button>`).join('')}</div>
 <div class="h"><h3>${t('more')}</h3><button data-a="go" data-v="products">${t('all')} ›</button></div>${grid(PRODUCTS.slice(4,8))}
 <div class="steps"><h3>${t('how')}</h3>${['s1','s2','s3'].map((k,i)=>`<div><em>${i+1}</em><span>${t(k)}</span></div>`).join('')}</div>
 <footer><b>ASMA STORE</b><p>${t('ship')} • ${t('cod')}</p>${CONFIG.whatsapp?`<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${I('chat')} WhatsApp</a>`:''}<small>© ${new Date().getFullYear()} ASMA STORE</small></footer>`},
products(){return `${search()}<div class="chips">${['tous',...Object.keys(icons)].map(c=>`<button class="${S.cat==c?'on':''}" data-a="cat" data-v="${c}">${t(c)}</button>`).join('')}</div>
 <div class="tools"><span id="n">${list().length} ${t('n')}</span><label class="sort">${I('sliders')} ${t('sortby')} :<select id="sort" aria-label="tri">${['pop','low','high'].map(k=>`<option value="${k}" ${S.sort==k?'selected':''}>${t(k)}</option>`).join('')}</select></label></div><div id="list">${grid(list())}</div>`},
favs(){return title(t('favs'))+grid(PRODUCTS.filter(p=>S.favs.includes(p.id)))},
cart(){const rows=Object.entries(S.cart).filter(([id])=>P(id));
 if(!rows.length)return title(t('mycart'))+`<div class="empty">🛒<br>${t('empty')}</div>`;
 return title(t('mycart'),`${count()} ${t('items')}`,`<button class="clear" data-a="clear" aria-label="vider">${I('trash')}</button>`)+rows.map(([id,q])=>{const p=P(id);return `<div class="row"><img src="${src(p)}" alt=""><div><h4>${p[S.lang]}</h4><small>${t(p.cat)}</small>
 <div class="line"><span class="price">${dh(p.price)}</span><div class="qty"><button data-a="minus" data-v="${id}">−</button><b>${q}</b><button data-a="add" data-v="${id}">+</button></div><button class="del" data-a="remove" data-v="${id}" aria-label="supprimer">${I('trash')}</button></div></div></div>`}).join('')
 +summary()+`<button class="cta" data-a="go" data-v="checkout">${t('order')} ${S.lang=='ar'?'←':'→'}</button><p class="note">${I('lock')} ${t('cod')} • ${t('ship')}</p>`},
checkout(){const one=S.buy?Object.entries(S.buy).map(([id,q])=>{const p=P(id);return `<div class="row"><img src="${src(p)}" alt=""><div><h4>${p[S.lang]}</h4><small>${t(p.cat)}</small>
 <div class="line"><span class="price">${dh(p.price)}</span><div class="qty"><button data-a="qm">−</button><b>${q}</b><button data-a="qp">+</button></div></div></div></div>`}).join(''):'';
 return title(t(S.buy?'buy':'order'))+one+['name','phone','city','addr'].map(k=>`<input class="f" id="f_${k}" placeholder="${t(k)}" value="${(S.form[k]||'').replace(/"/g,'&quot;')}" ${k=='phone'?'type="tel"':''}>`).join('')+summary()+`<button class="cta" data-a="send">${t('send')}</button>`}};
function chrome(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang=='ar'?'rtl':'ltr';
 const n=count(), b=n?`<em class="badge">${n}</em>`:'';
 $('#top').innerHTML=['accueil','products'].includes(S.page)?`<div class="bar"><div class="logo">${CONFIG.logo?`<img src="${CONFIG.logo}" alt="ASMA STORE">`:'<svg viewBox="0 0 48 46" width="46" height="44" aria-hidden="true"><path fill="#5b2bd6" d="M19 2h11l17 42H35L25 17 13 44H1z"/><path fill="#8b5cf6" d="M12 32q12-9 23-3l3 8q-13-7-29 2z"/></svg><span>ASMA <b>STORE</b></span>'}</div><button class="lang" data-a="lang" dir="ltr"><span class="${S.lang=='ar'?'on':''}">AR</span> | <span class="${S.lang=='fr'?'on':''}">FR</span></button><button class="ico" data-a="go" data-v="cart" aria-label="panier">${I('cart')}${b}</button></div><p class="ship">${I('pin',1)} ${t(S.page=='accueil'?'ship':'fast')}</p>`:'';
 $('#nav').innerHTML=[['accueil','home','accueil'],['products','grid','products'],['favs','heart','favs'],['cart','cart','cart']].map(([v,i,k])=>`<button class="${S.page==v?'on':''}" data-a="go" data-v="${v}"><span>${I(i,S.page==v&&v!='cart')}${v=='cart'?b:''}</span>${t(k)}</button>`).join('')}
function render(){chrome();$('#view').innerHTML=views[S.page]();save();if($('.dots i'))$('.dots i').classList.add('on')}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.i);toast.i=setTimeout(()=>e.classList.remove('on'),2200)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
 if(a=='filter'){S.page='products';render();$('#sort').focus();return}
 if(a=='clear')S.cart={};
 if(a=='go'){S.page=v;S.buy=null;scrollTo(0,0)}
 if(a=='buy'){S.buy={[v]:1};S.page='checkout';scrollTo(0,0)}
 if(a=='qp')for(const k in S.buy)S.buy[k]++;
 if(a=='qm')for(const k in S.buy)if(S.buy[k]>1)S.buy[k]--;
 if(a=='cat'){S.cat=v;S.page='products'}
 if(a=='lang')S.lang=S.lang=='fr'?'ar':'fr';
 if(a=='add'){S.cart[v]=(S.cart[v]||0)+1;if(S.page!='cart')toast(t('added'))}
 if(a=='minus'){if(--S.cart[v]<1)delete S.cart[v]}
 if(a=='remove')delete S.cart[v];
 if(a=='fav'){const i=S.favs.indexOf(+v);i<0?S.favs.push(+v):S.favs.splice(i,1)}
 if(a=='send'){const f=['name','phone','city','addr'].map(k=>[t(k),$('#f_'+k).value.trim()]);
  if(f.some(x=>!x[1]))return toast(t('fill'));
  if(!CONFIG.whatsapp)return toast(t('nowa'));
  const x=totals(),cur=' DH';
  const msg=[t('hello')+' - ASMA STORE',...Object.entries(order()).filter(([id])=>P(id)).map(([id,q])=>`• ${P(id)[S.lang]} x${q} = ${P(id).price*q}${cur}`),`${t('del')}: ${x.ship}${cur}`,`${t('total')}: ${x.total}${cur}`,...f.map(y=>y.join(': '))].join('\n');
  open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`,'_blank');return}
 render()});
document.addEventListener('input',e=>{if(e.target.id.startsWith('f_'))S.form[e.target.id.slice(2)]=e.target.value;if(e.target.id!='q')return;S.q=e.target.value;
 if(S.page!='products'){S.page='products';render();const i=$('#q');i.focus();i.setSelectionRange(S.q.length,S.q.length)}
 else{$('#list').innerHTML=grid(list());$('#n').textContent=`${list().length} ${t('n')}`}});
document.addEventListener('change',e=>{if(e.target.id=='sort'){S.sort=e.target.value;render()}});
render();

// بانرات كيدوزو بوحدهم
const dot=()=>{const h=$('.hero');if(!h)return;const i=Math.round(Math.abs(h.scrollLeft)/h.clientWidth);document.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',i==j))};
document.addEventListener('scroll',e=>{if(e.target.classList&&e.target.classList.contains('hero'))dot()},true);
let touched=0;document.addEventListener('pointerdown',e=>{if(e.target.closest('.hero'))touched=Date.now()});
setInterval(()=>{const h=$('.hero');if(!h||Date.now()-touched<8000)return;const i=(Math.round(Math.abs(h.scrollLeft)/h.clientWidth)+1)%h.children.length;h.scrollTo({left:i*h.clientWidth*(S.lang=='ar'?-1:1),behavior:'smooth'})},4000);
