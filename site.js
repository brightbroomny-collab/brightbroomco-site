const $=i=>document.getElementById(i);
document.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input'),t=b.querySelector('.top'),bar=b.querySelector('.bar');r.addEventListener('input',()=>{t.style.clipPath=`inset(0 ${100-r.value}% 0 0)`;bar.style.left=r.value+'%'})});
// Dec 27 2026: every form is also saved in our Google form "Bright Broom website requests", so a request still arrives when the email service is down
window.bbSave=async(subject,rows,hp)=>{if(hp)return false;const b=new URLSearchParams({'entry.278754662':subject+'\n'+Object.entries(rows).map(([k,x])=>k+': '+x).join('\n'),fvv:'1',pageHistory:'0'});
  const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
  try{await fetch('https://docs.google.com/forms/d/e/1FAIpQLScHAzLzJAgJ8pvqYi0BXkiDOoQ6n2XZ7q6qNgMK89RPvVC7ug/formResponse',{method:'POST',mode:'no-cors',body:b,signal:c.signal});return true}catch(_){return false}finally{clearTimeout(t)}};
// true as soon as one of the sends works, false only when all fail
window.bbAny=ps=>new Promise(d=>{let n=ps.length;ps.forEach(p=>p.catch(()=>false).then(r=>{if(r)d(true);else if(!--n)d(false)}))});
// won the front walk game on the main page (walk.js): show the 5% on the quote form and send it with the request. Not on the friend page, which has its own offer
if($('qf')&&window.BBREF===undefined){let w=null;try{w=localStorage.getItem('bb-walk')}catch(_){}
  if(w||location.hash==='#walk'){window.BBWALK='5% off first clean (cleared the front walk'+(w?', '+w:'')+')';const p=document.createElement('p');p.className='full';p.style.cssText='margin:0;padding:12px 16px;border-radius:12px;background:#f5c842;color:#16261a;font-weight:600';p.textContent='You cleared our front walk! 5% off your first clean will be added to this request.';$('qf').prepend(p)}}
// quote form: sends the request straight to our inbox; if that ever fails, the visitor gets the call number and an email link with everything filled in
if($('qf')){const F=$('qf'),out=$('sent'),btn=F.querySelector('[type=submit]');
  F.addEventListener('submit',async e=>{
    e.preventDefault();
    const v=i=>$(i)?$(i).value.trim():'';
    if(!v('qphone')&&!v('qemail')){out.textContent='Please add a phone number or an email so we can get back to you.';$('qphone').focus();return}
    const subject='Website quote request: '+v('qname')+' - '+(v('qtown')||'town not given');
    const rows={Name:v('qname'),Phone:v('qphone'),Email:v('qemail'),Town:v('qtown'),Service:v('qsvc'),'How often':v('qfreq'),Details:v('qmsg'),...(window.BBREF?{Referral:window.BBREF}:{}),...(window.BBWALK?{Offer:window.BBWALK}:{}),'Sent from':'brightbroomco.com quote form'};
    const mail='mailto:brightbroomny@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(Object.entries(rows).map(([k,x])=>k+': '+x).join('\n'));
    const label=btn.textContent;btn.disabled=true;btn.textContent='Sending...';out.textContent='';
    const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
    const post=fetch('https://formsubmit.co/ajax/591d232a47c715f1f269aafd0686a9db',{method:'POST',keepalive:true,signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({...rows,_subject:subject,_template:'table',_honey:v('qhoney'),...(v('qemail')?{_replyto:v('qemail')}:{})})}).then(async r=>r.ok&&String((await r.json()).success)==='true');
    const ok=await bbAny([bbSave(subject,rows,v('qhoney')),post]);
    btn.disabled=false;btn.textContent=label;
    if(ok){F.reset();out.textContent='Thank you! We have your request and will get back to you within 24 hours. Need us sooner? Call (860) 272-7632.'}
    else{out.textContent='That did not go through. Please call (860) 272-7632, or ';const l=document.createElement('a');l.href=mail;l.textContent='send it by email';out.append(l,'.')}
    out.scrollIntoView({block:'nearest'});
  });}
// come from another page with a service in mind
if($('qsvc')&&location.hash==='#office')$('qsvc').value='Office cleaning';
(()=>{const g=document.getElementById('cg');if(!g)return;const S=[...g.querySelectorAll('.cg-s')],D=[...g.querySelectorAll('.cg-dots button')];let i=0,t=null;
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=n=>{i=(n+S.length)%S.length;S.forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-hidden',k===i?'false':'true')});D.forEach((d,k)=>k===i?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'))};
const go=()=>{stop();if(!rm)t=setInterval(()=>show(i+1),4500)},stop=()=>{clearInterval(t);t=null};
g.querySelector('.cg-next').onclick=()=>{show(i+1);go()};g.querySelector('.cg-prev').onclick=()=>{show(i-1);go()};
D.forEach((d,k)=>d.onclick=()=>{show(k);go()});
g.addEventListener('mouseenter',stop);g.addEventListener('mouseleave',go);g.addEventListener('focusin',stop);g.addEventListener('focusout',go);
let x0=null;g.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;stop()},{passive:true});g.addEventListener('touchend',e=>{if(x0!==null){const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x0=null}go()});
document.addEventListener('visibilitychange',()=>document.hidden?stop():go());go()})();
