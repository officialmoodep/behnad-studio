/* متن‌ها و قیمت‌ها در config.js هستند */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=v=>Math.min(1,Math.max(0,v)), ease=v=>v*v*(3-2*v);

$$('.shop').forEach(e=>e.textContent=SHOP.name);
$('#services').innerHTML=SHOP.services.map(([n,p])=>`<li><span>${n}</span><i></i><b>${p} تومان</b></li>`).join('');
const price=p=>p.price?p.price+' تومان':'قیمت: تماس بگیرید';
$('#grid').innerHTML=SHOP.products.map((p,i)=>`<article class="card"><div class="pic"><img src="${p.image}" alt="${p.name}"></div><h3>${p.name}</h3><p>${p.about||''}</p><strong>${price(p)}</strong><button type="button" class="btn" data-i="${i}">سفارش</button></article>`).join('');
$('#float').innerHTML=SHOP.services.slice(0,2).map(([n,p])=>`<li><b>${n}</b><span>${p} تومان</span></li>`).join('')+`<li><b>ساعت کاری</b><span>${SHOP.hours}</span></li>`;
$('#tape').innerHTML='<span>اصلاح مو ✂ فرم ریش ✂ گریم داماد ✂ نوبت قبلی ✂</span>'.repeat(8);

let tm;function toast(h){const t=$('#toast');t.innerHTML=h;t.hidden=false;clearTimeout(tm);tm=setTimeout(()=>t.hidden=true,9000)}
const copy=t=>navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject();
const dm=()=>SHOP.instagram?`<a href="https://ig.me/m/${SHOP.instagram}" target="_blank" rel="noopener">باز کردن دایرکت</a>`:'';
$('#grid').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=SHOP.products[b.dataset.i];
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

/* فریم‌ها: نزدیک‌ترین فریم آماده کشیده می‌شود */
function sequence(dir,n){const a=Array.from({length:n},(_,i)=>{const im=new Image();im.src=`images/${dir}/${String(i).padStart(2,'0')}.${dir==='tools-v3'?'webp':'jpg'}`;return im});
 return i=>{for(let d=0;d<n;d++)for(const j of [i-d,i+d]){const im=a[j];if(im&&im.complete&&im.naturalWidth)return im}}}
const face=sequence('cut-v2',61), tools=sequence('tools-v3',80);
const fc=$('#face'),fx=fc.getContext('2d'),rc=$('#reel'),rx=rc.getContext('2d');

/* نام، توضیح و جای هر ابزار در تصویر (نسبت به عرض) اول و آخر کلیپ */
const TOOLS=[['ماشین اصلاح',.155,.17,'برای فید تمیز و یک‌دست'],['قیچی',.38,.39,'برای فرم دادن به موی بلند'],['تیغ',.585,.565,'برای خط ریش دقیق'],['شونه',.76,.72,'برای جدا کردن و مرتب کردن مو'],['فرچه',.915,.895,'برای کف نرم قبل از تیغ']];
$('#labels').innerHTML=TOOLS.map(t=>`<li>${t[0]}</li>`).join('');
const lis=$$('#labels li');

const prog=id=>{const r=$(id).getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
let pc=prog('#cut'),pk=prog('#kit'),lastFace,lastReel;
const say=$('#say'),steps=$$('#steps li');
function drawFace(p){
 const k=clamp(p/.9),im=face(Math.round(k*60));
 if(im&&im!==lastFace){fx.drawImage(im,0,0,fc.width,fc.height);lastFace=im}
 if(!calm)fc.style.transform=`rotateY(${(k-.5)*-7}deg) scale(${1+Math.sin(k*Math.PI)*.04})`;
 const t=p<.02?'وقت یه تغییره':p<.33?'اول، قیچی و شونه':p<.6?'فید تمیز':p<.86?'خط ریش و فرم مو':'یه اصلاح تمیز، بدون معطلی';
 if(say.textContent!==t)say.textContent=t;
 steps.forEach((s,i)=>s.classList.toggle('on',p>[.02,.33,.6,.75][i]));
 $('#hint').textContent=p<.02?'آروم اسکرول کن و ببین':'';
}
function drawReel(p){
 /* ۰ تا ۵۵٪: بازشدن قطعات؛ بعد: تمرکز روی تک‌تک ابزارها */
 const k=clamp(p/.55),im=tools(Math.round(k*79));if(!im)return;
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
function loop(){
 const a=prog('#cut'),b=prog('#kit'),s=calm?1:.18;
 pc+=(a-pc)*s;pk+=(b-pk)*s;
 drawFace(pc);drawReel(pk);
 const max=document.documentElement.scrollHeight-innerHeight;
 $('#bar').style.transform=`scaleX(${scrollY/Math.max(1,max)})`;
 const bk=$('#contact').getBoundingClientRect();
 $('#dock').classList.toggle('show',$('#kit').getBoundingClientRect().bottom<innerHeight&&!(bk.top<innerHeight*.8&&bk.bottom>0));
 requestAnimationFrame(loop)}
loop();
