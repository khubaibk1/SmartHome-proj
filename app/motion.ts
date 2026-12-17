import { useEffect, type RefObject } from "react";

const limit=(n:number)=>Math.min(1,Math.max(0,n));
const smooth=(n:number)=>{const t=limit(n);return t*t*(3-2*t)};

export function useMotion(root:RefObject<HTMLDivElement|null>, onChange:(index:number)=>void) {
  useEffect(()=>{
    const stage=root.current!;
    const sections=Array.from(stage.querySelectorAll<HTMLElement>("[data-scene]"));
    const quiet=matchMedia("(prefers-reduced-motion: reduce)");
    let current=-1, frame=0, previous=0, position=0;
    const distance=()=>Math.max(1,(document.documentElement.scrollHeight-innerHeight)/(sections.length-1));
    function render(now:number){
      const target=Math.min(sections.length-1,Math.max(0,scrollY/distance()));
      const dt=Math.min(50,now-previous);
      previous=now;
      position+= (target-position)*(quiet.matches?1:1-Math.exp(-dt/86));
      if(Math.abs(target-position)<.0006) position=target;
      const active=Math.round(position);
      if(active!==current){
        current=active;
        onChange(active);
        sections.forEach((section,i)=>{
          section.inert=i!==active;
          section.setAttribute("aria-hidden",String(i!==active));
          const film=section.querySelector("video");
          if(!film)return;
          if(i===active&&!quiet.matches){
            if(film.ended) film.currentTime=0;
            void film.play().catch(()=>{});
          }else film.pause();
        });
      }
      sections.forEach((section,i)=>{
        const relative=i-position;
        const visible=Math.abs(relative)<1.001;
        section.style.visibility=visible?"visible":"hidden";
        if(!visible)return;
        const incoming=smooth(relative);
        const leaving=smooth(-relative);
        const gap=i>1?7:0;
        const scale=1-(i>1?.205:0)*Math.sin(Math.PI*limit(Math.abs(relative)));
        section.style.transform="translate3d(0,"+(incoming*(100+gap)-leaving*(i===0?18:100+gap))+"%,0) scale("+scale+")";
        section.style.setProperty("--exit",String(leaving));
        section.style.setProperty("--enter",String(1-incoming));
        section.style.setProperty("--drift",String(relative));
        if(i===1) {
          section.style.transform="translate3d(0,"+(-leaving*107)+"%,0)";
          section.style.clipPath="inset("+(incoming*100)+"% 0 0)";
          section.querySelectorAll<HTMLElement>(".tile").forEach((tile,j)=>{
            const t=smooth((1-relative-.08*j)/.83);
            tile.style.transform="translateY("+((1-t)*(125-j*20))+"%)";
            tile.style.setProperty("--reveal",String(smooth((t-.55)*2.4)));
          });
        }
      });
      frame=position===target?0:requestAnimationFrame(render);
    }
    function update(){
      if(frame)return;
      previous=performance.now()-16;
      frame=requestAnimationFrame(render);
    }
    position=scrollY/distance();
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
    };
  },[root,onChange]);
}
