import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Layers3, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';

type Act = 'relu' | 'tanh' | 'sigmoid' | 'linear';
const activation = (x:number, a:Act) => a==='relu'?Math.max(0,x):a==='tanh'?Math.tanh(x):a==='sigmoid'?1/(1+Math.exp(-x)):x;
const fmt=(n:number)=>Number.isFinite(n)?n.toFixed(3):'—';
const weight=(layer:number, neuron:number, input:number)=>Math.sin((layer+1)*17+(neuron+1)*7+(input+1)*3)*0.85;
const bias=(layer:number, neuron:number)=>Math.cos((layer+1)*11+(neuron+1)*5)*0.18;

export default function MultiLayerNetwork(){
  const [x,setX]=useState([0.7,-0.4]);
  const [hidden,setHidden]=useState(3);
  const [layers,setLayers]=useState(2);
  const [act,setAct]=useState<Act>('relu');
  const [scale,setScale]=useState(1);
  const [step,setStep]=useState(0);
  const [showMath,setShowMath]=useState(true);
  const [outputMode,setOutputMode]=useState<'regression'|'binary'>('regression');
  const result=useMemo(()=>{
    const layerSizes=[hidden,...(layers===2?[hidden]:[])];
    let previous=x;
    const calculated=layerSizes.map((count,l)=>{
      const rows=Array.from({length:count},(_,j)=>{
        const ws=previous.map((_,i)=>weight(l,j,i)*scale);
        const b=bias(l,j)*scale;
        const z=previous.reduce((sum,v,i)=>sum+v*ws[i],b);
        return {inputs:[...previous],weights:ws,bias:b,z,out:activation(z,act)};
      });
      previous=rows.map(r=>r.out);
      return rows;
    });
    const outputWeights=previous.map((_,i)=>weight(3,0,i)*scale);
    const outputBias=bias(3,0)*scale;
    const outputZ=previous.reduce((sum,v,i)=>sum+v*outputWeights[i],outputBias);
    const output=outputMode==='binary'?activation(outputZ,'sigmoid'):outputZ;
    return {calculated,outputWeights,outputBias,outputZ,output};
  },[x,hidden,layers,act,scale,outputMode]);
  const reset=()=>{setX([0.7,-0.4]);setHidden(3);setLayers(2);setAct('relu');setScale(1);setStep(0);setOutputMode('regression')};
  const maxStep=layers+1;
  const descriptions=[
    'The input layer holds the features. It does not learn or transform them; it passes the values into the first hidden layer.',
    'Each hidden neuron multiplies every incoming value by its own weight, adds its own bias, and applies the selected activation function.',
    'If a second hidden layer is enabled, it receives the first hidden layer outputs and performs another complete set of neuron calculations.',
    'The output layer combines the final hidden representation to produce the network prediction. Regression leaves this output linear; binary mode applies sigmoid.'
  ];
  return <section className="mln-page">
    <div className="classroom-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/> INTERACTIVE CLASSROOM · MODULE 02</div><h1>Multi-layer neural networks</h1><p className="page-subtitle">Build a small fully connected network and follow every calculation from input to prediction.</p></div><div className="classroom-badge"><Layers3 size={15}/> Forward propagation</div></div>
    <div className="mln-intro"><div><span className="section-kicker">THE BIG IDEA</span><h2>A network is a sequence of connected calculations.</h2><p>One neuron can learn a simple relationship. By arranging many neurons into layers, each layer can transform the representation it receives. Forward propagation is the process of passing data through those layers to calculate a prediction.</p></div><div className="mln-equation">a⁽ˡ⁾ = f(W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾)</div></div>
    <div className="mln-controls sim-card">
      <div className="sim-card-head"><div><span className="section-kicker">NETWORK DESIGN</span><h2>Configure your architecture</h2></div><button className="secondary-btn" onClick={reset}><RotateCcw size={14}/> Reset</button></div>
      <div className="mln-control-grid">
        <div className="parameter"><div className="parameter-label"><label>Neurons in each hidden layer</label><output>{hidden}</output></div><input type="range" min="2" max="5" step="1" value={hidden} onChange={e=>setHidden(+e.target.value)}/><div className="range-ends"><span>2</span><span>5</span></div></div>
        <div className="parameter"><div className="parameter-label"><label>Hidden layers</label><output>{layers}</output></div><input type="range" min="1" max="2" step="1" value={layers} onChange={e=>{setLayers(+e.target.value);setStep(0)}}/><div className="range-ends"><span>1</span><span>2</span></div></div>
        <div className="activation-control"><label>Hidden-layer activation</label><select value={act} onChange={e=>setAct(e.target.value as Act)}><option value="relu">ReLU</option><option value="tanh">Tanh</option><option value="sigmoid">Sigmoid</option><option value="linear">Linear</option></select></div>
        <div className="parameter"><div className="parameter-label"><label>Weight and bias scale</label><output>{scale.toFixed(2)}×</output></div><input type="range" min="0.25" max="2" step="0.05" value={scale} onChange={e=>setScale(+e.target.value)}/><div className="range-ends"><span>0.25×</span><span>2.00×</span></div></div>
      </div>
      <div className="mln-inputs"><strong>Input features</strong>{x.map((v,i)=><div className="parameter" key={i}><div className="parameter-label"><label>Feature x{i+1}</label><output>{v.toFixed(2)}</output></div><input type="range" min="-1" max="1" step="0.05" value={v} onChange={e=>setX(old=>old.map((q,j)=>j===i?+e.target.value:q))}/></div>)}</div>
    </div>
    <div className="mln-architecture sim-card">
      <div className="sim-card-head"><div><span className="section-kicker">LIVE ARCHITECTURE</span><h2>How the layers connect</h2></div><span className="mln-count">{2} → {hidden}{layers===2?` → ${hidden}`:''} → 1</span></div>
      <div className="mln-layer-row">
        <div className="mln-layer"><b>INPUT</b>{x.map((v,i)=><div className="mln-node input" key={i}><small>x{i+1}</small><strong>{fmt(v)}</strong></div>)}</div>
        {result.calculated.map((layer,l)=><div className="mln-layer" key={l}><b>HIDDEN {l+1}</b>{layer.map((n,j)=><div className="mln-node hidden" key={j}><small>h{l+1}.{j+1}</small><strong>{fmt(n.out)}</strong></div>)}</div>)}
        <div className="mln-layer"><b>OUTPUT</b><div className="mln-node output"><small>ŷ</small><strong>{fmt(result.output)}</strong></div></div>
      </div>
      <p className="mln-caption">Each neuron in one layer receives a connection from every neuron in the previous layer. The displayed values update when you change the inputs or network settings.</p>
    </div>
    <div className="mln-work sim-card">
      <div className="sim-card-head"><div><span className="section-kicker">FOLLOW THE DATA</span><h2>Forward propagation walkthrough</h2></div><span className="mln-count">STEP {step+1} / {maxStep+1}</span></div>
      <div className="mln-stepper">{Array.from({length:maxStep+1},(_,i)=><button key={i} className={step===i?'active':''} onClick={()=>setStep(i)}>{i+1}</button>)}</div>
      <div className="mln-explanation"><div className="mln-step-title"><span>STEP {step+1}</span><h3>{step===0?'Input features':step===maxStep?'Output prediction':`Hidden layer ${step}`}</h3></div><p>{step===0?descriptions[0]:step===maxStep?descriptions[3]:descriptions[1]}</p>
      {step===0?<div className="mln-value-row">{x.map((v,i)=><span key={i}>x{i+1} = <b>{fmt(v)}</b></span>)}</div>:step===maxStep?<div className="mln-output-result"><span>NETWORK PREDICTION</span><strong>{fmt(result.output)}</strong><small>{outputMode==='binary'?'Sigmoid output, between 0 and 1':'Linear regression output, unbounded'}</small></div>:<div className="mln-neuron-grid">{result.calculated[step-1].map((n,j)=><article className="mln-neuron-detail" key={j}><b>Neuron {j+1}</b><div className="mln-calc-line">z = {n.inputs.map((v,i)=>`(${fmt(v)} × ${fmt(n.weights[i])})`).join(' + ')} + ({fmt(n.bias)})</div><div className="mln-calc-line">z = <b>{fmt(n.z)}</b></div><div className="mln-calc-line">{act}(z) = <strong>{fmt(n.out)}</strong></div></article>)}</div>}
      <div className="mln-step-actions"><button className="secondary-btn" disabled={step===0} onClick={()=>setStep(s=>s-1)}>Previous step</button><button className="primary-btn" disabled={step===maxStep} onClick={()=>setStep(s=>s+1)}>Next step <ArrowRight size={14}/></button></div></div>
    </div>
    <div className="mln-explain-grid">
      <article className="lesson-card"><div className="lesson-card-top"><span>CORE CONCEPT</span><span>01</span></div><h2>What is a hidden layer?</h2><p>A hidden layer is called hidden because it sits between the network's inputs and outputs. Its activations are internal representations: the network constructs them to make useful patterns easier for later layers to use.</p><div className="key-insight"><Sparkles size={16}/><span>Hidden does not mean mysterious. It simply means the layer's values are not the original inputs or the final prediction.</span></div></article>
      <article className="lesson-card"><div className="lesson-card-top"><span>WHY DEPTH MATTERS</span><span>02</span></div><h2>Why use more than one layer?</h2><p>Early layers can detect simpler combinations of input features. Later layers can combine those intermediate signals into more complex representations. This is a useful way to think about depth, although what each layer learns depends on the data and training.</p><div className="key-insight"><BookOpen size={16}/><span>Depth gives a model the ability to build a sequence of transformations instead of relying on one transformation alone.</span></div></article>
    </div>
    <div className="mln-work sim-card">
      <div className="sim-card-head"><div><span className="section-kicker">MATHEMATICAL VIEW</span><h2>From one neuron to matrix operations</h2></div><SlidersHorizontal size={18} className="muted-icon"/></div>
      <p className="mln-math-copy">For one neuron, we calculate a weighted sum. For an entire layer, we do the same operation for every neuron at once. The weight matrix stores all those connections, and the bias vector stores one bias per neuron.</p>
      <div className="mln-equation large">z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾</div><div className="mln-equation large">a⁽¹⁾ = f(z⁽¹⁾)</div>
      <button className="steps-toggle" onClick={()=>setShowMath(!showMath)}><span><BookOpen size={17}/> Matrix dimensions and meaning</span><span>{showMath?'Hide':'Show'} explanation</span></button>
      {showMath&&<div className="calculation-steps"><div><b>W</b><span>Weight matrix: one row per destination neuron and one column per incoming value.</span><strong>{hidden} × {x.length}</strong></div><div><b>x</b><span>Input vector: one value for each input feature.</span><strong>{x.length} × 1</strong></div><div><b>b</b><span>Bias vector: one adjustable offset for each destination neuron.</span><strong>{hidden} × 1</strong></div></div>}
    </div>
    <div className="mln-output-config"><label>Output task</label><select value={outputMode} onChange={e=>setOutputMode(e.target.value as 'regression'|'binary')}><option value="regression">Regression · linear output</option><option value="binary">Binary classification · sigmoid output</option></select><p>{outputMode==='binary'?'The output is transformed by sigmoid, producing a score between 0 and 1. A threshold such as 0.5 can be used for a class decision, depending on the application.':'The output is linear, so the network can predict any real number. This is a common setup for regression targets.'}</p></div>
    <div className="simulation-note"><span className="status-dot"/> Educational simulation <p>Weights and biases in this demonstration are deterministic example values, not learned parameters. Changing their scale illustrates how parameters affect forward computation; this is not model training.</p></div>
  </section>;
}
