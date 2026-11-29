'use client';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from './LanguageProvider';
import styles from './PendulumHero.module.css';

const prompts = [
  {text:'Need a website?', link:'#work'},
  {text:'Building an AI app?', link:'#work'},
  {text:'Need automation?', link:'#services'},
  {text:'Looking for a developer?', link:'#contact'},
];
export default function PendulumHero({paused}:{paused:boolean}) {
  const {t}=useLanguage();
  const root=useRef<HTMLElement>(null), tile=useRef<HTMLButtonElement>(null), cord=useRef<SVGLineElement>(null), wipe=useRef<HTMLDivElement>(null);
  const [index,setIndex]=useState(0);
  useEffect(()=>{
    const el=root.current, handle=tile.current, line=cord.current, mask=wipe.current;
    if(!el||!handle||!line||!mask)return;
    let w=1,h=1,pivot=0,length=0, amplitude=.7,angle=-.65, velocity=0, frame=0,last=0,drag=false,prev=0,prevTime=0,armed=true,cycle=0;
    setIndex(0);
    const draw=()=>{
      const x=w/2+length*Math.sin(angle),y=pivot+length*Math.cos(angle);
      const slope=Math.tan(angle),top=w/2-pivot*slope,bottom=w/2+(h-pivot)*slope;
      line.setAttribute('x1',String(w/2));line.setAttribute('y1',String(pivot));line.setAttribute('x2',String(x));line.setAttribute('y2',String(y));
      handle.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-12%) rotate(${-angle*180/Math.PI}deg)`;
      mask.style.clipPath=paused?'polygon(0 0,0 0,0 100%,0 100%)':`polygon(0 0, ${top}px 0, ${bottom}px 100%, 0 100%)`;
    };
    const resize=()=>{w=el.clientWidth;h=el.clientHeight;pivot=-Math.max(w*.65,h*.45);length=h*.76-pivot;amplitude=Math.atan((w*.61)/(-pivot+h*.33));angle=paused?0:Math.max(-amplitude,Math.min(amplitude,angle));draw();};
    const observer=new ResizeObserver(resize);observer.observe(el);resize();
    const loop=(now:number)=>{const dt=last?Math.min((now-last)/1000,.032):0;last=now;
      if(!drag&&!paused){const omega=1.55;const energy=Math.sqrt(angle*angle+(velocity/omega)**2);const drive=Math.max(-.6,Math.min(.6,(amplitude-energy)*2.2));velocity+=(-omega*omega*angle+drive*velocity)*dt;angle+=velocity*dt;if(angle>amplitude*.96&&armed){cycle=(cycle+1)%prompts.length;setIndex(cycle);armed=false;}if(angle<0)armed=true;}
      draw();frame=requestAnimationFrame(loop);
    };
    const move=(e:PointerEvent)=>{if(!drag)return;const r=el.getBoundingClientRect();const a=Math.atan2(e.clientX-r.left-w/2,e.clientY-r.top-pivot);const next=Math.max(-amplitude*1.12,Math.min(amplitude*1.12,a));const dt=Math.max(.016,(e.timeStamp-prevTime)/1000);velocity=Math.max(-2,Math.min(2,(next-prev)/dt));angle=next;prev=next;prevTime=e.timeStamp;draw();};
    const down=(e:PointerEvent)=>{if(paused||e.button!==0)return;drag=true;prev=angle;prevTime=e.timeStamp;velocity=0;handle.setPointerCapture(e.pointerId);};
    const up=()=>{drag=false;};
    const key=(e:KeyboardEvent)=>{if(paused)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();velocity=e.key==='ArrowLeft'?-1.1:1.1;}};
    handle.addEventListener('pointerdown',down);handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',up);handle.addEventListener('pointercancel',up);handle.addEventListener('lostpointercapture',up);handle.addEventListener('keydown',key);
    if(!paused)frame=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();handle.removeEventListener('pointerdown',down);handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',up);handle.removeEventListener('pointercancel',up);handle.removeEventListener('lostpointercapture',up);handle.removeEventListener('keydown',key);};
  },[paused]);
  return <section ref={root} className={styles.hero} aria-label={t('Portfolio introduction')}>
    <div className={styles.eyebrow}><span>SHWE WIN AUNG</span><span>{t('AVAILABLE WORLDWIDE')}</span></div>
    <div className={styles.headline}><h1><a href={prompts[index].link}>{t(prompts[index].text)}</a></h1></div>
    <div ref={wipe} className={styles.wipe} aria-hidden="true"><div className={styles.headline}><div className={styles.answer}>{t('I can build it.')}</div></div></div>
    <svg className={styles.cord} aria-hidden="true"><line ref={cord} x1="50%" y1="0" x2="50%" y2="75%" stroke="currentColor" strokeWidth="2"/></svg>
    <button ref={tile} type="button" className={styles.tile} disabled={paused} aria-label={t('Swing the SWA tile with left and right arrow keys or drag it')}><span>SWA<span className={styles.dot}>.</span></span><small>{t('ENGINEERING')}</small></button>
    <div className={styles.footer}><div><strong>FULL-STACK · GENAI · FDE</strong><p>{t('I build fast, thoughtful digital products.')}</p></div><a href="#work">{t('Explore my work')} ↘</a></div>
    {!paused&&<span className={styles.hint}>{t('DRAG & RELEASE')}</span>}
  </section>;
}
