"use client";
import {useEffect,useMemo,useState} from "react";
import {getTransfers,getCounts,getInspections} from "../../../lib/lab/browser-store";
type EventItem={id:string;type:"TRANSFER"|"CYCLE_COUNT"|"INSPECTION";description:string;at:string};
export default function EventCenterDemo(){
 const [events,setEvents]=useState<EventItem[]>([]),[kind,setKind]=useState("");
 useEffect(()=>{
  const a:EventItem[]=getTransfers().map(x=>({id:x.id,type:"TRANSFER",description:x.from+" → "+x.to+" (qty "+x.qty+")",at:x.at}));
  const b:EventItem[]=getCounts().map(x=>({id:x.id,type:"CYCLE_COUNT",description:x.bin+" (delta "+x.delta+")",at:x.at}));
  const c:EventItem[]=getInspections().map(x=>({id:x.id,type:"INSPECTION",description:x.area+" · "+x.status,at:x.at}));
  setEvents([...a,...b,...c].sort((x,y)=>y.at.localeCompare(x.at)));
 },[]);
 const visible=useMemo(()=>kind?events.filter(x=>x.type===kind):events,[events,kind]);
 return <main className="lab"><div className="top"><p>EVENT CENTER / WHITE-BOX LAB</p><h1>Riwayat Aktivitas Dummy</h1><small>Hanya data dari localStorage browser, bukan audit log GPX.</small></div>
 <section className="panel"><label>Tipe Aktivitas<select value={kind} onChange={e=>setKind(e.target.value)}><option value="">Semua</option><option>TRANSFER</option><option>CYCLE_COUNT</option><option>INSPECTION</option></select></label><div className="table-scroll"><table><thead><tr><th>Jenis</th><th>Aktivitas</th><th>Waktu</th></tr></thead><tbody>{visible.map(x=><tr key={x.type+x.id}><td>{x.type}</td><td>{x.description}</td><td>{new Date(x.at).toLocaleString("id-ID")}</td></tr>)}{!visible.length&&<tr><td colSpan={3}>Belum ada aktivitas demo.</td></tr>}</tbody></table></div></section></main>;
}