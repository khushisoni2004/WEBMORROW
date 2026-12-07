import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects,projectBySlug} from '@/data/projects';

export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const p=projectBySlug((await params).slug);return {title:p?.name||'Project'}}

export default async function CaseStudy({params}:{params:Promise<{slug:string}>}){
  const p=projectBySlug((await params).slug);if(!p)notFound();
  const i=projects.indexOf(p),prev=projects[(i-1+projects.length)%projects.length],next=projects[(i+1)%projects.length];
  return <main className="pt-28"><section className="section"><div className="shell">
    <p className="eyebrow">{p.kind} / {p.category}</p><h1 className="display text-5xl md:text-7xl mt-5" style={{color:p.accent}}>{p.name}</h1><p className="text-xl md:text-3xl text-white/60 max-w-4xl mt-6">{p.headline}</p>
    <a href={p.live} target="_blank" rel="noreferrer" className="project-shot group block mt-12"><div className="relative aspect-[1.73/1]"><Image src={p.image} fill sizes="100vw" className="object-cover object-top group-hover:scale-[1.015] transition duration-700" alt={`${p.name} website screenshot`}/></div></a>
    <div className="grid md:grid-cols-[.7fr_1.3fr] gap-12 mt-16"><div><p className="eyebrow">Overview</p><a className="button primary mt-6" href={p.live} target="_blank" rel="noreferrer">Visit live website <span>↗</span></a></div><div><p className="text-lg leading-relaxed text-white/65">{p.description}</p><div className="grid sm:grid-cols-2 gap-8 mt-10"><div><h2 className="eyebrow">Features</h2><ul className="mt-4 space-y-2">{p.features.map(x=><li key={x}>— {x}</li>)}</ul></div><div><h2 className="eyebrow">Verified stack</h2><ul className="mt-4 space-y-2">{p.tech.map(x=><li key={x}>— {x}</li>)}</ul></div></div></div></div>
    <div className="grid md:grid-cols-2 gap-3 mt-20"><Link className="glass p-7 rounded-xl" href={`/work/${prev.slug}`}><span className="eyebrow">Previous</span><div className="display text-3xl mt-3">{prev.name}</div></Link><Link className="glass p-7 rounded-xl text-right" href={`/work/${next.slug}`}><span className="eyebrow">Next</span><div className="display text-3xl mt-3">{next.name}</div></Link></div>
  </div></section></main>
}
