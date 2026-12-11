"use client";
import {useEffect,useMemo,useState} from "react";
import {inventorySummary,type Bin} from "../../../lib/lab/inventory";
import {getBins} from "../../../lib/lab/browser-store";
export default function InventoryReport(){
 const [rows,setRows]=useState<Bin[]>([]),[search,setSearch]=useState(""),[emptyOnly,setEmptyOnly]=useState(false);
 useEffect(()=>setRows(getBins()),[]);
 const filtered=useMemo(()=>rows.filter(x=>(!emptyOnly||x.qty===0)&&[x.id,x.sku].join(" ").toLowerCase().includes(search.trim().toLowerCase())),[rows,search,emptyOnly]);
 const s=inventorySummary(filtered);
 return <main className="lab"><div className="top"><p>STOCK KEEPER / INVENTORY • DEMO WHITE-BOX</p><h1>Inventory Bin Dummy</h1><small>Tidak ada data inventaris produksi. Setiap kode diawali SIM.</small></div>
 <section className="stats"><div><b>{s.locations}</b><span>Bin tampil</span></div><div><b>{s.used}</b><span>Berisi</span></div><div><b>{s.empty}</b><span>Kosong</span></div><div><b>{s.units}</b><span>Qty</span></div><div><b>{s.freeCapacity}</b><span>Kapasitas kosong</span></div></section>
 <section className="panel"><div className="filters"><label>Cari bin / SKU<input value={search} onChange={e=>setSearch(e.target.value)}/></label><label><input type="checkbox" checked={emptyOnly} onChange={e=>setEmptyOnly(e.target.checked)}/> Lokasi kosong saja</label></div>
 <div className="table-scroll"><table><thead><tr><th>Bin</th><th>SKU</th><th>Qty</th><th>Kapasitas</th><th>Status</th></tr></thead><tbody>{filtered.map(x=><tr key={x.id}><td>{x.id}</td><td>{x.sku}</td><td>{x.qty}</td><td>{x.capacity}</td><td>{x.qty===0?"EMPTY":x.qty===x.capacity?"FULL":"AVAILABLE"}</td></tr>)}{!filtered.length&&<tr><td colSpan={5}>Tidak ada lokasi.</td></tr>}</tbody></table></div><p><a href="/stock-keeper/transactions">Simulasi transfer</a> · <a href="/support/counting">Simulasi Cycle Count</a></p></section></main>;
}