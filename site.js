{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
const PHONE="13478019561",MAIL="cocorealty2@gmail.com";
const TYPES=["own","broker","build","japan","partner"];
const EN={};all("[data-i]").forEach(e=>EN[e.dataset.i]??=e.textContent);
let ja=false;const tx=k=>(ja?JA:EN)[k]??EN[k];

// Contact choices finish the sentence "I…"
const I={own:"own a property and may sell",broker:"am a broker with local knowledge",build:"build or renovate for a living",japan:"want to buy property in Japan",partner:"would like to work together"};
const label=t=>ja?JA["t_"+t]:I[t];
$("chips").innerHTML=TYPES.map((t,i)=>`<label><input type="radio" name="why" id="why_${t}" value="${t}"${i==4?" checked":""}><span></span></label>`).join("");

const quiet=matchMedia("(prefers-reduced-motion:reduce)");
const M={
 en:{miss:"Add your name, a way to reply, and a short message first.",copied:"Message copied. You can paste it anywhere.",nocopy:"Copying is blocked here. Use WhatsApp or email instead.",sub:"Hello from the New York site"},
 ja:{miss:"お名前、ご連絡先、メッセージをご入力ください。",copied:"文面をコピーしました。",nocopy:"ここではコピーできません。WhatsAppまたはメールをご利用ください。",sub:"ニューヨークのサイトからのお問い合わせ"}};
const m=k=>M[ja?"ja":"en"][k];

// Property brief: borough, kind, condition, timing. The first choice in each list means "not said".
const OPT={
 p_kind:[["Not sure yet","未定・不明"],["Apartment or co-op","アパート・コープ"],["Townhouse or brownstone","タウンハウス・ブラウンストーン"],["Building with 2 to 4 homes","2～4戸の建物"],["Larger apartment building","5戸以上の集合住宅"],["Shop or mixed use","店舗・併用物件"],["Land","土地"]],
 p_state:[["Not sure yet","未定・不明"],["Ready to live in","すぐに住める"],["Needs some work","一部修繕が必要"],["Needs everything","全面改修が必要"]],
 p_when:[["Not sure yet","未定・不明"],["No rush","急いでいない"],["Within 3 months","3か月以内"],["3 to 12 months","3～12か月"],["More than a year","1年以上先"]]};
let boro="",brief=false;
const place=()=>boro=="out"?(ja?"ニューヨーク市外":"outside New York City"):boro?tx("b_"+boro):"";
function pick(b){boro=b;all(".bo").forEach(g=>{const o=g.dataset.b==b;g.classList.toggle("on",o);g.setAttribute("aria-pressed",o)});$("p_out").setAttribute("aria-pressed",b=="out");drawBrief()}
function about(){
  const v=i=>{const n=$(i).selectedIndex;return n>0?(ja?OPT[i][n][1]:OPT[i][n][0].toLowerCase()):""};
  const a=[place(),v("p_kind"),v("p_state"),v("p_when")].filter(Boolean).join(ja?"、":", ");
  return a?a[0].toUpperCase()+a.slice(1):ja?"詳細は未定":"No details yet";
}
function drawBrief(){
  $("picked").textContent=boro=="out"?(ja?"市外の物件":"Outside the city. Say where in your message."):boro?place():(ja?"地図から地区を選んでください":"Choose a borough on the map");
  $("about").hidden=!brief;$("about").firstElementChild.textContent=about();links();
}
function text(){
  const w=document.querySelector("[name=why]:checked").value,n=$("who_name").value.trim(),r=$("who_reply").value.trim(),b=$("who_msg").value.trim();
  return ja?`川岸様\n\n${n}と申します。\nご用件：${label(w)}${brief?`\n物件：${about()}`:""}\n\n${b}\n\nご連絡先：${r}`
           :`Hello Kenzo,\n\nMy name is ${n}. I ${label(w)}.${brief?`\nThe property: ${about()}.`:""}\n\n${b}\n\nYou can reach me at ${r}.`;
}
function links(){
  $("wa").href=`https://wa.me/${PHONE}?text=${encodeURIComponent(text())}`;
  $("em").href=`mailto:${MAIL}?subject=${encodeURIComponent(m("sub"))}&body=${encodeURIComponent(text().replace(/\n/g,"\r\n"))}`;
}
function say(s,bad){$("note").textContent=s;$("note").classList.toggle("bad",!!bad)}
const need=["who_name","who_reply","who_msg"];
function ok(){
  let first;for(const i of need){const e=$(i),no=!e.value.trim();e.setAttribute("aria-invalid",no);if(no)first??=e}
  if(first){say(m("miss"),true);first.focus()}return !first;
}
for(const i of["wa","em"])$(i).addEventListener("click",e=>{if(!ok())e.preventDefault();else{links();say(tx("f4"))}});
$("cp").addEventListener("click",async()=>{if(!ok())return;try{await navigator.clipboard.writeText(text());say(m("copied"))}catch{say(m("nocopy"),true)}});
$("form").addEventListener("submit",e=>e.preventDefault());
$("form").addEventListener("input",e=>{e.target.removeAttribute("aria-invalid");links()});
all("#asks a").forEach(a=>a.addEventListener("click",()=>{$("why_"+a.dataset.t).checked=true;links()}));

for(const i in OPT){$(i).innerHTML=OPT[i].map(o=>`<option>${o[0]}</option>`).join("");$(i).addEventListener("change",drawBrief)}
all(".bo").forEach(g=>{g.addEventListener("click",()=>pick(g.dataset.b));g.addEventListener("keydown",e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();pick(g.dataset.b)}})});
$("p_out").addEventListener("click",()=>pick("out"));
$("p_go").addEventListener("click",()=>{brief=true;$("why_own").checked=true;drawBrief();$("contact").scrollIntoView();$("who_name").focus({preventScroll:true})});
$("ab_x").addEventListener("click",()=>{brief=false;drawBrief();$("who_name").focus()});

// Phone menu
const head=document.querySelector("header"),bg=$("burger");
const menu=o=>{head.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)};
bg.addEventListener("click",()=>menu(!head.classList.contains("open")));
all("header a").forEach(a=>a.addEventListener("click",()=>menu(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&head.classList.contains("open")){menu(false);bg.focus()}});
document.addEventListener("click",e=>{if(!head.contains(e.target))menu(false)});

function clock(){
  const f=z=>new Intl.DateTimeFormat(ja?"ja-JP":"en-US",{timeZone:z,hour:"numeric",minute:"2-digit",hour12:!ja}).format(new Date());
  $("ck1").textContent=f("America/New_York");$("ck2").textContent=f("Asia/Tokyo");
}
function speak(){
  document.documentElement.lang=ja?"ja":"en";
  all("[data-i]").forEach(e=>e.textContent=tx(e.dataset.i));
  all("#chips input").forEach(e=>e.nextElementSibling.textContent=label(e.value));
  $("lang").textContent=ja?"English":"日本語";$("lang").lang=ja?"en":"ja";$("lang").setAttribute("aria-label",ja?"Switch to English":"日本語に切り替える");
  for(const i in OPT)[...$(i).options].forEach((o,n)=>o.textContent=OPT[i][n][ja?1:0]);
  all(".bo").forEach(g=>g.setAttribute("aria-label",tx("b_"+g.dataset.b)));
  drawBrief();clock();scrolled();
}
$("lang").addEventListener("click",()=>{ja=!ja;try{localStorage.setItem("kawa-lang",ja?"ja":"en")}catch{}speak()});

// Hero windows close as you scroll; the building lights up floor by floor
const hero=$("hero"),how=$("how"),steps=all("#steps li"),floors=all(".bld i");let picked=null;
const part=el=>{const r=el.getBoundingClientRect(),d=r.height-innerHeight;return d>40?Math.min(1,Math.max(0,-r.top/d)):0};
function light(n){steps.forEach((s,i)=>s.classList.toggle("on",i==n));floors.forEach((s,i)=>s.classList.toggle("on",i==n))}
function scrolled(){
  hero.style.setProperty("--p",quiet.matches?0:Math.min(1,part(hero)/.72).toFixed(4));
  if(how.offsetHeight-innerHeight<=40||quiet.matches){steps.forEach(s=>s.classList.add("on"));floors.forEach(s=>s.classList.add("on"))}
  else light(Math.min(3,Math.floor(part(how)*4.2)));
}
let t=0;const on=()=>{t||=requestAnimationFrame(()=>{t=0;scrolled()})};
addEventListener("scroll",on,{passive:true});addEventListener("resize",on);

// Pills open to full width once
const pills=$("pills");
if("IntersectionObserver"in window&&!quiet.matches){
  pills.classList.add("wait");[...pills.children].forEach((l,i)=>l.style.transitionDelay=i*80+"ms");
  const seen=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){pills.classList.remove("wait");seen.disconnect();setTimeout(()=>[...pills.children].forEach(l=>l.style.transitionDelay=""),1700)}},{rootMargin:"0px 0px -18% 0px"});
  seen.observe(pills);
}
// Remembered choice first, then the visitor's own browser language
let saved=null;try{saved=localStorage.getItem("kawa-lang")}catch{}
ja=saved?saved=="ja":(navigator.language||"").startsWith("ja");
speak();setInterval(clock,15000);
}
