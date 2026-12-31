"use client";
import { useState } from "react";
type Message = { from: "bot" | "visitor"; text: string };
const answers: Record<string,string> = {
  projects: "Our project themes are growing greener spaces, helping young people learn about nature, and connecting communities. Visit the Projects page to open each scrapbook chapter.",
  actions: "Try one small step: reuse a bag, learn your local recycling rules, notice native plants near you, or share an environmental idea with a teacher or community group. Choose what is safe and suitable where you live.",
  mission: "Plant a Change encourages people to learn about the environment, explore practical ideas and take thoughtful small actions together.",
  creator: "Plant a Change was created by Sharli Upadhyay. You can read the creator note on the About page.",
  contact: "You can write to the Plant a Change team at plantachange0@gmail.com using the Contact page."
};
const choices=[["Explore projects","projects"],["Find a small action","actions"],["Our mission","mission"],["Meet the creator","creator"],["Contact us","contact"]];
export default function PlantBot(){
 const [open,setOpen]=useState(false);
 const [messages,setMessages]=useState<Message[]>([{from:"bot",text:"Hello! I’m the Plant a Change guide. I can help you explore the website, projects and small environmental actions. What would you like to know?"}]);
 function ask(key:string,label:string){setMessages(old=>[...old,{from:"visitor",text:label},{from:"bot",text:answers[key]}]);}
 return <div className="plantbot-root">
  {open&&<section className="plantbot-panel" aria-label="Plant a Change website guide">
   <header className="plantbot-heading"><div><strong>Plant a Change Guide</strong><small>Website helper</small></div><button type="button" onClick={()=>setOpen(false)} aria-label="Close guide">×</button></header>
   <div className="plantbot-messages" aria-live="polite">{messages.map((m,i)=><p key={i} className={m.from==="bot"?"plantbot-message bot":"plantbot-message visitor"}>{m.text}</p>)}</div>
   <div className="plantbot-choices">{choices.map(([label,key])=><button key={key} type="button" onClick={()=>ask(key,label)}>{label}</button>)}</div>
   <p className="plantbot-disclaimer">This is a quick website guide with prepared answers, not a live AI assistant.</p>
  </section>}
  <button type="button" className="plantbot-launch" onClick={()=>setOpen(v=>!v)} aria-expanded={open}><span className="plantbot-mark" aria-hidden="true">P</span>{open?"Close guide":"Ask the Plant a Change guide"}</button>
 </div>;
}
