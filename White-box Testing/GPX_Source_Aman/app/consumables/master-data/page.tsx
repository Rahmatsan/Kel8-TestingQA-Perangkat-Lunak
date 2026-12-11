"use client";
import {useEffect,useMemo,useState} from "react";
import {stockBalance,type Movement} from "../../../lib/lab/domain";
import {getMovements} from "../../../lib/lab/browser-store";
const products=[{sku:"SIM-BW01",name:"Bahan Pelindung Dummy",unit:"Roll"},{sku:"SIM-BW02",name:"Kemasan Contoh",unit:"Pcs"},{sku:"SIM-BX01",name:"Karton Dummy",unit:"Pcs"},{sku:"SIM-TAPE",name:"Perekat Dummy",unit:"Roll"}];
export default function ConsumablesMaster(){
 const [rows,setRows]=useState<Movement[]>([]),[query,setQuery]=useState("");
 useEffect(()=>setRows(getMovements()),[]);
 const data=useMemo(()=>products.filter(x=>[x.sku,x.name].join(" ").toLowerCase().includes(query.trim().toLowerCase())),[query]);
 return <main className="lab"><div className="top"><p>CONSUMABLES / MASTER • WHITE-BOX LAB</p><h1>Master SKU Dummy</h1><small>Produk pada halaman ini adalah contoh statis dan tidak mewakili master ERP/Anchanto.</small></div>
 <section className="panel"><label>Cari SKU / nama<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Contoh SIM-BW01"/></label><div className="table-scroll"><table><thead><tr><th>SKU Dummy</th><th>Nama</th><th>Satuan</th><th>Saldo Transaksi</th></tr></thead><tbody>{data.map(x=><tr key={x.sku}><td>{x.sku}</td><td>{x.name}</td><td>{x.unit}</td><td>{stockBalance(rows,x.sku)}</td></tr>)}{!data.length&&<tr><td colSpan={4}>Produk tidak ditemukan.</td></tr>}</tbody></table></div></section></main>;
}