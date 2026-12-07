const principles=[
  ['01','DESIGN','Distinct visual systems'],
  ['02','ENGINEER','Fast, maintainable builds'],
  ['03','SHIP','Production-ready launches'],
];

export function EngineeringConsole(){
  return <section className="engineering-section section overflow-hidden">
    <div className="engineering-glow engineering-glow-one"/>
    <div className="engineering-glow engineering-glow-two"/>
    <div className="shell relative z-10">
      <div className="grid lg:grid-cols-[.82fr_1.18fr] gap-12 lg:gap-20 items-center">
        <div>
          <p className="eyebrow">Engineering is the aesthetic</p>
          <h2 className="display text-[clamp(3.4rem,6.8vw,7rem)] leading-[.86] mt-5">Ideas in.<br/><span className="gradient-text">Impact out.</span></h2>
          <p className="text-lg md:text-xl leading-relaxed text-white/58 mt-7 max-w-xl">We combine sharp art direction with production-grade engineering. Every interaction has a reason. Every line of code has a job.</p>
          <div className="mt-10 border-y border-white/10">
            {principles.map(([index,title,copy])=><div key={title} className="principle-row grid grid-cols-[38px_105px_1fr] md:grid-cols-[52px_130px_1fr] gap-3 py-5 border-b border-white/10 last:border-0 items-center">
              <span className="mono text-cyan-300/70">{index}</span><strong className="mono text-sm tracking-widest">{title}</strong><span className="text-white/45">{copy}</span>
            </div>)}
          </div>
        </div>

        <div className="code-console relative">
          <div className="code-orbit" aria-hidden="true"><span/><span/><span/></div>
          <div className="console-bar">
            <div className="flex gap-2" aria-hidden="true"><i/><i/><i/></div>
            <span className="mono">webmorrow / core.engine.ts</span>
            <span className="console-live"><b/>LIVE</span>
          </div>
          <div className="console-body">
            <div className="console-meta mono"><span>BUILD_TARGET</span><b>WHAT&apos;S NEXT</b></div>
            <div className="code-block mono" aria-label="WebMorrow engineering philosophy">
              <p><em>01</em><span className="syntax-violet">const</span> next = <span className="syntax-cyan">engineer</span>({'{'}</p>
              <p><em>02</em>&nbsp;&nbsp;design: <span className="syntax-string">&apos;distinct&apos;</span>,</p>
              <p><em>03</em>&nbsp;&nbsp;experience: <span className="syntax-string">&apos;intuitive&apos;</span>,</p>
              <p><em>04</em>&nbsp;&nbsp;performance: <span className="syntax-string">&apos;fast&apos;</span>,</p>
              <p><em>05</em>&nbsp;&nbsp;code: <span className="syntax-string">&apos;maintainable&apos;</span></p>
              <p><em>06</em>{'}'});</p>
              <p className="mt-5"><em>07</em><span className="syntax-cyan">ship</span>(next);<span className="code-caret"/></p>
            </div>
            <div className="console-footer mono"><span><b/>SYSTEMS NOMINAL</span><span>DESIGN × CODE × GROWTH</span></div>
          </div>
        </div>
      </div>
    </div>
    <div className="engineering-marquee mono" aria-hidden="true"><span>DESIGN SYSTEMS&nbsp; / &nbsp;NEXT.JS&nbsp; / &nbsp;MOTION&nbsp; / &nbsp;THREE.JS&nbsp; / &nbsp;APIs&nbsp; / &nbsp;COMMERCE&nbsp; / &nbsp;DESIGN SYSTEMS&nbsp; / &nbsp;NEXT.JS&nbsp; / &nbsp;MOTION&nbsp; / &nbsp;THREE.JS&nbsp; / &nbsp;APIs&nbsp; / &nbsp;COMMERCE</span></div>
  </section>;
}
