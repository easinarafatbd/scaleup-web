// ডিজাইন, দাম, সাইজ: এখান থেকেই সব পেজে যায়
const P=[
 {id:"rose",n:"কালোতে গোলাপি ম্যাগনোলিয়া",c:"flower",bg:"#f6e0e5",d:"কালো জমিনে গোলাপি-সাদা ফুল, সামনে দুই সারি লেইসের নকশা।"},
 {id:"mint",n:"হালকা ফিরোজায় পাতা",c:"leaf",bg:"#d9edec",d:"হালকা ফিরোজা জমিনে সাদা আর গাঢ় নীল পাতা।"},
 {id:"maroon",n:"মেরুনে সাদা পাতা",c:"leaf",bg:"#f3dce2",d:"গাঢ় মেরুন জমিনে সাদা-গোলাপি পাতার প্রিন্ট।"},
 {id:"violet",n:"কালোতে বেগুনি ফুল",c:"flower",bg:"#e8e1f2",d:"কালো জমিনে ছোট ছোট বেগুনি ফুল আর ছাই রঙের পাতা।"},
 {id:"teal",n:"গাঢ় ফিরোজা, এক রঙ",c:"plain",bg:"#d5e7ec",d:"কোনো প্রিন্ট নেই, পুরোটা এক রঙ। যারা সাদামাটা পছন্দ করেন।"},
 {id:"tiger",n:"বেগুনি টাইগার প্রিন্ট",c:"print",bg:"#eee3f2",d:"বেগুনি, কালো আর হালকা গোলাপি মেশানো টাইগার প্রিন্ট।"},
 {id:"line",n:"কালোতে বেগুনি রেখা",c:"print",bg:"#e5dff0",d:"কালো জমিনে হাতে আঁকার মতো বেগুনি রেখা।"},
 {id:"black",n:"কালোতে সাদা পাতা",c:"leaf",bg:"#e8e5dd",d:"কালো জমিনে সাদা আর ছাই রঙের পাতা।"}].map(p=>({p:1350,...p}));
const CATS=[["all","সব রঙ"],["flower","ফুলের প্রিন্ট"],["leaf","পাতার প্রিন্ট"],["print","অন্য প্রিন্ট"],["plain","এক রঙ"]];
const SZ=[50,52,54,56],STAT=["নতুন","কনফার্ম","কুরিয়ারে দেওয়া","ডেলিভারি হয়েছে","বাতিল"];
const FAQ=[["কীভাবে টাকা দেব?","খিমার হাতে পেয়ে, দেখে ডেলিভারি ম্যানকে টাকা দেবেন। আগে কিছু দিতে হবে না।"],
["ডেলিভারি চার্জ কত?","সারা বাংলাদেশে ডেলিভারি ফ্রি। সাথে একটা ইনার ক্যাপও ফ্রি।"],
["পছন্দ না হলে ফেরত দেওয়া যাবে?","যাবে। শুধু ডেলিভারি চার্জটা দিয়ে ফেরত দিতে পারবেন।"],
["কোন সাইজ নেব?","লম্বা ৫০, ৫২, ৫৪ ও ৫৬ ইঞ্চি। এখন যে বোরখা বা খিমার পরেন, সেটা কাঁধ থেকে নিচ পর্যন্ত মেপে মিলিয়ে নিন।"]];
const WA="https://wa.me/8801814276551?text=";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const bn=v=>String(v).replace(/\d/g,c=>"০১২৩৪৫৬৭৮৯"[c]),tk=v=>"৳"+bn(v.toLocaleString("en-IN"));
const en=v=>v.replace(/[০-৯]/g,c=>"০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g,"");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let mem={};const load=(k,d)=>{try{return JSON.parse(localStorage.getItem("mu_"+k))??d}catch{return mem[k]??d}},save=(k,v)=>{mem[k]=v;try{localStorage.setItem("mu_"+k,JSON.stringify(v))}catch{}};
let cart=load("cart",[]),orders=load("orders",[]),over=load("over",{}),drafts=load("drafts",[]),hero=0,filt="all";
P.forEach(p=>Object.assign(p,over[p.id]||{}));
const by=id=>P.find(p=>p.id===id),sum=()=>cart.reduce((a,i)=>a+by(i.id).p*i.q,0);
let pick={z:0,g:0},tab=0;

const cut=(p,x="")=>`<img src="c-${p.id}.webp" alt="${p.n} লং খিমার" ${x}>`;
const card=p=>`<article class="card rv ${p.off?"off":""}"><a href="#/p/${p.id}"><div class="pic" style="background:${p.bg}">${cut(p,'loading="lazy"')}${p.off?'<span class="tag">স্টক শেষ</span>':""}</div><h3>${p.n}</h3><b>${tk(p.p)}</b></a>${p.off?"":`<div class="qs" hidden><p>লম্বা কত ইঞ্চি?</p><div>${SZ.map(s=>`<button data-qz="${p.id},${s}">${bn(s)}</button>`).join("")}</div></div><button class="quick" data-quick="${p.id}" aria-label="${p.n}, সাইজ বেছে কার্টে দিন"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>`}</article>`;
const sw=(on,at)=>P.map((p,i)=>`<button ${at}="${i}" aria-pressed="${p===on}" aria-label="${p.n}" style="background-image:url(f-${p.id}.jpg)!important"></button>`).join("");
const heroIn=()=>{const p=P[hero];return `<div class="fig">${cut(p)}</div><div class="ht"><h1>কোন রঙটা আপনার?</h1><p class="lead">প্রিমিয়াম লং খিমার ${tk(p.p)}। সারা দেশে ডেলিভারি ফ্রি, সাথে ইনার ক্যাপ ফ্রি।</p><div class="sws">${sw(p,"data-hero")}</div><div class="now"><b>${p.n}</b><a class="btn g" href="#/p/${p.id}">এটা দেখুন</a></div></div>`};
const list=()=>P.filter(p=>filt==="all"||p.c===filt);
const chips=()=>`<div class="tabs chips">${CATS.map(x=>`<button data-filt="${x[0]}" aria-pressed="${x[0]===filt}">${x[1]} <small>${bn(x[0]==="all"?P.length:P.filter(p=>p.c===x[0]).length)}</small></button>`).join("")}</div>`;
const faq=()=>FAQ.map(([q,a],i)=>`<details ${i?"":"open"}><summary>${q}</summary><p>${a}</p></details>`).join("");
const sizes=(z,a)=>SZ.map(s=>`<button data-${a}="${s}" aria-pressed="${s===z}">${bn(s)}</button>`).join("");
const V={
 home:()=>`<div class="hero" style="background:${P[hero].bg}"><div class="wrap hin">${heroIn()}</div></div>
 <section id="colors"><div class="wrap"><h2>সব রঙ একসাথে, দামসহ</h2>${chips()}<div class="grid">${list().map(card).join("")}</div></div></section>
 <section class="cloth"><div class="wrap in"><div class="big rv" style="background-image:url(f-rose.jpg)"></div><div class="rv"><h2>কাপড়টা কাছ থেকে দেখুন</h2><p>ইমপোর্টেড দুবাই চেরি। নরম, আরামদায়ক, আর হাঁটলে সুন্দর করে দোলে।</p><div class="sws">${sw(P[0],"data-cloth")}</div><p class="cn">${P[0].n}</p></div></div></section>
 <section><div class="wrap serv">${[["M3 7h18v11H3zM3 11h18M7 15h3","হাতে পেয়ে টাকা","দেখে তারপর দেবেন"],["M2 6h12v10H2zM14 10h4l3 3v3h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z","ডেলিভারি ফ্রি","সারা বাংলাদেশে"],["M4 12h16v8H4zM3 8h18v4H3zM12 8v12M12 8c-5 0-5-5-2-5 2 0 2 3 2 5Zm0 0c5 0 5-5 2-5-2 0-2 3-2 5Z","ইনার ক্যাপ ফ্রি","প্রতিটা অর্ডারে"],["M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4","ফেরত দেওয়া যায়","শুধু ডেলিভারি চার্জ দিয়ে"]].map(s=>`<div class="rv"><svg viewBox="0 0 24 24"><path d="${s[0]}"/></svg><b>${s[1]}</b><span>${s[2]}</span></div>`).join("")}</div></section>
 <section style="padding-top:0"><div class="wrap" style="max-width:800px"><h2>অর্ডারের আগে যা জানা দরকার</h2>${faq()}</div></section>`,
 all:()=>`<section><div class="wrap"><h1 class="pt">সব রঙ</h1>${chips()}<div class="grid">${list().map(card).join("")}</div></div></section>`,
 p:id=>{const p=by(id);if(!p)return V.all();const o=P.filter(x=>x!==p).sort((a,b)=>(b.c===p.c)-(a.c===p.c)).slice(0,4),dis=p.off?"disabled":"";
  $("#buybar").innerHTML=`<button class="btn o" data-add ${dis}>কার্টে দিন</button><button class="btn g" data-buy ${dis}>${p.off?"স্টক শেষ":"অর্ডার করুন "+tk(p.p)}</button>`;
  const G=[cut(p),`<img class="ph" src="${p.id}.jpg" alt="${p.n}, আসল ছবি">`,`<img class="ph" src="f-${p.id}.jpg" alt="কাপড়ের কাছের ছবি">`];
  return `<section class="pd"><div class="wrap"><a class="back" href="#/all">← সব রঙ</a><div class="pdg"><div class="gal"><div class="pic" style="background:${p.bg}">${G[pick.g]}</div><div class="th">${G.map((g,i)=>`<button data-g="${i}" aria-pressed="${i===pick.g}" aria-label="${["খিমার","আসল ছবি","কাপড়"][i]}" style="background-color:${p.bg}">${g}</button>`).join("")}</div></div><div><h1>${p.n}</h1><p class="price">${tk(p.p)} <small>ডেলিভারি ফ্রি</small></p><p>${p.d}</p>
  <h3 class="q">অন্য রঙ</h3><div class="sws">${sw(p,"data-col")}</div>
  <h3 class="q">লম্বা কত ইঞ্চি?</h3><div class="sz">${sizes(pick.z,"z")}</div><p class="hint">এখনকার বোরখাটা কাঁধ থেকে নিচ পর্যন্ত মেপে মিলিয়ে নিন।</p>
  <div class="acts"><button class="btn o" data-add ${dis}>কার্টে দিন</button><button class="btn g" data-buy ${dis}>${p.off?"স্টক শেষ":"অর্ডার করুন"}</button></div>
  <a class="wa" target="_blank" rel="noopener" href="${WA+encodeURIComponent(p.n+" খিমারটা নিয়ে জানতে চাই।")}">কিছু জানতে চাইলে WhatsApp করুন</a>
  <div style="margin-top:14px"><details open><summary>কাপড় ও সাথে যা পাবেন</summary><p>ইমপোর্টেড দুবাই চেরি কাপড়, নরম আর আরামদায়ক। সাথে একটা ইনার ক্যাপ ফ্রি।</p></details>${[FAQ[0],FAQ[2]].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></div></div></section>
  <section style="padding-top:10px"><div class="wrap"><h2 style="margin-bottom:18px">আরও দেখুন</h2><div class="grid">${o.map(card).join("")}</div></div></section>`},
 checkout:()=>cart.length?`<div class="wrap co"><form id="cf" novalidate><h1 style="font-size:36px">ঠিকানা দিন</h1><p>টাকা এখন লাগবে না, হাতে পেয়ে দেবেন।</p>
  ${[["n","আপনার নাম",'autocomplete="name"',"নামটা লিখুন।"],["t","মোবাইল নম্বর",'inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX"',"১১ সংখ্যার মোবাইল নম্বর লিখুন।"]].map(f=>`<label class="f">${f[1]}<input name="${f[0]}" ${f[2]}></label><p class="err" data-e="${f[0]}" hidden>${f[3]}</p>`).join("")}
  <label class="f">পুরো ঠিকানা<textarea name="a" rows="2" autocomplete="street-address" placeholder="বাসা, এলাকা, থানা, জেলা"></textarea></label><p class="err" data-e="a" hidden>ঠিকানাটা লিখুন।</p>
  <button class="btn g w" style="margin-top:20px" id="send"></button></form><aside class="box"><h2 style="font-size:25px;margin-bottom:6px">আপনার অর্ডার</h2>${cart.map(i=>`<div class="ln"><span>${by(i.id).n}<br><small>${bn(i.z)} ইঞ্চি, ${bn(i.q)}টা</small></span><span>${tk(by(i.id).p*i.q)}</span></div>`).join("")}<div class="ln"><span>ডেলিভারি</span><span>ফ্রি</span></div><div class="ln"><span>ইনার ক্যাপ</span><span>ফ্রি</span></div><div class="ln big"><span>মোট</span><span id="tt"></span></div></aside></div>`:`<div class="empty"><h2>কার্ট খালি</h2><a class="btn" href="#/all">ডিজাইন দেখুন</a></div>`,
 done:()=>{const o=orders[0];if(!o)return V.home();return `<section><div class="wrap ok"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18"/><path d="m8 12.500 2.700 2.700L16 9.500"/></svg><h1 style="font-size:34px">অর্ডার পেয়েছি</h1><p>${esc(o.n)}, আপনার অর্ডার নম্বর ${bn(o.id)}</p><div class="box">${o.l.map(x=>`<p>${x}</p>`).join("")}<div class="ln big" style="margin:10px 0 0"><span>হাতে পেয়ে দেবেন</span><span>${tk(o.s)}</span></div></div><p class="hint" style="margin-bottom:14px">এটা নমুনা, তাই অর্ডারটা শুধু এই ফোনেই থাকল। দোকানদার এটা যেভাবে দেখবেন:</p><a class="btn" href="#/admin">ড্যাশবোর্ডে দেখুন</a><a class="btn o" href="#/">হোমে ফিরুন</a></div></section>`},
 faq:()=>`<section><div class="wrap" style="max-width:800px"><h1 style="font-size:36px;margin-bottom:10px">ডেলিভারি, ফেরত ও সাইজ</h1>${faq()}</div></section>`,
 admin:()=>{const live=orders.filter(o=>o.st!=="বাতিল");return `<section class="adm"><div class="wrap"><h1 style="font-size:34px">দোকানের ড্যাশবোর্ড</h1><p>এই অংশটা শুধু দোকানদার দেখবেন, লগইন করে।</p><div class="tabs"><button data-tab="0" aria-pressed="${!tab}">অর্ডার</button><button data-tab="2" aria-pressed="${tab===2}">মাঝপথে থেমেছে ${drafts.length?bn(drafts.length):""}</button><button data-tab="1" aria-pressed="${tab===1}">দাম ও স্টক</button></div>`+(tab===2?(drafts.length?`<p class="hint">এরা নম্বর লিখে অর্ডার শেষ করেননি। একটা ফোন দিলেই অনেক সময় অর্ডারটা হয়ে যায়।</p>`+drafts.map(o=>`<div class="ord"><div><p><b>${esc(o.n||"নাম লেখেননি")}</b>, ${bn(o.t)}</p><p>${o.l.join("<br>")}</p><p><b>${tk(o.s)}</b></p></div><a class="btn" href="tel:${o.t}">কল দিন</a></div>`).join(""):`<div class="empty"><p>এমন কেউ নেই। অর্ডারের ফর্মে নম্বর লিখে বেরিয়ে এলে এখানে দেখা যাবে।</p></div>`):tab?P.map(p=>`<div class="ord pr"><img src="c-${p.id}.webp" style="background:${p.bg}" alt=""><b>${p.n}</b><div class="ctl"><label>দাম <input type="text" inputmode="numeric" value="${bn(p.p)}" data-price="${p.id}"></label><label><input type="checkbox" data-stock="${p.id}" ${p.off?"":"checked"}>স্টকে আছে</label></div></div>`).join("")
  :`<div class="nums"><div>নতুন অর্ডার<b>${bn(orders.filter(o=>o.st===STAT[0]).length)}</b></div><div>মোট অর্ডার<b>${bn(live.length)}</b></div><div>মোট টাকা<b>${tk(live.reduce((a,o)=>a+o.s,0))}</b></div></div>`+(orders.length?orders.map(o=>`<div class="ord"><div><p><b>${bn(o.id)}. ${esc(o.n)}</b>, ${bn(o.t)}</p><p>${esc(o.a)}</p><p>${o.l.join("<br>")}</p><p><b>${tk(o.s)}</b></p></div><select data-st="${o.id}" aria-label="অর্ডারের অবস্থা">${STAT.map(s=>`<option ${s===o.st?"selected":""}>${s}</option>`).join("")}</select></div>`).join(""):`<div class="empty"><p>এখনো অর্ডার নেই। একটা নমুনা অর্ডার দিয়ে দেখুন।</p><a class="btn" href="#/all">ডিজাইন দেখুন</a></div>`))+`</div></section>`}
};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-v");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
function paint(keep){const [,r="",a]=location.hash.split("/"),v=V[r]?r:"home";
 $("#app").innerHTML=V[v](a);$("#buybar").hidden=v!=="p";document.body.dataset.v=v;$(".dock").hidden=v==="p"||v==="checkout";
 if(keep)$$(".rv").forEach(e=>e.classList.add("in-v"));else{scrollTo({top:0,behavior:"instant"});$$(".rv").forEach(e=>io.observe(e))}
 if(v==="checkout"&&cart.length)total();badge()}
function route(){pick={z:pick.z,g:0};const c=$("#cart");if(c.open)c.close();document.startViewTransition&&!matchMedia("(prefers-reduced-motion:reduce)").matches?document.startViewTransition(()=>paint()):paint()}
function badge(b){const n=cart.reduce((a,i)=>a+i.q,0);$$(".count").forEach(e=>{e.hidden=!n;e.textContent=bn(n);if(b){e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")}})}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),1900)}
function add(id,z){const x=cart.find(i=>i.id===id&&i.z===z);x?x.q++:cart.push({id,z,q:1});save("cart",cart);badge(1);toast(`কার্টে দেওয়া হয়েছে, ${bn(z)} ইঞ্চি`)}
function ask(e){e.scrollIntoView({block:"center",behavior:"smooth"});e.classList.remove("ask");void e.offsetWidth;e.classList.add("ask");toast("আগে সাইজ বেছে নিন")}
function drawCart(){$("#cart").innerHTML=`<div class="ch"><h2>আপনার কার্ট</h2><button class="x" data-x aria-label="বন্ধ করুন">×</button></div>`+(cart.length?`<div class="items">${cart.map((i,n)=>{const p=by(i.id);return `<div class="it"><img src="c-${p.id}.webp" style="background:${p.bg}" alt=""><div><b>${p.n}</b><br>${bn(i.z)} ইঞ্চি<br><span class="qty"><button data-q="${n},-1" aria-label="কমান">−</button><span>${bn(i.q)}</span><button data-q="${n},1" aria-label="বাড়ান">+</button></span></div><b>${tk(p.p*i.q)}</b></div>`}).join("")}</div><div class="cf"><div class="ln" style="font-size:20px;font-weight:700"><span>মোট</span><span>${tk(sum())}</span></div><p class="hint" style="margin-bottom:10px">ডেলিভারি আর ইনার ক্যাপ ফ্রি।</p><button class="btn g w" data-go="#/checkout">অর্ডার করুন</button></div>`:`<div class="empty"><p>এখনো কিছু নেননি।</p><button class="btn" data-go="#/all">ডিজাইন দেখুন</button></div>`)}
function total(){$("#tt").textContent=tk(sum());$("#send").textContent=`অর্ডার করুন, ${tk(sum())}`}
const lines=()=>cart.map(i=>`${by(i.id).n}, ${bn(i.z)} ইঞ্চি, ${bn(i.q)}টা`),phone=v=>en(v).replace(/^88(?=01)/,""),okP=t=>/^01[3-9]\d{8}$/.test(t);
document.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target.id==="cart")return e.target.close();if(!b)return;const d=b.dataset,id=location.hash.split("/")[2];
 if("cart"in d){drawCart();$("#cart").showModal()}else if("x"in d)$("#cart").close();
 else if(d.go){if(location.hash===d.go)route();else location.hash=d.go}
 else if(d.quick){const q=b.previousElementSibling,o=q.hidden;$$(".qs").forEach(x=>x.hidden=true);q.hidden=!o}else if(d.qz){const[i,z]=d.qz.split(",");add(i,+z);b.closest(".qs").hidden=true}
 else if(d.hero){hero=+d.hero;const h=$(".hero"),x=$(".sws",h).scrollLeft;h.style.background=P[hero].bg;$(".hin").innerHTML=heroIn();$(".sws",h).scrollLeft=x;$(`[data-hero="${hero}"]`).focus({preventScroll:true})}
 else if(d.cloth){const p=P[+d.cloth];$(".big").style.backgroundImage=`url(f-${p.id}.jpg)`;$(".cn").textContent=p.n;$$("[data-cloth]").forEach(x=>x.setAttribute("aria-pressed",x===b))}
 else if(d.filt){filt=d.filt;$$("[data-filt]").forEach(x=>x.setAttribute("aria-pressed",x===b));const g=$("#app .grid");g.innerHTML=list().map(card).join("");$$(".rv",g).forEach(e=>requestAnimationFrame(()=>e.classList.add("in-v")))}
 else if(d.col)location.replace("#/p/"+P[+d.col].id)
 else if(d.g){pick.g=+d.g;paint(1)}else if(d.z){pick.z=+d.z;paint(1)}
 else if(("add"in d||"buy"in d)&&!pick.z)ask($("#app .sz"));else if("add"in d)add(id,pick.z);else if("buy"in d){add(id,pick.z);location.hash="#/checkout"}
 else if(d.q){const[n,s]=d.q.split(",").map(Number);cart[n].q+=s;if(!cart[n].q)cart.splice(n,1);save("cart",cart);badge();drawCart();if(location.hash==="#/checkout")paint(1)}
 else if(d.tab){tab=+d.tab;paint(1)}});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset;
 if(d.st){orders.find(o=>o.id==d.st).st=t.value;save("orders",orders);paint(1);toast("অবস্থা বদলানো হয়েছে")}
 else if(d.price||d.stock){const p=by(d.price||d.stock);if(d.price){const v=+en(t.value);if(v)p.p=v}else p.off=!t.checked;over[p.id]={p:p.p,off:!!p.off};save("over",over);paint(1);toast("দোকানের পেজেও বদলে গেছে")}});
document.addEventListener("submit",e=>{if(e.target.id!=="cf")return;e.preventDefault();const f=e.target,v={n:f.n.value.trim(),t:phone(f.t.value),a:f.a.value.trim()},ok={n:v.n,t:okP(v.t),a:v.a};let bad;
 for(const k in ok){$(`[data-e=${k}]`,f).hidden=!!ok[k];f[k].setAttribute("aria-invalid",!ok[k]);if(!ok[k])bad??=f[k]}if(bad)return bad.focus();
 orders.unshift({...v,id:1001+orders.length,l:lines(),s:sum(),st:STAT[0]});drafts=drafts.filter(x=>x.t!==v.t);save("drafts",drafts);cart=[];save("cart",cart);save("orders",orders);location.hash="#/done"});
document.addEventListener("input",e=>{const f=e.target.form;if(f?.id==="cf"){const t=phone(f.t.value);if(f.dataset.t&&f.dataset.t!==t)drafts=drafts.filter(x=>x.t!==f.dataset.t);if(okP(t)){f.dataset.t=t;drafts=[{t,n:f.n.value.trim(),l:lines(),s:sum()},...drafts.filter(x=>x.t!==t)]}save("drafts",drafts)}const m=e.target.form?.id==="cf"&&$(`[data-e="${e.target.name}"]`);if(m){m.hidden=true;e.target.removeAttribute("aria-invalid")}});
addEventListener("hashchange",route);paint();
