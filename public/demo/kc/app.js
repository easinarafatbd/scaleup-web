// ডিজাইন, দাম, সাইজ: এখান থেকেই সব পেজে যায়
const FULL="ফুল সেট",KOTI="কোটি ও হিজাব";
const P=[
 {id:"gold",n:"সোনালি তারার জাল",p:1999,k:1500,c:["koti"],d:"কালো কাপড়ে জালের মতো সোনালি সুতার কাজ, প্রতিটা ঘরে একটা করে তারা।"},
 {id:"floral",n:"ফুলের কাজ, গোলাপি পাড়",p:1699,c:["flower","border"],d:"বুক থেকে নিচ পর্যন্ত বড় ফুলের এমব্রয়ডারি, সামনে গোলাপি পাড়।"},
 {id:"purple",n:"কালো ও পার্পেল",p:1550,c:["border"],d:"সামনে আর হাতায় পার্পেল পাড়, বুকে ঘন নকশার কাজ।"},
 {id:"vine",n:"লতা ফুলের কোটি",p:1999,k:1500,c:["koti","flower"],d:"উপর থেকে নিচ পর্যন্ত লতার মতো ফুলের কাজ। কোটি ও ইনার আলাদা।"},
 {id:"pink",n:"ছোট ফুল, গোলাপি হাতা",p:1999,c:["flower","border"],d:"সারা গায়ে ছোট ছোট ফুল, হাতার শেষে ঘন কাজ আর গোলাপি পাড়।"},
 {id:"star",n:"সাদা তারা",p:1999,c:["star"],d:"কালো কাপড়ে ছড়ানো সাদা তারা, হাতায় চাঁদ-তারার পাড়।"}];
const CATS=[["all","সব ডিজাইন","gold","30% 45%",330],["koti","আলাদা কোটি","vine","50% 30%",260],["flower","ফুলের কাজ","floral","50% 33%",330],["border","রঙিন পাড়","purple","62% 30%",300],["star","তারা নকশা","star","50% 35%",280]];
const AREA=[["ঢাকার ভেতরে",80],["ঢাকার আশেপাশে",120],["ঢাকার বাইরে",150]];
const SZ=[50,52,54,56],STAT=["নতুন","কনফার্ম","কুরিয়ারে দেওয়া","ডেলিভারি হয়েছে","বাতিল"];
const FAQ=[["কীভাবে টাকা দেব?","প্রোডাক্ট হাতে পেয়ে ডেলিভারি ম্যানকে টাকা দেবেন। আগে কিছু দিতে হবে না।"],
["ডেলিভারি চার্জ কত, কতদিন লাগে?","ঢাকার ভেতরে ৮০, আশেপাশে ১২০, ঢাকার বাইরে ১৫০ টাকা। সাধারণত ২-৩ দিনে পৌঁছে যায়।"],
["সমস্যা হলে ফেরত দেওয়া যাবে?","প্রোডাক্টে সমস্যা থাকলে ডেলিভারি ম্যানের হাতেই সাথে সাথে ফেরত দিন, কোনো টাকা লাগবে না। সমস্যা না থাকলে শুধু ডেলিভারি চার্জ দিতে হবে।"],
["কোন সাইজ নেব?","লম্বা ৫০, ৫২, ৫৪ ও ৫৬ ইঞ্চি। এখন যে বোরখা পরেন, সেটা কাঁধ থেকে নিচ পর্যন্ত মেপে মিলিয়ে নিন। বডি ফ্রি সাইজ, ৪৬।"]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const bn=v=>String(v).replace(/\d/g,c=>"০১২৩৪৫৬৭৮৯"[c]),tk=v=>"৳"+bn(v.toLocaleString("en-IN"));
const en=v=>v.replace(/[০-৯]/g,c=>"০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g,"");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let mem={};const load=(k,d)=>{try{return JSON.parse(localStorage.getItem("kc_"+k))??d}catch{return mem[k]??d}},save=(k,v)=>{mem[k]=v;try{localStorage.setItem("kc_"+k,JSON.stringify(v))}catch{}};
let cart=load("cart",[]),orders=load("orders",[]),over=load("over",{});
P.forEach(p=>Object.assign(p,over[p.id]||{}));
const by=id=>P.find(p=>p.id===id),cost=(p,k)=>k===KOTI?p.k:p.p,sum=()=>cart.reduce((a,i)=>a+cost(by(i.id),i.k)*i.q,0);
let pick={k:FULL,z:0},lookZ={},tab=0;

const card=p=>`<article class="card rv ${p.off?"off":""}"><a href="#/p/${p.id}"><div class="pic"><img src="${p.id}.jpg" alt="${p.n} বোরখা" loading="lazy">${p.off?'<span class="tag">স্টক শেষ</span>':p.k?'<span class="tag">কোটি আলাদা</span>':""}</div><h3>${p.n}</h3><b>${tk(p.p)}</b></a>${p.off?"":`<div class="qs" hidden><p>লম্বা কত ইঞ্চি?</p><div>${SZ.map(s=>`<button data-qz="${p.id},${s}">${bn(s)}</button>`).join("")}</div></div><button class="quick" data-quick="${p.id}" aria-label="${p.n}, সাইজ বেছে কার্টে দিন"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>`}</article>`;
const faq=()=>FAQ.map(([q,a],i)=>`<details ${i?"":"open"}><summary>${q}</summary><p>${a}</p></details>`).join("");
const sizes=(z,a)=>SZ.map(s=>`<button data-${a}="${s}" aria-pressed="${s===z}">${bn(s)}</button>`).join("");
const V={
 home:()=>`<div class="hero"><figure><img src="floral.jpg" alt=""></figure><figure><img src="gold.jpg" alt="সোনালি তারার কাজ করা কালো বোরখা"></figure><div><h1>সুতার কাজে সাজানো বোরখা</h1><p>কোটি, ইনার আর হিজাব মিলিয়ে ফুল সেট ${tk(Math.min(...P.map(p=>p.p)))} থেকে। হাতে পেয়ে টাকা দিন।</p><a class="btn g" href="#/all">কালেকশন দেখুন</a></div></div>
 <section><div class="wrap"><h2 class="cen">পছন্দের কাজ বেছে নিন</h2><div class="cats">${CATS.map(c=>`<a href="#/all/${c[0]}"><span style="background-image:url(${c[2]}.jpg);background-size:${c[4]}%;background-position:${c[3]}"></span>${c[1]}</a>`).join("")}</div></div></section>
 <section style="padding-top:0"><div class="wrap"><div class="head"><h2>নতুন ডিজাইন</h2><a href="#/all">সব দেখুন</a></div><div class="grid">${P.map(card).join("")}</div></div></section>
 <section class="set"><div class="in"><img src="set.jpg" alt="ফুল সেটের কোটি ও ইনার" loading="lazy"><div class="tx rv"><h2>ফুল সেটে যা যা পাচ্ছেন</h2><ul><li>কোটি<span>শিপন জর্জেট, এমব্রয়ডারি করা</span></li><li>ফুল হাতা ইনার<span>অরিজিনাল দুবাই চেরি</span></li><li>ম্যাচিং হিজাব<span>শিপন জর্জেট</span></li></ul><a class="btn g" href="#/all/koti">কোটি সেট দেখুন</a></div></div></section>
 <section class="look"><div class="wrap in"><div class="pic rv"><img src="gold.jpg" alt="ম্যানিকিনে সোনালি তারার জাল" loading="lazy"></div><div class="rv"><h2>এই লুকটা নিন</h2><p style="margin:6px 0 16px">${by("gold").n}। সাইজ বেছে এখান থেকেই কার্টে দিন।</p>${[[FULL,"কোটি, ইনার ও হিজাব"],[KOTI,"ইনার ছাড়া"]].map(([k,s])=>`<div class="row"><p><span>${k}<br><small>${s}</small></span><span>${tk(cost(by("gold"),k))}</span></p><div class="sz">${sizes(lookZ[k],`look="${k}" data-v`)}</div><button class="btn w" data-lookadd="${k}" ${by("gold").off?"disabled":""}>${by("gold").off?"স্টক শেষ":"কার্টে দিন"}</button></div>`).join("")}</div></div></section>
 <section><div class="wrap serv">${[["M3 7h18v11H3zM3 11h18M7 15h3","ক্যাশ অন ডেলিভারি","হাতে পেয়ে টাকা"],["M2 6h12v10H2zM14 10h4l3 3v3h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z","২-৩ দিনে ডেলিভারি","সারা বাংলাদেশে"],["M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4","হাতে হাতেই ফেরত","প্রোডাক্টে সমস্যা থাকলে"],["M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4","৪টা লম্বা মাপ","৫০ থেকে ৫৬ ইঞ্চি"]].map(s=>`<div class="rv"><svg viewBox="0 0 24 24"><path d="${s[0]}"/></svg><b>${s[1]}</b><span>${s[2]}</span></div>`).join("")}</div></section>
 <section style="padding-top:0"><div class="wrap" style="max-width:800px"><h2>অর্ডারের আগে যা জানা দরকার</h2>${faq()}</div></section>`,
 all:c=>{c=CATS.find(x=>x[0]===c)||CATS[0];const l=P.filter(p=>c[0]==="all"||p.c.includes(c[0]));return `<section><div class="wrap"><h1 style="font-size:36px">${c[1]}</h1><div class="tabs" style="overflow-x:auto;scrollbar-width:none">${CATS.map(x=>`<button data-go="#/all/${x[0]}" aria-pressed="${x===c}" style="white-space:nowrap">${x[1]}</button>`).join("")}</div><div class="grid">${l.map(card).join("")}</div></div></section>`},
 p:id=>{const p=by(id);if(!p)return V.all();if(!p.k)pick.k=FULL;const o=P.filter(x=>x!==p).slice(0,3),dis=p.off?"disabled":"";
  $("#buybar").innerHTML=`<button class="btn o" data-add ${dis}>কার্টে দিন</button><button class="btn g" data-buy ${dis}>${p.off?"স্টক শেষ":"অর্ডার করুন "+tk(cost(p,pick.k))}</button>`;
  return `<section class="pd"><div class="wrap"><a class="back" href="#/all">← সব ডিজাইন</a><div class="pdg"><div class="pic"><img src="${p.id}.jpg" alt="${p.n} বোরখা"></div><div><h1>${p.n}</h1><p class="price">${tk(cost(p,pick.k))}</p><p>${p.d}</p>
  <h3 class="q">কোনটা নেবেন?</h3><div class="sets">${[[FULL,"কোটি, ফুল হাতা ইনার ও হিজাব"],...(p.k?[[KOTI,"ইনার ছাড়া"]]:[])].map(([k,s])=>`<button data-k="${k}" aria-pressed="${k===pick.k}"><span>${k}<small>${s}</small></span><b>${tk(cost(p,k))}</b></button>`).join("")}</div>
  <h3 class="q">লম্বা কত ইঞ্চি?</h3><div class="sz">${sizes(pick.z,"z")}</div><p class="hint">এখনকার বোরখাটা কাঁধ থেকে নিচ পর্যন্ত মেপে মিলিয়ে নিন। বডি ফ্রি সাইজ, ৪৬।</p>
  <div class="acts"><button class="btn o" data-add ${dis}>কার্টে দিন</button><button class="btn g" data-buy ${dis}>${p.off?"স্টক শেষ":"অর্ডার করুন"}</button></div>
  <div style="margin-top:20px"><details open><summary>কাপড়</summary><p>কোটি ও হিজাব শিপন জর্জেট। ইনার অরিজিনাল দুবাই চেরি, নরম আর আরামদায়ক।</p></details>${FAQ.slice(1,3).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></div></div></section>
  <section style="padding-top:10px"><div class="wrap"><div class="head"><h2>আরও দেখুন</h2></div><div class="grid">${o.map(card).join("")}</div></div></section>`},
 checkout:()=>cart.length?`<div class="wrap co"><form id="cf" novalidate><h1 style="font-size:36px">ঠিকানা দিন</h1><p>টাকা এখন লাগবে না, হাতে পেয়ে দেবেন।</p>
  ${[["n","আপনার নাম",'autocomplete="name"',"নামটা লিখুন।"],["t","মোবাইল নম্বর",'inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX"',"১১ সংখ্যার মোবাইল নম্বর লিখুন।"]].map(f=>`<label class="f">${f[1]}<input name="${f[0]}" ${f[2]}></label><p class="err" data-e="${f[0]}" hidden>${f[3]}</p>`).join("")}
  <label class="f">পুরো ঠিকানা<textarea name="a" rows="2" autocomplete="street-address" placeholder="বাসা, এলাকা, থানা, জেলা"></textarea></label><p class="err" data-e="a" hidden>ঠিকানাটা লিখুন।</p>
  <fieldset class="area"><legend>কোথায় পাঠাব?</legend>${AREA.map((a,i)=>`<label><input type="radio" name="d" value="${i}" ${i?"":"checked"}>${a[0]}<b>${tk(a[1])}</b></label>`).join("")}</fieldset>
  <button class="btn g w" style="margin-top:20px" id="send"></button></form><aside class="box"><h2 style="font-size:25px;margin-bottom:6px">আপনার অর্ডার</h2>${cart.map(i=>`<div class="ln"><span>${by(i.id).n}<br><small>${i.k}, ${bn(i.z)} ইঞ্চি, ${bn(i.q)}টা</small></span><span>${tk(cost(by(i.id),i.k)*i.q)}</span></div>`).join("")}<div class="ln"><span>ডেলিভারি চার্জ</span><span id="dc"></span></div><div class="ln big"><span>মোট</span><span id="tt"></span></div></aside></div>`:`<div class="empty"><h2>কার্ট খালি</h2><a class="btn" href="#/all">ডিজাইন দেখুন</a></div>`,
 done:()=>{const o=orders[0];if(!o)return V.home();return `<section><div class="wrap ok"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18"/><path d="m8 12.500 2.700 2.700L16 9.500"/></svg><h1 style="font-size:34px">অর্ডার পেয়েছি</h1><p>${esc(o.n)}, আপনার অর্ডার নম্বর ${bn(o.id)}</p><div class="box">${o.l.map(x=>`<p>${x}</p>`).join("")}<div class="ln big" style="margin:10px 0 0"><span>হাতে পেয়ে দেবেন</span><span>${tk(o.s)}</span></div></div><p class="hint" style="margin-bottom:14px">এটা নমুনা, তাই অর্ডারটা শুধু এই ফোনেই থাকল। দোকানদার এটা যেভাবে দেখবেন:</p><a class="btn" href="#/admin">ড্যাশবোর্ডে দেখুন</a><a class="btn o" href="#/">হোমে ফিরুন</a></div></section>`},
 faq:()=>`<section><div class="wrap" style="max-width:800px"><h1 style="font-size:36px;margin-bottom:10px">ডেলিভারি, ফেরত ও সাইজ</h1>${faq()}</div></section>`,
 admin:()=>{const live=orders.filter(o=>o.st!=="বাতিল");return `<section class="adm"><div class="wrap"><h1 style="font-size:34px">দোকানের ড্যাশবোর্ড</h1><p>এই অংশটা শুধু দোকানদার দেখবেন, লগইন করে।</p><div class="tabs"><button data-tab="0" aria-pressed="${!tab}">অর্ডার</button><button data-tab="1" aria-pressed="${!!tab}">প্রোডাক্ট ও দাম</button></div>`+(tab?P.map(p=>`<div class="ord pr"><img src="${p.id}.jpg" alt=""><b>${p.n}</b><div class="ctl"><label>দাম <input type="text" inputmode="numeric" value="${bn(p.p)}" data-price="${p.id}"></label><label><input type="checkbox" data-stock="${p.id}" ${p.off?"":"checked"}>স্টকে আছে</label></div></div>`).join("")
  :`<div class="nums"><div>নতুন অর্ডার<b>${bn(orders.filter(o=>o.st===STAT[0]).length)}</b></div><div>মোট অর্ডার<b>${bn(live.length)}</b></div><div>মোট টাকা<b>${tk(live.reduce((a,o)=>a+o.s,0))}</b></div></div>`+(orders.length?orders.map(o=>`<div class="ord"><div><p><b>${bn(o.id)}. ${esc(o.n)}</b>, ${bn(o.t)}</p><p>${esc(o.a)}</p><p>${o.l.join("<br>")}</p><p><b>${tk(o.s)}</b></p></div><select data-st="${o.id}" aria-label="অর্ডারের অবস্থা">${STAT.map(s=>`<option ${s===o.st?"selected":""}>${s}</option>`).join("")}</select></div>`).join(""):`<div class="empty"><p>এখনো অর্ডার নেই। একটা নমুনা অর্ডার দিয়ে দেখুন।</p><a class="btn" href="#/all">ডিজাইন দেখুন</a></div>`))+`</div></section>`}
};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-v");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
function paint(keep){const [,r="",a]=location.hash.split("/"),v=V[r]?r:"home";
 $("#app").innerHTML=V[v](a);$("#buybar").hidden=v!=="p";$(".dock").hidden=v==="p"||v==="checkout";
 if(keep)$$(".rv").forEach(e=>e.classList.add("in-v"));else{scrollTo({top:0,behavior:"instant"});$$(".rv").forEach(e=>io.observe(e))}
 if(v==="checkout"&&cart.length)total();badge()}
function route(){pick={k:FULL,z:0};lookZ={};const c=$("#cart");if(c.open)c.close();document.startViewTransition&&!matchMedia("(prefers-reduced-motion:reduce)").matches?document.startViewTransition(()=>paint()):paint()}
function badge(b){const n=cart.reduce((a,i)=>a+i.q,0);$$(".count").forEach(e=>{e.hidden=!n;e.textContent=bn(n);if(b){e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")}})}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),1900)}
function add(id,k,z){const x=cart.find(i=>i.id===id&&i.k===k&&i.z===z);x?x.q++:cart.push({id,k,z,q:1});save("cart",cart);badge(1);toast(`কার্টে দেওয়া হয়েছে, ${bn(z)} ইঞ্চি`)}
function ask(e){e.scrollIntoView({block:"center",behavior:"smooth"});e.classList.remove("ask");void e.offsetWidth;e.classList.add("ask");toast("আগে সাইজ বেছে নিন")}
function drawCart(){$("#cart").innerHTML=`<div class="ch"><h2>আপনার কার্ট</h2><button class="x" data-x aria-label="বন্ধ করুন">×</button></div>`+(cart.length?`<div class="items">${cart.map((i,n)=>{const p=by(i.id);return `<div class="it"><img src="${p.id}.jpg" alt=""><div><b>${p.n}</b><br>${i.k}, ${bn(i.z)} ইঞ্চি<br><span class="qty"><button data-q="${n},-1" aria-label="কমান">−</button><span>${bn(i.q)}</span><button data-q="${n},1" aria-label="বাড়ান">+</button></span></div><b>${tk(cost(p,i.k)*i.q)}</b></div>`}).join("")}</div><div class="cf"><div class="ln" style="font-size:20px;font-weight:700"><span>মোট</span><span>${tk(sum())}</span></div><p class="hint" style="margin-bottom:10px">ডেলিভারি চার্জ পরের ধাপে যোগ হবে।</p><button class="btn g w" data-go="#/checkout">অর্ডার করুন</button></div>`:`<div class="empty"><p>এখনো কিছু নেননি।</p><button class="btn" data-go="#/all">ডিজাইন দেখুন</button></div>`)}
function total(){const d=AREA[$("#cf").d.value][1];$("#dc").textContent=tk(d);$("#tt").textContent=tk(sum()+d);$("#send").textContent=`অর্ডার করুন, ${tk(sum()+d)}`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target.id==="cart")return e.target.close();if(!b)return;const d=b.dataset,id=location.hash.split("/")[2];
 if("cart"in d){drawCart();$("#cart").showModal()}else if("x"in d)$("#cart").close();
 else if(d.go){if(location.hash===d.go)route();else location.hash=d.go}
 else if(d.quick){const q=b.previousElementSibling,o=q.hidden;$$(".qs").forEach(x=>x.hidden=true);q.hidden=!o}else if(d.qz){const[i,z]=d.qz.split(",");add(i,FULL,+z);b.closest(".qs").hidden=true}
 else if(d.look){lookZ[d.look]=+d.v;$$(`[data-look="${d.look}"]`).forEach(x=>x.setAttribute("aria-pressed",x===b))}
 else if(d.lookadd)lookZ[d.lookadd]?add("gold",d.lookadd,lookZ[d.lookadd]):ask(b.previousElementSibling);
 else if(d.k){pick.k=d.k;paint(1)}else if(d.z){pick.z=+d.z;paint(1)}
 else if(("add"in d||"buy"in d)&&!pick.z)ask($("#app .sz"));else if("add"in d)add(id,pick.k,pick.z);else if("buy"in d){add(id,pick.k,pick.z);location.hash="#/checkout"}
 else if(d.q){const[n,s]=d.q.split(",").map(Number);cart[n].q+=s;if(!cart[n].q)cart.splice(n,1);save("cart",cart);badge();drawCart();if(location.hash==="#/checkout")paint(1)}
 else if(d.tab){tab=+d.tab;paint(1)}});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset;
 if(t.name==="d")total();else if(d.st){orders.find(o=>o.id==d.st).st=t.value;save("orders",orders);paint(1);toast("অবস্থা বদলানো হয়েছে")}
 else if(d.price||d.stock){const p=by(d.price||d.stock);if(d.price){const v=+en(t.value);if(v)p.p=v}else p.off=!t.checked;over[p.id]={p:p.p,off:!!p.off};save("over",over);paint(1);toast("দোকানের পেজেও বদলে গেছে")}});
document.addEventListener("submit",e=>{if(e.target.id!=="cf")return;e.preventDefault();const f=e.target,v={n:f.n.value.trim(),t:en(f.t.value).replace(/^88(?=01)/,""),a:f.a.value.trim()},ok={n:v.n,t:/^01[3-9]\d{8}$/.test(v.t),a:v.a};let bad;
 for(const k in ok){$(`[data-e=${k}]`,f).hidden=!!ok[k];f[k].setAttribute("aria-invalid",!ok[k]);if(!ok[k])bad??=f[k]}if(bad)return bad.focus();
 orders.unshift({...v,id:1001+orders.length,l:cart.map(i=>`${by(i.id).n}, ${i.k}, ${bn(i.z)} ইঞ্চি, ${bn(i.q)}টা`),s:sum()+AREA[f.d.value][1],st:STAT[0]});cart=[];save("cart",cart);save("orders",orders);location.hash="#/done"});
document.addEventListener("input",e=>{const m=e.target.form?.id==="cf"&&$(`[data-e="${e.target.name}"]`);if(m){m.hidden=true;e.target.removeAttribute("aria-invalid")}});
addEventListener("hashchange",route);paint();
