// KODE DEMONSTRASI yang dibuat untuk White-Box Testing, tidak mengambil data GPX produksi.
export type Option = "A"|"B"|"C"|"D";
export type Question = {id:string; text:string; choices:Record<Option,string>; correct:Option};
export type Quiz = {id:string; title:string; passScore:number; questions:Question[]};
export type Attempt = {id:string; employee:string; quizId:string; quizTitle:string; score:number; correct:number; total:number; passed:boolean; at:string};
export type Attendance = {employee:string; date:string; inAt:string; outAt:string|null};
export type Movement = {code:string;direction:"IN"|"OUT";qty:number;at:string};
export const OPTIONS:Option[]=["A","B","C","D"];

export const EXAMPLE_QUIZZES:Quiz[]=[{
 id:"SIM-Q1", title:"Keselamatan Kerja (Dummy)",passScore:70,questions:[
 {id:"SQ-1",text:"Apa tindakan pertama saat menemukan bahaya di area kerja?",choices:{A:"Abaikan",B:"Laporkan sesuai prosedur",C:"Sembunyikan",D:"Tunggu orang lain"},correct:"B"},
 {id:"SQ-2",text:"Sebelum memakai peralatan, hal apa yang harus dilakukan?",choices:{A:"Periksa kondisi dan kelayakan",B:"Langsung gunakan",C:"Matikan seluruh lampu",D:"Pinjam identitas"},correct:"A"},
 {id:"SQ-3",text:"Jika ada kondisi tidak aman, apa tindakan yang tepat?",choices:{A:"Lanjutkan",B:"Bercanda",C:"Hentikan aktivitas berisiko dan laporkan",D:"Diam"},correct:"C"}
 ]},{
 id:"SIM-Q2",title:"Pengenalan QA (Dummy)",passScore:60,questions:[
 {id:"SQ-4",text:"Apa fungsi expected result dalam test case?",choices:{A:"Mengganti actual",B:"Menyembunyikan bug",C:"Menghapus test",D:"Menjadi acuan pemeriksaan hasil"},correct:"D"},
 {id:"SQ-5",text:"Status kasus yang belum dijalankan adalah...",choices:{A:"NOT RUN",B:"PASS",C:"FAIL",D:"DONE"},correct:"A"}
 ]}];

export function validateQuiz(quiz:Quiz):string[] {
 const errors:string[]=[];
 if(!quiz.title.trim())errors.push("Judul wajib diisi.");
 if(!Number.isFinite(quiz.passScore)||quiz.passScore<0||quiz.passScore>100)errors.push("Nilai lulus harus 0–100.");
 if(quiz.questions.length===0)errors.push("Minimal satu pertanyaan.");
 const ids=new Set<string>();
 for(const q of quiz.questions){
  if(!q.id.trim()||ids.has(q.id))errors.push("ID pertanyaan wajib unik.");
  ids.add(q.id);
  if(!q.text.trim()||OPTIONS.some(opt=>!q.choices[opt]?.trim()))errors.push("Pertanyaan dan semua pilihan harus diisi.");
  if(!OPTIONS.includes(q.correct))errors.push("Kunci jawaban tidak valid.");
 }
 return errors;
}

export function gradeQuiz(quiz:Quiz,answers:Record<string,Option|undefined>) {
 const errors=validateQuiz(quiz);
 if(errors.length)throw new Error(errors.join(" "));
 const total=quiz.questions.length;
 const answered=quiz.questions.filter(q=>OPTIONS.includes(answers[q.id] as Option)).length;
 const correct=quiz.questions.filter(q=>answers[q.id]===q.correct).length;
 const score=Math.round(correct/total*100);
 return {total,answered,correct,score,passed:score>=quiz.passScore};
}

export function validateSubmission(employee:string,quiz:Quiz,answers:Record<string,Option|undefined>):string[] {
 const errors=validateQuiz(quiz);
 if(!employee.trim())errors.push("Kode peserta wajib diisi.");
 if(employee.trim().length>40)errors.push("Kode peserta maksimal 40 karakter.");
 if(quiz.questions.some(q=>!OPTIONS.includes(answers[q.id] as Option)))errors.push("Semua soal harus dijawab.");
 return errors;
}
export function filterAttempts(rows:Attempt[],search:string,quizId:string):Attempt[]{
 const term=search.trim().toLocaleLowerCase("id-ID");
 return rows.filter(r=>(!quizId||r.quizId===quizId)&&(!term||[r.employee,r.quizTitle].some(v=>v.toLocaleLowerCase("id-ID").includes(term)))).sort((a,b)=>b.at.localeCompare(a.at));
}
export function assessmentSummary(rows:Attempt[]){
 const total=rows.length, passed=rows.filter(x=>x.passed).length;
 return {total,passed,failed:total-passed,average:total?Math.round(rows.reduce((s,x)=>s+x.score,0)/total):0,passRate:total?Math.round(passed/total*100):0};
}
export function recordClock(rows:Attendance[],employee:string,date:string,action:"IN"|"OUT",time:string):Attendance[]{
 if(!/^SIM-[A-Za-z0-9_-]{2,30}$/.test(employee))throw new Error("Gunakan kode dummy SIM-XXX.");
 const validFormat=/^\d{4}-\d{2}-\d{2}$/.test(date);
 const parsed=new Date(date+"T00:00:00Z");
 if(!validFormat||!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==date)throw new Error("Tanggal harus valid.");
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw new Error("Waktu harus HH:mm.");
 const idx=rows.findIndex(x=>x.employee===employee&&x.date===date);
 if(action==="IN"){
  if(idx>=0)throw new Error("Clock In untuk tanggal ini sudah ada.");
  return [...rows,{employee,date,inAt:time,outAt:null}];
 }
 if(idx<0)throw new Error("Clock In belum ada.");
 if(rows[idx].outAt)throw new Error("Clock Out sudah tercatat.");
 if(time<=rows[idx].inAt)throw new Error("Clock Out harus sesudah Clock In.");
 return rows.map((x,i)=>i===idx?{...x,outAt:time}:x);
}
export function workMinutes(row:Attendance):number|null{
 if(!row.outAt)return null;
 const toMinutes=(v:string)=>Number(v.slice(0,2))*60+Number(v.slice(3,5));
 return Math.max(0,toMinutes(row.outAt)-toMinutes(row.inAt));
}
export function stockBalance(movements:Movement[],code:string):number {
 return movements.filter(x=>x.code===code).reduce((sum,x)=>sum+(x.direction==="IN"?x.qty:-x.qty),0);
}
export function addMovement(rows:Movement[],code:string,direction:"IN"|"OUT",qty:number,at:string):Movement[]{
 const sku=code.trim().toUpperCase();
 if(!/^SIM-[A-Z0-9-]{2,24}$/.test(sku))throw new Error("Kode stok dummy wajib SIM-XXX.");
 if(!Number.isSafeInteger(qty)||qty<=0||qty>10000)throw new Error("Qty harus bilangan bulat 1–10.000.");
 if(direction!=="IN"&&direction!=="OUT")throw new Error("Arah transaksi tidak valid.");
 if(direction==="OUT"&&stockBalance(rows,sku)<qty)throw new Error("Stok tidak mencukupi.");
 return [...rows,{code:sku,direction,qty,at}];
}
export function authorizeDemo(role:string,feature:string):boolean{
 const acl:Record<string,string[]>={admin:["dashboard","attendance","training","consumables","asset","overtime"],tester:["dashboard","training","overtime"],viewer:["dashboard"]};
 return Boolean(acl[role]?.includes(feature));
}
