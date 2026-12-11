"use client";
import {useEffect,useState} from "react";
import {assessmentSummary,type Attempt,type Quiz} from "../../../lib/lab/domain";
import {getAttempts,getQuizzes} from "../../../lib/lab/browser-store";
export default function TrainingDashboardDemo(){
 const [rows,setRows]=useState<Attempt[]>([]),[quizzes,setQuizzesState]=useState<Quiz[]>([]);
 useEffect(()=>{setRows(getAttempts());setQuizzesState(getQuizzes());},[]);
 const stats=assessmentSummary(rows);
 return <main className="lab"><div className="top"><p>DASHBOARD TRAINING • WHITE-BOX LAB</p><h1>Rekap Hasil Quiz Dummy</h1><small>Hanya menghitung simulasi di localStorage, bukan evaluasi karyawan asli.</small></div>
 <section className="stats"><div><b>{stats.total}</b><span>Submit</span></div><div><b>{stats.passed}</b><span>Pass</span></div><div><b>{stats.failed}</b><span>Fail</span></div><div><b>{stats.average}</b><span>Rata-rata</span></div></section>
 <section className="panel"><h2>Per Quiz</h2><div className="table-scroll"><table><thead><tr><th>Quiz</th><th>Submit</th><th>Pass</th><th>Rata-rata</th><th>Passing Score</th></tr></thead><tbody>{quizzes.map(q=>{const s=assessmentSummary(rows.filter(x=>x.quizId===q.id));return <tr key={q.id}><td>{q.title}</td><td>{s.total}</td><td>{s.passed}</td><td>{s.average}</td><td>{q.passScore}</td></tr>})}</tbody></table></div></section>
 <section className="panel"><a href="/training/quiz">Isi Quiz Dummy</a> • <a href="/training/assessment">Riwayat Assessment</a> • <a href="/training/quiz/manage">Kelola Quiz</a></section></main>;
}
