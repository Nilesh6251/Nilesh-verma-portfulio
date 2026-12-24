import { useState, useRef, useEffect, useId } from 'react'
import './AppDevelopmentVisual.css'

function Phone({ player, children }) {
  return <div className={player ? 'handset player' : 'handset hub'}>
    <div className="chassis">
      {Array.from({length: 9}, (_,i) => <i key={i} style={{transform:'translateZ(-'+i*.26+'em)'}} />)}
      <div className="display"><div className="status">9:41 <b/> ▴ ▰</div>{children}<div className="homeBar"/></div>
    </div>
  </div>
}

function Player() {
  const [paused, pause] = useState(false)
  const id = useId()
  return <div className={paused ? 'track stopped' : 'track'}>
    <small>NOW PLAYING</small>
    <svg viewBox="0 0 160 160" aria-hidden="true">
      <defs><radialGradient id={id} cx=".28" cy=".22" r=".78">
        {['#fff','#e4bbff','#a855f7','#6366f1','#31216c','#111332','#8096ff'].map((color,i)=><stop key={color} offset={[0,.12,.34,.58,.79,.93,1][i]} stopColor={color}/>)}
      </radialGradient></defs>
      {Array.from({length:150},(_,i)=>{
        const a=i*Math.PI/75, r=49+9*Math.sin(3*a)
        return <circle key={i} cx={80+r*Math.cos(a)} cy={80+r*Math.sin(a)*.84} r={18+4*Math.cos(3*a)} fill={'url(#'+id+')'}/>
      })}
    </svg>
    <strong>Orbit</strong><small>Spatial sessions</small>
    <div className="scrub"><b/></div>
    <button type="button" aria-label={paused?'Play animation':'Pause animation'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button>
  </div>
}

const menu=['Dashboard','Analytics','App Features','API Integration','Settings']
const paths=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M5 21V11m7 10V3m7 18V7','M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z','M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18','M3 7h18M3 17h18M8 3v8m8 2v8']

export default function AppDevelopmentVisual(){
  const ref=useRef(null)
  useEffect(()=>{
    const node=ref.current
    const observer=new IntersectionObserver(([entry])=>node.classList.toggle('visibleStage',entry.isIntersecting))
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  function tilt(e){
    if(e.pointerType!=='mouse'||navigator.hardwareConcurrency<=4||!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return
    const node=ref.current, box=node.getBoundingClientRect()
    node.style.setProperty('--yaw',((e.clientX-box.left)/box.width-.5)*14+'deg')
    node.style.setProperty('--pitch',(.5-(e.clientY-box.top)/box.height)*10+'deg')
  }
  return <div className="mobileLab portfolio-depth-restore" ref={ref} onPointerMove={tilt} onPointerLeave={()=>{ref.current.style.removeProperty('--yaw');ref.current.style.removeProperty('--pitch')}}>
    <div className="labSpace">
      <div className="labRig">
        <svg className="bus" viewBox="0 0 100 68"><path d="M10 13V54M90 13V54M10 34H90" stroke="#a855f7" opacity=".5"/><path d="M10 13V54M90 13V54M10 34H90" stroke="#e9d5ff" strokeDasharray="2 39"/></svg>
        <Phone>
          <small>WORKSPACE</small><strong>Overview</strong>
          <div className="spark">{[2,4,3,6,5,8,6,9,7,10].map((v,i)=><b key={i} style={{height:v*10+'%',animationDelay:i*-.23+'s'}}/>)}</div>
          {menu.map((label,i)=><div className="labRow" key={label} style={{animationDelay:i*1.4+'s'}}><svg viewBox="0 0 24 24"><path d={paths[i]}/></svg>{label}</div>)}
        </Phone>
        <Phone player><Player/></Phone>
        {['⚛','Expo','iOS','</>','API','Android'].map((label,i)=><div className="labTile" key={label} style={{left:i<3?'4%':'84%',top:15+i%3*29+'%',animationDelay:-i*.7+'s'}}>{label}</div>)}
      </div>
    </div>
    <div className="labLabel"><b>02</b> // APP DEVELOPMENT</div>
  </div>
}
