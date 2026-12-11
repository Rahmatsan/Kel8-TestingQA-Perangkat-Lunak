"use client";
import {useEffect,useMemo,useState} from "react";
import {filterOrders,orderSummary,type Order} from "../../lib/lab/orders";
import {getOrders} from "../../lib/lab/browser-store";
export default function OutboundDashboardDemo(){
 const [rows,setRows]=useState<Order[]>([]),[channel,setChannel]=useState(""),[sla,setSla]=useState(120);
 useEffect(()=>setRows(getOrders()),[]);
 const filtered=useMemo(()=>filterOrders(rows,"",channel,""),[rows,channel]);
 const s=orderSummary(filtered,sla);
 return <main className="lab"><div className="top"><p>DASHBOARD / OUTBOUND • WHITE-BOX LAB</p><h1>Order Funnel Dummy</h1><small>Angka sintetis dan transisi lokal. Tidak berhubungan dengan rekap-output GPX asli.</small></div>
  <section className="panel"><div className="filters"><label>Channel<select value={channel} onChange={e=>setChannel(e.target.value)}><option value="">Semua</option><option>SHOPEE</option><option>TIKTOK</option><option>GOJEK</option></select></label><label>Target Lead Time (menit)<input type="number" min={1} max={1440} value={sla} onChange={e=>setSla(Math.max(1,Number(e.target.value)||1))}/></label></div></section>
  <section className="stats"><div><b>{s.created}</b><span>Total order</span></div><div><b>{s.totalItems}</b><span>Item</span></div><div><b>{s.notPacked}</b><span>Belum pack</span></div><div><b>{s.packed}</b><span>Packed</span></div><div><b>{s.dispatched}</b><span>Dispatched</span></div><div><b>{s.slaRate}%</b><span>Dispatch dalam target</span></div></section>
  <section className="panel"><h2>Pengecekan White-Box</h2><p>{s.onTime} dispatch tepat waktu, {s.late} melewati target. Denominator SLA hanya order yang telah <strong>DISPATCHED</strong>. Saat belum ada dispatch, persentase ditampilkan 0%, bukan klaim kualitas layanan.</p><p><a href="/rekap-output">Kelola order dummy</a></p></section>
 </main>;
}
