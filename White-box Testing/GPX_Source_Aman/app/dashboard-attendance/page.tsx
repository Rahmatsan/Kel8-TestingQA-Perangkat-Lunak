"use client";
import {useEffect,useMemo,useState} from "react";
import {workMinutes,type Attendance} from "../../lib/lab/domain";
import {getAttendance} from "../../lib/lab/browser-store";
export default function AttendanceDashboardDemo(){
 const [rows,setRows]=useState<Attendance[]>([]),[day,setDay]=useState("");
 useEffect(()=>setRows(getAttendance()),[]);
 const filtered=useMemo(()=>rows.filter(r=>!day||r.date===day),[rows,day]);
 const complete=filtered.filter(x=>x.outAt).length,open=filtered.length-complete;
 const totalMinutes=filtered.reduce((sum,r)=>sum+(workMinutes(r)||0),0);
 return <main className="lab"><div className="top"><p>DASHBOARD ATTENDANCE • WHITE-BOX LAB</p><h1>Kehadiran Dummy</h1><small>Simulasi dari Clock In/Out di browser ini, bukan rekaman fingerprint.</small></div><section className="panel"><label>Filter tanggal<input type="date" value={day} onChange={e=>setDay(e.target.value)}/></label></section><section className="stats"><div><b>{filtered.length}</b><span>Catatan</span></div><div><b>{complete}</b><span>Lengkap</span></div><div><b>{open}</b><span>Belum Clock Out</span></div><div><b>{totalMinutes}</b><span>Menit kerja</span></div></section><section className="panel"><h2>Ringkasan per karyawan dummy</h2><div className="table-scroll"><table><thead><tr><th>Kode</th><th>Tanggal</th><th>Durasi</th><th>Status</th></tr></thead><tbody>{filtered.map((r,i)=><tr key={r.employee+r.date+i}><td>{r.employee}</td><td>{r.date}</td><td>{workMinutes(r)??"—"}</td><td>{r.outAt?"Lengkap":"Pending"}</td></tr>)}{!filtered.length&&<tr><td colSpan={4}>Belum ada input.</td></tr>}</tbody></table></div><p><a href="/attendance-input">Masukkan data Clock In/Out dummy</a></p></section></main>;
}
