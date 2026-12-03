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
const albums={"studio": {"title": "Studio sessions", "images": [["album-studio-001", "Studio sessions \u2014 photograph 1", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-001-original.webp"], ["album-studio-002", "Studio sessions \u2014 photograph 2", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-002-original.webp"], ["album-studio-003", "Studio sessions \u2014 photograph 3", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-003-original.webp"], ["album-studio-004", "Studio sessions \u2014 photograph 4", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-004-original.webp"], ["album-studio-005", "Studio sessions \u2014 photograph 5", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-005-original.webp"], ["album-studio-006", "Studio sessions \u2014 photograph 6", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-006-original.webp"], ["album-studio-007", "Studio sessions \u2014 photograph 7", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-007-original.webp"], ["album-studio-008", "Studio sessions \u2014 photograph 8", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-008-original.webp"], ["album-studio-009", "Studio sessions \u2014 photograph 9", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-009-original.webp"], ["album-studio-010", "Studio sessions \u2014 photograph 10", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-010-original.webp"], ["album-studio-011", "Studio sessions \u2014 photograph 11", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-011-original.webp"], ["album-studio-012", "Studio sessions \u2014 photograph 12", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-012-original.webp"], ["album-studio-013", "Studio sessions \u2014 photograph 13", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-013-original.webp"], ["album-studio-014", "Studio sessions \u2014 photograph 14", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-014-original.webp"], ["album-studio-015", "Studio sessions \u2014 photograph 15", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-015-original.webp"], ["album-studio-016", "Studio sessions \u2014 photograph 16", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-016-original.webp"], ["album-studio-017", "Studio sessions \u2014 photograph 17", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-017-original.webp"], ["album-studio-018", "Studio sessions \u2014 photograph 18", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-018-original.webp"], ["album-studio-019", "Studio sessions \u2014 photograph 19", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-019-original.jpg"], ["album-studio-020", "Studio sessions \u2014 photograph 20", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-020-original.webp"], ["album-studio-021", "Studio sessions \u2014 photograph 21", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-021-original.webp"], ["album-studio-022", "Studio sessions \u2014 photograph 22", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-022-original.jpg"], ["album-studio-023", "Studio sessions \u2014 photograph 23", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-023-original.jpg"], ["album-studio-024", "Studio sessions \u2014 photograph 24", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-024-original.webp"], ["album-studio-025", "Studio sessions \u2014 photograph 25", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-025-original.jpg"], ["album-studio-026", "Studio sessions \u2014 photograph 26", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-026-original.webp"], ["album-studio-027", "Studio sessions \u2014 photograph 27", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-027-original.webp"], ["album-studio-028", "Studio sessions \u2014 photograph 28", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-028-original.jpg"], ["album-studio-029", "Studio sessions \u2014 photograph 29", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-029-original.webp"], ["album-studio-030", "Studio sessions \u2014 photograph 30", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-030-original.jpg"], ["album-studio-031", "Studio sessions \u2014 photograph 31", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-031-original.webp"], ["album-studio-032", "Studio sessions \u2014 photograph 32", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-032-original.webp"], ["album-studio-033", "Studio sessions \u2014 photograph 33", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-033-original.webp"], ["album-studio-034", "Studio sessions \u2014 photograph 34", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-034-original.webp"], ["album-studio-035", "Studio sessions \u2014 photograph 35", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-035-original.webp"], ["album-studio-036", "Studio sessions \u2014 photograph 36", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-036-original.jpg"], ["album-studio-037", "Studio sessions \u2014 photograph 37", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-037-original.jpg"], ["album-studio-038", "Studio sessions \u2014 photograph 38", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-038-original.jpg"], ["album-studio-039", "Studio sessions \u2014 photograph 39", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-039-original.webp"], ["album-studio-040", "Studio sessions \u2014 photograph 40", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-040-original.webp"], ["album-studio-041", "Studio sessions \u2014 photograph 41", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-041-original.webp"], ["album-studio-042", "Studio sessions \u2014 photograph 42", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-042-original.webp"], ["album-studio-043", "Studio sessions \u2014 photograph 43", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-studio-043-original.jpg"]]}, "sunset": {"title": "Sunset drive", "images": [["album-sunset-001", "Sunset drive \u2014 photograph 1", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-001-original.jpg"], ["album-sunset-002", "Sunset drive \u2014 photograph 2", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-002-original.jpg"], ["album-sunset-003", "Sunset drive \u2014 photograph 3", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-003-original.jpg"], ["album-sunset-004", "Sunset drive \u2014 photograph 4", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-004-original.jpg"], ["album-sunset-005", "Sunset drive \u2014 photograph 5", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-005-original.jpg"], ["album-sunset-006", "Sunset drive \u2014 photograph 6", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-006-original.jpg"], ["album-sunset-007", "Sunset drive \u2014 photograph 7", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-007-original.jpg"], ["album-sunset-008", "Sunset drive \u2014 photograph 8", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-008-original.webp"], ["album-sunset-009", "Sunset drive \u2014 photograph 9", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-009-original.jpg"], ["album-sunset-010", "Sunset drive \u2014 photograph 10", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-010-original.webp"], ["album-sunset-011", "Sunset drive \u2014 photograph 11", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-011-original.webp"], ["album-sunset-012", "Sunset drive \u2014 photograph 12", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-012-original.webp"], ["album-sunset-013", "Sunset drive \u2014 photograph 13", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-013-original.webp"], ["album-sunset-014", "Sunset drive \u2014 photograph 14", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-014-original.webp"], ["album-sunset-015", "Sunset drive \u2014 photograph 15", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-sunset-015-original.webp"]]}, "xidian": {"title": "Xidian memories", "images": [["album-xidian-001", "Xidian memories \u2014 photograph 1", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-001-original.jpg"], ["album-xidian-002", "Xidian memories \u2014 photograph 2", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-002-original.jpg"], ["album-xidian-003", "Xidian memories \u2014 photograph 3", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-003-original.jpg"], ["album-xidian-004", "Xidian memories \u2014 photograph 4", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-004-original.jpg"], ["album-xidian-005", "Xidian memories \u2014 photograph 5", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-005-original.jpg"], ["album-xidian-006", "Xidian memories \u2014 photograph 6", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-006-original.jpg"], ["album-xidian-007", "Xidian memories \u2014 photograph 7", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-007-original.jpg"], ["album-xidian-008", "Xidian memories \u2014 photograph 8", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-008-original.jpg"], ["album-xidian-009", "Xidian memories \u2014 photograph 9", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-009-original.jpg"], ["album-xidian-010", "Xidian memories \u2014 photograph 10", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-010-original.jpg"], ["album-xidian-011", "Xidian memories \u2014 photograph 11", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-011-original.jpg"], ["album-xidian-012", "Xidian memories \u2014 photograph 12", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-012-original.jpg"], ["album-xidian-013", "Xidian memories \u2014 photograph 13", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-013-original.jpg"], ["album-xidian-014", "Xidian memories \u2014 photograph 14", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-014-original.jpg"], ["album-xidian-015", "Xidian memories \u2014 photograph 15", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-015-original.jpg"], ["album-xidian-016", "Xidian memories \u2014 photograph 16", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-016-original.jpg"], ["album-xidian-017", "Xidian memories \u2014 photograph 17", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-xidian-017-original.jpg"]]}, "airport": {"title": "Shunyi airport", "images": [["album-airport-001", "Shunyi airport \u2014 photograph 1", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-airport-001-original.jpg"], ["album-airport-002", "Shunyi airport \u2014 photograph 2", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-airport-002-original.jpg"], ["album-airport-003", "Shunyi airport \u2014 photograph 3", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-airport-003-original.jpg"], ["album-airport-004", "Shunyi airport \u2014 photograph 4", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-airport-004-original.jpg"], ["album-airport-005", "Shunyi airport \u2014 photograph 5", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-airport-005-original.webp"], ["album-airport-006", "Shunyi airport \u2014 photograph 6", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-airport-006-original.jpg"], ["album-airport-007", "Shunyi airport \u2014 photograph 7", "https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/album-airport-007-original.webp"]]}};
const gallery=$('.gallery-dialog');let currentAlbum=null,currentFrame=0;
function renderGallery(){
 const album=albums[currentAlbum],entry=album.images[currentFrame],slug=entry[0];
 $('#gallery-title').textContent=album.title;
 const img=$('.gallery-media img');img.alt=entry[1];
 gallery.setAttribute('aria-busy','true');
 $('.gallery-load-status').textContent='Loading full-resolution photograph…';
 const fullUrl=entry[2];
 $('.gallery-original').href=fullUrl;
 img.onload=()=>{gallery.setAttribute('aria-busy','false');$('.gallery-load-status').textContent='';};
 img.onerror=()=>{gallery.setAttribute('aria-busy','false');$('.gallery-load-status').textContent='Unable to load this photograph. Try View full resolution.';};
 img.src=fullUrl;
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
 if(e.key==='Home'){e.preventDefault();currentFrame=0;renderGallery();}
 if(e.key==='End'){e.preventDefault();currentFrame=albums[currentAlbum].images.length-1;renderGallery();}
 if(e.key==='ArrowLeft'&&currentFrame>0){e.preventDefault();currentFrame--;renderGallery();}
 if(e.key==='ArrowRight'&&currentFrame<albums[currentAlbum].images.length-1){e.preventDefault();currentFrame++;renderGallery();}
});
$('#year').textContent=String(new Date().getFullYear());
if(reduced){stories.forEach(node=>{node.classList.add('active');node.removeAttribute('aria-hidden');});}
renderScroll();

const films=[{"file": "highstar-film-01.mp4", "source": "156_raw.MP4", "poster": "film-01-poster.webp", "duration": 28.1, "title": "In good company"}, {"file": "highstar-film-09.mp4", "source": "\u5965\u8feaA6_Avant\u8fc8\u68ee\u84dd-\u90ca\u91ce\u9ad8\u901f\u5de6\u524d\u8ddf\u62cd_8s_ 2.MP4", "poster": "film-09-poster.webp", "duration": 8.0, "title": "Blue in motion"}, {"file": "highstar-film-02.mp4", "source": "232_raw.MP4", "poster": "film-02-poster.webp", "duration": 52.3, "title": "Small scale, big passion"}, {"file": "highstar-film-03.mp4", "source": "813294320.503082_25951791601533.MP4", "poster": "film-03-poster.webp", "duration": 7.2, "title": "Along the green"}, {"file": "highstar-film-04.mp4", "source": "813294341.822011_26171791601548.MP4", "poster": "film-04-poster.webp", "duration": 11.5, "title": "Through the trees"}, {"file": "highstar-film-05.mp4", "source": "813294361.072393_26341791601565.MP4", "poster": "film-05-poster.webp", "duration": 14.4, "title": "Follow the line"}, {"file": "highstar-film-06.mp4", "source": "9725_raw.MP4", "poster": "film-06-poster.webp", "duration": 20.8, "title": "Orange on the road"}, {"file": "highstar-film-07.mov", "source": "copy_F30B5B33-0308-4DC5-B04B-FFA62A9E1866.MOV", "poster": "film-07-poster.webp", "duration": 20.4, "title": "Studio in motion"}, {"file": "highstar-film-08.mp4", "source": "\u5927\u98de\u673a 2.MP4", "poster": "film-08-poster.webp", "duration": 13.7, "title": "Under the flight path"}];

const filmSection=$('.films-scroll'),filmPlayers=$$('.film-player'),filmStart=$('.film-start'),filmStatus=$('.film-status');
let filmIndex=-1,frontPlayer=0,filmInView=false,filmRaf=0,filmToken=0,filmPaused=false;
async function playCurrent(){const v=filmPlayers[frontPlayer];if(!v.src)return;try{await v.play();filmStart.hidden=true;}catch(e){if(e.name!=='AbortError'&&filmInView)filmStart.hidden=false;}}
function chooseFilm(index){
 const direction=index>=filmIndex?1:-1;filmIndex=index;filmPaused=false;const token=++filmToken,f=films[index],old=filmPlayers[frontPlayer];
 const next=filmPlayers[filmIndex===0&&!old.src?frontPlayer:1-frontPlayer];
 next.pause();next.style.transition='none';next.style.opacity='0';next.style.transform=`translateX(${direction*6}%)`;next.muted=old.muted;next.poster=f.poster;next.setAttribute('aria-label',f.title);
 $('.film-title').textContent=f.title;$('.film-position').textContent=`${index+1} / ${films.length}`;filmStatus.textContent='Loading film…';filmStart.hidden=true;
 next.onloadeddata=()=>{if(token!==filmToken)return;next.style.transition='none';next.style.opacity='0';next.style.transform=next===old?'translateX(0)':`translateX(${direction*6}%)`;void next.offsetWidth;next.style.transition='';old.style.transform=`translateX(${-direction*6}%)`;old.style.opacity='0';old.classList.remove('active');old.setAttribute('aria-hidden','true');next.classList.add('active');next.style.opacity='1';next.style.transform='translateX(0)';next.setAttribute('aria-hidden','false');frontPlayer=filmPlayers.indexOf(next);if(next!==old)old.pause();filmStatus.textContent='';if(filmInView&&!document.hidden&&!reduced)playCurrent();else if(reduced)filmStart.hidden=false;};
 next.onerror=()=>{if(token===filmToken){filmStatus.textContent='Unable to load this film. Scroll to the next one.';filmStart.hidden=false;}};
 next.src='https://highstar-photos-1548320259.cos.ap-guangzhou.myqcloud.com/'+f.file;next.load();
}
function updateFilms(){filmRaf=0;const r=filmSection.getBoundingClientRect(),h=window.innerHeight;filmInView=r.top<h*.6&&r.bottom>h*.4;
 const distance=Math.max(1,r.height-h),progress=clamp(-r.top/distance),index=Math.min(films.length-1,Math.floor(progress*films.length));
 $('.film-scroll-progress span').style.transform=`scaleX(${progress})`;
 if(!filmInView||document.hidden){filmPlayers.forEach(v=>v.pause());return;}
 if(index!==filmIndex)chooseFilm(index);else if(!filmPaused&&!reduced&&filmPlayers[frontPlayer].paused)playCurrent();
}
function queueFilms(){if(!filmRaf)filmRaf=requestAnimationFrame(updateFilms);}
filmPlayers.forEach(v=>{v.addEventListener('pause',()=>{if(v===filmPlayers[frontPlayer]&&filmInView&&!document.hidden&&v.classList.contains('active')&&v.readyState>=2)filmPaused=true;});v.addEventListener('play',()=>{filmPaused=false;filmStart.hidden=true;});});
filmStart.addEventListener('click',()=>{filmPaused=false;playCurrent();});
window.addEventListener('scroll',queueFilms,{passive:true});window.addEventListener('resize',queueFilms);
document.addEventListener('visibilitychange',()=>{if(document.hidden)filmPlayers.forEach(v=>v.pause());else queueFilms();});
queueFilms();
