import { useEffect, useMemo, useState } from 'react'
import { AlarmClock, Clock3, Globe2, Hourglass, Moon, Play, Pause, RotateCcw, Sun, Timer, Plus, X, Bell, Settings2, ChevronDown } from 'lucide-react'

type Tab = 'Clock' | 'Alarm' | 'Stopwatch' | 'Timer' | 'World clock'
const tabs: {name:Tab; icon:typeof Clock3}[] = [
  {name:'Clock',icon:Clock3},{name:'Alarm',icon:AlarmClock},{name:'Stopwatch',icon:Timer},{name:'Timer',icon:Hourglass},{name:'World clock',icon:Globe2}
]
const pad=(n:number)=>String(n).padStart(2,'0')
const formatElapsed=(ms:number)=>{const t=Math.floor(ms/10), h=Math.floor(t/360000),m=Math.floor(t/6000)%60,s=Math.floor(t/100)%60,cs=t%100;return h>0?`${pad(h)}:${pad(m)}:${pad(s)}.${pad(cs)}`:`${pad(m)}:${pad(s)}.${pad(cs)}`}

export default function App(){
  const [now,setNow]=useState(new Date())
  const [tab,setTab]=useState<Tab>('Clock')
  const [dark,setDark]=useState(true)
  const [format24,setFormat24]=useState(false)
  const [alarms,setAlarms]=useState<{id:number;time:string;label:string;enabled:boolean}[]>([])
  const [alarmTime,setAlarmTime]=useState('07:00')
  const [alarmLabel,setAlarmLabel]=useState('Wake up')
  const [elapsed,setElapsed]=useState(0)
  const [running,setRunning]=useState(false)
  const [timerInput,setTimerInput]=useState('05:00')
  const [timerLeft,setTimerLeft]=useState(300)
  const [timerRunning,setTimerRunning]=useState(false)
  const [showSettings,setShowSettings]=useState(false)
  const [laps,setLaps]=useState<number[]>([])
  useEffect(()=>{const id=setInterval(()=>setNow(new Date()),250);return()=>clearInterval(id)},[])
  useEffect(()=>{if(!running)return;const start=Date.now()-elapsed;const id=setInterval(()=>setElapsed(Date.now()-start),31);return()=>clearInterval(id)},[running])
  useEffect(()=>{if(!timerRunning)return;const id=setInterval(()=>setTimerLeft(v=>{if(v<=1){setTimerRunning(false);return 0}return v-1}),1000);return()=>clearInterval(id)},[timerRunning])
  const time=useMemo(()=>now.toLocaleTimeString('en-GB',{hour12:!format24,hour:'2-digit',minute:'2-digit',second:'2-digit'}),[now,format24])
  const date=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})
  const addAlarm=()=>{if(!alarmTime)return;setAlarms(a=>[...a,{id:Date.now(),time:alarmTime,label:alarmLabel||'Alarm',enabled:true}])}
  const startTimer=()=>{const [m,s]=timerInput.split(':').map(Number);setTimerLeft(Math.max(0,(m||0)*60+(s||0)));setTimerRunning(true)}
  return <main className={dark?'app dark':'app light'}>
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Clock3 size={21}/></div><div><strong>OMAR<span>CLOCK</span></strong><small>MAKE EVERY SECOND COUNT</small></div></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{tabs.map(({name,icon:Icon})=><button key={name} className={tab===name?'nav-item active':'nav-item'} onClick={()=>setTab(name)}><Icon size={18}/><span>{name}</span>{name==='Alarm'&&alarms.length>0&&<em>{alarms.length}</em>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="quote-mark">“</div><p>Time is the most valuable thing a person can spend.</p><small>— THEOPHRASTUS</small><div className="version">OMAR CLOCK <span>v1.0</span></div></div>
    </aside>
    <section className="content">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{tab}</b></div><div className="top-actions"><span className="live-dot"/> <span className="live-text">LOCAL TIME</span><button className="icon-btn" onClick={()=>setShowSettings(!showSettings)} aria-label="Settings"><Settings2 size={19}/></button><button className="icon-btn" onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button></div></header>
      {showSettings&&<div className="settings-pop"><strong>Quick settings</strong><label><span>24-hour format</span><input type="checkbox" checked={format24} onChange={e=>setFormat24(e.target.checked)}/></label><label><span>Dark appearance</span><input type="checkbox" checked={dark} onChange={e=>setDark(e.target.checked)}/></label></div>}
      <div className="page">
        <div className="page-heading"><div><div className="eyebrow">YOUR PERSONAL TIMEKEEPER</div><h1>{tab==='Clock'?'Good day.':tab==='World clock'?'Around the world.':tab==='Stopwatch'?'Every moment counts.':tab==='Timer'?'Stay on track.':'Never miss a moment.'}</h1><p>{tab==='Clock'?'A little more mindful, one second at a time.':tab==='Alarm'?'Set a reminder for what matters.':tab==='Stopwatch'?'Measure the moments that matter.':tab==='Timer'?'Set a focus session and make it count.':'Keep an eye on time, wherever life takes you.'}</p></div><div className="date-chip"><Sun size={16}/><span>{date}</span></div></div>
        {tab==='Clock'&&<div className="clock-layout"><div className="clock-card"><div className="card-top"><span><i className="pulse"/> LIVE DIGITAL CLOCK</span><span className="timezone">EAT · UTC+3</span></div><div className="digital-time">{time.split(':').slice(0,2).join(':')}<span className="seconds">:{time.split(':')[2]?.split(' ')[0]}</span><small>{time.slice(-2)}</small></div><div className="clock-divider"/><div className="clock-footer"><div><span className="muted">TODAY</span><strong>{date}</strong></div><div className="utc">UTC +03:00</div></div><div className="clock-glow"/></div><div className="side-card"><div className="mini-icon"><Sun size={19}/></div><div className="eyebrow">A MOMENT IN TIME</div><h3>{now.getHours()<12?'A fresh start.':now.getHours()<17?'Make today count.':'Wind down well.'}</h3><p>Every new second is a chance to make progress. Take yours.</p><div className="mini-rule"/><div className="mini-row"><span>Day of the year</span><b>{Math.ceil((now.getTime()-new Date(now.getFullYear(),0,1).getTime())/86400000)} / 365</b></div><div className="mini-row"><span>Week number</span><b>{Math.ceil((((now.getTime()-new Date(now.getFullYear(),0,1).getTime())/86400000)+new Date(now.getFullYear(),0,1).getDay()+1)/7)}</b></div></div></div>}
        {tab==='Alarm'&&<div className="tool-card"><div className="tool-head"><div><h2>Your alarms</h2><p>Build a routine that works for you.</p></div><div className="round-icon"><Bell size={20}/></div></div><div className="alarm-create"><div className="field"><label>TIME</label><input type="time" value={alarmTime} onChange={e=>setAlarmTime(e.target.value)}/></div><div className="field grow"><label>LABEL</label><input value={alarmLabel} onChange={e=>setAlarmLabel(e.target.value)} placeholder="Give your alarm a name"/></div><button className="primary-btn" onClick={addAlarm}><Plus size={17}/> Add alarm</button></div><div className="list-title">SCHEDULED <span>{alarms.length} ALARMS</span></div>{alarms.length===0?<div className="empty"><AlarmClock size={30}/><strong>No alarms yet</strong><span>Add an alarm to start building your routine.</span></div>:alarms.map(a=><div className="alarm-row" key={a.id}><div className="alarm-time">{a.time}</div><div className="alarm-name">{a.label}<small>Daily alarm</small></div><input type="checkbox" checked={a.enabled} onChange={e=>setAlarms(old=>old.map(x=>x.id===a.id?{...x,enabled:e.target.checked}:x))}/><button className="icon-btn" onClick={()=>setAlarms(old=>old.filter(x=>x.id!==a.id))}><X size={17}/></button></div>)}</div>}
        {tab==='Stopwatch'&&<div className="tool-card centered"><div className="eyebrow">STOPWATCH</div><div className="stopwatch-time">{formatElapsed(elapsed)}</div><div className="stopwatch-actions"><button className="primary-btn" onClick={()=>setRunning(!running)}>{running?<Pause size={17}/>:<Play size={17}/>} {running?'Pause':'Start'}</button><button className="secondary-btn" onClick={()=>{setRunning(false);setElapsed(0);setLaps([])}}><RotateCcw size={17}/> Reset</button><button className="secondary-btn" disabled={!running} onClick={()=>setLaps(x=>[elapsed,...x])}>Lap</button></div>{laps.length>0&&<div className="laps">{laps.map((l,i)=><div key={i}><span>Lap {laps.length-i}</span><b>{formatElapsed(l)}</b></div>)}</div>}</div>}
        {tab==='Timer'&&<div className="tool-card centered"><div className="eyebrow">COUNTDOWN TIMER</div><div className="timer-display">{pad(Math.floor(timerLeft/60))}:{pad(timerLeft%60)}</div><div className="timer-entry"><label>SET DURATION</label><input value={timerInput} onChange={e=>setTimerInput(e.target.value)} disabled={timerRunning} placeholder="MM:SS"/></div><div className="stopwatch-actions"><button className="primary-btn" onClick={()=>timerRunning?setTimerRunning(false):startTimer()}>{timerRunning?<Pause size={17}/>:<Play size={17}/>} {timerRunning?'Pause':'Start timer'}</button><button className="secondary-btn" onClick={()=>{setTimerRunning(false);const [m,s]=timerInput.split(':').map(Number);setTimerLeft((m||0)*60+(s||0))}}><RotateCcw size={17}/> Reset</button></div>{timerLeft===0&&<p className="timer-done">Time's up. Well done!</p>}</div>}
        {tab==='World clock'&&<div className="world-grid">{[{city:'Nairobi',country:'Kenya',zone:'Africa/Nairobi'},{city:'London',country:'United Kingdom',zone:'Europe/London'},{city:'New York',country:'United States',zone:'America/New_York'},{city:'Dubai',country:'United Arab Emirates',zone:'Asia/Dubai'},{city:'Tokyo',country:'Japan',zone:'Asia/Tokyo'},{city:'Sydney',country:'Australia',zone:'Australia/Sydney'}].map(c=><div className="world-card" key={c.city}><div><strong>{c.city}</strong><small>{c.country}</small></div><b>{now.toLocaleTimeString('en-GB',{timeZone:c.zone,hour:'2-digit',minute:'2-digit',hour12:!format24})}</b><span>{now.toLocaleDateString('en-US',{timeZone:c.zone,weekday:'short',month:'short',day:'numeric'})}</span></div>)}</div>}
        <footer className="page-footer"><span>DESIGNED TO KEEP YOU IN RHYTHM.</span><span>© {now.getFullYear()} OMAR CLOCK</span></footer>
      </div>
    </section>
  </main>
}