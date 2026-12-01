import Link from "next/link";
import { ArrowRight, ArrowUpRight, BrainCircuit, Check, CirclePlay, Layers3, Sparkles, Workflow, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LeadForm } from "@/components/lead-form";
import { MobileMenu } from "@/components/mobile-menu";

const features = [
  { icon: Layers3, title: "One clear workspace", text: "Bring projects, tasks, and team priorities together without the clutter." },
  { icon: BrainCircuit, title: "AI that moves work forward", text: "Turn rough ideas into useful plans, summaries, and first drafts." },
  { icon: Workflow, title: "A workflow that fits", text: "Shape your process around the way your team actually works." }
];

export default function Home() {
  return <main>
    <header className="container site-header" style={{height:82,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <Link href="/" style={{display:"flex",alignItems:"center",gap:10,fontWeight:800,fontSize:21}}><span style={{background:"linear-gradient(135deg,#7867f5,#b28bff)",color:"white",width:36,height:36,borderRadius:12,display:"grid",placeItems:"center"}}><Sparkles size={19}/></span>Nexora<span className="gradient-text">AI</span></Link>
      <nav className="muted" style={{display:"flex",gap:28,fontSize:14}}><a href="#features">Features</a><a href="#workflow">How it works</a><a href="#contact">Contact</a></nav>
      <div className="site-header-actions" style={{display:"flex",gap:10,alignItems:"center"}}><ThemeToggle/><MobileMenu/><Link className="btn btn-plain auth-link" href="/login">Sign in</Link><Link className="btn btn-primary site-cta" href="/dashboard" aria-label="Open workspace"><span className="site-cta-full">Open workspace</span><span className="site-cta-short">Open</span><ArrowUpRight size={16}/></Link></div>
    </header>

    <section className="grid-bg hero-section" style={{padding:"82px 0 90px",borderTop:"1px solid var(--line)",borderBottom:"1px solid var(--line)"}}>
      <div className="container" style={{textAlign:"center",maxWidth:900}}>
        <div style={{display:"inline-flex",gap:8,alignItems:"center",padding:"8px 13px",border:"1px solid var(--line)",borderRadius:99,background:"var(--panel)",fontSize:13}}><span style={{color:"#8b7aff"}}><Zap size={14}/></span> The intelligent workspace for ambitious teams</div>
        <h1 className="hero-title" style={{fontSize:"clamp(44px,7vw,76px)",lineHeight:1.04,letterSpacing:"-3px",margin:"26px 0 20px",fontWeight:800}}>Make space for your<br/><span className="gradient-text">best work.</span></h1>
        <p className="muted" style={{fontSize:18,lineHeight:1.7,maxWidth:650,margin:"0 auto 30px"}}>Plan projects, organize the details, and put AI to work. Nexora brings your team's ideas and execution into one focused workspace.</p>
        <div style={{display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap"}}><Link className="btn btn-primary" href="/dashboard">Explore the workspace <ArrowRight size={17}/></Link><a className="btn btn-plain" href="#workflow"><CirclePlay size={17}/> See how it works</a></div>
        <div className="panel" style={{margin:"65px auto 0",padding:14,maxWidth:900,boxShadow:"0 25px 90px #7867f51c",textAlign:"left"}}>
          <div style={{display:"flex",gap:7,padding:"5px 8px 14px"}}><i style={{width:9,height:9,borderRadius:20,background:"#fa777e"}}/><i style={{width:9,height:9,borderRadius:20,background:"#f4c66a"}}/><i style={{width:9,height:9,borderRadius:20,background:"#69c99b"}}/><span className="muted" style={{fontSize:12,marginLeft:8}}>nexora.app / overview</span></div>
          <div className="hero-preview-grid" style={{display:"grid",gridTemplateColumns:"180px 1fr",gap:14,minHeight:270}}>
            <aside style={{background:"var(--bg)",borderRadius:13,padding:15}}><b style={{fontSize:13}}>Workspace</b>{["Overview","My projects","Tasks","AI assistant"].map((x,i)=><div key={x} style={{padding:"12px 8px",fontSize:12,color:i===0?"var(--accent)":"var(--muted)",fontWeight:i===0?700:500}}>{x}</div>)}</aside>
            <div style={{padding:8}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><div className="muted" style={{fontSize:12}}>MONDAY, YOUR WAY</div><h3 style={{margin:"7px 0 15px",fontSize:23}}>Good morning, Alex <span>✦</span></h3></div><span className="btn btn-primary" style={{fontSize:11,padding:"8px 12px"}}>+ New project</span></div>
              <div className="preview-stats" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>{[["Active projects","08"],["Tasks completed","24"],["AI creations","16"]].map(([a,b])=><div key={a} className="panel" style={{padding:13,borderRadius:13}}><div className="muted" style={{fontSize:11}}>{a}</div><b style={{fontSize:25,display:"block",marginTop:8}}>{b}</b></div>)}</div>
              <div className="panel" style={{marginTop:12,padding:14,borderRadius:13}}><b style={{fontSize:13}}>Your focus this week</b><div style={{height:8,background:"var(--bg)",borderRadius:20,marginTop:14,overflow:"hidden"}}><div style={{height:"100%",width:"68%",background:"linear-gradient(90deg,#7867f5,#a58bff)",borderRadius:20}}/></div><div className="muted" style={{fontSize:11,marginTop:8}}>68% of weekly goals completed</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="features" className="container content-section" style={{padding:"85px 0"}}>
      <div style={{textAlign:"center",maxWidth:650,margin:"0 auto 38px"}}><div className="gradient-text" style={{fontWeight:800,fontSize:13,letterSpacing:2}}>LESS BUSYWORK. MORE MOMENTUM.</div><h2 className="section-title" style={{fontSize:38,letterSpacing:-1.5,margin:"13px 0"}}>Everything clicks into place.</h2><p className="muted" style={{lineHeight:1.7}}>A calm, connected system for turning big ideas into meaningful progress.</p></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:17}}>{features.map(({icon:Icon,title,text})=><article className="panel" key={title} style={{padding:25}}><div style={{width:44,height:44,borderRadius:14,display:"grid",placeItems:"center",background:"#7867f51c",color:"#9a8cff"}}><Icon size={22}/></div><h3 style={{fontSize:18,margin:"20px 0 9px"}}>{title}</h3><p className="muted" style={{fontSize:14,lineHeight:1.7,margin:0}}>{text}</p></article>)}</div>
    </section>

    <section id="workflow" className="workflow-section" style={{background:"var(--panel)",borderBlock:"1px solid var(--line)",padding:"75px 0"}}><div className="container" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:45,alignItems:"center"}}><div><div className="gradient-text" style={{fontWeight:800,fontSize:13,letterSpacing:2}}>A SIMPLER WAY TO SHIP</div><h2 className="section-title" style={{fontSize:38,letterSpacing:-1.5,lineHeight:1.15}}>From scattered thoughts to clear next steps.</h2><p className="muted" style={{lineHeight:1.8}}>Capture what matters, give it structure, and keep the next action visible. Nexora helps you stay focused from kickoff to done.</p><Link className="btn btn-primary" href="/dashboard">Try the workspace <ArrowRight size={16}/></Link></div><div className="panel" style={{padding:23}}>{["Capture an idea","Shape it into a project","Move tasks forward","Review progress with AI"].map((x,i)=><div key={x} style={{display:"flex",alignItems:"center",gap:14,padding:"15px 0",borderBottom:i===3?"0":"1px solid var(--line)"}}><span style={{width:32,height:32,borderRadius:11,background:"#7867f51c",color:"#9a8cff",display:"grid",placeItems:"center",fontWeight:800}}>{i+1}</span><b style={{fontSize:14}}>{x}</b><span style={{marginLeft:"auto",color:"#8d7bff"}}><Check size={17}/></span></div>)}</div></div></section>

    <section id="contact" className="container contact-section" style={{padding:"80px 0"}}><div className="panel" style={{padding:"clamp(24px,5vw,48px)",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:30,alignItems:"center"}}><div><div className="gradient-text" style={{fontWeight:800,fontSize:13,letterSpacing:2}}>LET'S BUILD SOMETHING</div><h2 className="section-title" style={{fontSize:34,margin:"12px 0"}}>Get product updates.</h2><p className="muted" style={{lineHeight:1.7}}>Leave your email and we'll keep you posted as Nexora grows.</p></div><LeadForm/></div></section>
    <footer className="container site-footer muted" style={{padding:"25px 0 40px",borderTop:"1px solid var(--line)",display:"flex",justifyContent:"space-between",fontSize:13}}><span>© 2026 Nexora AI. Built for focused work.</span><span>Thoughtful work, amplified.</span></footer>
  </main>;
}