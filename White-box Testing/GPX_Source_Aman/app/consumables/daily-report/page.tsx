"use client";
import {useEffect,useMemo,useState} from "react";
import {type Movement} from "../../../lib/lab/domain";
import {getMovements} from "../../../lib/lab/browser-store";
export default function DailyReport(){
 const [rows,setRows]=useState<Movement[]>([]),[date,setDate]=useState(""),[sku,setSku]=useState("");
 useEffect(()=>setRows(getMovements()),[]);
 const filtered=useMemo(()=>rows.filter(r=>(!date||r.at.slice(0,10)===date)&&r.code.includes(sku.trim().toUpperCase())),[rows,date,sku]);
 const incoming=filtered.filter(r=>r.direction==="IN").reduce((s,r)=>s+r.qty,0);
 const outgoing=filtered.filter(r=>r.direction==="OUT").reduce((s,r)=>s+r.qty,0);
 return <main className="lab"><div className="top"><p>CONSUMABLES / REPORT DAILY</p><h1>Daily IN / OUT Dummy</h1><small>Ringkasan deterministik dari data lokal. Tidak ada data pesanan produksi.</small></div><section className="stats"><div><b>{incoming}</b><span>Total IN</span></div><div><b>{outgoing}</b><span>Total OUT</span></div><div><b>{incoming-outgoing}</b><span>NET</span></div></section><section className="panel"><div className="filters"><label>Tanggal UTC transaksi<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>Cari SKU<input value={sku} onChange={e=>setSku(e.target.value)}/></label></div><div className="table-scroll"><table><thead><tr><th>Tanggal</th><th>SKU</th><th>IN</th><th>OUT</th></tr></thead><tbody>{filtered.map((r,i)=><tr key={i}><td>{r.at.slice(0,10)}</td><td>{r.code}</td><td>{r.direction==="IN"?r.qty:0}</td><td>{r.direction==="OUT"?r.qty:0}</td></tr>)}{!filtered.length&&<tr><td colSpan={4}>Tidak ada transaksi dummy.</td></tr>}</tbody></table></div></section></main>;
}
