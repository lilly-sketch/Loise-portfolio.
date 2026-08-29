const menuBtn=document.getElementById('menuBtn'),navLinks=document.getElementById('navLinks'),themeBtn=document.getElementById('themeBtn');
menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
const saved=localStorage.getItem('theme'); if(saved==='dark'){document.body.classList.add('dark');themeBtn.textContent='☀'}
themeBtn.addEventListener('click',()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');localStorage.setItem('theme',dark?'dark':'light');themeBtn.textContent=dark?'☀':'☾'});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('name').value,em=document.getElementById('email').value,m=document.getElementById('message').value;const subject=encodeURIComponent('Portfolio enquiry from '+n);const body=encodeURIComponent(m+'\n\nReply to: '+em);window.location.href=`mailto:loise0565@gmail.com?subject=${subject}&body=${body}`;document.getElementById('formMsg').textContent='Opening your email application...'});
