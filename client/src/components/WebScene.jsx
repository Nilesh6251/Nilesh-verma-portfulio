import {useEffect, useId, useRef} from 'react'
import './WebScene.css'

function Ribbon(){
  const id=useId()
  return <svg className="wdRibbon" viewBox="0 0 180 220" fill="none">
    <defs><linearGradient id={id} x2="0.85" y2="0.45">
      {['#10235b','#2563eb','#9beaff','#06b6d4','#2563eb','#101f58'].map((color,i)=><stop key={i} offset={i/5} stopColor={color}/>)}
    </linearGradient></defs>
    {[1,-1].map(side=><g key={side} transform={side===1?'':'translate(180 220) rotate(180)'}>
      {Array.from({length:36},(_,i)=><path key={i} stroke={'url(#'+id+')'} strokeWidth="1.65" d={`M-20 ${182+i} C80 ${178-i*3} 54 ${15+i*4} 205 ${20+i}`}/>)}
    </g>)}
  </svg>
}

function Device({phone=false}){
  return <div className={phone?'wdObject wdMobile':'wdObject wdDesktop'}>
    <div className="wdBody">
      {Array.from({length:10},(_,i)=><div key={i} className="wdEdge" style={{transform:'translateZ(-'+(10-i)*.19+'em)'}}/>)}
      <div className="wdGlass">
        <div className="wdChrome">{phone?'9:41　　　　 ▰':'●  ●  ●　　　　▣   studio.design'}</div>
        <div className="wdNav"><b>◢ Forma</b>{phone?'☰':'Home　　 Work　　 Studio　　 Contact'}</div>
        <Ribbon/>
        <div className="wdCopy">Build Modern<br/><b>Web Experiences.</b>
          {!phone&&<small>Responsive, scalable and high-performance websites designed for modern businesses.</small>}
          <div><b>Get started ↗</b>{!phone&&'　 View work'}</div>
        </div>
      </div>
    </div>
  </div>
}

export default function WebScene(){
  const visualRef = useRef(null)
  useEffect(() => {
    const node = visualRef.current
    const wrapper = node?.closest('.website-image-visual')
    if (!node || !wrapper) return undefined
    const observer = new IntersectionObserver(([entry]) => wrapper.classList.toggle('is-in-view', entry.isIntersecting), { threshold: 0.12 })
    observer.observe(node)
    return () => { observer.disconnect(); wrapper.classList.remove('is-in-view') }
  }, [])

  return <div ref={visualRef} className="wdSpace portfolio-depth-restore" aria-hidden="true"><div className="wdRig">
    <Device/><Device phone/>
    <div className="wdObject wdCode">&lt;<b>/</b>&gt;</div>
    <div className="wdObject wdGlobe"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19"/><ellipse cx="24" cy="24" rx="9" ry="19"/><path d="M5 24h38M8 14h32M8 34h32"/></svg></div>
    <div className="wdObject wdLaunch"><svg viewBox="0 0 48 48"><path d="M13 25Q19 8 41 7Q40 29 23 35ZM16 19L7 20L4 28L13 25M29 32L28 41L20 44L23 35M14 32L7 40M17 35L13 41"/><circle cx="30" cy="18" r="4"/></svg></div>
  </div></div>
}
