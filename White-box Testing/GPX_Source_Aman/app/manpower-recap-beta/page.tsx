"use client";
import {useMemo,useState} from "react";
import {calculateManpowerTenure,wibToday} from "../../lib/manpower-tenure";
export default function ManpowerTenureDemo(){
 const [join,setJoin]=useState("2026-01-31"),[resign,setResign]=useState(""),[status,setStatus]=useState("ACTIVE"),[asOf,setAsOf]=useState(wibToday());
 const result=useMemo(()=>calculateManpowerTenure(join,resign,status,asOf),[join,resign,status,asOf]);
 return <main className="lab"><div className="top"><p>MANPOWER • WHITE-BOX LAB</p><h1>Kalkulator Masa Kerja</h1><small>Fungsi kalender dari source asli GPX menggunakan tanggal dummy tanpa nama/NIK karyawan.</small></div><section className="panel"><div className="filters"><label>Tanggal Bergabung<input type="date" value={join} onChange={e=>setJoin(e.target.value)}/></label><label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option>ACTIVE</option><option>RESIGN</option></select></label><label>Tanggal Resign<input type="date" value={resign} disabled={status!=="RESIGN"} onChange={e=>setResign(e.target.value)}/></label><label>Tanggal Evaluasi<input type="date" value={asOf} onChange={e=>setAsOf(e.target.value)}/></label></div><p className="result">{result?result.tenure_detail:"Masukkan tanggal yang valid."}</p><p className="hint">Pengujian penting: tanggal invalid, join lebih besar dari tanggal evaluasi, tanggal akhir bulan, tahun kabisat, dan berhenti menghitung setelah resign.</p></section></main>;
}
