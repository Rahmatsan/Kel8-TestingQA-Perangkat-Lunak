"use client";
import {useEffect,useState,type ReactNode} from "react";
import Link from "next/link";
import {getRole,setRole} from "../lib/lab/browser-store";
const nav=[["/dashboard","Dashboard"],["/training/quiz","Quiz"],["/training/assessment","Assessment"],["/training/quiz/manage","Kelola Soal"],["/attendance-input","Absensi"],["/consumables","Stok"],["/overtime-check","Lembur"],["/top-ranking","Ranking"],["/support/asset","Aset"],["/annual-leave","Cuti"],["/candidate-manpower-recap-beta","Kandidat"],["/daily-worker","Daily Worker"],["/stock-keeper/inventory-report","Bin"],["/support/counting","Cycle Count"],["/security-control","Security"],["/ticket/recap","Ticket"],["/rekap-output","Output"],["/overtime-approval","Approval"]];
export default function LabShell({children}:{children:ReactNode}){
 const [role,setActiveRole]=useState("viewer");
 useEffect(()=>setActiveRole(getRole()),[]);
 function switchRole(value:string){setRole(value);setActiveRole(value);}
 return <><header className="lab-header"><Link href="/dashboard" className="brand">GPX <span>WHITE-BOX LAB</span></Link><nav>{nav.map(([href,title])=><Link href={href} key={href}>{title}</Link>)}</nav><label>Role latihan <select value={role} onChange={e=>switchRole(e.target.value)}><option value="viewer">viewer</option><option value="tester">tester</option><option value="admin">admin</option></select></label></header><aside className="warning">DEMO AKADEMIK: Semua data latihan adalah dummy di browser. Tidak ada akses GPX produksi. Role di sini hanya simulasi, bukan mekanisme keamanan.</aside>{children}<footer className="lab-footer">Kelompok 8 · White-Box Testing · Simulasi localhost dan fungsi asli terpilih</footer></>;
}
