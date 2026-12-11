"use client";
import {useEffect,useState} from "react";
import {filterOrders,orderSummary,type Order} from "../../lib/lab/orders";
import {getOrders} from "../../lib/lab/browser-store";
export default function GojekDemo(){
 const [rows,setRows]=useState<Order[]>([]),[query,setQuery]=useState(""),[status,setStatus]=useState("");
 useEffect(()=>setRows(getOrders()),[]);
 const gojek=filterOrders(rows,query,"GOJEK",status),summary=orderSummary(gojek);
 return <main className="lab"><div className="top"><p>GOJEK / ORDER LOOKUP • WHITE-BOX LAB</p><h1>Lookup Order GOJEK Dummy</h1><small>Data hanya berisi channel dan nomor order sintetis. Tidak ada penerima, alamat, atau informasi pengiriman nyata.</small></div>
  <section className="stats"><div><b>{summary.created}</b><span>Order sesuai filter</span></div><div><b>{summary.totalItems}</b><span>Total item</span></div><div><b>{summary.dispatched}</b><span>Dispatched</span></div></section>
  <section className="panel"><div className="filters"><label>Cari Order<input value={query} onChange={e=>setQuery(e.target.value)}/></label><label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="">Semua</option><option>CREATED</option><option>PACKED</option><option>DISPATCHED</option></select></label></div><div className="table-scroll"><table><thead><tr><th>ID</th><th>Item</th><th>Status</th><th>Dibuat</th></tr></thead><tbody>{gojek.map(x=><tr key={x.id}><td>{x.id}</td><td>{x.items}</td><td>{x.status}</td><td>{new Date(x.createdAt).toLocaleString("id-ID")}</td></tr>)}{!gojek.length&&<tr><td colSpan={4}>Tidak ada order yang cocok.</td></tr>}</tbody></table></div><p><a href="/rekap-output">Buat order GOJEK dummy</a></p></section></main>;
}
