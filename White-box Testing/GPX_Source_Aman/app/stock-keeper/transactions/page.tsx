"use client";
import {useEffect,useState} from "react";
import {transferBin,type Bin,type BinTransfer} from "../../../lib/lab/inventory";
import {getBins,setBins,getTransfers,setTransfers} from "../../../lib/lab/browser-store";
export default function StockTransferDemo(){
 const [bins,setCurrent]=useState<Bin[]>([]),[rows,setRows]=useState<BinTransfer[]>([]),[from,setFrom]=useState("SIM-BIN-A1"),[to,setTo]=useState("SIM-BIN-A2"),[qty,setQty]=useState(1),[error,setError]=useState("");
 useEffect(()=>{setCurrent(getBins());setRows(getTransfers());},[]);
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  try{const updated=transferBin(bins,from,to,qty),next=[...rows,{id:"SIM-TF-"+Date.now(),from,to,qty,sku:bins.find(x=>x.id===from)?.sku||"",at:new Date().toISOString()}];setCurrent(updated);setBins(updated);setRows(next);setTransfers(next);setError("");}
  catch(x){setError(x instanceof Error?x.message:"Transfer gagal.");}
 }
 return <main className="lab"><div className="top"><p>INVENTORY / TRANSFER • WHITE-BOX LAB</p><h1>Transfer Antar Bin Dummy</h1><small>Hanya mengubah saldo di browser ini, tidak membuat transaksi Anchanto.</small></div>
 <form className="panel" onSubmit={submit}><div className="filters"><label>Bin Asal<select value={from} onChange={e=>setFrom(e.target.value)}>{bins.map(x=><option key={x.id} value={x.id}>{x.id} · {x.sku} ({x.qty})</option>)}</select></label><label>Bin Tujuan<select value={to} onChange={e=>setTo(e.target.value)}>{bins.map(x=><option key={x.id} value={x.id}>{x.id} · {x.sku} ({x.qty}/{x.capacity})</option>)}</select></label><label>Qty<input type="number" min={1} value={qty} onChange={e=>setQty(Number(e.target.value))}/></label></div><button type="submit">Transfer Dummy</button>{error&&<p role="alert" className="err">{error}</p>}</form>
 <section className="panel"><h2>Riwayat Transfer</h2><div className="table-scroll"><table><thead><tr><th>Asal</th><th>Tujuan</th><th>SKU</th><th>Qty</th></tr></thead><tbody>{rows.slice().reverse().map(x=><tr key={x.id}><td>{x.from}</td><td>{x.to}</td><td>{x.sku}</td><td>{x.qty}</td></tr>)}{!rows.length&&<tr><td colSpan={4}>Belum ada transfer.</td></tr>}</tbody></table></div></section></main>;
}