"use client";
import {useEffect,useState} from "react";
import {EXAMPLE_QUIZZES,OPTIONS,validateQuiz,type Quiz,type Question,type Option} from "../../../../lib/lab/domain";
import {getQuizzes,setQuizzes} from "../../../../lib/lab/browser-store";
const createQuestion=():Question=>({id:"SIM-Q-"+Math.random().toString(36).slice(2,8),text:"",choices:{A:"",B:"",C:"",D:""},correct:"A"});
export default function QuizManageDemo(){
 const [rows,setRows]=useState<Quiz[]>([]);
 const [title,setTitle]=useState("");
 const [passScore,setPassScore]=useState(70);
 const [questions,setQuestions]=useState<Question[]>([createQuestion()]);
 const [notice,setNotice]=useState("");
 useEffect(()=>{setRows(getQuizzes());},[]);
 function updateQuestion(index:number,patch:Partial<Question>){setQuestions(prev=>prev.map((q,i)=>i===index?{...q,...patch}:q));}
 function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  const quiz:Quiz={id:"SIM-QUIZ-"+Date.now(),title,passScore,questions};
  const errors=validateQuiz(quiz);if(errors.length){setNotice(errors.join(" "));return;}
  const next=[...rows,quiz];setQuizzes(next);setRows(next);setTitle("");setPassScore(70);setQuestions([createQuestion()]);setNotice("Quiz dummy ditambahkan.");
 }
 function remove(id:string){const next=rows.filter(x=>x.id!==id);setRows(next);setQuizzes(next);}
 function reset(){setRows(EXAMPLE_QUIZZES);setQuizzes(EXAMPLE_QUIZZES);setNotice("Contoh quiz dikembalikan.");}
 return <main className="lab"><div className="top"><p>TRAINING / QUIZ MANAGE • WHITE-BOX LAB</p><h1>Kelola Soal Dummy</h1><small>Validasi judul, skor, jumlah soal, dan semua opsi. Tanpa database.</small></div>
 <section className="panel"><h2>Daftar Quiz</h2><div className="table-scroll"><table><thead><tr><th>Judul</th><th>Nilai lulus</th><th>Soal</th><th>Aksi</th></tr></thead><tbody>{rows.map(q=><tr key={q.id}><td>{q.title}</td><td>{q.passScore}</td><td>{q.questions.length}</td><td><button className="small danger" onClick={()=>remove(q.id)}>Hapus</button></td></tr>)}</tbody></table></div><button className="secondary" onClick={reset}>Kembalikan Quiz Dummy</button></section>
 <form className="panel" onSubmit={submit}><h2>Buat Quiz Baru</h2><div className="filters"><label>Judul<input value={title} onChange={e=>setTitle(e.target.value)}/></label><label>Nilai lulus<input type="number" min={0} max={100} value={passScore} onChange={e=>setPassScore(Number(e.target.value))}/></label></div>
 {questions.map((q,i)=><fieldset key={q.id}><legend>Pertanyaan {i+1}</legend><label>Teks pertanyaan<input value={q.text} onChange={e=>updateQuestion(i,{text:e.target.value})}/></label><div className="grid2">{OPTIONS.map(opt=><label key={opt}>Opsi {opt}<input value={q.choices[opt]} onChange={e=>updateQuestion(i,{choices:{...q.choices,[opt]:e.target.value}})}/></label>)}</div><label>Kunci<select value={q.correct} onChange={e=>updateQuestion(i,{correct:e.target.value as Option})}>{OPTIONS.map(opt=><option key={opt}>{opt}</option>)}</select></label></fieldset>)}
 <button type="button" className="secondary" onClick={()=>setQuestions([...questions,createQuestion()])}>+ Tambah Soal</button> <button type="button" className="secondary" disabled={questions.length<=1} onClick={()=>setQuestions(questions.slice(0,-1))}>Kurangi Soal</button> <button type="submit">Simpan Quiz Dummy</button>{notice&&<p role="status">{notice}</p>}
 </form></main>;
}
