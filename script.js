/* متن‌ها و قیمت‌ها در config.js هستند */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=v=>Math.min(1,Math.max(0,v)), ease=v=>v*v*(3-2*v);

$$('.shop').forEach(e=>e.textContent=SHOP.name);
/* قیمت‌ها نمایش داده نمی‌شوند: اسپویلری که به دایرکت اینستاگرام می‌رود */
const spoil=name=>{const inner='<span class="dust" aria-hidden="true">۰۰۰٬۰۰۰</span><small>قیمت در دایرکت</small>',label=`aria-label="قیمت ${name} در دایرکت اینستاگرام"`;
 return SHOP.instagram?`<a class="spoil" ${label} href="https://ig.me/m/${SHOP.instagram}" target="_blank" rel="noopener">${inner}</a>`:`<button type="button" class="spoil" ${label} data-ask>${inner}</button>`};
$('#services').innerHTML=SHOP.services.map(n=>`<li><span>${n}</span><i></i>${spoil(n)}</li>`).join('');
document.addEventListener('click',e=>{if(e.target.closest('[data-ask]'))toast(`برای پرسیدن قیمت تماس بگیر:<br><bdi dir="ltr">${SHOP.phone}</bdi>`)});
$('#grid').innerHTML=SHOP.products.map((p,i)=>`<article class="card"><div class="pic"><img src="${p.image}" alt="${p.name}"></div><h3>${p.name}</h3><p>${p.about||''}</p><strong>${spoil(p.name)}</strong><button type="button" class="btn" data-i="${i}">سفارش</button></article>`).join('');
$('#tape').innerHTML='<span>اصلاح مو ✂ فرم ریش ✂ گریم داماد ✂ نوبت قبلی ✂</span>'.repeat(8);

let tm;function toast(h){const t=$('#toast');t.innerHTML=h;t.hidden=false;clearTimeout(tm);tm=setTimeout(()=>t.hidden=true,9000)}
const copy=t=>navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject();
const dm=()=>SHOP.instagram?`<a href="https://ig.me/m/${SHOP.instagram}" target="_blank" rel="noopener">باز کردن دایرکت</a>`:'';
$('#grid').onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;const p=SHOP.products[b.dataset.i];
 if(!SHOP.instagram){toast(`برای سفارش «${p.name}» تماس بگیر:<br><bdi dir="ltr">${SHOP.phone}</bdi>`);return}
 const msg=`سلام، می‌خوام «${p.name}» سفارش بدم.`;
 copy(msg).then(()=>toast(`متن سفارش کپی شد. ${dm()} و Paste کن.`),()=>toast(`این متن رو در دایرکت بفرست:<textarea readonly rows="2">${msg}</textarea>${dm()}`))};

/* تماس، شبکه‌ها، نقشه */
$('#addr').textContent=SHOP.address;$('#hours').textContent=SHOP.hours||'';$('#phoneText').textContent=SHOP.phone;
$('#call').href=$('#call2').href='tel:'+SHOP.phone;
if(SHOP.instagram)$('#ig').href='https://instagram.com/'+SHOP.instagram;else $('#ig').hidden=true;
$('#copy').onclick=()=>copy(SHOP.phone).then(()=>toast('شماره کپی شد.'),()=>toast('شماره رو نگه دار و کپی کن.'));
const q=encodeURIComponent(SHOP.location);$('#route').href='https://www.google.com/maps/search/?api=1&query='+q;
$('#mapbox').innerHTML=/claude/.test(location.hostname)?'<p>نقشه در این پیش‌نمایش دیده نمی‌شه.<br>روی سایت خودت همین‌جا میاد.</p>':`<iframe title="نقشه" loading="lazy" src="https://maps.google.com/maps?q=${q}&z=16&output=embed"></iframe>`;

/* محصولات: هر بار فقط یکی */
const cards=$$('.card'),grid=$('#grid');let cur=0;
$('#dots').innerHTML=cards.map((_,i)=>`<button type="button" aria-label="محصول ${i+1}"></button>`).join('');
const dots=$$('#dots button');
const mark=i=>{cur=i;dots.forEach((d,j)=>d.classList.toggle('on',i===j));cards.forEach((c,j)=>c.classList.toggle('on',i===j))};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.6)mark(cards.indexOf(e.target))}),{root:grid,threshold:.6});cards.forEach(c=>io.observe(c));mark(0);
const show=i=>{i=(i+cards.length)%cards.length;const r=cards[i].getBoundingClientRect(),g=grid.getBoundingClientRect();grid.scrollBy({left:r.left-g.left,behavior:'smooth'})};
$('#next').onclick=()=>show(cur+1);$('#prev').onclick=()=>show(cur-1);dots.forEach((d,i)=>d.onclick=()=>show(i));

/* مدل‌ها: ویدئو وقتی دیده می‌شود پخش می‌شود */
const video=$('#video');let seen=false,userPaused=false,auto=false;
const play=()=>video.play().catch(()=>{});
const img=$('#video').parentElement.appendChild(new Image());
function pick(i,go){const m=SHOP.models[i],has=!!m.video;
 video.hidden=!has;img.hidden=has;
 if(has){video.poster=m.poster||'';video.src=m.video}else{video.pause();video.removeAttribute('src');if(m.poster)img.src=m.poster;else img.hidden=true}
 $('.player').classList.toggle('soon',!has&&!m.poster);
 $('#vname').textContent=m.name;cur_model=m.name;
 $$('#gallery button').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});
 if(go){userPaused=false;if(has)play();$('.player').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})}}
let cur_model='';
$('#gallery').innerHTML=SHOP.models.map(m=>`<button type="button">${m.poster?`<img src="${m.poster}" alt="">`:'<span class="ph">عکس<br>به‌زودی</span>'}<b>${m.name}</b></button>`).join('');
$$('#gallery button').forEach((b,i)=>b.onclick=()=>pick(i,true));
/* «همین مدل رو می‌خوام»: دایرکت اینستاگرام با متن آماده */
const want=$('#want');
if(SHOP.instagram){want.href='https://ig.me/m/'+SHOP.instagram;want.target='_blank';want.rel='noopener'}else want.href='#models';
want.onclick=e=>{const msg=`سلام، مدل «${cur_model}» رو می‌خوام.`;
 if(!SHOP.instagram){e.preventDefault();toast(`برای گرفتن مدل «${cur_model}» تماس بگیر:<br><bdi dir="ltr">${SHOP.phone}</bdi>`);return}
 copy(msg).then(()=>toast('متن پیام کپی شد؛ توی دایرکت Paste کن.'),()=>{})};
/* قبل و بعد */
const BA=SHOP.beforeAfter;$('#baBefore').src=BA.before;$('#baAfter').src=BA.after;$('#baNote').textContent=BA.note||'';
$('#baRange').oninput=e=>$('#ba').style.setProperty('--x',e.target.value+'%');
video.onpause=()=>{if(seen&&!auto)userPaused=true;auto=false};video.onplay=()=>userPaused=false;
new IntersectionObserver(([e])=>{seen=e.intersectionRatio>=.5;
 if(seen){if(!calm&&!userPaused)play()}else if(!video.paused){auto=true;video.pause()}},{threshold:[0,.5]}).observe(video);
pick(0);

/* Barber Pole سه‌بعدی: استوانه با نوار مارپیچ، نور و بازتاب شیشه */
const poles=$$('.pole canvas'),PW=72,PH=300;
const COL=[[196,32,44],[244,238,224],[28,62,150],[244,238,224]];
const lut=Array.from({length:PW},(_,x)=>{const u=(x+.5)/PW*2-1,z=Math.sqrt(1-u*u);
 return{a:Math.asin(u)/(Math.PI*2),light:.28+.92*Math.max(0,z*.9-u*.25),
  gloss:Math.exp(-(((u+.45)/.09)**2))*150+Math.exp(-(((u-.62)/.05)**2))*55,rim:Math.pow(1-z,3)*120}});
const frames=poles.map(c=>{c.width=PW;c.height=PH;const x=c.getContext('2d');return{x,d:x.createImageData(PW,PH)}});
function drawPoles(t){
 frames.forEach(({x,d},n)=>{const px=d.data,dir=n?-1:1;let o=0;
  for(let y=0;y<PH;y++){const end=1-.35*Math.pow(Math.abs(y/(PH-1)*2-1),8);
   for(let i=0;i<PW;i++){const l=lut[i];
    let v=(y/150+dir*l.a*2-t)*4;v-=Math.floor(v/4)*4;
    const k=Math.floor(v),f=v-k,e=Math.max(0,(f-.92)/.08),c=COL[k],c2=COL[(k+1)%4],lt=l.light*end;
    px[o++]=(c[0]+(c2[0]-c[0])*e)*lt+l.gloss+l.rim;
    px[o++]=(c[1]+(c2[1]-c[1])*e)*lt+l.gloss+l.rim*.8;
    px[o++]=(c[2]+(c2[2]-c[2])*e)*lt+l.gloss+l.rim*.45;
    px[o++]=255}}
  x.putImageData(d,0,0)})}
/* تابلوی «الان باز است» به وقت تهران */
function openSign(){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tehran',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),h=+p.hour+p.minute/60,off=SHOP.closedDays||[];
 const on=!off.includes(day)&&h>=SHOP.open&&h<SHOP.close,fa=n=>n.toLocaleString('fa-IR');
 const next=!off.includes(day)&&h<SHOP.open?'امروز':off.includes((day+1)%7)?'':'فردا';
 const el=$('#openSign');el.classList.toggle('off',!on);
 el.textContent=on?`الان باز است · تا ساعت ${fa(SHOP.close)}`:'الان بسته است'+(next?` · ${next} ساعت ${fa(SHOP.open)} باز می‌شیم`:'')}
openSign();setInterval(openSign,30000);

let heroSeen=true;new IntersectionObserver(([e])=>heroSeen=e.isIntersecting).observe($('#home'));
drawPoles(0);
/* چرخش: آرام در حالت ساکن، و همراه سرعت و جهت اسکرول */
let spin=0,vel=0,lastY=scrollY,lastT=0;
function turnPoles(now){
 const dt=Math.min(50,now-lastT)/1000,dy=scrollY-lastY;lastT=now;lastY=scrollY;
 vel+=(dy/220-vel)*.15;
 spin+=dt*.35+Math.max(-.12,Math.min(.12,vel)); /* سقف سرعت تا نوارها چشمک نزنند */
 if(heroSeen)drawPoles(spin)}

/* فریم‌ها: نزدیک‌ترین فریم آماده کشیده می‌شود */
function sequence(n){const a=Array.from({length:n},(_,i)=>{const im=new Image();im.src=`${i<48?'images':'images2'}/${String(i).padStart(2,'0')}.webp`;return im});
 return i=>{for(let d=0;d<n;d++)for(const j of [i-d,i+d]){const im=a[j];if(im&&im.complete&&im.naturalWidth)return im}}}
const tools=sequence(96);
const rc=$('#reel'),rx=rc.getContext('2d');

/* نام، توضیح و جای هر ابزار در تصویر (نسبت به عرض) اول و آخر کلیپ */
const TOOLS=[['ماشین اصلاح',.155,.17,'برای فید تمیز و یک‌دست'],['قیچی',.38,.39,'برای فرم دادن به موی بلند'],['تیغ',.585,.565,'برای خط ریش دقیق'],['شونه',.76,.72,'برای جدا کردن و مرتب کردن مو'],['فرچه',.915,.895,'برای کف نرم قبل از تیغ']];
$('#labels').innerHTML=TOOLS.map(t=>`<li>${t[0]}</li>`).join('');
const lis=$$('#labels li');

const prog=id=>{const r=$(id).getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
let pk=prog('#kit'),lastReel;
function drawReel(p){
 /* ۰ تا ۵۵٪: بازشدن قطعات؛ بعد: تمرکز روی تک‌تک ابزارها */
 const k=clamp(p/.55),im=tools(Math.round(k*95));if(!im)return;
 const narrow=innerWidth<700;
 const box=rc.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 const W=Math.round(box.width*dpr),H=Math.round(box.height*dpr);
 if(rc.width!==W||rc.height!==H){rc.width=W;rc.height=H;lastReel=null}
 const t=clamp((p-.58)/.38)*4, focus=p>.58;
 const i=Math.round(t), pos=TOOLS.map(x=>x[1]+(x[2]-x[1])*k);
 const z=ease(clamp((p-.55)/.07));
 let cx=.5,zoom=1;
 if(narrow){const a=Math.floor(t),b=Math.min(4,a+1),f=ease(clamp((t-a-.25)/.5));cx=.5+(pos[a]+(pos[b]-pos[a])*f-.5)*z;zoom=1+z*.9}
 /* عرض تصویر روی بوم */
 const fit=Math.min(W/640,H/360)*zoom, dw=640*fit, dh=360*fit;
 const key=[im.src,cx.toFixed(4),zoom.toFixed(3),W].join();
 if(key!==lastReel){lastReel=key;
  rx.clearRect(0,0,W,H);
  const x=W/2-cx*dw, y=(H-dh)/2;
  rx.drawImage(im,x,y,dw,dh);

 }
 const lw=$('#labels').clientWidth;
 lis.forEach((li,j)=>{li.classList.toggle('on',focus&&j===i);
  li.style.left=(narrow&&focus?lw/2:pos[j]*lw)+'px'});
 $('#labels').classList.toggle('focus',narrow&&focus);
 $('#kitTitle').textContent=p>.97?'Your Turn':'Our Tools';
 const text=focus?TOOLS[i][3]:p>.05?'تمیز، تیز و ضدعفونی‌شده، قبل از هر مشتری.':'اسکرول کن تا ابزارها از هم باز بشن.';
 if($('#kitText').textContent!==text)$('#kitText').textContent=text;
}
function loop(now=0){
 if(!calm)turnPoles(now);
 pk+=(prog('#kit')-pk)*(calm?1:.18);
 drawReel(pk);
 const max=document.documentElement.scrollHeight-innerHeight;
 $('#bar').style.transform=`scaleX(${scrollY/Math.max(1,max)})`;
 const bk=$('#contact').getBoundingClientRect();
 $('#dock').classList.toggle('show',$('#kit').getBoundingClientRect().bottom<innerHeight&&!(bk.top<innerHeight*.8&&bk.bottom>0));
 requestAnimationFrame(loop)}
loop();
