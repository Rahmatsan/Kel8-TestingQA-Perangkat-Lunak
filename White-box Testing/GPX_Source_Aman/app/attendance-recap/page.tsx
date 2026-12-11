"use client";
import {useEffect,useMemo,useState} from "react";
import {workMinutes,type Attendance} from "../../lib/lab/domain";
import {getAttendance} from "../../lib/lab/browser-store";
export default function Recap(){
 const [rows,setRows]=useState<Attendance[]>([]),[search,setSearch]=useState(""),[date,setDate]=useState("");
 useEffect(()=>setRows(getAttendance()),[]);
 const filtered=useMemo(()=>rows.filter(r=>(!date||r.date===date)&&r.employee.toLowerCase().includes(search.trim().toLowerCase())),[rows,search,date]);
 const completed=filtered.filter(r=>r.outAt).length;
 return <main className="lab"><div className="top"><p>ATTENDANCE / REKAP</p><h1>Rekap Absensi Dummy</h1><small>Contoh read-only berbasis catatan browser ini.</small></div><section className="stats"><div><b>{filtered.length}</b><span>Catatan</span></div><div><b>{completed}</b><span>Clock Out selesai</span></div><div><b>{filtered.reduce((s,r)=>s+(workMinutes(r)||0),0)}</b><span>Menit total</span></div></section><section className="panel"><div className="filters"><label>Cari kode<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="SIM-"/></label><label>Filter tanggal<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label></div><div className="table-scroll"><table><thead><tr><th>Kode</th><th>Tanggal</th><th>Masuk</th><th>Pulang</th><th>Menit</th></tr></thead><tbody>{filtered.map((r,i)=><tr key={r.employee+r.date+i}><td>{r.employee}</td><td>{r.date}</td><td>{r.inAt}</td><td>{r.outAt??"—"}</td><td>{workMinutes(r)??"—"}</td></tr>)}{!filtered.length&&<tr><td colSpan={5}>Tidak ada data yang sesuai.</td></tr>}</tbody></table></div></section></main>;
}
