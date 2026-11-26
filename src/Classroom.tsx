import { useMemo, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import ActivationExplorer from './ActivationExplorer';
import MultiLayerNetwork from './MultiLayerNetwork';
import { Activity, ArrowLeft, ArrowRight, BookOpen, CheckCircle2, RotateCcw, SlidersHorizontal, Sparkles, Zap } from 'lucide-react';

type Activation = 'sigmoid' | 'relu' | 'tanh' | 'linear';
const activate = (x:number, kind:Activation) => kind === 'sigmoid' ? 1/(1+Math.exp(-x)) : kind === 'relu' ? Math.max(0,x) : kind === 'tanh' ? Math.tanh(x) : x;
const fmt = (n:number) => Number.isFinite(n) ? (Math.abs(n) < 0.0001 ? '0.0000' : n.toFixed(4)) : '—';

export default function Classroom(){
  const [inputs,setInputs] = useState([0.8,0.4,0.9]);
  const [weights,setWeights] = useState([0.5,-0.3,0.8]);
  const [bias,setBias] = useState(0.1);
  const [activation,setActivation] = useState<Activation>('sigmoid');
  const [lesson,setLesson] = useState(0);
  const [showSteps,setShowSteps] = useState(true);
  const [completed,setCompleted] = useState(false);
  const [classroomTab,setClassroomTab] = useState<'neuron'|'network'|'activation'>('neuron');
  const z = useMemo(()=>inputs.reduce((sum,x,i)=>sum+x*weights[i],bias),[inputs,weights,bias]);
  const output = activate(z,activation);
  const lessons = [
    {title:'Meet the artificial neuron',tag:'FOUNDATION',body:'An artificial neuron receives numerical inputs, scales each one by a weight, adds a bias, and passes the result through an activation function.',focus:'A neuron is a small mathematical unit. Networks become powerful by connecting many of these units.'},
    {title:'Inputs and weights',tag:'PARAMETERS',body:'Inputs describe the information arriving at the neuron. Each weight controls how strongly its corresponding input contributes to the total.',focus:'Positive weights increase the weighted sum. Negative weights decrease it. A weight near zero has little influence.'},
    {title:'The bias term',tag:'OFFSET',body:'The bias is an adjustable value added to the weighted sum. It lets a neuron shift its response rather than forcing the decision boundary through zero.',focus:'Changing the bias moves the activation response even when the inputs stay the same.'},
    {title:'Activation functions',tag:'NON-LINEARITY',body:'The activation function transforms the weighted sum. Non-linear activations let stacked layers represent complex relationships.',focus:'Sigmoid maps to 0–1, tanh maps to −1–1, and ReLU clips negative values to zero.'}
  ];
  const update=(setter:Dispatch<SetStateAction<number[]>>,index:number,value:number)=>setter(old=>old.map((v,i)=>i===index?value:v));
  const reset=()=>{setInputs([0.8,0.4,0.9]);setWeights([0.5,-0.3,0.8]);setBias(0.1);setActivation('sigmoid')};
  return <div className="classroom-page">
    <div className="classroom-tabs" role="tablist" aria-label="Classroom lessons">
      <button className={classroomTab==='neuron'?'active':''} onClick={()=>setClassroomTab('neuron')}>Artificial neuron</button>
      <button className={classroomTab==='network'?'active':''} onClick={()=>setClassroomTab('network')}>Multi-layer network</button>
      <button className={classroomTab==='activation'?'active':''} onClick={()=>setClassroomTab('activation')}>Activation functions</button>
    </div>
    {classroomTab==='network' ? <MultiLayerNetwork/> : classroomTab==='activation' ? <ActivationExplorer/> : <>

    <div className="classroom-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/> INTERACTIVE CLASSROOM · MODULE 01</div><h1>Inside an artificial neuron</h1><p className="page-subtitle">Change the parameters and watch a neuron calculate its output in real time.</p></div><div className="classroom-badge"><Sparkles size={15}/> Interactive simulation</div></div>
    <div className="lesson-progress"><div><span>YOUR LESSON</span><strong> {lesson+1} of {lessons.length}</strong></div><div className="lesson-progress-track"><i style={{width:`${(lesson+1)/lessons.length*100}%`}}/></div><span>{Math.round((lesson+1)/lessons.length*100)}%</span></div>
    <div className="classroom-grid">
      <section className="classroom-main">
        <div className="sim-card">
          <div className="sim-card-head"><div><span className="section-kicker">LIVE NEURON MODEL</span><h2>Forward computation</h2></div><button className="secondary-btn" onClick={reset}><RotateCcw size={14}/> Reset values</button></div>
          <div className="neuron-canvas">
            <div className="input-stack">{inputs.map((v,i)=><div className="neuron-input" key={i}><span className="input-name">x{i+1}</span><strong>{fmt(v)}</strong><small>INPUT</small></div>)}</div>
            <svg className="neuron-wires" viewBox="0 0 500 250" preserveAspectRatio="none" aria-hidden="true">{inputs.map((_,i)=><g key={i}><path d={`M 55 ${42+i*83} Q 240 ${42+i*83} 405 125`} /><circle cx="405" cy="125" r="3"/></g>)}</svg>
            <div className="weight-stack">{weights.map((v,i)=><div className="weight-pill" key={i}><span>w{i+1}</span><b>{v.toFixed(2)}</b></div>)}</div>
            <div className="neuron-node"><div className="neuron-core"><Activity size={27}/></div><strong>Σ + f</strong><small>NEURON</small></div>
            <div className="output-node"><span>OUTPUT</span><strong>{fmt(output)}</strong><small>{activation.toUpperCase()}</small></div>
          </div>
          <div className="formula-strip"><span>z = Σ (xᵢ × wᵢ) + b</span><span className="formula-equals">{inputs.map((v,i)=>`${fmt(v)}×${fmt(weights[i])}`).join(' + ')} + {fmt(bias)} = <b>{fmt(z)}</b></span></div>
          <div className="result-strip"><div className="result-icon"><Zap size={18}/></div><div><span>ACTIVATED OUTPUT</span><strong>{fmt(output)}</strong></div><div className="result-function">{activation}({fmt(z)})</div></div>
        </div>
        <div className="controls-card">
          <div className="sim-card-head"><div><span className="section-kicker">EXPERIMENT CONTROLS</span><h2>Adjust neuron parameters</h2></div><SlidersHorizontal size={18} className="muted-icon"/></div>
          <div className="parameter-grid">{inputs.map((v,i)=><div className="parameter" key={`x${i}`}><div className="parameter-label"><label htmlFor={`input-${i}`}>Input x{i+1}</label><output>{v.toFixed(2)}</output></div><input id={`input-${i}`} type="range" min="-1" max="1" step="0.05" value={v} onChange={e=>update(setInputs,i,Number(e.target.value))}/><div className="range-ends"><span>−1.00</span><span>1.00</span></div></div>)}
          {weights.map((v,i)=><div className="parameter" key={`w${i}`}><div className="parameter-label"><label htmlFor={`weight-${i}`}>Weight w{i+1}</label><output>{v.toFixed(2)}</output></div><input id={`weight-${i}`} type="range" min="-1" max="1" step="0.05" value={v} onChange={e=>update(setWeights,i,Number(e.target.value))}/><div className="range-ends"><span>−1.00</span><span>1.00</span></div></div>)}</div>
          <div className="parameter bias-control"><div className="parameter-label"><label htmlFor="bias">Bias (b)</label><output>{bias.toFixed(2)}</output></div><input id="bias" type="range" min="-1" max="1" step="0.05" value={bias} onChange={e=>setBias(Number(e.target.value))}/><div className="range-ends"><span>−1.00</span><span>1.00</span></div></div>
          <div className="activation-control"><label htmlFor="activation">Activation function</label><select id="activation" value={activation} onChange={e=>setActivation(e.target.value as Activation)}><option value="sigmoid">Sigmoid · output 0 to 1</option><option value="relu">ReLU · max(0, z)</option><option value="tanh">Tanh · output −1 to 1</option><option value="linear">Linear · unchanged z</option></select></div>
        </div>
        <div className="steps-card"><button className="steps-toggle" onClick={()=>setShowSteps(!showSteps)}><span><BookOpen size={17}/> Calculation breakdown</span><span>{showSteps?'Hide':'Show'} steps</span></button>{showSteps&&<div className="calculation-steps"><div><b>01</b><span>Multiply each input by its weight</span><strong>{inputs.map((v,i)=>fmt(v*weights[i])).join(' · ')}</strong></div><div><b>02</b><span>Add the weighted values and bias</span><strong>{fmt(z)}</strong></div><div><b>03</b><span>Apply {activation} activation</span><strong>{fmt(output)}</strong></div></div>}</div>
      </section>
      <aside className="classroom-side">
        <div className="lesson-card"><div className="lesson-card-top"><span>{lessons[lesson].tag}</span><span>{String(lesson+1).padStart(2,'0')}</span></div><h2>{lessons[lesson].title}</h2><p>{lessons[lesson].body}</p><div className="key-insight"><Sparkles size={16}/><span>{lessons[lesson].focus}</span></div><div className="lesson-nav"><button className="secondary-btn" disabled={lesson===0} onClick={()=>setLesson(l=>l-1)}><ArrowLeft size={14}/> Previous</button><button className="primary-btn" onClick={()=>{if(lesson===lessons.length-1)setCompleted(true);else setLesson(l=>l+1)}}>{lesson===lessons.length-1?'Complete lesson':'Next lesson'} <ArrowRight size={14}/></button></div>{completed&&<div className="complete-note"><CheckCircle2 size={16}/> Lesson marked complete in this session.</div>}</div>
        <div className="concept-card"><div className="concept-icon"><Activity size={18}/></div><strong>Remember this</strong><p>A neuron computes a weighted sum, adds a bias, then applies an activation function.</p><div className="concept-equation">output = f(x · w + b)</div></div>
        <div className="simulation-note"><span className="status-dot"/> Educational simulation <p>These values are calculated locally for learning. They are not results from a trained machine-learning model.</p></div>
      </aside>
    </div>
    <ActivationExplorer />
    </>}
  </div>;
}
