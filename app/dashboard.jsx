"use client";

import { useState } from "react";
import { records } from "./records.mjs";

const labels = ["Chrome","Firefox","Safari"];
const types = [...new Set(records.map(([,type])=>type))].sort();

export default function Dashboard() {
 const [term,setTerm] = useState("");
 const [type,setType] = useState("");
 const [platform,setPlatform] = useState("desktop");
 const [page,setPage] = useState(0);
 const [property,setProperty] = useState("display");
 const [value,setValue] = useState("grid");
 const [native,setNative] = useState("");
 const [sample,setSample] = useState("declaration");
 const needle=term.trim().toLowerCase();
 const matches=records.filter(([name,kind])=>name.toLowerCase().includes(needle)&&(!type||type===kind));
 const size=24;
 const pages=Math.ceil(matches.length/size);
 return <div className="workbench">
   <section className="panel" aria-labelledby="catalog">
     <h2 id="catalog">Compatibility catalog</h2>
     <div className="toolbar" style={{marginTop:16}}>
       <label className="grow">Search CSS features<input type="search" placeholder="@container or :has" value={term} onChange={e=>{setTerm(e.target.value);setPage(0);}}/></label>
       <label>Feature type<select value={type} onChange={e=>{setType(e.target.value);setPage(0);}}><option value="">All types</option>{types.map(kind=><option key={kind}>{kind}</option>)}</select></label>
       <label>Browser platform<select value={platform} onChange={e=>setPlatform(e.target.value)}><option value="desktop">Desktop</option><option value="mobile">Mobile</option></select></label>
     </div>
     <p className="result">{matches.length} features. Versions indicate when support first appeared. Open MDN for limitations.</p>
     <div className="table"><table><thead><tr><th scope="col">Feature</th>
       {labels.map((label,i)=><th scope="col" key={label}>{label}{platform==="mobile" ? (i===2?" iOS":" Android") : ""}</th>)}</tr></thead><tbody>
       {matches.slice(page*size,(page+1)*size).map(([name,kind,url,...versions])=><tr key={name}><th scope="row">
         <a href={url}><code>{name}</code></a><br/><small className="muted">{kind}</small></th>
         {versions.slice(platform==="mobile"?3:0,platform==="mobile"?6:3).map((version,i)=><td className="mono" key={labels[i]}>{version}</td>)}</tr>)}
     </tbody></table></div>
     {pages>1 && <div className="row" style={{marginTop:16}}><button onClick={()=>setPage(page-1)} disabled={!page}>Previous</button>
       <span>Page {page+1} of {pages}</span><button disabled={page+1>=pages} onClick={()=>setPage(page+1)}>Next</button></div>}
   </section>
   <section className="panel" aria-labelledby="check">
     <h2 id="check">Check syntax in this browser</h2>
     <form className="toolbar" style={{marginTop:16}} onSubmit={e=>{
       e.preventDefault();
       const accepts = sample === "selector" ? CSS.supports("selector("+value.trim()+")") : CSS.supports(property.trim(),value.trim());
       setNative((accepts ? "This browser accepts that " : "This browser does not accept that ") + sample + ".");
     }}>
       <label>Check type<select value={sample} onChange={e=>{setSample(e.target.value);setValue(e.target.value==="selector"?":has(img)":"grid");setNative("");}}><option value="declaration">Declaration</option><option value="selector">Selector</option></select></label>
       {sample==="declaration" && <label className="grow">Property<input required value={property} onChange={e=>{setProperty(e.target.value);setNative("");}}/></label>}
       <label className="grow">{sample==="selector"?"Selector":"Value"}<input required value={value} onChange={e=>{setValue(e.target.value);setNative("");}}/></label>
       <button className="primary" type="submit">Check syntax</button>
     </form>
     <p className="result" role="status">{native || "This checks supported syntax in your browser. Rendering can still vary."}</p>
   </section>
 </div>;
}
