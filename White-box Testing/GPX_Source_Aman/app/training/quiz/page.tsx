"use client";
import {useEffect,useState} from "react";
import {gradeQuiz,validateSubmission,OPTIONS,type Quiz,type Option,type Attempt} from "../../../lib/lab/domain";
import {getQuizzes,getAttempts,setAttempts} from "../../../lib/lab/browser-store";
export default function QuizDemo(){
 const [quizzes,setQuizzesState]=useState<Quiz[]>([]);
 const [quizId,setQuizId]=useState("");
 const [employee,setEmployee]=useState("SIM-TESTER");
 const [answers,setAnswers]=useState<Record<string,Option|undefined>>({});
 const [result,setResult]=useState<ReturnType<typeof gradeQuiz>|null>(null);
 const [error,setError]=useState("");
 useEffect(()=>{const data=getQuizzes();setQuizzesState(data);setQuizId(data[0]?.id||"");},[]);
 const quiz=quizzes.find(q=>q.id===quizId);
 function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();if(!quiz)return;
  const problems=validateSubmission(employee,quiz,answers);
  if(problems.length){setError(problems.join(" "));return;}
  const graded=gradeQuiz(quiz,answers);
  const attempt:Attempt={id:String(Date.now())+"-"+Math.random().toString(36).slice(2,8),employee:employee.trim(),quizId:quiz.id,quizTitle:quiz.title,...{score:graded.score,correct:graded.correct,total:graded.total,passed:graded.passed},at:new Date().toISOString()};
  setAttempts([...getAttempts(),attempt]);setResult(graded);setError("");
 }
 return <main className="lab"><div className="top"><p>TRAINING / QUIZ • WHITE-BOX LAB</p><h1>Quiz Demo Interaktif</h1><small>Soal dummy, jawaban disimpan hanya di browser ini.</small></div>
 <form onSubmit={submit} className="panel">
 <label>Pilih Quiz<select value={quizId} onChange={e=>{setQuizId(e.target.value);setAnswers({});setResult(null);}}>{quizzes.map(q=><option key={q.id} value={q.id}>{q.title}</option>)}</select></label>
 <label>Kode peserta dummy<input value={employee} maxLength={40} onChange={e=>setEmployee(e.target.value)} placeholder="SIM-TESTER"/></label>
 {quiz?.questions.map((q,index)=><fieldset key={q.id}><legend>{index+1}. {q.text}</legend>{OPTIONS.map(opt=><label className="choice" key={opt}><input type="radio" name={q.id} value={opt} checked={answers[q.id]===opt} onChange={()=>{setAnswers({...answers,[q.id]:opt});setResult(null);}}/> {opt}. {q.choices[opt]}</label>)}</fieldset>)}
 {error&&<p className="err" role="alert">{error}</p>}
 <button type="submit" disabled={!quiz}>Kirim jawaban dan nilai</button>
 {result&&<output className="result">Skor {result.score} / 100 • Benar {result.correct}/{result.total} • {result.passed?"LULUS":"BELUM LULUS"} (ambang {quiz?.passScore})</output>}
 <a href="/training/assessment">Lihat riwayat assessment</a></form></main>;
}
