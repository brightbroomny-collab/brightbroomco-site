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
    if(ok){try{sessionStorage.setItem('bb-intake',JSON.stringify({name:v('qname'),phone:v('qphone'),email:v('qemail'),town:v('qtown'),service:v('qsvc'),freq:v('qfreq'),notes:v('qmsg'),ref:window.BBREF||'',offer:window.BBWALK||''}))}catch(_){}
      F.reset();out.textContent='Thank you! We have your request and will get back to you within 24 hours. Want a shorter call? Answer a few more questions now.';const n=document.createElement('a');n.className='btn';n.href='intake.html';n.textContent='Answer now (3 minutes)';out.append(n)}
    else{out.textContent='That did not go through. Please call (860) 272-7632, or ';const l=document.createElement('a');l.href=mail;l.textContent='send it by email';out.append(l,'.')}
    out.scrollIntoView({block:'nearest'});
  });}
// intake page: the phone questions, answered on the website (owner, Dec 29 2026: until someone signs up, everything they do is on our website, never in an app)
if($('nf')){const F=$('nf'),out=$('nsent'),btn=F.querySelector('[type=submit]'),q=s=>[...F.querySelectorAll(s)],val=n=>{const e=q('[name='+n+']');return e[0]&&/radio|checkbox/.test(e[0].type)?e.filter(x=>x.checked).map(x=>x.value).join(', '):e[0]?e[0].value.trim():''};
  let P={};try{P=JSON.parse(sessionStorage.getItem('bb-intake')||'{}')}catch(_){}
  const pick=(n,x)=>q('[name='+n+']').forEach(e=>{if(e.value===x)e.checked=true});
  for(const n of['name','phone','email','town','notes'])if(P[n])q('[name='+n+']')[0].value=P[n];
  const S={'Regular home cleaning':'Regular cleaning','Window washing':'Window cleaning','Carpet refresh':'Carpet refresh','House Watch (Connecticut only)':'House Watch (Connecticut only)','Deep or spring clean':'Deep clean'};if(S[P.service])pick('svc',S[P.service]);if(P.service==='Office cleaning')pick('kind','Office or business');
  if(P.freq)pick('freq',P.freq==='Every two weeks'?'Every 2 weeks':P.freq);
  const spoke=location.hash==='#spoke';if(spoke)$('nlead').textContent='Thanks for talking with us! Answer what you can and we will get your quote ready. It takes about 3 minutes, and nothing here is a commitment.';
  const draw=()=>{const ny=val('state').startsWith('New York'),biz=val('kind')==='Office or business',keep=q('[name=day]:checked').map(x=>x.value),D=ny?['Tuesday','Wednesday','Friday']:['Monday','Tuesday','Wednesday','Thursday','Friday'];
    $('days').innerHTML=D.concat('Flexible').map(d=>'<label class="chip"><input type="checkbox" name="day" value="'+d+'"'+(keep.includes(d)?' checked':'')+'><span>'+d+'</span></label>').join('');
    $('dh').textContent=ny?'On Long Island we clean Tuesdays, Wednesdays and Fridays':'Pick any';
    document.querySelectorAll('#intake .biz').forEach(e=>e.classList.toggle('hide',!biz));document.querySelectorAll('#intake .res').forEach(e=>e.classList.toggle('hide',biz));
    q('.pet').forEach(e=>e.classList.toggle('hide',biz||val('pets')!=='Yes'));q('.refb').forEach(e=>e.classList.toggle('hide',!/Friend|cleaners/.test(val('heard'))))};
  F.addEventListener('change',e=>{if(/^(state|kind|pets|heard)$/.test(e.target.name))draw()});draw();
  F.addEventListener('submit',async e=>{e.preventDefault();q('.bad').forEach(x=>x.classList.remove('bad'));
    const bad=!val('name')?'name':!val('phone')&&!val('email')?'phone':val('email')&&!/^\S+@\S+\.\S+$/.test(val('email'))?'email':!val('town')?'town':'';
    if(bad){const x=q('[name='+bad+']')[0];x.closest('label').classList.add('bad');out.textContent={name:'Please add your name.',phone:'Please add a phone number or an email so we can reach you.',email:'That email looks off. Please check it.',town:'Please add your town.'}[bad];x.focus();return}
    const L={name:'Name',phone:'Phone',email:'Email',contact:'Best way to reach',calltime:'Best time to call',other:'Also keep in the loop',kind:'Type of place',biz:'Business name',street:'Street address',town:'Town',zip:'ZIP',state:'State',beds:'Bedrooms',kitchens:'Kitchens',baths:'Bathrooms',size:'Size',parking:'Parking',svc:'Services',freq:'How often',day:'Days',time:'Time of day',start:'Start',home:'Someone home during cleans',before:'Had a cleaning service before',pets:'Pets',petinfo:'About the pets',avoid:'Products or scents to avoid',heard:'Heard about us',ref:'Referred by',notes:'Notes'},rows={};
    for(const n in L){const el=q('[name='+n+']')[0];if(!el||el.closest('.hide'))continue;const x=val(n);if(x)rows[L[n]]=x}
    if(P.ref)rows.Referral=P.ref;if(P.offer||window.BBWALK)rows.Offer=P.offer||window.BBWALK;if(spoke)rows['Already spoke with us']='Yes';rows['Sent from']='brightbroomco.com intake page';
    const subject='Website intake: '+val('name')+' - '+val('town'),t0=btn.textContent;btn.disabled=true;btn.textContent='Sending...';out.textContent='';
    const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
    const post=fetch('https://formsubmit.co/ajax/591d232a47c715f1f269aafd0686a9db',{method:'POST',keepalive:true,signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...rows,_subject:subject,_template:'table',_honey:$('nhoney').value,...(val('email')?{_replyto:val('email')}:{})})}).then(async r=>r.ok&&String((await r.json()).success)==='true');
    const ok=await bbAny([bbSave(subject,rows,$('nhoney').value),post]);clearTimeout(t);btn.disabled=false;btn.textContent=t0;
    if(ok){try{sessionStorage.removeItem('bb-intake')}catch(_){}F.classList.add('hide');document.querySelector('#intake h1').classList.add('hide');document.querySelector('#intake .lead').classList.add('hide');$('ndone').classList.remove('hide');$('ndone').focus();scrollTo(0,0)}
    else{out.textContent='That did not go through. Please call (860) 272-7632, or ';const l=document.createElement('a');l.href='mailto:brightbroomny@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(Object.entries(rows).map(([k,x])=>k+': '+x).join('\n'));l.textContent='send it by email';out.append(l,'.')}
  });}
// office form (owner, Dec 30 2026: offices get their own questions). The subject starts the same as a home request, so the hourly check still finds it
if($('of')){const F=$('of'),out=$('osent'),btn=F.querySelector('[type=submit]'),q=s=>[...F.querySelectorAll(s)],val=n=>{const e=q('[name='+n+']');return e[0]&&/radio|checkbox/.test(e[0].type)?e.filter(x=>x.checked).map(x=>x.value).join(', '):e[0]?e[0].value.trim():''};
  F.addEventListener('change',()=>q('.cur').forEach(e=>e.classList.toggle('hide',val('cur')!=='Yes')));
  F.addEventListener('submit',async e=>{e.preventDefault();q('.bad').forEach(x=>x.classList.remove('bad'));
    const bad=!val('biz')?'biz':!val('name')?'name':!val('phone')&&!val('email')?'phone':val('email')&&!/^\S+@\S+\.\S+$/.test(val('email'))?'email':!val('town')?'town':'';
    if(bad){const x=q('[name='+bad+']')[0];x.closest('label').classList.add('bad');out.textContent={biz:'Please add your business name.',name:'Please add your name.',phone:'Please add a phone number or an email so we can reach you.',email:'That email looks off. Please check it.',town:'Please add your town.'}[bad];x.focus();return}
    const L={biz:'Business name',name:'Name',role:'Role',phone:'Phone',email:'Email',decider:'Who decides',contact:'Best way to reach',kind:'Kind of business',street:'Street address',town:'Town',zip:'ZIP',state:'State',size:'Size',rr:'Restrooms',rooms:'Offices and meeting rooms',staff:'People working there',levels:'Floors or levels',kitchen:'Kitchen or break room',floors:'Floors are mostly',svc:'Needs',freq:'How often',time:'Time of day',supplies:'Paper, soap and bags',cur:'Has a cleaner now',pay:'Pays now each month',notice:'Agreement end or notice',better:'Would like done better',start:'Start',visit:'Good times to see the space',notes:'Notes'},rows={Service:'Office cleaning'};
    for(const n in L){const el=q('[name='+n+']')[0];if(!el||el.closest('.hide'))continue;const x=val(n);if(x)rows[L[n]]=x}rows['Sent from']='brightbroomco.com office form';
    const subject='Website quote request: '+val('name')+' - '+val('town'),t0=btn.textContent;btn.disabled=true;btn.textContent='Sending...';out.textContent='';
    const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
    const post=fetch('https://formsubmit.co/ajax/591d232a47c715f1f269aafd0686a9db',{method:'POST',keepalive:true,signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...rows,_subject:subject,_template:'table',_honey:$('ohoney').value,...(val('email')?{_replyto:val('email')}:{})})}).then(async r=>r.ok&&String((await r.json()).success)==='true');
    const ok=await bbAny([bbSave(subject,rows,$('ohoney').value),post]);clearTimeout(t);btn.disabled=false;btn.textContent=t0;
    if(ok){F.classList.add('hide');document.querySelectorAll('#intake h1,#intake .lead,#intake .swq').forEach(x=>x.classList.add('hide'));$('odone').classList.remove('hide');$('odone').focus();scrollTo(0,0)}
    else{out.textContent='That did not go through. Please call (860) 272-7632, or ';const l=document.createElement('a');l.href='mailto:brightbroomny@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(Object.entries(rows).map(([k,x])=>k+': '+x).join('\n'));l.textContent='send it by email';out.append(l,'.')}
  });}
// come from another page with a service in mind
if($('qsvc')&&location.hash==='#office')location.replace('office-quote.html');
(()=>{const g=document.getElementById('cg');if(!g)return;const S=[...g.querySelectorAll('.cg-s')],D=[...g.querySelectorAll('.cg-dots button')];let i=0,t=null;
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=n=>{i=(n+S.length)%S.length;S.forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-hidden',k===i?'false':'true')});D.forEach((d,k)=>k===i?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'))};
const go=()=>{stop();if(!rm)t=setInterval(()=>show(i+1),4500)},stop=()=>{clearInterval(t);t=null};
g.querySelector('.cg-next').onclick=()=>{show(i+1);go()};g.querySelector('.cg-prev').onclick=()=>{show(i-1);go()};
D.forEach((d,k)=>d.onclick=()=>{show(k);go()});
g.addEventListener('mouseenter',stop);g.addEventListener('mouseleave',go);g.addEventListener('focusin',stop);g.addEventListener('focusout',go);
let x0=null;g.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;stop()},{passive:true});g.addEventListener('touchend',e=>{if(x0!==null){const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x0=null}go()});
document.addEventListener('visibilitychange',()=>document.hidden?stop():go());go()})();
