"use client";
import {useEffect,useMemo,useState} from "react";
import {securitySummary,type SecurityEvent} from "../../../lib/lab/security";
import {getSecurityEvents} from "../../../lib/lab/browser-store";
export default function SecurityAnalyticsDemo(){
 const [rows,setRows]=useState<SecurityEvent[]>([]),[person,setPerson]=useState(""),[action,setAction]=useState("");
 useEffect(()=>setRows(getSecurityEvents()),[]);
 const filtered=useMemo(()=>rows.filter(r=>r.person.includes(person.trim().toUpperCase())&&(!action||r.action===action)),[rows,person,action]),stats=securitySummary(filtered);
 const freq=[...new Set(filtered.map(x=>x.person))].map(id=>({id,total:filtered.filter(r=>r.person===id&&r.action==="OUT").length})).sort((a,b)=>b.total-a.total).slice(0,10);
 return <main className="lab"><div className="top"><p>SECURITY / DASHBOARD • WHITE-BOX LAB</p><h1>Security Analytics Dummy</h1><small>Bukan hasil scan QR aktual; memakai catatan simulasi pada browser.</small></div>
 <section className="panel"><div className="filters"><label>Kode dummy<input value={person} onChange={e=>setPerson(e.target.value)} placeholder="SIM-"/></label><label>Aksi<select value={action} onChange={e=>setAction(e.target.value)}><option value="">Semua</option><option value="OUT">Keluar</option><option value="IN">Masuk</option></select></label></div></section>
 <section className="stats"><div><b>{stats.total}</b><span>Event</span></div><div><b>{stats.out}</b><span>Keluar</span></div><div><b>{stats.in}</b><span>Masuk</span></div><div><b>{stats.unique}</b><span>Peserta unik</span></div></section><section className="panel"><h2>Top 10 Frekuensi Keluar</h2><table><thead><tr><th>Kode</th><th>Keluar</th></tr></thead><tbody>{freq.map(x=><tr key={x.id}><td>{x.id}</td><td>{x.total}</td></tr>)}{!freq.length&&<tr><td colSpan={2}>Belum ada event dummy.</td></tr>}</tbody></table><p><a href="/security-control">Input keluar/masuk dummy</a></p></section></main>;
}