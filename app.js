'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.add('js');
const header = $('.header'), hero = $('.hero'), sequence = $('.sequence');
const carStage = $('.car-stage'), heroCopy = $('.hero-copy'), heroWord = $('.hero-word');
const sequenceImages = $$('.sequence-visual img'), scanLine = $('.scan-line');
const stories = $$('.story'), dots = $$('.sequence-dots span');
const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x));
let scheduled = false;
function renderScroll(){
 scheduled = false;
 const y=window.scrollY, h=window.innerHeight;
 header.classList.toggle('scrolled',y>30);
 const total=document.documentElement.scrollHeight-h;
 $('.progress').style.transform=`scaleX(${total>0?clamp(y/total):0})`;
 if(reduced)return;
 const hr=hero.getBoundingClientRect();
 const p=clamp(-hr.top/Math.max(1,hr.height-h));
 heroCopy.style.transform=`translateY(${-p*80}px)`;
 heroCopy.style.opacity=String(1-clamp((p-.25)/.65));
 carStage.style.transform=`translateY(${-p*25}px) scale(${1+p*.19})`;
 heroWord.style.transform=`translateY(${p*90}px)`;
 const sr=sequence.getBoundingClientRect();
 const q=clamp(-sr.top/Math.max(1,sr.height-h));
 const active=Math.min(2,Math.floor(q*3));
 stories.forEach((node,i)=>{node.classList.toggle('active',i===active);node.setAttribute('aria-hidden',String(i!==active));});
 dots.forEach((node,i)=>node.classList.toggle('active',i===active));
 sequenceImages.forEach((image,i)=>{
  image.classList.toggle('active',i===active);
  const local=clamp(q*3-i);
  image.style.transform=`scale(${1.03+local*.16}) translateY(${-local*2}%)`;
 });
 scanLine.style.top=`${20+q*60}%`;
}
function queueScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(renderScroll);}}
window.addEventListener('scroll',queueScroll,{passive:true});window.addEventListener('resize',queueScroll);
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target);}}),{threshold:.12});
 $$('.reveal').forEach(node=>reveal.observe(node));
}else $$('.reveal').forEach(node=>node.classList.add('visible'));
if(!reduced&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 $('.hero-sticky').addEventListener('pointermove',e=>{
  const x=e.clientX/window.innerWidth-.5,y=e.clientY/window.innerHeight-.5;
  $('.hero-light').style.setProperty('--mx',`${(x+.5)*100}%`);$('.hero-light').style.setProperty('--my',`${(y+.5)*100}%`);
  $('.hero-car').style.setProperty('--px',`${x*12}px`);$('.hero-car').style.setProperty('--py',`${y*7}px`);
 },{passive:true});
 $('.hero-sticky').addEventListener('pointerleave',()=>{$('.hero-car').style.setProperty('--px','0px');$('.hero-car').style.setProperty('--py','0px');});
}
let toastTimer;
function toast(message){clearTimeout(toastTimer);$('.toast').textContent=message;$('.toast').classList.add('visible');toastTimer=setTimeout(()=>$('.toast').classList.remove('visible'),3000);}
function shareUrl(){return location.origin+location.pathname;}
function openShareDialog(){const dialog=$('.share-dialog');$('#share-url').value=shareUrl();if(!dialog.open)dialog.showModal();$('#share-url').focus();$('#share-url').select();}
async function copyLink(){try{await navigator.clipboard.writeText(shareUrl());toast('Link copied. Share it with a friend.');return true;}catch{openShareDialog();toast('Select and copy the link.');return false;}}
$('.share').addEventListener('click',async()=>{
 if(navigator.share){try{await navigator.share({title:'Highstar · Automotive photography',text:'Cars, light, and moments that stay.',url:shareUrl()});return;}catch(e){if(e.name==='AbortError')return;}}
 await copyLink();
});
$('.copy-button').addEventListener('click',copyLink);
$('.dialog-copy').addEventListener('click',async()=>{if(await copyLink())$('.share-dialog').close();});
$('.share-dialog').addEventListener('click',e=>{if(e.target===$('.share-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
const albums={
 garage:{title:'Blue after dark',images:[['garage-front','A blue Avant in a dark garage'],['hero','The rear of a blue Avant in the garage']]},
 rain:{title:'After the rain',images:[['rain-road','A wagon by the road after rain'],['rain-rear','A wagon beneath an overcast sky'],['detail','Raindrops and taillights'],['rain-detail','Windows, raindrops, and bodywork details']]},
 sky:{title:'Under one sky',images:[['sky-cars','Cars beneath a passing aircraft'],['feeling','A blue Avant beneath the sky'],['sky-pair','Two wagons and an aircraft'],['sky-aircraft','A passenger aircraft against a blue sky']]},
 studio:{title:'The white room',images:[['form','A blue Avant in the white studio'],['studio-rear','The rear silhouette of a wagon'],['studio-wheel','A wheel and yellow brake caliper'],['studio-white','A white Avant in the studio'],['studio-black','A black Avant in the studio']]}
};
const gallery=$('.gallery-dialog');let currentAlbum=null,currentFrame=0;
function renderGallery(){
 const album=albums[currentAlbum],entry=album.images[currentFrame],slug=entry[0];
 $('#gallery-title').textContent=album.title;
 const img=$('.gallery-media img');img.alt=entry[1];
 img.src=`${slug}-${slug==='hero'?2400:1800}.webp`;
 $('.gallery-position').textContent=`${currentFrame+1} / ${album.images.length}`;
 $('.gallery-prev').disabled=currentFrame===0;
 $('.gallery-next').disabled=currentFrame===album.images.length-1;
}
function closeGallery(){gallery.close();document.body.classList.remove('gallery-open');}
$$('.project').forEach(button=>button.addEventListener('click',()=>{
 currentAlbum=button.dataset.album;currentFrame=0;renderGallery();gallery.showModal();document.body.classList.add('gallery-open');
}));
$('.gallery-close').addEventListener('click',closeGallery);
gallery.addEventListener('close',()=>document.body.classList.remove('gallery-open'));
$('.gallery-prev').addEventListener('click',()=>{if(currentFrame>0){currentFrame--;renderGallery();}});
$('.gallery-next').addEventListener('click',()=>{if(currentFrame<albums[currentAlbum].images.length-1){currentFrame++;renderGallery();}});
gallery.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'&&currentFrame>0){e.preventDefault();currentFrame--;renderGallery();}
 if(e.key==='ArrowRight'&&currentFrame<albums[currentAlbum].images.length-1){e.preventDefault();currentFrame++;renderGallery();}
});
$('#year').textContent=String(new Date().getFullYear());
if(reduced){stories.forEach(node=>{node.classList.add('active');node.removeAttribute('aria-hidden');});}
renderScroll();
