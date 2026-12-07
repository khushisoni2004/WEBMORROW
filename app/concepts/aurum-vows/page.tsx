'use client';
import Link from 'next/link';
import {useState} from 'react';

export default function AurumVows(){
  const [open,setOpen]=useState(false);
  return <main className="fixed inset-0 z-[60] overflow-y-auto min-h-screen bg-[#130b12] text-[#fff8ee] font-serif">
    <header className="fixed z-20 top-0 inset-x-0 flex items-center justify-between px-6 md:px-12 py-6 border-b border-white/10 bg-[#130b1288] backdrop-blur-xl">
      <Link href="/" className="font-sans text-xs tracking-[.25em]">← WEBMORROW LAB</Link><span className="text-2xl italic">Aurum Vows</span><button onClick={()=>setOpen(true)} className="font-sans text-xs tracking-widest">ENQUIRE</button>
    </header>
    <section className="min-h-screen relative overflow-hidden flex items-end p-7 md:p-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,#a35d6f66,transparent_32%),linear-gradient(135deg,#160b12,#4a2033_55%,#c49b5d)]"/><div className="absolute right-[8%] top-[18%] w-[42vw] h-[42vw] rounded-full border border-[#f3d89b66] shadow-[0_0_100px_#e0b76b33]"/>
      <div className="relative max-w-5xl"><p className="font-sans text-xs tracking-[.3em]">ITARSI · CELEBRATIONS · 2026</p><h1 className="text-[clamp(4rem,12vw,11rem)] leading-[.72] mt-6 italic">Where forever<br/>begins beautifully.</h1><button onClick={()=>setOpen(true)} className="mt-10 px-6 py-4 bg-[#f2dbac] text-[#311522] font-sans text-sm">Plan your celebration</button></div>
    </section>
    <section className="px-7 md:px-14 py-24 grid md:grid-cols-3 gap-5"><div className="md:col-span-2 min-h-[430px] bg-[linear-gradient(135deg,#5e2c3d,#d5a85e)] p-8 flex items-end"><div><p className="font-sans text-xs tracking-widest">THE GRAND LAWN</p><h2 className="text-5xl mt-2 italic">Under an open sky.</h2></div></div><div className="min-h-[430px] bg-[#ead8bd] text-[#2b1720] p-8 flex flex-col justify-between"><span className="font-sans text-xs tracking-widest">INTIMATE / TIMELESS</span><p className="text-3xl italic">Spaces designed around your story, not a package.</p></div></section>
    {open&&<div className="fixed z-40 inset-0 bg-[#130b12ee] grid place-items-center p-5"><form className="w-full max-w-lg border border-white/20 p-8" onSubmit={e=>{e.preventDefault();setOpen(false)}}><div className="flex justify-between"><h2 className="text-4xl italic">Tell us your date.</h2><button type="button" onClick={()=>setOpen(false)}>×</button></div><input required className="field mt-8" placeholder="Your name"/><input required type="date" className="field mt-3"/><input required className="field mt-3" placeholder="Guest estimate"/><button className="mt-5 px-5 py-3 bg-[#f2dbac] text-[#311522]">Request availability</button><p className="text-xs text-white/40 mt-4 font-sans">Concept form only. No information is transmitted.</p></form></div>}
  </main>
}
