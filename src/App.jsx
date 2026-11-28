import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";

const palette=[{name:"Midnight",value:"#18263b"},{name:"Charcoal",value:"#34383e"},{name:"Sand",value:"#b8a184"},{name:"Olive",value:"#59624b"},{name:"Burgundy",value:"#682c3b"},{name:"Blue",value:"#315c91"}];

function Mannequin({jacket,shirt,trousers}){
 return <group position={[0,-1.1,0]}>
  <mesh position={[0,1.95,0]}><sphereGeometry args={[.28,32,32]}/><meshStandardMaterial color="#d8b89b"/></mesh>
  <mesh position={[0,1.55,0]}><cylinderGeometry args={[.18,.22,.42,32]}/><meshStandardMaterial color="#d8b89b"/></mesh>
  <mesh position={[0,1.02,0]}><capsuleGeometry args={[.42,.55,8,20]}/><meshStandardMaterial color={shirt} roughness={.82}/></mesh>
  {jacket&&<group>
   <mesh position={[0,1.1,.02]}><boxGeometry args={[.94,.82,.34]}/><meshStandardMaterial color={jacket} roughness={.68}/></mesh>
   <mesh position={[0,1.08,.2]}><boxGeometry args={[.035,.65,.025]}/><meshStandardMaterial color="#d9d2c5"/></mesh>
   <mesh position={[-.24,1.36,.2]} rotation={[0,0,-.18]}><boxGeometry args={[.25,.36,.035]}/><meshStandardMaterial color={jacket}/></mesh>
   <mesh position={[.24,1.36,.2]} rotation={[0,0,.18]}><boxGeometry args={[.25,.36,.035]}/><meshStandardMaterial color={jacket}/></mesh>
   {[.9,1.08,1.26].map(y=><mesh key={y} position={[.08,y,.23]}><sphereGeometry args={[.025,12,12]}/><meshStandardMaterial color="#d5bd8a" metalness={.5}/></mesh>)}
  </group>}
  <mesh position={[-.23,.34,0]}><capsuleGeometry args={[.17,.75,8,16]}/><meshStandardMaterial color={trousers}/></mesh>
  <mesh position={[.23,.34,0]}><capsuleGeometry args={[.17,.75,8,16]}/><meshStandardMaterial color={trousers}/></mesh>
  <mesh position={[-.23,-.16,.08]}><boxGeometry args={[.25,.12,.42]}/><meshStandardMaterial color="#24272b"/></mesh>
  <mesh position={[.23,-.16,.08]}><boxGeometry args={[.25,.12,.42]}/><meshStandardMaterial color="#24272b"/></mesh>
  <mesh position={[-.48,1.05,0]} rotation={[0,0,-.2]}><capsuleGeometry args={[.12,.55,8,16]}/><meshStandardMaterial color={jacket||shirt}/></mesh>
  <mesh position={[.48,1.05,0]} rotation={[0,0,.2]}><capsuleGeometry args={[.12,.55,8,16]}/><meshStandardMaterial color={jacket||shirt}/></mesh>
 </group>;
}

export default function App(){
 const [jacket,setJacket]=useState(palette[0].value),[shirt,setShirt]=useState("#f4f0e8"),[trousers,setTrousers]=useState("#283344"),[showJacket,setShowJacket]=useState(true),[saved,setSaved]=useState(false),[designName,setDesignName]=useState("My custom suit");
 const paletteControl=(label,value,setter)=><section className="control"><div className="control-head"><span>{label}</span><small>{palette.find(p=>p.value===value)?.name||"Custom"}</small></div><div className="swatches">{palette.map(p=><button key={p.value} title={p.name} aria-label={p.name} className={value===p.value?"swatch active":"swatch"} style={{background:p.value}} onClick={()=>setter(p.value)}/>)}</div></section>;
 return <main className="app-shell">
  <header><a className="brand" href="#"><span className="brand-mark">T</span> TAILOR<span>STUDIO</span><sup>BETA</sup></a><div className="header-note">3D CUSTOM FIT EXPERIENCE</div></header>
  <div className="workspace"><section className="preview">
   <div className="preview-top"><div><p className="eyebrow">YOUR DESIGN</p><h1>Made to <em>measure.</em></h1></div><span className="live-pill">● LIVE PREVIEW</span></div>
   <div className="canvas-wrap"><Canvas camera={{position:[3.4,2.2,5.4],fov:36}}><ambientLight intensity={1.3}/><directionalLight position={[4,6,4]} intensity={2} castShadow/><Environment preset="studio"/><Mannequin jacket={showJacket?jacket:null} shirt={shirt} trousers={trousers}/><ContactShadows position={[0,-1.28,0]} opacity={.35} scale={5} blur={2}/><OrbitControls enablePan={false} minDistance={3.5} maxDistance={8} target={[0,.8,0]}/></Canvas><div className="drag-hint">↻ DRAG TO ROTATE · SCROLL TO ZOOM</div></div>
   <div className="preview-footer"><span>LOOK 001 / BESPOKE FORMAL</span><span>3D GARMENT MOCKUP</span></div>
  </section>
  <aside className="editor"><div className="editor-heading"><div><p className="eyebrow">DESIGN CONFIGURATOR</p><h2>Build your look</h2></div><span className="step">01 <i>/ 03</i></span></div>
   <label className="name-field">DESIGN NAME<input value={designName} onChange={e=>setDesignName(e.target.value)}/></label>
   <div className="toggle-row"><div><strong>Suit jacket</strong><small>Two-piece tailored jacket</small></div><button className={showJacket?"toggle on":"toggle"} onClick={()=>setShowJacket(!showJacket)} aria-label="Toggle jacket"><span/></button></div>
   {showJacket&&paletteControl("JACKET COLOR",jacket,setJacket)}{paletteControl("SHIRT COLOR",shirt,setShirt)}{paletteControl("TROUSER COLOR",trousers,setTrousers)}
   <div className="fabric-note"><span>✦</span><div><strong>Fabric & fit coming next</strong><p>Beta preview: color and silhouette controls are active.</p></div></div>
   <button className="save-button" onClick={()=>{setSaved(true);try{localStorage.setItem("tailor-studio-design",JSON.stringify({name:designName,jacket:showJacket?jacket:null,shirt,trousers}));}catch{}}}>Save design <span>↗</span></button>
   {saved&&<p className="saved-message">✓ Design saved in this browser</p>}<p className="privacy">Your design stays on this device for this beta.</p>
  </aside></div><footer><span>TAILOR STUDIO © 2026</span><span>CRAFTED FOR YOUR NEXT FIT</span></footer>
 </main>;
}