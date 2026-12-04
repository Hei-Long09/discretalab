import { useSearchParams, Link } from 'react-router-dom';
import { BookOpen, FlaskConical, Pencil, Trophy, Sparkles } from 'lucide-react';
import { LabIcon } from '../../components/MathArt';
import { generate } from './generators';
import { useGraph } from './hooks/useGraph';
import { useProgress } from './hooks/useProgress';
import Learn from './components/Learn';
import GraphEditor from './components/GraphEditor';
import Practice from './components/Practice';
import Challenges from './components/Challenges';
import './graph-theory.css';
const tabs=[{id:'aprende',label:'Aprende',icon:BookOpen},{id:'experimenta',label:'Experimenta',icon:FlaskConical},{id:'practica',label:'Practica',icon:Pencil},{id:'desafios',label:'Desafíos',icon:Trophy}];
export default function GraphTheoryPage(){const [params,setParams]=useSearchParams();const selected=params.get('tab')||'aprende';const tab=tabs.some(t=>t.id===selected)?selected:'aprende';const editor=useGraph(generate('example'));const progress=useProgress();return <div className="content-page graph-theory-page"><div className="breadcrumb"><Link to="/">Inicio</Link><span>/</span><span>Teoría de Grafos</span></div><section className="lab-intro grafos"><LabIcon id="grafos"/><div><span className="eyebrow">CONECTA IDEAS. DESCUBRE ESTRUCTURAS.</span><h1>Teoría de Grafos</h1><p>Aprende, construye y descubre la matemática que conecta nuestro mundo.</p></div><div className="course-xp"><Sparkles size={19}/><strong>{progress.xp} XP</strong><span>Nivel {progress.level}</span></div></section><div className="tabs" role="tablist" aria-label="Secciones del laboratorio">{tabs.map(({id,label,icon:Icon},i)=><button key={id} id={`tab-${id}`} role="tab" aria-selected={id===tab} aria-controls="graph-tab-panel" tabIndex={id===tab?0:-1} onClick={()=>setParams({tab:id})} onKeyDown={event=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?3:(i+(event.key==='ArrowRight'?1:3))%4;setParams({tab:tabs[next].id});document.getElementById(`tab-${tabs[next].id}`)?.focus();}}}><Icon size={20}/>{label}</button>)}</div><div className="graph-tab-panel" id="graph-tab-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
{/* Keep the experiment mounted so edits and history survive tab changes. */}
<div hidden={tab!=='aprende'}>{tab==='aprende'&&<Learn progress={progress}/>}</div><div hidden={tab!=='experimenta'}><GraphEditor {...editor} onChange={editor.set} active={tab==='experimenta'}/></div><div hidden={tab!=='practica'}>{tab==='practica'&&<Practice progress={progress}/>}</div><div hidden={tab!=='desafios'}>{tab==='desafios'&&<Challenges progress={progress}/>}</div></div><p className="course-storage">{progress.storage?'Progreso guardado en este navegador. No necesitas una cuenta.':'El navegador bloqueó el almacenamiento local. Puedes seguir trabajando; el progreso no persistirá al cerrar.'}</p></div>}

