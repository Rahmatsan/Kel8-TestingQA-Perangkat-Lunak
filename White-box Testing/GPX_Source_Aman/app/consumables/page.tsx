"use client";
import {useEffect,useMemo,useState} from "react";
import {addMovement,stockBalance,type Movement} from "../../lib/lab/domain";
import {getMovements,setMovements} from "../../lib/lab/browser-store";
export default function ConsumablesDemo(){
 const [rows,setRows]=useState<Movement[]>([]);
 const [sku,setSku]=useState("SIM-BW01"),[direction,setDirection]=useState<"IN"|"OUT">("IN"),[qty,setQty]=useState(10),[search,setSearch]=useState(""),[error,setError]=useState("");
 useEffect(()=>setRows(getMovements()),[]);
 const balance=stockBalance(rows,sku.trim().toUpperCase());
 const filtered=useMemo(()=>rows.filter(r=>r.code.toLowerCase().includes(search.trim().toLowerCase())).slice().reverse(),[rows,search]);
 function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  try{const next=addMovement(rows,sku,direction,qty,new Date().toISOString());setRows(next);setMovements(next);setError("");}
  catch(e){setError(e instanceof Error?e.message:"Gagal memvalidasi stok.");}
 }
 return <main className="lab"><div className="top"><p>CONSUMABLES • WHITE-BOX LAB</p><h1>Transaksi IN / OUT Dummy</h1><small>Validasi Qty, SKU, dan stok minus. Semua angka milik simulasi browser.</small></div>
 <section className="stats"><div><b>{rows.length}</b><span>Transaksi</span></div><div><b>{balance}</b><span>Saldo {sku.toUpperCase()}</span></div></section>
 <form onSubmit={submit} className="panel"><div className="filters"><label>SKU dummy<input value={sku} onChange={e=>setSku(e.target.value)} placeholder="SIM-BW01"/></label><label>Jenis<select value={direction} onChange={e=>setDirection(e.target.value as "IN"|"OUT")}><option value="IN">Barang Masuk</option><option value="OUT">Barang Keluar</option></select></label><label>Qty<input type="number" min={1} max={10000} value={qty} onChange={e=>setQty(Number(e.target.value))}/></label></div><button type="submit">Catat Transaksi Dummy</button>{error&&<p className="err" role="alert">{error}</p>}</form>
 <section className="panel"><h2>Riwayat Transaksi</h2><label>Cari kode<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="SIM-"/></label><div className="table-scroll"><table><thead><tr><th>Waktu</th><th>SKU</th><th>Jenis</th><th>Qty</th></tr></thead><tbody>{filtered.map((r,i)=><tr key={r.at+i}><td>{new Date(r.at).toLocaleString("id-ID")}</td><td>{r.code}</td><td>{r.direction}</td><td>{r.qty}</td></tr>)}{!filtered.length&&<tr><td colSpan={4}>Belum ada transaksi dummy.</td></tr>}</tbody></table></div><p><a href="/consumables/stock/all">Stock All</a> · <a href="/consumables/daily-report">Daily Report</a></p></section></main>;
}
