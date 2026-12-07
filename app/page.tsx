import {Hero} from '@/components/hero/Hero';
import {projects} from '@/data/projects';
import {ProjectCard} from '@/components/portfolio/ProjectCard';
import {Configurator} from '@/components/configurator/Configurator';
import {EngineeringConsole} from '@/components/home/EngineeringConsole';
import Link from 'next/link';

const capabilities=['Premium websites','E-commerce','Digital showrooms','Web applications','UI/UX systems','AI integrations'];
const industries=[['Jewellery','Collections before the showroom.'],['Furniture','A catalogue customers can feel.'],['Restaurants','Menus that create appetite.'],['Wedding venues','Spaces people can imagine celebrating in.'],['Education','Clear courses and admissions.'],['Startups','A launch presence with conviction.']];

export default function Home(){return <main>
  <Hero/>
  <section className="section"><div className="shell grid md:grid-cols-[1.15fr_.85fr] gap-12 items-end">
    <div><p className="eyebrow">Web + Tomorrow</p><h2 className="display text-5xl md:text-7xl mt-4 leading-[.9]">We build what<br/><span className="gradient-text">comes next.</span></h2></div>
    <div><p className="text-lg text-white/55 max-w-lg">Engineer-led digital experiences for businesses that refuse to look ordinary.</p><div className="flex gap-8 mt-7"><div><strong className="display text-4xl">30+</strong><span className="block text-xs text-white/40 mt-1">Websites built</span></div><div><strong className="display text-4xl">01</strong><span className="block text-xs text-white/40 mt-1">Focused studio</span></div></div></div>
  </div></section>

  <section id="work" className="section border-t border-white/10"><div className="shell">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5"><div><p className="eyebrow">Selected live work</p><h2 className="display text-5xl md:text-7xl mt-4">Real products.<br/><span className="text-white/35">Real interfaces.</span></h2></div><p className="text-sm text-white/45 max-w-xs">Every frame below is captured from the actual live website.</p></div>
    <div className="mt-10">{projects.map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div>
  </div></section>

  <EngineeringConsole/>

  <section id="services" className="section"><div className="shell grid lg:grid-cols-[.8fr_1.2fr] gap-14">
    <div><p className="eyebrow">What we build</p><h2 className="display text-5xl md:text-7xl mt-4">Digital work with an edge.</h2><p className="text-white/45 mt-5 max-w-sm">Strategy, interface and engineering in one sharp process.</p></div>
    <div>{capabilities.map((x,i)=><div key={x} className="flex items-center justify-between border-t border-white/10 py-5 group"><span className="display text-2xl md:text-3xl group-hover:text-cyan-300 transition">{x}</span><span className="font-mono text-xs text-white/30">0{i+1}</span></div>)}</div>
  </div></section>

  <section id="industries" className="section bg-[#0a0a12]"><div className="shell">
    <p className="eyebrow">Built for business</p><h2 className="display text-5xl md:text-7xl mt-4">Different worlds.<br/>One digital standard.</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 mt-10">{industries.map(([a,b])=><article key={a} className="bg-[#0a0a12] p-7 min-h-44"><h3 className="display text-2xl">{a}</h3><p className="text-sm text-white/45 mt-3">{b}</p></article>)}</div>
  </div></section>

  <section className="section"><div className="shell"><p className="eyebrow">Build your brief</p><h2 className="display text-5xl md:text-7xl mt-4">Your idea, configured.</h2><p className="text-white/45 mt-4 mb-9">Ten quick choices. One clear project direction.</p><Configurator/></div></section>

  <section className="section"><div className="shell text-center"><p className="eyebrow">Built by engineers / Designed for growth</p><h2 className="display text-[clamp(3.2rem,8vw,7rem)] leading-[.9] mt-5">HAVE A VISION?<br/><span className="gradient-text">LET’S BUILD IT.</span></h2><Link href="/contact" className="button primary mt-8">Start a Project <span>↗</span></Link></div></section>
</main>}
