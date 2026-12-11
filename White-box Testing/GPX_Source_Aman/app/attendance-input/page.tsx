"use client";
import {useEffect,useState} from "react";
import {recordClock,workMinutes,type Attendance} from "../../lib/lab/domain";
import {getAttendance,setAttendance} from "../../lib/lab/browser-store";
const today=()=>new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Jakarta"});
export default function AttendanceDemo(){
 const [rows,setRows]=useState<Attendance[]>([]);
 const [employee,setEmployee]=useState("SIM-001"),[date,setDate]=useState(today()),[time,setTime]=useState("08:00"),[action,setAction]=useState<"IN"|"OUT">("IN"),[error,setError]=useState("");
 useEffect(()=>setRows(getAttendance()),[]);
 function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  try{const updated=recordClock(rows,employee.trim(),date,action,time);setRows(updated);setAttendance(updated);setError("");}
  catch(e){setError(e instanceof Error?e.message:"Validasi gagal.");}
 }
 return <main className="lab"><div className="top"><p>ATTENDANCE • WHITE-BOX LAB</p><h1>Clock In dan Clock Out</h1><small>Jam, tanggal dan kode peserta adalah simulasi, tanpa koneksi fingerprint atau server.</small></div><form onSubmit={submit} className="panel"><div className="filters"><label>Kode peserta dummy<input value={employee} onChange={e=>setEmployee(e.target.value)} required/></label><label>Tanggal<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>Jam (WIB)<input type="time" value={time} onChange={e=>setTime(e.target.value)}/></label><label>Aksi<select value={action} onChange={e=>setAction(e.target.value as "IN"|"OUT")}><option value="IN">Clock In</option><option value="OUT">Clock Out</option></select></label></div><button type="submit">Simpan Absensi Dummy</button>{error&&<p className="err" role="alert">{error}</p>}</form>
 <section className="panel"><h2>Catatan terbaru</h2><div className="table-scroll"><table><thead><tr><th>Peserta</th><th>Tanggal</th><th>Clock In</th><th>Clock Out</th><th>Durasi</th></tr></thead><tbody>{rows.map((r,i)=><tr key={r.employee+r.date+i}><td>{r.employee}</td><td>{r.date}</td><td>{r.inAt}</td><td>{r.outAt||"Belum"}</td><td>{workMinutes(r)??"—"} menit</td></tr>)}{!rows.length&&<tr><td colSpan={5}>Belum ada catatan dummy.</td></tr>}</tbody></table></div><p><a href="/attendance-recap">Lihat Rekap</a></p></section></main>;
}
