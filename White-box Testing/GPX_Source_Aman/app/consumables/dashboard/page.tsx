"use client";
import {useEffect,useMemo,useState} from "react";
import {stockBalance,type Movement} from "../../../lib/lab/domain";
import {getMovements} from "../../../lib/lab/browser-store";
export default function ConsumablesDashboardDemo(){
 const [rows,setRows]=useState<Movement[]>([]),[filter,setFilter]=useState("");
 useEffect(()=>setRows(getMovements()),[]);
 const skus=useMemo(()=>[...new Set(rows.map(r=>r.code))].sort().filter(x=>x.includes(filter.trim().toUpperCase())),[rows,filter]);
 const incoming=rows.filter(r=>r.direction==="IN"&&(!filter||r.code.includes(filter.toUpperCase()))).reduce((s,x)=>s+x.qty,0);
 const outgoing=rows.filter(r=>r.direction==="OUT"&&(!filter||r.code.includes(filter.toUpperCase()))).reduce((s,x)=>s+x.qty,0);
 return <main className="lab"><div className="top"><p>CONSUMABLES / DASHBOARD • WHITE-BOX LAB</p><h1>Ringkasan Stok Dummy</h1><small>Hasil perhitungan IN/OUT pada localStorage, bukan stock opname GPX.</small></div>
 <section className="stats"><div><b>{skus.length}</b><span>SKU tampil</span></div><div><b>{incoming}</b><span>IN</span></div><div><b>{outgoing}</b><span>OUT</span></div><div><b>{incoming-outgoing}</b><span>Saldo</span></div></section><section className="panel"><label>Filter SKU<input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="SIM-"/></label><div className="table-scroll"><table><thead><tr><th>SKU</th><th>Saldo</th><th>Keterangan</th></tr></thead><tbody>{skus.map(x=>{const n=stockBalance(rows,x);return <tr key={x}><td>{x}</td><td>{n}</td><td>{n===0?"Kosong":"Tersedia"}</td></tr>})}{!skus.length&&<tr><td colSpan={3}>Tidak ada transaksi.</td></tr>}</tbody></table></div><p><a href="/consumables">Buka transaksi IN/OUT</a></p></section></main>;
}