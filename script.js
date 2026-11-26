/* Shared page behavior: forms, back-to-top, anchors, nav, footer. */
const emailOk=v=>/^\S+@\S+\.\S+$/.test(v);

// Newsletter form (news.html)
const nl=document.getElementById('nl');
if(nl)nl.addEventListener('submit',e=>{e.preventDefault();document.getElementById('nm').textContent=emailOk(document.getElementById('ne').value.trim())?'Thanks! You’re subscribed.':'Please enter a valid email.'});

// Contact form (contact.html)
const cf=document.getElementById('cf');
if(cf){
 cf.addEventListener('submit',e=>{e.preventDefault();let ok=true;
  const chk=(id,f,msg)=>{const el=document.getElementById(id);const bad=!f(el.value.trim());el.parentElement.querySelector('.err').textContent=bad?msg:'';el.setAttribute('aria-invalid',bad);if(bad)ok=false};
  chk('n',v=>v.length>1,'Enter your name.');chk('e',emailOk,'Enter a valid email.');chk('p',v=>v.replace(/\D/g,'').length>=7,'Enter a valid phone.');chk('s',v=>v,'Choose a program.');chk('m',v=>v.length>4,'Enter a message.');
  if(ok){cf.reset();document.getElementById('cm').innerHTML='<div class="ok">Thank you! Your message has been sent. Our admissions team will reply soon.</div>'}});
 // Pre-select a program from links like contact.html?program=BS%20Computer%20Science
 const pre=new URLSearchParams(location.search).get('program');
 const sel=document.getElementById('s');
 if(pre&&sel)sel.value=pre;
}

// Open and scroll to a section from a link like programs.html#enroll
const target=location.hash&&document.getElementById(location.hash.slice(1));
if(target){
 if(target.tagName==='DETAILS')target.open=true;
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}

// Skip link and back-to-top button
document.getElementById('skip').addEventListener('click',e=>{e.preventDefault();document.getElementById('app').focus()});
const topb=document.getElementById('top');
addEventListener('scroll',()=>topb.classList.toggle('show',scrollY>500),{passive:true});
topb.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* Navigation bar: builds the header on every page.
   Each page sets <body data-page="home|about|programs|faculty|news|contact"> so its link is highlighted.
   The logo <img class="college-logo"> is written inside <div id="site-nav"> in each HTML file;
   it is read here before the header replaces that div. */
(function(){
 const links=[['home','Home'],['about','About'],['programs','Programs'],['faculty','Faculty'],['news','News'],['contact','Contact']];
 const page=document.body.dataset.page;
 const logoImg=document.querySelector('#site-nav .college-logo');
 const logoHTML=logoImg?logoImg.outerHTML:'<img src="logo.png" alt="College Logo" class="college-logo">';
 window.siteLogo=logoHTML;
 const markup=`<header><div class="hw">
<a class="brand" href="home.html"><span class="logo">${logoHTML}</span><div><b>De La Salle John Bosco College</b><span>College of Computer Studies</span></div></a>
<button id="mb" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav">☰</button>
<nav id="nav" aria-label="Main">
${links.map(([r,t])=>` <a class="nl${r===page?' on':''}" href="${r}.html"${r===page?' aria-current="page"':''}>${t}</a>`).join('\n')}
</nav></div></header>`;
 document.getElementById('site-nav').outerHTML=markup;
 // Remove every copy of the logo image that is not the one beside the college name (the stray upper-left one)
 const logoSrc=logoImg?logoImg.getAttribute('src'):'logo.png';
 document.querySelectorAll('img').forEach(i=>{if(i.getAttribute('src')===logoSrc&&!i.closest('.brand'))i.remove()});
 const nav=document.getElementById('nav'),mb=document.getElementById('mb');
 const close=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.textContent='☰'};
 mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'✕':'☰'});
 document.addEventListener('click',e=>{if(!e.target.closest('header'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();

/* Footer: builds the footer on every page. */
document.getElementById('site-footer').outerHTML=`<footer><div class="in"><div class="fg">
<div><div class="fl"><span class="logo">${window.siteLogo}</span><div><b>College of Computer Studies</b><div style="font-size:12px;color:var(--mu)">De La Salle John Bosco College</div></div></div><p style="font-size:13px;max-width:290px;margin:0">Forming ethical, industry-ready computer scientists and IT professionals in Bislig City.</p></div>
<div><h4>Explore</h4><ul><li><a href="about.html">About CCS</a></li><li><a href="programs.html">Programs</a></li><li><a href="faculty.html">Faculty &amp; Staff</a></li><li><a href="news.html">News &amp; Events</a></li></ul></div>
<div><h4>Visit us</h4><ul><li style="color:#fff">De La Salle John Bosco College, Mangagoy, City of Bislig, 8311</li><li>(062) 991 2233</li><li>ccs@dlsjbc.edu.ph</li></ul></div></div></div>
<div class="cp"><div class="in"><span>© 2026 College of Computer Studies, DLSJBC. All rights reserved.</span><span>Privacy Policy · Terms of Use</span></div></div></footer>`;