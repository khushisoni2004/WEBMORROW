'use client';

import {useState} from 'react';
import {brand} from '@/data/brand';

export type ContactInitial = {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  websiteType?: string;
  budget?: string;
  requirements?: string;
  industry?: string;
  designStyle?: string;
  features?: string[];
  source?: string;
};

const websiteTypes=['Business Website','E-commerce','Digital Showroom','Portfolio','Custom Web Application'];
const budgets=['Let’s discuss','₹25k–₹50k','₹50k–₹1L','₹1L–₹2.5L','₹2.5L+'];

export function ContactForm({initial={}}:{initial?:ContactInitial}){
  const [status,setStatus]=useState('');

  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setStatus('sending');
    const form=e.currentTarget;
    const f=new FormData(form);
    const body={
      name:f.get('name'),businessName:f.get('businessName'),email:f.get('email'),phone:f.get('phone'),
      websiteType:f.get('websiteType'),budget:f.get('budget'),requirements:f.get('requirements'),
      industry:initial.industry,designStyle:initial.designStyle,features:initial.features||[],source:initial.source||'contact'
    };
    try{
      const response=await fetch('/api/enquiries',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
      const result=await response.json();
      setStatus(response.ok?'success':result.error||'Something went wrong.');
      if(response.ok)form.reset();
    }catch{
      setStatus('Could not connect. Please try again.');
    }
  }

  return <form onSubmit={submit} className="glass p-6 md:p-10 rounded-3xl grid md:grid-cols-2 gap-4">
    <input required minLength={2} name="name" className="field" placeholder="Name" defaultValue={initial.name}/>
    <input required minLength={2} name="businessName" className="field" placeholder="Business name" defaultValue={initial.businessName}/>
    <input required type="email" name="email" className="field" placeholder="Email" defaultValue={initial.email}/>
    <input required minLength={8} name="phone" className="field" placeholder="Phone" defaultValue={initial.phone}/>
    <select name="websiteType" className="field" defaultValue={initial.websiteType||websiteTypes[0]}>{websiteTypes.map(value=><option className="bg-black" key={value}>{value}</option>)}</select>
    <select name="budget" className="field" defaultValue={initial.budget||budgets[0]}>{budgets.map(value=><option className="bg-black" key={value}>{value}</option>)}</select>
    <textarea required minLength={10} name="requirements" className="field md:col-span-2 h-44" placeholder="Project requirements" defaultValue={initial.requirements}/>
    <div className="md:col-span-2 flex flex-wrap items-center gap-3">
      <button disabled={status==='sending'} className="button primary disabled:opacity-50">{status==='sending'?'Sending…':'Submit Project Enquiry'}</button>
      {brand.whatsapp&&<a className="button" target="_blank" rel="noreferrer" href={`https://wa.me/${brand.whatsapp}`}>WhatsApp</a>}
      <p aria-live="polite" className={`text-sm ${status==='success'?'text-cyan-300':'text-amber-300'}`}>{status==='success'?'Thank you. Your enquiry is safely received.':!['','sending'].includes(status)?status:''}</p>
    </div>
  </form>;
}
