"use client";
import {useEffect,useState} from "react";
import {addInspection,inspectionSummary,type Inspection,type InspectionStatus} from "../../../lib/lab/inspection";
import {getInspections,setInspections} from "../../../lib/lab/browser-store";
export default function InspectionDemo(){
 const [rows,setRows]=useState<Inspection[]>([]),[area,setArea]=useState("SIM-AREA-01"),[subject,setSubject]=useState("Pengecekan peralatan dummy"),[status,setStatus]=useState<InspectionStatus>("GOOD"),[note,setNote]=useState(""),[error,setError]=useState("");
 useEffect(()=>setRows(getInspections()),[]);
 const s=inspectionSummary(rows);
 function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();try{const next=addInspection(rows,{id:"SIM-INS-"+Date.now()+"-"+Math.random().toString(36).slice(2,5),area:area.trim(),subject:subject.trim(),status,note:note.trim(),at:new Date().toISOString()});setRows(next);setInspections(next);setError("");}catch(x){setError(x instanceof Error?x.message:"Gagal menyimpan.");}}
 return <main className="lab"><div className="top"><p>SUPPORT / INSPECTION • WHITE-BOX LAB</p><h1>Checklist Inspeksi Dummy</h1><small>Tidak ada perubahan pada data inventaris atau hasil pemeriksaan nyata.</small></div>
 <section className="stats"><div><b>{s.total}</b><span>Inspeksi</span></div><div><b>{s.good}</b><span>GOOD</span></div><div><b>{s.followUp}</b><span>Perlu Follow-up</span></div></section>
 <form className="panel" onSubmit={submit}><div className="filters"><label>Area<input value={area} onChange={e=>setArea(e.target.value)}/></label><label>Objek<input value={subject} onChange={e=>setSubject(e.target.value)}/></label><label>Status<select value={status} onChange={e=>setStatus(e.target.value as InspectionStatus)}><option value="GOOD">GOOD</option><option value="FOLLOW_UP">FOLLOW_UP</option></select></label><label>Catatan<input value={note} onChange={e=>setNote(e.target.value)} placeholder="Wajib untuk Follow-up"/></label></div><button type="submit">Simpan Inspeksi Dummy</button>{error&&<p className="err" role="alert">{error}</p>}</form>
 <section className="panel"><h2>Riwayat</h2><div className="table-scroll"><table><thead><tr><th>Area</th><th>Objek</th><th>Status</th><th>Catatan</th></tr></thead><tbody>{rows.slice().reverse().map(x=><tr key={x.id}><td>{x.area}</td><td>{x.subject}</td><td>{x.status}</td><td>{x.note||"—"}</td></tr>)}{!rows.length&&<tr><td colSpan={4}>Belum ada pemeriksaan dummy.</td></tr>}</tbody></table></div></section></main>;
}