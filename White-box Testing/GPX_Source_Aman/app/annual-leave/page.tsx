"use client";
import {useEffect,useMemo,useState} from "react";
import {decideLeave,leaveSummary,requestLeave,type LeaveRequest} from "../../lib/lab/leave";
import {getLeaveRequests,setLeaveRequests} from "../../lib/lab/browser-store";

export default function AnnualLeaveDemo(){
 const [rows,setRows]=useState<LeaveRequest[]>([]);
 const [employee,setEmployee]=useState("SIM-001");
 const [from,setFrom]=useState("2026-12-14");
 const [to,setTo]=useState("2026-12-15");
 const [reason,setReason]=useState("Keperluan pribadi (dummy)");
 const [error,setError]=useState("");
 useEffect(()=>setRows(getLeaveRequests()),[]);
 const summary=useMemo(()=>leaveSummary(rows,employee),[rows,employee]);
 const filtered=rows.filter(r=>r.employee===employee);
 function persist(next:LeaveRequest[]){setRows(next);setLeaveRequests(next);setError("");}
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  try{persist(requestLeave(rows,{id:"SIM-L-"+Date.now(),employee,from,to,reason,status:"PENDING",createdAt:new Date().toISOString()}));}
  catch(x){setError(x instanceof Error?x.message:"Pengajuan gagal.");}
 }
 function decide(id:string,status:"APPROVED"|"REJECTED"){
  try{persist(decideLeave(rows,id,status));}catch(x){setError(x instanceof Error?x.message:"Persetujuan gagal.");}
 }
 return <main className="lab">
  <div className="top"><p>ANNUAL LEAVE • WHITE-BOX LAB</p><h1>Pengajuan Cuti Dummy</h1><small>Saldo 12 hari hanyalah asumsi latihan, bukan hak cuti riil.</small></div>
  <section className="stats"><div><b>{summary.allowance}</b><span>Saldo awal dummy</span></div><div><b>{summary.used}</b><span>Disetujui</span></div><div><b>{summary.pending}</b><span>Pending</span></div><div><b>{summary.remaining}</b><span>Sisa digunakan</span></div></section>
  <form className="panel" onSubmit={submit}><h2>Tambah Permintaan</h2><div className="filters">
   <label>ID peserta dummy<input value={employee} onChange={e=>setEmployee(e.target.value)} required/></label>
   <label>Mulai<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label>
   <label>Selesai<input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label>
   <label>Alasan<input value={reason} onChange={e=>setReason(e.target.value)} maxLength={160}/></label>
  </div><button type="submit">Ajukan Cuti Dummy</button>{error&&<p role="alert" className="err">{error}</p>}</form>
  <section className="panel"><h2>Riwayat Peserta</h2><div className="table-scroll"><table><thead><tr><th>Mulai</th><th>Selesai</th><th>Alasan</th><th>Status</th><th>Keputusan</th></tr></thead><tbody>
   {filtered.map(r=><tr key={r.id}><td>{r.from}</td><td>{r.to}</td><td>{r.reason}</td><td>{r.status}</td><td>{r.status==="PENDING"?<><button className="small" onClick={()=>decide(r.id,"APPROVED")}>Setujui</button><button className="small danger" onClick={()=>decide(r.id,"REJECTED")}>Tolak</button></>:"Selesai"}</td></tr>)}
   {!filtered.length&&<tr><td colSpan={5}>Belum ada pengajuan dummy.</td></tr>}
  </tbody></table></div><p className="hint">Branch uji: tanggal invalid, periode terbalik, tanggal bentrok, saldo habis, keputusan ganda.</p></section>
 </main>;
}
