"use client";
import {useEffect,useMemo,useState} from "react";
import {dispatchMinutes,filterOrders,type Order} from "../../lib/lab/orders";
import {getOrders} from "../../lib/lab/browser-store";
export default function FifoDispatchDemo(){
 const [rows,setRows]=useState<Order[]>([]),[sla,setSla]=useState(120),[query,setQuery]=useState("");
 useEffect(()=>setRows(getOrders()),[]);
 const finished=useMemo(()=>filterOrders(rows,query,"","DISPATCHED").sort((a,b)=>a.createdAt.localeCompare(b.createdAt)),[rows,query]);
 return <main className="lab"><div className="top"><p>FIFO / DISPATCH • WHITE-BOX LAB</p><h1>Dispatch Lead Time Dummy</h1><small>FIFO berdasarkan waktu dibuat paling awal. SLA hanyalah ambang yang bisa diubah penguji.</small></div><section className="panel"><div className="filters"><label>Cari Order<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="SIM-ORD-"/></label><label>Ambang SLA (menit)<input type="number" value={sla} min={1} onChange={e=>setSla(Math.max(1,Number(e.target.value)||1))}/></label></div><div className="table-scroll"><table><thead><tr><th>Order</th><th>Dibuat (UTC)</th><th>Dispatch (UTC)</th><th>Lead Time</th><th>Status SLA</th></tr></thead><tbody>{finished.map(r=>{const value=dispatchMinutes(r)??0;return <tr key={r.id}><td>{r.id}</td><td>{r.createdAt}</td><td>{r.dispatchedAt}</td><td>{value} menit</td><td>{value<=sla?"Dalam Target":"Lewat"}</td></tr>})}{!finished.length&&<tr><td colSpan={5}>Belum ada order DISPATCHED.</td></tr>}</tbody></table></div><p className="hint">Branch: belum dispatch, rentang waktu valid, threshold lead time dan perubahan target.</p></section></main>;
}
