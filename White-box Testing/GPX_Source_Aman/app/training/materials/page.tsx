"use client";
import {useMemo,useState} from "react";
const MATERIALS=[{id:"M-01",name:"Panduan Uji Black Box",category:"Testing",description:"Menulis langkah uji, expected dan actual result."},{id:"M-02",name:"Control Flow Graph",category:"White Box",description:"Mengidentifikasi decision dan independent paths."},{id:"M-03",name:"Pengenalan QA",category:"Quality Assurance",description:"Perbedaan test case, defect, dan regression."}];
export default function MaterialsDemo(){
 const [query,setQuery]=useState(""),[category,setCategory]=useState("");
 const rows=useMemo(()=>MATERIALS.filter(x=>(!category||x.category===category)&&[x.name,x.description,x.category].join(" ").toLowerCase().includes(query.trim().toLowerCase())),[query,category]);
 return <main className="lab"><div className="top"><p>TRAINING / MATERIALS • WHITE-BOX LAB</p><h1>Materi Pelatihan (Contoh)</h1><small>Katalog dummy tanpa dokumen atau file asli perusahaan.</small></div><section className="panel"><div className="filters"><label>Cari materi<input value={query} onChange={e=>setQuery(e.target.value)}/></label><label>Kategori<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Semua</option>{[...new Set(MATERIALS.map(x=>x.category))].map(x=><option key={x}>{x}</option>)}</select></label></div><div className="cards">{rows.map(m=><article className="card" key={m.id}><small>{m.category}</small><h2>{m.name}</h2><p>{m.description}</p></article>)}{!rows.length&&<p>Tidak ada materi yang cocok.</p>}</div></section></main>;
}
