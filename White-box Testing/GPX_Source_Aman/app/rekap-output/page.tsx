"use client";
import {useEffect,useMemo,useState} from "react";
import {advanceOrder,createOrder,filterOrders,type Order,type Channel} from "../../lib/lab/orders";
import {getOrders,setOrders} from "../../lib/lab/browser-store";
export default function RekapOutputDemo(){
 const [rows,setRows]=useState<Order[]>([]),[id,setId]=useState("SIM-ORD-004"),[channel,setChannel]=useState<Channel>("SHOPEE"),[items,setItems]=useState(1),[search,setSearch]=useState(""),[error,setError]=useState("");
 useEffect(()=>setRows(getOrders()),[]);
 const filtered=useMemo(()=>filterOrders(rows,search,"",""),[rows,search]);
 function save(next:Order[]){setRows(next);setOrders(next);setError("");}
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  try{save(createOrder(rows,{id:id.trim().toUpperCase(),channel,items,status:"CREATED",createdAt:new Date().toISOString(),packedAt:null,dispatchedAt:null}));}
  catch(x){setError(x instanceof Error?x.message:"Input gagal.");}
 }
 function advance(id:string){try{save(advanceOrder(rows,id,new Date().toISOString()));}catch(x){setError(x instanceof Error?x.message:"Perubahan gagal.");}}
 return <main className="lab"><div className="top"><p>OUTPUT / REKAP • WHITE-BOX LAB</p><h1>Order Packing dan Dispatch Dummy</h1><small>Order number SIM dan waktu contoh. Bukan order Anchanto/Shopee/Gojek asli.</small></div>
  <form onSubmit={submit} className="panel"><h2>Input Order Dummy</h2><div className="filters"><label>Order Number<input value={id} onChange={e=>setId(e.target.value)}/></label><label>Channel<select value={channel} onChange={e=>setChannel(e.target.value as Channel)}><option>SHOPEE</option><option>TIKTOK</option><option>GOJEK</option></select></label><label>Total Item<input type="number" min={1} max={999} value={items} onChange={e=>setItems(Number(e.target.value))}/></label></div><button type="submit">Tambah Order</button>{error&&<p className="err" role="alert">{error}</p>}</form>
  <section className="panel"><h2>Daftar Order</h2><label>Cari ID<input value={search} onChange={e=>setSearch(e.target.value)}/></label><div className="table-scroll"><table><thead><tr><th>Order</th><th>Channel</th><th>Items</th><th>Status</th><th>Transisi</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.channel}</td><td>{r.items}</td><td>{r.status}</td><td>{r.status==="DISPATCHED"?"Done":<button className="small" onClick={()=>advance(r.id)}>{r.status==="CREATED"?"Tandai Packed":"Dispatch"}</button>}</td></tr>)}</tbody></table></div><p><a href="/dashboard-outbound">Dashboard Outbound</a> · <a href="/dashboard-fifo-dispatch">Dispatch Lead Time</a></p></section>
 </main>;
}
