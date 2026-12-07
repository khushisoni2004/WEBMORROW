import {ContactForm,type ContactInitial} from '@/components/contact/ContactForm';
import {brand} from '@/data/brand';

export const metadata={title:'Start a Project'};

type Params=Promise<Record<string,string|string[]|undefined>>;
const first=(value:string|string[]|undefined)=>Array.isArray(value)?value[0]:value;

export default async function Contact({searchParams}:{searchParams:Params}){
  const params=await searchParams;
  const initial:ContactInitial={};
  const project=first(params.project);
  const concept=first(params.concept);

  if(project){
    try{
      const data=JSON.parse(project) as Record<string,unknown>;
      const features=Array.isArray(data.features)?data.features.filter((item):item is string=>typeof item==='string'):[];
      Object.assign(initial,{
        name:typeof data.name==='string'?data.name:undefined,
        businessName:typeof data.business==='string'?data.business:undefined,
        email:typeof data.email==='string'?data.email:undefined,
        phone:typeof data.phone==='string'?data.phone:undefined,
        websiteType:typeof data.type==='string'?data.type:undefined,
        budget:typeof data.budget==='string'?data.budget:undefined,
        industry:typeof data.industry==='string'?data.industry:undefined,
        designStyle:typeof data.style==='string'?data.style:undefined,
        features,
        requirements:[typeof data.requirements==='string'?data.requirements:'',features.length?`Features: ${features.join(', ')}`:''].filter(Boolean).join('\n\n'),
        source:'configurator'
      });
    }catch{/* Invalid query data falls back to a blank form. */}
  }else if(concept){
    const [businessName,industry,designStyle,color]=concept.split('|');
    Object.assign(initial,{businessName,industry,designStyle,source:'concept-generator',requirements:`I’m interested in the ${designStyle} ${industry} concept using ${color} as the primary colour.`});
  }

  return <main className="pt-32"><section className="section"><div className="shell"><p className="eyebrow">Project enquiries</p><h1 className="display text-[clamp(4rem,10vw,9rem)] leading-[.85] mt-5">HAVE A VISION?<br/><span className="gradient-text">LET’S BUILD IT.</span></h1><p className="text-white/55 max-w-2xl mt-8">Tell us where you are and where you want the business to go. We’ll use this as the beginning of a practical conversation.</p><div className="mt-14"><ContactForm initial={initial}/></div>{!brand.email&&!brand.whatsapp&&!process.env.NEXT_PUBLIC_SUPABASE_URL&&<p className="mt-5 text-sm text-amber-300">Contact channels are not configured yet. Add the environment variables in <code>.env.local</code> to enable submissions.</p>}</div></section></main>;
}
