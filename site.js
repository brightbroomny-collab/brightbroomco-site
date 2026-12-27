const $=i=>document.getElementById(i);
document.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input'),t=b.querySelector('.top'),bar=b.querySelector('.bar');r.addEventListener('input',()=>{t.style.clipPath=`inset(0 ${100-r.value}% 0 0)`;bar.style.left=r.value+'%'})});
// quote form: sends the request straight to our inbox; if that ever fails, the visitor gets the call number and an email link with everything filled in
if($('qf')){const F=$('qf'),out=$('sent'),btn=F.querySelector('[type=submit]');
  F.addEventListener('submit',async e=>{
    e.preventDefault();
    const v=i=>$(i)?$(i).value.trim():'';
    if(!v('qphone')&&!v('qemail')){out.textContent='Please add a phone number or an email so we can get back to you.';$('qphone').focus();return}
    const subject='Website quote request: '+v('qname')+' - '+(v('qtown')||'town not given');
    const rows={Name:v('qname'),Phone:v('qphone'),Email:v('qemail'),Town:v('qtown'),Service:v('qsvc'),'How often':v('qfreq'),Details:v('qmsg'),...(window.BBREF?{Referral:window.BBREF}:{}),'Sent from':'brightbroomco.com quote form'};
    const mail='mailto:brightbroomny@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(Object.entries(rows).map(([k,x])=>k+': '+x).join('\n'));
    const label=btn.textContent;btn.disabled=true;btn.textContent='Sending...';out.textContent='';
    let ok=false;const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
    try{
      const r=await fetch('https://formsubmit.co/ajax/591d232a47c715f1f269aafd0686a9db',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({...rows,_subject:subject,_template:'table',_honey:v('qhoney'),...(v('qemail')?{_replyto:v('qemail')}:{})})});
      const j=await r.json();ok=r.ok&&String(j.success)==='true';
    }catch(_){}
    clearTimeout(t);btn.disabled=false;btn.textContent=label;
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
