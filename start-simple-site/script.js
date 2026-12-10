{
const m=document.querySelector('.menu'),n=document.getElementById('nav');
if(m&&n){m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
n.addEventListener('click',e=>{if(e.target.tagName==='A'){n.classList.remove('open');m.setAttribute('aria-expanded','false')}});}
const f=document.getElementById('f');
if(f){
const pick={'free-website':'Free website','start-business':'Help starting','book':'The Start Simple Guide','seo':'SEO','ai':'AI for my business'};
const pre=()=>{const k=location.hash.slice(1),t=pick[k];if(!t)return;const sel=f.querySelector('select');for(const o of sel.options){if(o.text.startsWith(t))sel.value=o.value}};
pre();addEventListener('hashchange',pre);
f.addEventListener('submit',e=>{e.preventDefault();document.getElementById('sent').textContent='Draft only: this form will be connected to your email when the site goes live.'});
}
}
