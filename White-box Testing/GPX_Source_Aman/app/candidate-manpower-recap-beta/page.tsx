"use client";
import {useEffect,useMemo,useState} from "react";
import {advanceCandidate,candidateSummary,filterCandidates,type Candidate,type CandidateStatus} from "../../lib/lab/candidates";
import {getCandidates,setCandidates} from "../../lib/lab/browser-store";
export default function CandidateRecapDemo(){
 const [rows,setRows]=useState<Candidate[]>([]),[query,setQuery]=useState(""),[status,setStatus]=useState(""),[error,setError]=useState("");
 useEffect(()=>setRows(getCandidates()),[]);
 const view=useMemo(()=>filterCandidates(rows,query,status),[rows,query,status]),summary=candidateSummary(rows);
 function update(id:string,next:CandidateStatus){try{const updated=advanceCandidate(rows,id,next);setRows(updated);setCandidates(updated);setError("");}catch(x){setError(x instanceof Error?x.message:"Transisi gagal.");}}
 return <main className="lab"><div className="top"><p>CANDIDATE / RECAP • WHITE-BOX LAB</p><h1>Pipeline Kandidat Dummy</h1><small>SCREENING → INTERVIEW → APPROVED / REJECTED adalah aturan demo, bukan workflow HR produksi.</small></div>
  <section className="stats"><div><b>{summary.total}</b><span>Total</span></div><div><b>{summary.screening}</b><span>Screening</span></div><div><b>{summary.interview}</b><span>Interview</span></div><div><b>{summary.approved}</b><span>Approved</span></div><div><b>{summary.rejected}</b><span>Rejected</span></div></section>
  <section className="panel"><div className="filters"><label>Cari ID / alias / posisi<input value={query} onChange={e=>setQuery(e.target.value)}/></label><label>Filter status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="">Semua</option><option>SCREENING</option><option>INTERVIEW</option><option>APPROVED</option><option>REJECTED</option></select></label></div>
   <div className="table-scroll"><table><thead><tr><th>ID</th><th>Alias</th><th>Posisi</th><th>Status</th><th>Transisi</th></tr></thead><tbody>{view.map(c=><tr key={c.id}><td>{c.id}</td><td>{c.label}</td><td>{c.role}</td><td>{c.status}</td><td>{c.status==="SCREENING"?<><button className="small" onClick={()=>update(c.id,"INTERVIEW")}>Interview</button><button className="small danger" onClick={()=>update(c.id,"REJECTED")}>Tolak</button></>:c.status==="INTERVIEW"?<><button className="small" onClick={()=>update(c.id,"APPROVED")}>Approve</button><button className="small danger" onClick={()=>update(c.id,"REJECTED")}>Tolak</button></>:"Final"}</td></tr>)}{!view.length&&<tr><td colSpan={5}>Belum ada kandidat. <a href="/candidate-manpower-form">Isi form</a>.</td></tr>}</tbody></table></div>
   {error&&<p className="err" role="alert">{error}</p>}
  </section></main>;
}
