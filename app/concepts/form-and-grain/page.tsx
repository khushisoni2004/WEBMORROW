'use client';
import Link from 'next/link';
import {useState} from 'react';

const pieces=[['The Arc Chair','₹38,000','#b67c4a'],['Lowline Sofa','₹1,25,000','#72806a'],['Orbit Table','₹54,000','#c3a77d']];
export default function FormAndGrain(){
  const [selected,setSelected]=useState(0);
  return <main className="fixed inset-0 z-[60] overflow-y-auto min-h-screen bg-[#efeadf] text-[#172018]">
    <header className="flex items-center justify-between px-5 md:px-10 py-5 border-b border-black/15"><Link href="/" className="text-xs tracking-[.22em]">← WEBMORROW LAB</Link><strong className="display text-xl">FORM / GRAIN</strong><span className="text-xs">ATELIER 2026</span></header>
    <section className="grid lg:grid-cols-[.8fr_1.2fr] min-h-[78vh]"><div className="p-8 md:p-14 flex flex-col justify-center"><p className="text-xs tracking-[.24em]">OBJECTS WITH PRESENCE</p><h1 className="display text-[clamp(3.8rem,8vw,8rem)] leading-[.82] mt-5">Furniture for slower living.</h1><p className="mt-7 max-w-md text-black/55">Considered forms. Honest materials. Pieces made to age with the room.</p><button className="self-start mt-8 border-b border-black pb-1">Explore the collection</button></div><div className="relative min-h-[560px] overflow-hidden" style={{background:`linear-gradient(140deg,${pieces[selected][2]},#20291f)`}}><div className="absolute inset-x-[15%] bottom-[12%] h-[32%] rounded-[50%] bg-[#e6d5b8] shadow-[0_70px_80px_#0008] rotate-[-8deg]"/><div className="absolute inset-x-[24%] bottom-[31%] h-[30%] border-[28px] border-[#241b16] rounded-t-[45%]"/><span className="absolute right-7 top-7 text-white/60 text-xs tracking-widest">SELECTED / 0{selected+1}</span></div></section>
    <section className="p-6 md:p-10 grid md:grid-cols-3 gap-3">{pieces.map((p,i)=><button key={p[0]} onClick={()=>setSelected(i)} className={`text-left border p-6 transition ${selected===i?'bg-[#172018] text-white':'border-black/15'}`}><span className="text-xs opacity-50">0{i+1}</span><h2 className="display text-3xl mt-8">{p[0]}</h2><p className="mt-2 opacity-55">{p[1]}</p></button>)}</section>
  </main>
}
