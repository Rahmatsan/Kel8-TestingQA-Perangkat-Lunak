"use client";
import {useEffect,useState} from "react";
import {createCount,type Bin,type CountResult} from "../../../lib/lab/inventory";
import {getBins,getCounts,setCounts} from "../../../lib/lab/browser-store";
export default function CountingDemo(){
 const [bins,setBins]=useState<Bin[]>([]),[rows,setRows]=useState<CountResult[]>([]),[bin,setBin]=useState("SIM-BIN-A1"),[physical,setPhysical]=useState(25),[error,setError]=useState("");
 useEffect(()=>{setBins(getBins());setRows(getCounts());},[]);
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  try{const next=[...rows,createCount(bins,bin,physical,"SIM-CC-"+Date.now()+"-"+Math.random().toString(36).slice(2,5),new Date().toISOString())];setRows(next);setCounts(next);setError("");}
  catch(x){setError(x instanceof Error?x.message:"Cycle Count gagal.");}
 }
 return <main className="lab"><div className="top"><p>SUPPORT / CYCLE COUNT • WHITE-BOX LAB</p><h1>Input Cycle Count Dummy</h1><small>Delta fisik minus/plus tidak otomatis mengubah stok sistem.</small></div><form className="panel" onSubmit={submit}><div className="filters"><label>Lokasi<select value={bin} onChange={e=>setBin(e.target.value)}>{bins.map(x=><option key={x.id} value={x.id}>{x.id} · Sistem {x.qty}</option>)}</select></label><label>Qty fisik<input type="number" min={0} value={physical} onChange={e=>setPhysical(Number(e.target.value))}/></label></div><button type="submit">Rekam Count</button>{error&&<p className="err" role="alert">{error}</p>}</form><section className="panel"><h2>Hasil penghitungan</h2><div className="table-scroll"><table><thead><tr><th>Bin</th><th>SKU</th><th>Sistem</th><th>Fisik</th><th>Selisih</th></tr></thead><tbody>{rows.slice().reverse().map(x=><tr key={x.id}><td>{x.bin}</td><td>{x.sku}</td><td>{x.systemQty}</td><td>{x.physicalQty}</td><td>{x.delta}</td></tr>)}{!rows.length&&<tr><td colSpan={5}>Belum ada count.</td></tr>}</tbody></table></div><p><a href="/support/counting/dashboard">Lihat Dashboard</a></p></section></main>;
}