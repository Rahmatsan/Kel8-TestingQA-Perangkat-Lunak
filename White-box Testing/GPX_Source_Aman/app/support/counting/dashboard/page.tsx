"use client";
import {useEffect,useState} from "react";
import {countSummary,type CountResult} from "../../../../lib/lab/inventory";
import {getCounts} from "../../../../lib/lab/browser-store";
export default function CountDashboardDemo(){
 const [rows,setRows]=useState<CountResult[]>([]),[onlyDiff,setOnlyDiff]=useState(false);
 useEffect(()=>setRows(getCounts()),[]);
 const s=countSummary(rows),visible=onlyDiff?rows.filter(x=>x.delta!==0):rows;
 return <main className="lab"><div className="top"><p>CYCLE COUNT / DASHBOARD</p><h1>Rekap Selisih Bin Dummy</h1><small>Selisih didasarkan pada hitungan dummy. Tidak mengubah stok GPX.</small></div>
 <section className="stats"><div><b>{s.counts}</b><span>Hitungan</span></div><div><b>{s.match}</b><span>Cocok</span></div><div><b>{s.plus}</b><span>Plus</span></div><div><b>{s.minus}</b><span>Minus</span></div><div><b>{s.absDelta}</b><span>Absolut selisih</span></div></section>
 <section className="panel"><label><input type="checkbox" checked={onlyDiff} onChange={e=>setOnlyDiff(e.target.checked)}/> Tampilkan selisih saja</label><div className="table-scroll"><table><thead><tr><th>Bin</th><th>Qty Sistem</th><th>Qty Fisik</th><th>Delta</th></tr></thead><tbody>{visible.map(x=><tr key={x.id}><td>{x.bin}</td><td>{x.systemQty}</td><td>{x.physicalQty}</td><td>{x.delta}</td></tr>)}{!visible.length&&<tr><td colSpan={4}>Belum ada hasil count.</td></tr>}</tbody></table></div><p><a href="/support/counting">Input count baru</a></p></section></main>;
}