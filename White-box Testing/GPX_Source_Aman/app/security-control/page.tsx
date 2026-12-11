"use client";
import {useEffect,useState} from "react";
import {recordSecurityEvent,securitySummary,type SecurityEvent} from "../../lib/lab/security";
import {getSecurityEvents,setSecurityEvents} from "../../lib/lab/browser-store";
export default function SecurityControlDemo(){
 const [rows,setRows]=useState<SecurityEvent[]>([]),[person,setPerson]=useState("SIM-001"),[reason,setReason]=useState("Keperluan pribadi (dummy)"),[action,setAction]=useState<"OUT"|"IN">("OUT"),[error,setError]=useState("");
 useEffect(()=>setRows(getSecurityEvents()),[]);
 const stats=securitySummary(rows);
 function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  try{const time=new Date().toISOString();const updated=recordSecurityEvent(rows,{id:time+"-"+Math.random().toString(36).slice(2,7),person:person.trim(),action,reason:reason.trim(),at:time});setRows(updated);setSecurityEvents(updated);setError("");}
  catch(e){setError(e instanceof Error?e.message:"Gagal memvalidasi.");}
 }
 return <main className="lab"><div className="top"><p>SECURITY CONTROL • WHITE-BOX LAB</p><h1>Catat Keluar / Masuk Dummy</h1><small>Ini input yang meniru hasil QR, bukan penggunaan kamera atau scan sungguhan.</small></div><section className="stats"><div><b>{stats.total}</b><span>Total catatan</span></div><div><b>{stats.out}</b><span>Keluar</span></div><div><b>{stats.in}</b><span>Masuk</span></div><div><b>{stats.unique}</b><span>Peserta dummy</span></div></section>
 <form className="panel" onSubmit={submit}><div className="filters"><label>ID dummy<input value={person} onChange={e=>setPerson(e.target.value)}/></label><label>Aksi<select value={action} onChange={e=>setAction(e.target.value as "IN"|"OUT")}><option value="OUT">Keluar</option><option value="IN">Masuk</option></select></label><label>Alasan<input value={reason} maxLength={150} onChange={e=>setReason(e.target.value)}/></label></div><button type="submit">Simpan Catatan Dummy</button>{error&&<p className="err" role="alert">{error}</p>}</form><section className="panel"><h2>Riwayat</h2><div className="table-scroll"><table><thead><tr><th>ID</th><th>Aksi</th><th>Alasan</th><th>Waktu</th></tr></thead><tbody>{rows.slice().reverse().map(r=><tr key={r.id}><td>{r.person}</td><td>{r.action}</td><td>{r.reason}</td><td>{new Date(r.at).toLocaleString("id-ID")}</td></tr>)}{!rows.length&&<tr><td colSpan={4}>Belum ada catatan.</td></tr>}</tbody></table></div></section></main>;
}
