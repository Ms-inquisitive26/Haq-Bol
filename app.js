// Speech input and output, fact extraction, scheme matching and screens.
const EMERG=/emergency|ambulance|heart attack|accident|आपातकाल|एम्बुलेंस|दिल का दौरा|ఎమర్జెన్సీ|అంబులెన్స్|ప్రమాదం/;
const OOS=/loan|court|police|complaint|लोन|कोर्ट|पुलिस|शिकायत|అప్పు|కోర్టు|పోలీసు|ఫిర్యాదు/;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>';
const fresh=()=>({s:"lang",li:2,p:{},q:[],fails:0,heard:"",busy:false,alert:"",emerg:false,m:[]});
let st=fresh();
const $=document.getElementById("app");
const t=k=>T[k][st.li];
const L=o=>Array.isArray(o)?o[st.li]:o;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ol=(f,v)=>{const x=Q[f].o.find(a=>String(a[0])===String(v));return x?L(x[1]):v};

function parse(raw){
  const s=raw.toLowerCase().replace(/[\u0c66-\u0c6f\u0966-\u096f]/g,c=>{let i="౦౧౨౩౪౫౬౭౮౯".indexOf(c);return i<0?"०१२३४५६७८९".indexOf(c):i});
  const p={};
  const a=s.match(/(?:^|\D)(1[5-9]|[2-9]\d|1[01]\d)(?!\d)/);if(a)p.age=+a[1];
  if(p.age==null){const w=wordsAge(s);if(w)p.age=w}
  const widow=/widow|husband (died|passed|expired|is no more|death)|vidhava|विधवा|पति.{0,12}(निधन|मृत्यु|गुज|मर)|వితంతు|భర్త.{0,12}(చనిపో|మరణ)/.test(s);
  if(widow){p.marital="widow";p.gender="f"}
  else{
    if(/\b(woman|female|lady)\b|महिला|औरत|స్త్రీ|మహిళ/.test(s))p.gender="f";
    else if(/\b(man|male)\b|पुरुष|आदमी|పురుషుడు|మగ/.test(s))p.gender="m";
    if(/unmarried|single|अविवाहित|అవివాహిత/.test(s))p.marital="single";
    else if(/married|विवाहित|शादीशुदा|వివాహిత/.test(s))p.marital="married";
  }
  if(/farmer|farming|kisan|किसान|खेती|రైతు|వ్యవసాయ/.test(s))p.job="farmer";
  else if(/labou?r|daily wage|coolie|मज.{0,2}दूर|दिहाड़ी|కూలీ|కూలి/.test(s))p.job="labour";
  if(/no land|landless|without land|(don.t|do not) have (any )?land|मीन\s*नहीं|భూమి\s*లేద|భూమి లేని/.test(s))p.land="no";
  else if(/\bland\b|मीन|खेत|భూమి|పొలం/.test(s))p.land="yes";
  if(/no ration|ration card (is )?(not|no)|राशन कार्ड नहीं|రేషన్ కార్డు లేదు/.test(s))p.ration="no";
  else if(/ration|राशन|రేషన్/.test(s))p.ration="yes";
  return p;
}

let sid=0,aud=null;
function stopSpeech(){sid++;if("speechSynthesis" in window)speechSynthesis.cancel();if(aud){aud.pause();aud=null}}
function chunks(txt){const o=[];let c="";txt.split(/(?<=[.।!?])\s+/).forEach(x=>{if(c&&(c+" "+x).length>170){o.push(c);c=x}else c=c?c+" "+x:x});if(c)o.push(c);return o}
function say(txt,done){
  stopSpeech();
  const id=sid,c=LG[st.li].sr,lc=c.slice(0,2),parts=chunks(txt),syn="speechSynthesis" in window;
  const v=syn?speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().replace("_","-").startsWith(lc)):null;
  const native=syn&&(!!v||lc==="en");
  const play=i=>{
    if(id!==sid)return;
    if(i>=parts.length){done&&done();return}
    const go=()=>play(i+1);
    if(native){const u=new SpeechSynthesisUtterance(parts[i]);u.lang=c;u.rate=.85;if(v)u.voice=v;u.onend=go;u.onerror=go;speechSynthesis.speak(u)}
    else{aud=new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl="+lc+"&q="+encodeURIComponent(parts[i]));aud.onended=go;aud.onerror=go;aud.play().catch(go)}
  };
  play(0);
}
function listen(ok,bad){
  const r=new SR();r.lang=LG[st.li].sr;r.interimResults=false;
  let done=false;
  const fin=f=>{if(done)return;done=true;clearTimeout(tm);f()};
  const tm=setTimeout(()=>{try{r.abort()}catch(_){}fin(bad)},9000);
  r.onresult=e=>fin(()=>ok(e.results[0][0].transcript));
  r.onerror=()=>fin(bad);
  r.onend=()=>fin(bad);
  try{r.start()}catch(_){fin(bad)}
}

function facts(){
  const p=st.p,o=[];
  if(p.age!=null)o.push(p.agel||p.age+" "+t("yrs"));
  F.slice(1).forEach(f=>{if(p[f]!=null)o.push(ol(f,p[f]))});
  return o;
}
function missing(){const p=st.p;return F.filter(f=>p[f]==null&&!(f==="marital"&&p.gender==="m")).slice(0,3)}
function next(){
  while(st.q.length&&(st.p[st.q[0]]!=null||(st.q[0]==="marital"&&st.p.gender==="m")))st.q.shift();
  if(st.q.length){st.s="ask";render();say(L(Q[st.q[0]].q))}
  else{st.s="confirm";st.alert="";render();say(t("said")+" "+facts().join(", ")+". "+t("ok"))}
}
function fail(){
  st.busy=false;st.fails++;
  if(st.fails>=2){st.alert=t("tapmode");st.p={};st.q=F.slice();next()}
  else{st.alert=t("nohear");render();say(t("nohear"))}
}
function heard(txt){
  st.busy=false;st.heard=txt;
  if(EMERG.test(txt.toLowerCase()))st.emerg=true;
  const f=parse(txt);
  if(!Object.keys(f).length){
    if(OOS.test(txt.toLowerCase())){st.alert=t("oos");render();say(t("oos"))}
    else fail();
    return;
  }
  st.fails=0;st.alert="";
  Object.assign(st.p,f);if(f.age!=null)delete st.p.agel;
  st.q=missing();next();
}
function mic(){
  if(st.busy)return;
  if(!SR){st.alert=t("nosr");st.p={};st.q=F.slice();next();return}
  stopSpeech();
  st.busy=true;st.alert="";render();
  listen(heard,fail);
}

function match(){
  const p=st.p,r=[],job=p.job,wk=job==="farmer"||job==="labour",low=wk||p.land==="no"||p.marital==="widow";
  const add=(id,pri,why)=>r.push({id,pri,why});
  if(p.age>=60)add("pen",3,["age"]);
  if(p.gender==="f"&&p.marital==="widow")add("wid",3,["gender","marital"]);
  if(p.age>=70)add("jay",2,["age"]);
  else if(low)add("jay",2,[wk?"job":p.land==="no"?"land":"marital"]);
  if(p.ration==="no")add("ration",2,["ration"]);
  if(job==="labour"&&!(p.age>=60))add("eshram",2,["job"]);
  if(job==="farmer"&&p.land==="yes")add("kisan",2,["job","land"]);
  if(wk)add("nrega",1,["job"]);
  if(p.gender==="f"&&low)add("ujj",1,[wk?"job":p.marital==="widow"?"marital":"land"]);
  return r.sort((a,b)=>b.pri-a.pri).slice(0,5);
}
const why=x=>x.why.map(f=>f==="age"&&st.p.agel?st.p.agel:f==="age"?st.p.age+" "+t("yrs"):ol(f,st.p[f]));
const docs=s=>s.d.map(k=>L(D[k]));
function cardText(x){const s=SC[x.id];return L(s.n)+". "+t("likely")+" "+L(s.b)+" "+t("carry")+": "+docs(s).join(", ")+". "+t("where")+": "+L(W[s.w])+". "+t("disc")}
function summary(){
  if(!st.m.length)return t("none")+" "+t("disc");
  return t("intro")+" "+st.m.slice(0,3).map(x=>L(SC[x.id].n)+". "+L(SC[x.id].b)).join(" ")+" "+t("more")+" "+t("disc");
}
function shareUrl(){
  const l=st.m.map(x=>{const s=SC[x.id];return "• "+L(s.n)+": "+L(s.b)+" ("+docs(s).join(", ")+")"});
  return "https://wa.me/?text="+encodeURIComponent("Haq Bol\n"+t("intro")+"\n"+l.join("\n")+"\n"+t("disc"));
}
const al=()=>st.alert?'<div class="al">'+esc(st.alert)+"</div>":"";
const card=(x,i)=>{const s=SC[x.id];return '<article class="card"><div class="top"><h3>'+L(s.n)+'</h3><button class="spk" data-a="card" data-i="'+i+'" aria-label="'+t("tap")+'">🔊</button></div><p>'+L(s.b)+'</p><p class="meta"><b>'+t("why")+':</b> '+why(x).map(esc).join(", ")+'</p><p class="meta"><b>'+t("carry")+':</b> '+docs(s).join(" · ")+'</p><p class="meta"><b>'+t("where")+':</b> '+L(W[s.w])+"</p></article>"};

function render(){
  const e=st.emerg?'<div class="al bad">'+t("emerg")+"</div>":"";
  document.getElementById("lg").hidden=st.s==="lang";
  document.getElementById("tag").textContent=st.s==="lang"?T.tagl[2]+" · "+T.tagl[1]:t("tagl");
  let h="";
  if(st.s==="lang"){
    h='<p class="lead">Choose your language<br>अपनी भाषा चुनिए<br>మీ భాష ఎంచుకోండి</p><div class="col">'+[2,1,0].map(i=>'<button class="big" data-a="lang" data-v="'+i+'">'+LG[i].n+"</button>").join("")+"</div>";
  }else if(st.s==="home"){
    h=e+'<p class="lead">'+t("hello")+"</p>"+al()+'<button class="mic'+(st.busy?" on":"")+'" data-a="mic" aria-label="'+t("tap")+'">'+MIC+'</button><p class="cap">'+(st.busy?t("listen"):t("tap"))+"</p>"+(st.heard?'<p class="said">'+t("heard")+": “"+esc(st.heard)+"”</p>":"")+'<div class="row"><button class="ghost" data-a="sample">'+t("sample")+'</button><button class="ghost" data-a="tap">'+t("tapq")+'</button></div><p class="trust">🔒 '+t("trust")+"</p>";
  }else if(st.s==="ask"){
    const q=Q[st.q[0]];
    h=e+al()+'<p class="lead">'+L(q.q)+'</p><div class="col">'+q.o.map(o=>'<button class="big" data-a="ans" data-v="'+o[0]+'">'+L(o[1])+"</button>").join("")+'</div><button class="ghost" data-a="say">🔊</button>';
  }else if(st.s==="confirm"){
    h=e+'<p class="lead">'+t("said")+'</p><div class="chips">'+facts().map(x=>'<span class="chip">'+esc(x)+"</span>").join("")+'</div><p class="lead">'+t("ok")+'</p><div class="row"><button class="big" data-a="yes">'+t("yes")+'</button><button class="big sec" data-a="no">'+t("no")+"</button></div>";
  }else{
    h=e+(st.m.length?'<p class="lead">'+t("intro")+"</p>"+st.m.map(card).join(""):'<p class="lead">'+t("none")+"</p>")+'<p class="meta">'+t("disc")+'</p><div class="row">'+(st.m.length?'<a class="ghost" href="'+shareUrl()+'" target="_blank" rel="noopener">'+t("share")+"</a>":"")+'<button class="ghost" data-a="again">'+t("again")+"</button></div>";
  }
  $.innerHTML=h;
}

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const a=b.dataset.a,v=b.dataset.v;
  if(a==="lang"){st.li=+v;st.s="home";st.alert="";render();say(t("hello"))}
  else if(a==="chlang"){stopSpeech();st=fresh();render()}
  else if(a==="mic")mic();
  else if(a==="sample"){stopSpeech();heard(SAMPLE[st.li])}
  else if(a==="tap"){st.fails=0;st.p={};st.q=F.slice();st.alert="";next()}
  else if(a==="ans"){const f=st.q[0];st.p[f]=f==="age"?+v:v;if(f==="age")st.p.agel=ol("age",v);st.alert="";st.q.shift();next()}
  else if(a==="say")say(L(Q[st.q[0]].q));
  else if(a==="yes"){st.m=match();st.s="result";render();say(summary())}
  else if(a==="no"){st.p={};st.heard="";st.q=F.slice();next()}
  else if(a==="card")say(cardText(st.m[+b.dataset.i]));
  else if(a==="again"){stopSpeech();const li=st.li;st=fresh();st.li=li;st.s="home";render()}
});
if("speechSynthesis" in window)speechSynthesis.onvoiceschanged=()=>{if(st.s==="home"&&!st.busy)render()};
render();
