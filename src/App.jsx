import {useEffect,useRef,useState} from 'react'
import {motion,useInView} from 'framer-motion'
import {ArrowUp,Download,Github,Linkedin,Mail,MapPin,GraduationCap,Database,Code2,BarChart3,Sheet,Cloud,Layers,Menu,X,Send,ExternalLink,Search,Eraser,Shuffle,Lightbulb,Target,Compass} from 'lucide-react'
import {AreaChart,Area,ResponsiveContainer,Tooltip} from 'recharts'
import {P,PH_REPO,PH_DASH,roles,terminal,stats,skills,filters,eng,lab,flow} from './data'

const IC={db:Database,py:Code2,bi:BarChart3,xl:Sheet,cl:Cloud,ly:Layers,search:Search,eraser:Eraser,shuffle:Shuffle,bulb:Lightbulb}
const NAV=['Home','About','Skills','Projects','Education','Contact']

const Reveal=({children,d=0,className=''})=>(
  <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay:d}}>{children}</motion.div>)

const Section=({id,eyebrow,title,sub,children})=>(
  <section id={id} className="relative mx-auto max-w-6xl px-5 py-24 scroll-mt-16">
    <Reveal><p className="text-xs tracking-[.3em] text-neon uppercase mb-3">{eyebrow}</p>
      <h2 className="text-3xl md:text-5xl font-extrabold">{title}</h2>
      {sub&&<p className="mt-3 text-slate-400 max-w-2xl">{sub}</p>}</Reveal>
    <div className="mt-12">{children}</div>
  </section>)

function Counter({v,s,d=0}){
  const r=useRef(null),inV=useInView(r,{once:true}),[n,setN]=useState(0)
  useEffect(()=>{if(!inV)return;let t0=null,f;const step=t=>{t0??=t;const p=Math.min((t-t0)/1500,1);setN(v*(1-Math.pow(1-p,3)));if(p<1)f=requestAnimationFrame(step)};f=requestAnimationFrame(step);return()=>cancelAnimationFrame(f)},[inV,v])
  return <span ref={r}>{n.toFixed(d)}{s}</span>}

function Particles(){
  const ref=useRef(null)
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d');let w,h,raf
    const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};rs();addEventListener('resize',rs)
    const N=innerWidth<640?35:70
    const pts=Array.from({length:N},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))
    const loop=()=>{x.clearRect(0,0,w,h)
      pts.forEach((p,i)=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;x.fillStyle='rgba(34,211,238,.7)';x.fillRect(p.x,p.y,2,2)
        for(let j=i+1;j<N;j++){const q=pts[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<120){x.strokeStyle=`rgba(99,102,241,${.25*(1-dd/120)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}})
      raf=requestAnimationFrame(loop)}
    loop();return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs)}},[])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 w-full h-full"/>}

function GlowCursor(){
  const r=useRef(null)
  useEffect(()=>{const m=e=>{if(r.current)r.current.style.transform=`translate(${e.clientX-200}px,${e.clientY-200}px)`};addEventListener('mousemove',m);return()=>removeEventListener('mousemove',m)},[])
  return <div ref={r} aria-hidden className="hidden md:block fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0" style={{background:'radial-gradient(circle,rgba(34,211,238,.13),transparent 65%)'}}/>}

function Terminal(){
  const [n,setN]=useState(0)
  useEffect(()=>{if(n>=terminal.length)return;const t=setTimeout(()=>setN(n+1),650);return()=>clearTimeout(t)},[n])
  return <div className="glass font-mono text-xs sm:text-sm p-4 w-full max-w-sm">
    <div className="flex gap-1.5 mb-3">{['#ef4444','#eab308','#22c55e'].map(c=><i key={c} className="w-2.5 h-2.5 rounded-full" style={{background:c}}/>)}</div>
    {terminal.slice(0,n).map((l,i)=><p key={l} className={i===terminal.length-1?'text-neon':'text-slate-300'}>&gt; {l}</p>)}
    {n<terminal.length&&<span className="inline-block w-2 h-4 bg-neon animate-pulse"/>}</div>}

function LiveChart(){
  const [d,setD]=useState(()=>Array.from({length:16},(_,i)=>({i,v:30+i*3+Math.random()*12})))
  useEffect(()=>{const t=setInterval(()=>setD(a=>[...a.slice(1),{i:a[a.length-1].i+1,v:Math.max(20,a[a.length-1].v+(Math.random()-.4)*14)}]),1800);return()=>clearInterval(t)},[])
  return <div className="glass p-4 w-full max-w-sm h-40" aria-label="Decorative live trend chart">
    <p className="text-[10px] tracking-widest text-slate-400 mb-1">LIVE TREND · SAMPLE DATA</p>
    <ResponsiveContainer width="100%" height="85%"><AreaChart data={d}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22d3ee" stopOpacity=".6"/><stop offset="100%" stopColor="#6366f1" stopOpacity="0"/></linearGradient></defs>
      <Tooltip contentStyle={{background:'#0b1020',border:'1px solid #334',borderRadius:8,fontSize:12}} formatter={v=>v.toFixed(1)}/>
      <Area type="monotone" dataKey="v" stroke="#22d3ee" strokeWidth={2} fill="url(#g)" isAnimationActive={false}/></AreaChart></ResponsiveContainer></div>}

function Nav(){
  const [o,setO]=useState(false),[sc,setSc]=useState(false)
  useEffect(()=>{const f=()=>setSc(scrollY>20);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
  return <header className={`fixed top-0 inset-x-0 z-50 transition ${sc?'bg-ink/80 backdrop-blur border-b border-white/10':''}`}>
    <nav className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between" aria-label="Main">
      <a href="#home" className="font-extrabold tracking-widest text-sm"><span className="grad">WORLD</span> OF DATA</a>
      <ul className="hidden md:flex gap-8 text-sm text-slate-300">{NAV.map(n=><li key={n}><a className="hover:text-neon transition" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
      <button className="md:hidden" aria-label="Menu" onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></nav>
    {o&&<ul className="md:hidden bg-ink/95 px-5 pb-4 space-y-3">{NAV.map(n=><li key={n}><a onClick={()=>setO(false)} href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>}</header>}

function Hero(){
  const [r,setR]=useState(0)
  useEffect(()=>{const t=setInterval(()=>setR(x=>(x+1)%roles.length),2200);return()=>clearInterval(t)},[])
  return <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
    <Particles/><div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-volt/20 blur-[120px]"/><div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-plasma/15 blur-[120px]"/>
    <div className="relative mx-auto max-w-6xl px-5 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
      <div>
        <span className="inline-flex items-center gap-2 text-xs glass px-3 py-1.5 rounded-full"><i className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>Open to Data Analyst Opportunities</span>
        <p className="mt-6 text-neon tracking-[.25em] text-xs sm:text-sm">HELLO, I'M</p>
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight uppercase">Utkarsh <span className="grad">Khobragade</span></h1>
        <motion.p key={r} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="mt-3 text-xl sm:text-2xl text-slate-200 h-8">{roles[r]}</motion.p>
        <h2 className="mt-6 text-2xl sm:text-3xl font-semibold">Transforming Data Into <span className="grad">Decisions.</span></h2>
        <p className="mt-4 text-slate-400 max-w-xl">I'm a Computer Science graduate passionate about transforming raw data into meaningful insights. I work with SQL, Python, Power BI, Excel, Microsoft Azure, and Microsoft Fabric to explore data, uncover patterns, and build impactful analytical solutions.</p>
        <div className="mt-8 flex flex-wrap gap-4"><a href="#projects" className="btn btn-p">Explore My Work</a><a href={P.resume} download className="btn btn-g"><Download size={16}/>Download Resume</a></div>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">{stats.map(s=><div key={s.l}><p className="text-2xl sm:text-3xl font-extrabold grad"><Counter {...s}/></p><p className="text-xs text-slate-400 mt-1">{s.l}</p></div>)}</div>
      </div>
      <div className="flex flex-col gap-5 items-center lg:items-end"><Terminal/><LiveChart/></div>
    </div></section>}

function About(){
  const items=[[GraduationCap,'Education','B.Tech in Computer Science, Jhulelal Institute of Technology, Nagpur'],[MapPin,'Location',P.loc],[Compass,'Interests','Data Analytics · Business Intelligence · Data Storytelling'],[Target,'Career Objective','Grow as a Data Analyst and contribute through analytical thinking, problem-solving and data-driven decision-making.']]
  return <Section id="about" eyebrow="Behind the Data" title="Beyond the Numbers.">
    <div className="grid lg:grid-cols-[320px_1fr] gap-10">
      <Reveal><div className="glass p-3 max-w-xs mx-auto"><img src={P.photo} alt="Utkarsh Khobragade" className="rounded-2xl w-full aspect-square object-cover"/></div></Reveal>
      <div>
        <Reveal className="space-y-4 text-slate-300">
          <p>I'm Utkarsh Khobragade, a Computer Science graduate from Jhulelal Institute of Technology, Nagpur.</p>
          <p>I have a strong interest in Data Analytics and Business Intelligence. My journey involves working with structured data, performing data cleaning, writing SQL queries, developing Python-based analytical solutions, and creating interactive Power BI dashboards.</p>
          <p>I enjoy solving business problems through data and converting complex datasets into clear, actionable insights.</p>
          <p>My goal is to grow as a Data Analyst and contribute to organizations through analytical thinking, problem-solving, and data-driven decision-making.</p></Reveal>
        <div className="mt-8 grid sm:grid-cols-2 gap-4">{items.map(([I,t,x],i)=><Reveal key={t} d={i*.08}><div className="glass p-4 h-full flex gap-3"><I className="text-neon shrink-0" size={20}/><div><p className="font-semibold text-sm">{t}</p><p className="text-sm text-slate-400">{x}</p></div></div></Reveal>)}</div>
      </div></div></Section>}

function Skills(){
  return <Section id="skills" eyebrow="My Analytics Toolkit" title="Tools I Think With.">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{skills.map((c,i)=>{const I=IC[c.i];return <Reveal key={c.t} d={i*.07}>
      <div className="glass p-6 h-full relative overflow-hidden group">
        <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-neon via-volt to-plasma scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"/>
        <I className="text-neon mb-3" size={28}/><h3 className="font-semibold mb-4">{c.t}</h3>
        <div className="flex flex-wrap gap-2">{c.s.map(s=><span key={s} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 hover:border-neon hover:text-neon transition">{s}</span>)}</div></div></Reveal>})}</div></Section>}

function Card({p,eng}){
  const [ok,setOk]=useState(true)
  return <motion.article layout initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0}} className="glass overflow-hidden flex flex-col">
    <div className="relative aspect-video bg-gradient-to-br from-volt/30 to-plasma/20 grid place-items-center text-center text-xs text-slate-300 p-4">
      {ok&&<img src={p.image} alt={`${p.title} preview`} loading="lazy" onError={()=>setOk(false)} className="absolute inset-0 w-full h-full object-cover"/>}
      {!ok&&<span>IMAGE PLACEHOLDER<br/><b className="text-neon">Replace: public{p.image}</b></span>}</div>
    <div className="p-6 flex flex-col gap-4 flex-1">
      <div><p className="text-xs text-neon tracking-widest uppercase">{p.k}</p><h3 className="text-xl font-bold mt-1">{p.title}</h3></div>
      <p className="text-sm text-slate-400">{p.desc}</p>
      {p.kpis&&<div className="grid grid-cols-4 gap-2">{p.kpis.map(([v,l])=><div key={l} className="bg-white/5 rounded-lg p-2 text-center"><p className="font-bold text-sm grad">{v}</p><p className="text-[10px] text-slate-400">{l}</p></div>)}</div>}
      <ul className="text-sm text-slate-300 space-y-1">{p.points.map(x=><li key={x} className="flex gap-2"><span className="text-neon">▹</span>{x}</li>)}</ul>
      <div className="flex flex-wrap gap-2">{p.tools.map(t=><span key={t} className="text-xs px-2 py-1 rounded bg-volt/20 text-indigo-200">{t}</span>)}</div>
      <div className="mt-auto pt-2 flex flex-wrap gap-3">{!eng&&<a href={PH_DASH} className="btn btn-p !py-2 !px-4 !text-xs"><ExternalLink size={14}/>View Dashboard</a>}<a href={PH_REPO} className="btn btn-g !py-2 !px-4 !text-xs"><Github size={14}/>GitHub Repository</a></div>
    </div></motion.article>}

function Projects(){
  const [f,setF]=useState('All')
  const pick=a=>f==='All'?a:a.filter(p=>p.tags.includes(f))
  return <Section id="projects" eyebrow="The Data Lab" title="Real Datasets. Meaningful Insights. Smarter Decisions.">
    <div className="flex flex-wrap gap-2 mb-10" role="tablist">{filters.map(x=><button key={x} role="tab" aria-selected={f===x} onClick={()=>setF(x)} className={`px-4 py-2 rounded-full text-sm border transition ${f===x?'bg-gradient-to-r from-cyan-500 to-indigo-500 border-transparent text-white':'border-white/15 text-slate-300 hover:border-neon'}`}>{x}</button>)}</div>
    {pick(lab).length>0&&<><h3 className="text-xl font-semibold mb-5">Data Analytics Projects</h3><div className="grid lg:grid-cols-2 gap-6 mb-14">{pick(lab).map(p=><Card key={p.title} p={p}/>)}</div></>}
    {pick(eng).length>0&&<><h3 className="text-xl font-semibold mb-1">Where Engineering Meets Innovation.</h3><p className="text-sm text-slate-400 mb-5">University projects</p><div className="grid lg:grid-cols-2 gap-6">{pick(eng).map(p=><Card key={p.title} p={p} eng/>)}</div></>}
    {pick(lab).length+pick(eng).length===0&&<p className="text-slate-400">No projects in this category yet.</p>}
    <Workflow/></Section>}

function Workflow(){
  return <div className="mt-28"><Reveal><p className="text-xs tracking-[.3em] text-neon uppercase mb-3">My Analytical Workflow</p><h2 className="text-3xl md:text-4xl font-extrabold mb-12">From Raw Data to Real Insights.</h2></Reveal>
    <div className="relative grid md:grid-cols-3 lg:grid-cols-6 gap-6">
      <motion.div aria-hidden initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:1.6}} className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-px origin-left bg-gradient-to-r from-neon via-volt to-plasma"/>
      {flow.map(([t,x,i],n)=>{const I=IC[i];return <Reveal key={t} d={n*.12}><div className="relative text-center group"><div className="mx-auto w-14 h-14 rounded-full glass grid place-items-center bg-ink relative z-10 group-hover:scale-110"><I className="text-neon" size={22}/></div>
        <p className="mt-3 text-xs text-slate-500">0{n+1}</p><h4 className="font-semibold text-sm uppercase">{t}</h4><p className="text-xs text-slate-400 mt-1">{x}</p></div></Reveal>})}</div></div>}

function Education(){
  return <Section id="education" eyebrow="Education" title="My Academic Journey.">
    <div className="relative pl-8 border-l border-white/15 max-w-2xl"><i className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-neon shadow-[0_0_14px_#22d3ee]"/>
      <Reveal><div className="glass p-6"><GraduationCap className="text-neon mb-2"/><h3 className="text-xl font-bold">Bachelor of Technology (B.Tech)</h3><p className="text-slate-300">Specialization: Computer Science</p><p className="text-slate-400 text-sm mt-1">Jhulelal Institute of Technology, Nagpur · 2023 – 2026</p></div></Reveal></div></Section>}

function Contact(){
  const [s,setS]=useState({name:'',email:'',subject:'',message:''})
  const set=k=>e=>setS({...s,[k]:e.target.value})
  const submit=e=>{e.preventDefault();location.href=`mailto:${P.email}?subject=${encodeURIComponent(s.subject)}&body=${encodeURIComponent(`${s.message}\n\n— ${s.name} (${s.email})`)}`}
  const inp="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-neon"
  const links=[[Linkedin,'LinkedIn',P.linkedin],[Github,'GitHub',P.github],[Mail,'Email',`mailto:${P.email}`],[Download,'Download Resume',P.resume]]
  return <Section id="contact" eyebrow="Let's Connect" title="Have Data? Let's Discover Its Story." sub="I'm always interested in connecting with professionals, recruiters, and organizations looking for passionate analytical minds.">
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="grid sm:grid-cols-2 gap-4 content-start">{links.map(([I,t,h])=><a key={t} href={h} target="_blank" rel="noreferrer" className="glass p-5 flex items-center gap-3 hover:-translate-y-1"><I className="text-neon"/>{t}</a>)}</div>
      <form onSubmit={submit} className="glass p-6 space-y-4"><label className="sr-only" htmlFor="n">Name</label><input id="n" required placeholder="Name" className={inp} value={s.name} onChange={set('name')}/>
        <input aria-label="Email" required type="email" placeholder="Email" className={inp} value={s.email} onChange={set('email')}/>
        <input aria-label="Subject" required placeholder="Subject" className={inp} value={s.subject} onChange={set('subject')}/>
        <textarea aria-label="Message" required rows={5} placeholder="Message" className={inp} value={s.message} onChange={set('message')}/>
        <button className="btn btn-p"><Send size={16}/>Send Message</button></form></div></Section>}

export default function App(){
  const [top,setTop]=useState(false)
  useEffect(()=>{const f=()=>setTop(scrollY>600);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
  return <><GlowCursor/><Nav/><main className="relative z-10"><Hero/><About/><Skills/><Projects/><Education/><Contact/></main>
    <footer className="relative z-10 border-t border-white/10 py-10 text-center text-sm text-slate-400"><p>Designed with curiosity. Powered by data. Built by Utkarsh Khobragade.</p><p className="mt-2 text-xs tracking-widest">WORLD OF DATA © 2026</p></footer>
    {top&&<motion.button initial={{opacity:0}} animate={{opacity:1}} aria-label="Back to top" onClick={()=>scrollTo({top:0,behavior:'smooth'})} className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full btn-p grid place-items-center"><ArrowUp size={18}/></motion.button>}</>}
