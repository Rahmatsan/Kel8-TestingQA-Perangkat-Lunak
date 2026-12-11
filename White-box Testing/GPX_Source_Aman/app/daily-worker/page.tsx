"use client";
import {useMemo,useState} from "react";
import {workerShiftSummary} from "../../lib/lab/daily-worker";
export default function WorkerShiftDemo(){
 const [code,setCode]=useState("SIM-DW01"),[date,setDate]=useState("2026-12-12"),[start,setStart]=useState("08:00"),[end,setEnd]=useState("20:00"),[rest,setRest]=useState(120);
 const result=useMemo(()=>{try{return {value:workerShiftSummary({code,date,start,end,restMinutes:rest}),error:""};}catch(x){return {value:null,error:x instanceof Error?x.message:"Data tidak valid"};}},[code,date,start,end,rest]);
 return <main className="lab"><div className="top"><p>DAILY WORKER • WHITE-BOX LAB</p><h1>Simulasi Jam Kerja Shift</h1><small>Contoh target 10 jam kerja + 2 jam istirahat. Bukan kalkulator payroll perusahaan.</small></div>
  <section className="panel"><div className="filters">
   <label>Kode dummy<input value={code} onChange={e=>setCode(e.target.value)}/></label>
   <label>Tanggal<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
   <label>Mulai<input type="time" value={start} onChange={e=>setStart(e.target.value)}/></label>
   <label>Selesai<input type="time" value={end} onChange={e=>setEnd(e.target.value)}/></label>
   <label>Istirahat (menit)<input type="number" value={rest} min={0} max={1439} onChange={e=>setRest(Number(e.target.value))}/></label>
  </div>{result.error&&<p className="err">{result.error}</p>}
  {result.value&&<section className="stats"><div><b>{result.value.elapsed}</b><span>Menit shift</span></div><div><b>{result.value.net}</b><span>Kerja efektif</span></div><div><b>{result.value.regular}</b><span>Menit reguler</span></div><div><b>{result.value.overtime}</b><span>Menit ekstra</span></div></section>}
  <p className="hint">Contoh uji: shift lintas tengah malam, istirahat melebihi shift, rentang nol, dan durasi lebih dari 10 jam.</p></section></main>;
}
