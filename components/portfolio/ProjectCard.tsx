import Image from 'next/image';
import Link from 'next/link';
import type {Project} from '@/data/projects';

export function ProjectCard({project,index}:{project:Project;index:number}){
  const reverse=index%2===1;
  return <article className="project-row group relative min-h-[78vh] flex items-center border-t border-white/10 py-14 md:py-20 overflow-hidden">
    <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[120px] opacity-20 transition-opacity group-hover:opacity-45" style={{background:project.accent}}/>
    <div className={`grid md:grid-cols-[.68fr_1.32fr] gap-8 md:gap-14 items-center w-full ${reverse?'md:[&>*:first-child]:order-2':''}`}>
      <div className={reverse?'md:pl-6':'md:pr-6'}>
        <div className="flex items-center gap-3"><span className="w-10 h-px" style={{background:project.accent}}/><p className="eyebrow">{project.category}</p></div>
        <h3 className="display text-5xl md:text-7xl font-semibold mt-5 group-hover:translate-x-2 transition-transform duration-500">{project.name}</h3>
        <p className="text-base md:text-lg text-white/58 mt-5 leading-relaxed max-w-lg">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-5">{project.tech.slice(0,4).map(x=><span key={x} className="text-xs border border-white/15 rounded-full px-3 py-1 text-white/55">{x}</span>)}</div>
        <div className="flex flex-wrap gap-3 mt-8"><a href={project.live} target="_blank" rel="noreferrer" className="button primary">Visit live site</a><Link href={`/work/${project.slug}`} className="button">View case study</Link></div>
      </div>
      <a href={project.live} target="_blank" rel="noreferrer" className="project-visual relative block rounded-2xl overflow-hidden border border-white/15 bg-[#0d0e16] shadow-2xl" style={{boxShadow:`0 35px 120px ${project.accent}20`}} aria-label={`Open ${project.name} live website`}>
        <div className="h-10 flex items-center justify-between px-4 border-b border-white/10 bg-[#0b0c13]"><div className="flex gap-1.5"><i className="w-2 h-2 rounded-full bg-white/30"/><i className="w-2 h-2 rounded-full bg-white/15"/><i className="w-2 h-2 rounded-full bg-white/10"/></div><span className="font-mono text-[10px] text-white/35 tracking-wider">LIVE / {new URL(project.live).hostname.toUpperCase()}</span></div>
        <div className="relative aspect-[1.73/1] overflow-hidden"><Image className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.035]" src={project.image} fill sizes="(max-width: 768px) 100vw, 66vw" alt={`${project.name} website screenshot`}/><div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"/></div>
        <div className="absolute bottom-4 right-4 rounded-full px-4 py-2 text-xs font-semibold backdrop-blur-xl bg-black/60 border border-white/20 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-500">Open live experience</div>
      </a>
    </div>
  </article>
}
