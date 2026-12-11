"use client";
import {useEffect,useState} from "react";
import {ticketSummary,transitionTicket,type Ticket,type TicketStatus} from "../../../lib/lab/ticket";
import {getTickets,setTickets} from "../../../lib/lab/browser-store";
export default function TicketRecapDemo(){
 const [rows,setRows]=useState<Ticket[]>([]),[error,setError]=useState("");
 useEffect(()=>setRows(getTickets()),[]);
 const s=ticketSummary(rows);
 function update(id:string,status:TicketStatus){try{const next=transitionTicket(rows,id,status,new Date().toISOString());setRows(next);setTickets(next);setError("");}catch(e){setError(e instanceof Error?e.message:"Error");}}
 return <main className="lab"><div className="top"><p>TICKET / RECAP • WHITE-BOX LAB</p><h1>State Transition Ticket</h1><small>OPEN → IN_PROGRESS → CLOSED. Simulasi ini tidak mengubah tiket GPX.</small></div><section className="stats"><div><b>{s.total}</b><span>Total</span></div><div><b>{s.open}</b><span>Open</span></div><div><b>{s.progress}</b><span>Progress</span></div><div><b>{s.closed}</b><span>Closed</span></div></section><section className="panel"><div className="table-scroll"><table><thead><tr><th>Judul</th><th>Prioritas</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{rows.map(t=><tr key={t.id}><td>{t.title}</td><td>{t.priority}</td><td>{t.status}</td><td>{t.status==="OPEN"?<button className="small" onClick={()=>update(t.id,"IN_PROGRESS")}>Proses</button>:t.status==="IN_PROGRESS"?<><button className="small" onClick={()=>update(t.id,"CLOSED")}>Tutup</button><button className="small secondary" onClick={()=>update(t.id,"OPEN")}>Kembalikan</button></>:"Selesai"}</td></tr>)}{!rows.length&&<tr><td colSpan={4}>Belum ada tiket. <a href="/ticket/input">Buat dummy</a></td></tr>}</tbody></table></div>{error&&<p className="err">{error}</p>}</section></main>;
}
