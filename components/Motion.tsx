'use client';
import {useEffect} from 'react';
export default function Motion({paused,layoutKey}:{paused:boolean;layoutKey?:string}){
 useEffect(()=>{if(paused)return;let disposed=false;let cleanup=()=>{};
 async function init(){const [{gsap},{ScrollTrigger},{default:Lenis}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger'),import('lenis')]);if(disposed)return;gsap.registerPlugin(ScrollTrigger);
 const lenis=new Lenis({duration:1.12,smoothWheel:true,anchors:{offset:-90},prevent:node=>!!node.closest('[data-lenis-prevent]')});const update=(t:number)=>lenis.raf(t*1000);gsap.ticker.add(update);lenis.on('scroll',ScrollTrigger.update);
 const media=gsap.matchMedia();
 const ctx=gsap.context(()=>{
 if(scrollY<100){gsap.from('.site-nav',{y:-12,opacity:0,duration:.8,delay:.1,ease:'power3.out',clearProps:'all'});}
 gsap.utils.toArray<HTMLElement>('.section-bar').forEach(el=>gsap.from(el,{y:15,opacity:0,duration:.65,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true},clearProps:'all'}));
 gsap.utils.toArray<HTMLElement>('.large-copy,.timeline-row,.review-grid blockquote,.pr,.stats>div').forEach(el=>gsap.from(el,{y:35,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true},clearProps:'all'}));
 gsap.to('.scroll-progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
 });
 const refresh=()=>{if(!disposed)ScrollTrigger.refresh()};document.fonts?.ready.then(refresh);window.addEventListener('load',refresh);ScrollTrigger.refresh();
 const modalObserver=new MutationObserver(()=>{document.querySelector('.modal-backdrop')?lenis.stop():lenis.start()});modalObserver.observe(document.body,{childList:true});
 cleanup=()=>{window.removeEventListener('load',refresh);modalObserver.disconnect();media.revert();ctx.revert();gsap.ticker.remove(update);lenis.destroy()};
 }init().catch(()=>{});return()=>{disposed=true;cleanup()};
 },[paused]);
 useEffect(()=>{if(paused)return;let disposed=false;let cleanup=()=>{};
 async function init(){const [{gsap},{ScrollTrigger}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger')]);if(disposed)return;gsap.registerPlugin(ScrollTrigger);
 const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>('.project-row').forEach((el,i)=>{gsap.from(el.querySelector('.project-info'),{y:30,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},clearProps:'all'});gsap.from(el.querySelector('.project-image'),{clipPath:'inset(8% 0% 8% 0%)',opacity:.5,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true},clearProps:'clipPath,opacity'});gsap.fromTo(el.querySelector('.project-photo'),{yPercent:-5,scale:1.14},{yPercent:5,scale:1.14,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}})})});ScrollTrigger.refresh();cleanup=()=>{ctx.revert();ScrollTrigger.refresh()};
 }init().catch(()=>{});return()=>{disposed=true;cleanup()};
 },[paused,layoutKey]);
 return null;
}
