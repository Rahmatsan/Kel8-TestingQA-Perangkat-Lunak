"use client";
import {useEffect,useMemo,useState} from "react";
import {stockBalance,type Movement} from "../../../../lib/lab/domain";
import {getMovements} from "../../../../lib/lab/browser-store";
export default function StockAll(){
 const [rows,setRows]=useState<Movement[]>([]),[search,setSearch]=useState("");
 useEffect(()=>setRows(getMovements()),[]);
 const codes=useMemo(()=>[...new Set(rows.map(x=>x.code))].sort().filter(x=>x.includes(search.trim().toUpperCase())),[rows,search]);
 return <main className="lab"><div className="top"><p>CONSUMABLES / STOCK ALL</p><h1>Stok Dummy per SKU</h1><small>Stok dihitung ulang dari transaksi IN / OUT, bukan data WMS.</small></div><section className="panel"><label>Cari SKU<input value={search} onChange={e=>setSearch(e.target.value)}/></label><table><thead><tr><th>SKU</th><th>Qty Saldo</th><th>Status</th></tr></thead><tbody>{codes.map(code=>{const n=stockBalance(rows,code);return <tr key={code}><td>{code}</td><td>{n}</td><td>{n===0?"Kosong":n>0?"Tersedia":"Minus (invalid)"}</td></tr>})}{!codes.length&&<tr><td colSpan={3}>Belum ada SKU dummy.</td></tr>}</tbody></table><p><a href="/consumables">Buat transaksi</a></p></section></main>;
}
