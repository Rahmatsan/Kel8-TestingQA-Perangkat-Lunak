"use client";
import {useEffect,useState} from "react";
import {getAttempts,getAttendance,getMovements,getRole,resetDemo} from "../../lib/lab/browser-store";
import {assessmentSummary,authorizeDemo} from "../../lib/lab/domain";
const LINKS:[string,string,string][]=[["training","/training/quiz","Ikuti Quiz"],["training","/training/assessment","Assessment"],["training","/training/quiz/manage","Buat Soal"],["training","/training/dashboard","Training Dashboard"],["attendance","/attendance-input","Clock In/Out"],["overtime","/overtime-check","Cek Lembur"],["consumables","/consumables","Stok Consumables"],["asset","/support/asset","Cari Aset"],["dashboard","/top-ranking","Top Ranking"]];
export default function HomeDashboard(){
 const [stats,setStats]=useState({quiz:0,att:0,stock:0,passed:0}),[role,setRoleState]=useState("viewer");
 useEffect(()=>{const a=assessmentSummary(getAttempts());setStats({quiz:a.total,passed:a.passed,att:getAttendance().length,stock:getMovements().length});setRoleState(getRole());},[]);
 return <main className="lab"><div className="top"><p>GPX / WHITE-BOX LAB</p><h1>Dashboard Lokal</h1><small>Semua nilai berasal dari input dummy browser. Tidak ada koneksi Railway/Supabase.</small></div><section className="stats"><div><b>{stats.quiz}</b><span>Percobaan quiz</span></div><div><b>{stats.passed}</b><span>Quiz lulus</span></div><div><b>{stats.att}</b><span>Catatan absensi</span></div><div><b>{stats.stock}</b><span>Transaksi stok</span></div></section>
 <section className="panel"><h2>Role simulasi: {role}</h2><div className="cards">{LINKS.filter(([feature])=>authorizeDemo(role,feature)).map(([feature,path,title])=><a className="card" key={path} href={path}><small>{feature.toUpperCase()}</small><h2>{title}</h2><p>Lihat percabangan, validasi, dan alur UI.</p></a>)}</div><p className="hint">Ubah role via <a href="/login">Login Demo</a>. Role viewer hanya melihat dashboard dalam simulasi.</p></section>
 <section className="panel"><h2>Kontrol data latihan</h2><p>Reset hanya menghapus data dummy dari localStorage browser ini.</p><button className="danger" onClick={()=>{if(window.confirm("Hapus semua data latihan dari browser?")){resetDemo();window.location.reload();}}}>Reset data dummy</button></section></main>;
}
