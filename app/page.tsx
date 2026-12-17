"use client";

import { useEffect, useRef, useState } from "react";
import { background, cards, cases, systems, type Detail } from "./content";
import { useMotion } from "./motion";

const chapters=["home","systems",...systems.slice(0,5).map(s=>s.id),"cases","popular","electrical"];
type Panel = Detail | "about" | "contact" | "showroom" | "menu" | "systems";

function Arrow({plus=false}:{plus?:boolean}){
  return <span className="arrow" aria-hidden="true">{plus?"＋":"›"}</span>;
}

export default function Home(){
  const stage=useRef<HTMLDivElement>(null);
  const modal=useRef<HTMLDialogElement>(null);
  const [active,setActive]=useState(0);
  const [panel,setPanel]=useState<Panel|null>(null);
  const [intro,setIntro]=useState(true);
  const [language,setLanguage]=useState(false);
  const [russian,setRussian]=useState(false);
  useMotion(stage,setActive);

  function close(){
    modal.current?.close();
    setPanel(null);
  }
  function show(value:Panel){
    setLanguage(false);
    setPanel(value);
    modal.current?.showModal();
  }
  function go(n:number){
    close();
    setLanguage(false);
    setIntro(false);
    document.getElementById(chapters[Math.max(0,Math.min(n,chapters.length-1))])?.scrollIntoView({
      behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"
    });
  }

  useEffect(()=>{
    const skip=()=>setIntro(false);
    const timer=window.setTimeout(skip,3800);
    if(scrollY>0 || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches)skip();
    window.addEventListener("scroll",skip,{once:true});
    return ()=>{clearTimeout(timer);window.removeEventListener("scroll",skip)};
  },[]);
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.key==="Escape"){setLanguage(false);setIntro(false)}
      if(modal.current?.open || e.metaKey || e.ctrlKey || e.altKey)return;
      if(["ArrowDown","ArrowRight","PageDown","ArrowUp","ArrowLeft","PageUp"].includes(e.key)){
        e.preventDefault();
        go(active+(/Down|Right/.test(e.key)?1:-1));
      }
    }
    window.addEventListener("keydown",key);
    return ()=>window.removeEventListener("keydown",key);
  },[active]);

  function caseCard(index:number){
    const item=cases[index];
    return <button key={item.id} className={"case-card "+item.id} onClick={()=>show(item)}>
      <span className="photo" style={background(item.id)}/>
      <span className="case-label">{index===0||index===4?<small>New control panels</small>:null}
        <strong>{item.name}</strong><span className="tag">{item.tag}</span>
      </span>
      <span className="more">{index<3?"more":""}<Arrow/></span>
    </button>;
  }
  const nav=<>
    <button onClick={()=>go(1)} aria-current={active<=1?"page":undefined}>{russian?"Системы":"Systems"}</button>
    <button onClick={()=>go(2)} aria-current={active>1&&active<7?"page":undefined}>{russian?"Услуги":"Services"}</button>
    <button onClick={()=>go(7)} aria-current={active>=7?"page":undefined}>{russian?"Проекты":"Cases"}</button>
  </>;
  const links=<>
    <button onClick={()=>show("about")}>{russian?"О нас":"About us"}</button>
    <button onClick={()=>show("contact")}>{russian?"Контакты":"Contacts"}</button>
    <button onClick={()=>show("showroom")}>{russian?"Шоурум":"Show room"}</button>
  </>;
  return <>
    <div aria-hidden="true">{chapters.map(id=><div className="stop" id={id} key={id}/>)}</div>
    <div ref={stage} className="stage fixed inset-0 isolate overflow-hidden" data-active={active}>
      <header className="flex items-center">
        <button className="logo flex items-center" onClick={()=>go(0)} aria-label="Techinhouse home">
          <i/> <span>SMART HOUSE<br/>SYSTEMS</span>
        </button>
        <nav className="primary flex">{nav}</nav>
        <nav className="secondary flex">{links}</nav>
        <button className="globe" aria-label="Navigation language" aria-expanded={language} onClick={()=>setLanguage(!language)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/></svg>⌄
        </button>
        {language&&<div className="languages">{["English","Русский"].map((label,i)=><button key={label} onClick={()=>{setRussian(!!i);setLanguage(false)}}>{label}</button>)}</div>}
        <button className="mobile-menu" onClick={()=>show("menu")}>Menu ☰</button>
      </header>
      <main>
        <section data-scene="" className="room">
          <div className="photo" style={background("room")}/>
          <div className="hero-copy"><h1 aria-label="Techinhouse">{Array.from("Techinhouse",(letter,i)=>
            <span key={i} aria-hidden="true" style={{transform:"translateY(calc(var(--exit) * "+(i%2?65:-65)+"%))"}}>{letter}</span>)}</h1><span className="eyebrow">WE INNOVATE</span></div>
        </section>
        <section data-scene="" className="systems">
          <div className="giant">Smart house</div>
          <div className="eyebrow">WE INNOVATE</div>
          {cards.map(({id,detail,tag},i)=><button key={id} className={"tile tile-"+i} onClick={()=>show(systems[detail])}>
            <span className="photo" style={background(id)}/>
            <span className="tile-label"><span className="tag">{tag}</span>
            <strong>{i===2?"Security\n& CCTV":systems[detail].name}</strong><Arrow/></span>
          </button>)}
          <div className="system-title"><small>New control panels</small>
            <h2>Smart systems<br/>in your house</h2>
            <button className="pill blue" onClick={()=>go(2)}>View solutions <Arrow/></button>
          </div>
        </section>
        {systems.slice(0,5).map((item,i)=><section data-scene="" className={"service "+item.id} key={item.id}>
          {item.video?<video className="photo" src={"/media/"+item.id+".mp4"} poster={"/media/"+item.id+".webp"} muted playsInline preload="metadata"/>:
            <div className="photo" style={background(item.id)}/>}
          <div className="service-intro"><p>{item.intro}</p>
            {i!==2&&i!==4&&<button className="scroll" onClick={()=>go(i+3)}><Arrow/> Scroll</button>}
          </div>
          <div className="service-name">
            <h2><button onClick={()=>show(item)}>{item.name}</button></h2>
            {i===4&&<p>Innovation security<br/>systems</p>}
            {i!==1&&i!==3&&<button className="detail" onClick={()=>show(item)}><Arrow plus/> Details</button>}
          </div>
        </section>)}
        <section data-scene="" className="cases">
          <h2>Smart systems<br/>in your house</h2>
          <div className="case-row">{[0,1,2].map(caseCard)}</div>
          <button onClick={()=>go(8)} className="popular-link">popular ↓</button>
        </section>
        <section data-scene="" className="popular" style={background("amber")}>
          <button className="menu-pill" onClick={()=>show("menu")}>Menu</button>
          <span className="eyebrow">WE INNOVATE</span><h2>popular</h2>
          {caseCard(3)}{caseCard(4)}
        </section>
        <section data-scene="" className="electrical">
          <div className="photo" style={background("evening")}/>
          <span className="eyebrow">WE INNOVATE</span><h2>electro supply</h2>
          {["electric","supply"].map((id,i)=><button key={id} className={"electric-card "+id} onClick={()=>show({...systems[6],id})}>
            <span className="photo" style={background(id)}/>
            <span className="case-label"><strong>Electrical<br/>automation<br/>panel</strong>
            <span className="detail"><Arrow/> more</span></span>
          </button>)}
        </section>
      </main>
      <footer>
        <button className="pill visit" onClick={()=>show("showroom")}>{russian?"Посетить шоурум":"Visit show room"}<span>› ❯</span></button>
        <button className="request" onClick={()=>active<3?show("showroom"):show("contact")}>{active<3?"Visit show room":"Send request"}<Arrow/></button>
      </footer>
      {intro&&<button className="intro absolute inset-0" aria-label="Skip introduction" onClick={()=>setIntro(false)}>
        <video autoPlay muted playsInline src="/media/intro.mp4" onEnded={()=>setIntro(false)} onError={()=>setIntro(false)}/>
      </button>}
    </div>
    <dialog ref={modal} onClose={()=>setPanel(null)} onClick={e=>{if(e.target===modal.current)close()}}>
      <article>
        <button className="close" onClick={close} aria-label="Close">×</button>
        {panel==="menu"?<nav className="menu">{nav}{links}<button onClick={()=>go(8)}>Popular</button><button onClick={()=>go(9)}>Electro supply</button></nav>:
        panel==="showroom"||panel==="systems"?<>
          <video key={panel} autoPlay playsInline muted controls loop src={"/media/"+panel+".mp4"}/>
          <button className="dialog-link" onClick={()=>show(panel==="showroom"?"systems":"showroom")}>{panel==="showroom"?"Smart systems":"Show room"} ↗</button>
        </>:panel==="contact"||panel==="about"?<div className="body-copy">
          <small>SMART HOUSE SYSTEMS</small>
          <h2>{panel==="contact"?"Contacts":"Techinhouse"}</h2>
          {panel==="about"?<>
            <p>Techinhouse brings lighting, heating, entertainment and security together. Explore how each system works in a connected home.</p>
            <button className="dialog-link" onClick={()=>go(1)}>Explore systems →</button>
          </>:<>
            <p>Online requests are currently unavailable. Visit the virtual showroom to explore the systems in action.</p>
            <button className="dialog-link" onClick={()=>show("showroom")}>Visit show room →</button>
          </>}
        </div>:panel&&<>
          <div className="panel-photo" style={background(panel.id)}/>
          <div className="body-copy"><h2>{panel.name}</h2><p>{panel.copy}</p><button className="dialog-link" onClick={()=>show("contact")}>Send request ↗</button></div>
        </>}
      </article>
    </dialog>
  </>;
}
