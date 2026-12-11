"use client";
import {useEffect,useMemo,useState} from "react";
import {assessmentSummary,filterAttempts,type Attempt,type Quiz} from "../../../lib/lab/domain";
import {getQuizzes,getAttempts,setAttempts} from "../../../lib/lab/browser-store";
export default function AssessmentDemo(){
 const [rows,setRows]=useState<Attempt[]>([]);
 const [quizzes,setQuizzesState]=useState<Quiz[]>([]);
 const [search,setSearch]=useState("");
 const [quizId,setQuizId]=useState("");
 const [status,setStatus]=useState("ALL");
 useEffect(()=>{setRows(getAttempts());setQuizzesState(getQuizzes());},[]);
 const filtered=useMemo(()=>filterAttempts(rows,search,quizId).filter(r=>status==="ALL"||(status==="PASS"?r.passed:!r.passed)),[rows,search,quizId,status]);
 const summary=useMemo(()=>assessmentSummary(filtered),[filtered]);
 function remove(id:string){
  const updated=rows.filter(r=>r.id!==id);setRows(updated);setAttempts(updated);
 }
 function clear(){
  if(!window.confirm("Hapus seluruh hasil dummy dari browser ini?"))return;
  setRows([]);setAttempts([]);
 }
 return <main className="lab"><div className="top"><p>TRAINING / ASSESSMENT • WHITE-BOX LAB</p><h1>Assessment & Riwayat Quiz</h1><small>Data lokal hasil latihan. Tidak menampilkan data peserta GPX produksi.</small></div>
 <section className="stats"><div><b>{summary.total}</b><span>Submit</span></div><div><b>{summary.passed}</b><span>Lulus</span></div><div><b>{summary.failed}</b><span>Belum lulus</span></div><div><b>{summary.average}</b><span>Skor rata-rata</span></div><div><b>{summary.passRate}%</b><span>Pass rate</span></div></section>
 <section className="panel"><div className="filters">
 <label>Cari peserta / quiz<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="SIM-TESTER"/></label>
 <label>Jenis quiz<select value={quizId} onChange={e=>setQuizId(e.target.value)}><option value="">Semua</option>{quizzes.map(q=><option key={q.id} value={q.id}>{q.title}</option>)}</select></label>
 <label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="ALL">Semua</option><option value="PASS">Lulus</option><option value="FAIL">Belum lulus</option></select></label></div>
 <div className="table-scroll"><table><thead><tr><th>Peserta</th><th>Quiz</th><th>Benar</th><th>Skor</th><th>Status</th><th>Waktu</th><th>Aksi</th></tr></thead><tbody>
 {filtered.map(r=><tr key={r.id}><td>{r.employee}</td><td>{r.quizTitle}</td><td>{r.correct}/{r.total}</td><td>{r.score}</td><td>{r.passed?"PASS":"FAIL"}</td><td>{new Date(r.at).toLocaleString("id-ID")}</td><td><button className="small danger" onClick={()=>remove(r.id)}>Hapus</button></td></tr>)}
 {!filtered.length&&<tr><td colSpan={7}>Belum ada hasil. Kerjakan <a href="/training/quiz">Quiz Demo</a> lebih dahulu.</td></tr>}
 </tbody></table></div><button className="danger" onClick={clear} disabled={!rows.length}>Kosongkan seluruh riwayat dummy</button>
 </section></main>;
}
