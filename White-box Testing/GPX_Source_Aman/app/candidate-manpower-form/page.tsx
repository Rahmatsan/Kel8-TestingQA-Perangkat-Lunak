"use client";
import {useEffect,useState} from "react";
import {addCandidate,type Candidate} from "../../lib/lab/candidates";
import {getCandidates,setCandidates} from "../../lib/lab/browser-store";
export default function CandidateFormDemo(){
 const [rows,setRows]=useState<Candidate[]>([]),[id,setId]=useState("SIM-C01"),[label,setLabel]=useState("Pelamar Simulasi A"),[role,setRole]=useState("Tester Dummy"),[error,setError]=useState("");
 useEffect(()=>setRows(getCandidates()),[]);
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  try{const next=addCandidate(rows,{id:id.trim(),label:label.trim(),role:role.trim(),status:"SCREENING",createdAt:new Date().toISOString()});setRows(next);setCandidates(next);setError("");}
  catch(x){setError(x instanceof Error?x.message:"Form gagal.");}
 }
 return <main className="lab narrow"><div className="top"><p>CANDIDATE • WHITE-BOX LAB</p><h1>Form Kandidat Dummy</h1><small>Tidak memakai nama, KTP, email, atau data pelamar asli.</small></div>
  <form className="panel" onSubmit={submit}>
   <label>ID kandidat (SIM-C01)<input value={id} onChange={e=>setId(e.target.value)} required/></label>
   <label>Alias peserta<input value={label} onChange={e=>setLabel(e.target.value)} required/></label>
   <label>Posisi latihan<input value={role} onChange={e=>setRole(e.target.value)} required/></label>
   <button type="submit">Simpan Dummy</button>{error&&<p className="err" role="alert">{error}</p>}
   <p className="hint">{rows.length} kandidat dummy dalam browser.</p><p><a href="/candidate-manpower-recap-beta">Lanjut ke Rekap Kandidat</a></p>
  </form>
 </main>;
}
