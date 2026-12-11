"use client";
import {useEffect,useState} from "react";
import {addOvertime,approveOvertime,overtimeSummary,type OvertimeRequest} from "../../lib/lab/overtime-approval";
import {getOvertimeRequests,setOvertimeRequests} from "../../lib/lab/browser-store";
export default function ApprovalOvertimeDemo(){
 const [rows,setRows]=useState<OvertimeRequest[]>([]),[employee,setEmployee]=useState("SIM-001"),[date,setDate]=useState("2026-12-12"),[requested,setRequested]=useState(2),[verified,setVerified]=useState("2"),[error,setError]=useState("");
 useEffect(()=>setRows(getOvertimeRequests()),[]);
 const s=overtimeSummary(rows);
 function persist(next:OvertimeRequest[]){setRows(next);setOvertimeRequests(next);setError("");}
 function submit(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();
 try{persist(addOvertime(rows,{id:"SIM-OT-"+Date.now()+"-"+Math.random().toString(36).slice(2,5),employee:employee.trim(),date,requested,verified:verified.trim()===""?null:Number(verified),status:"PENDING"}));}
 catch(x){setError(x instanceof Error?x.message:"Pengajuan ditolak.");}}
 function approve(id:string,decision:"APPROVED"|"REJECTED"){try{persist(approveOvertime(rows,id,decision));}catch(x){setError(x instanceof Error?x.message:"Persetujuan gagal.");}}
 return <main className="lab"><div className="top"><p>OVERTIME / APPROVAL • WHITE-BOX LAB</p><h1>Approval Jam Lembur Dummy</h1><small>Persetujuan dalam browser, bukan approval payroll/HR perusahaan.</small></div>
 <section className="stats"><div><b>{s.total}</b><span>Pengajuan</span></div><div><b>{s.pending}</b><span>Pending</span></div><div><b>{s.approved}</b><span>Approved</span></div><div><b>{s.rejected}</b><span>Rejected</span></div></section>
 <form className="panel" onSubmit={submit}><h2>Pengajuan simulasi</h2><div className="filters"><label>Employee dummy<input value={employee} onChange={e=>setEmployee(e.target.value)}/></label><label>Tanggal<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>Jam diajukan<input type="number" min={0.5} max={24} step={0.5} value={requested} onChange={e=>setRequested(Number(e.target.value))}/></label><label>Jam terverifikasi (kosong = belum finger)<input type="number" min={0} max={24} step={0.5} value={verified} onChange={e=>setVerified(e.target.value)}/></label></div><button type="submit">Buat pengajuan</button>{error&&<p className="err" role="alert">{error}</p>}</form>
 <section className="panel"><h2>Daftar pengajuan</h2><div className="table-scroll"><table><thead><tr><th>Kode</th><th>Tanggal</th><th>Diajukan</th><th>Terverifikasi</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{rows.map(x=><tr key={x.id}><td>{x.employee}</td><td>{x.date}</td><td>{x.requested}</td><td>{x.verified??"Belum"}</td><td>{x.status}</td><td>{x.status==="PENDING"?<><button className="small" onClick={()=>approve(x.id,"APPROVED")}>Approve</button><button className="small danger" onClick={()=>approve(x.id,"REJECTED")}>Tolak</button></>:"Final"}</td></tr>)}{!rows.length&&<tr><td colSpan={6}>Belum ada data.</td></tr>}</tbody></table></div></section></main>;
}