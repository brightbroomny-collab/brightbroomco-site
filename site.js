const $=i=>document.getElementById(i);
document.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input'),t=b.querySelector('.top'),bar=b.querySelector('.bar');r.addEventListener('input',()=>{t.style.clipPath=`inset(0 ${100-r.value}% 0 0)`;bar.style.left=r.value+'%'})});
if($('qf')){$('qf').addEventListener('submit',e=>{
    e.preventDefault();
    const body=`Name: ${$('qname').value}\nPhone: ${$('qphone').value}\nEmail: ${$('qemail').value}\nTown: ${$('qtown').value}\nService: ${$('qsvc').value}\nHow often: ${$('qfreq').value}\n\n${window.BBREF?window.BBREF+'\n':''}${$('qmsg').value}\n\n(Sent from the brightbroomco.com quote form)`;
    location.href='mailto:brightbroomny@gmail.com?subject='+encodeURIComponent('Website quote request: '+$('qname').value+' - '+($('qtown').value||'town not given'))+'&body='+encodeURIComponent(body);
    $('sent').textContent='Your email app should open with your request filled in. Press send there. If it does not open, call or email us at the addresses on the left.';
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
