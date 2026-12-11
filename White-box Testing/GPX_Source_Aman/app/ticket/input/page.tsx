"use client";
import {useEffect,useState} from "react";
import {createTicket,type Ticket,type TicketPriority} from "../../../lib/lab/ticket";
import {getTickets,setTickets} from "../../../lib/lab/browser-store";
export default function TicketInputDemo(){
 const [rows,setRows]=useState<Ticket[]>([]),[title,setTitle]=useState("Tampilan filter belum sesuai (dummy)"),[priority,setPriority]=useState<TicketPriority>("MEDIUM"),[error,setError]=useState("");
 useEffect(()=>setRows(getTickets()),[]);
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const now=new Date().toISOString();
  try{const next=createTicket(rows,{id:"SIM-T-"+now+"-"+Math.random().toString(36).slice(2,5),title:title.trim(),priority,status:"OPEN",createdAt:now,updatedAt:now});setRows(next);setTickets(next);setTitle("");setError("");}
  catch(x){setError(x instanceof Error?x.message:"Gagal.");}
 }
 return <main className="lab"><div className="top"><p>TICKET / INPUT • WHITE-BOX LAB</p><h1>Buat Ticket Dummy</h1><small>Tidak mengirim data ke server atau tim produksi.</small></div><form onSubmit={submit} className="panel"><label>Ringkasan bug / tugas<input value={title} maxLength={120} onChange={e=>setTitle(e.target.value)} required/></label><label>Prioritas<select value={priority} onChange={e=>setPriority(e.target.value as TicketPriority)}><option value="LOW">LOW</option><option value="MEDIUM">MEDIUM</option><option value="HIGH">HIGH</option></select></label><button type="submit">Buat Ticket</button>{error&&<p className="err">{error}</p>}</form><section className="panel"><p>{rows.length} tiket tersimpan di browser. <a href="/ticket/recap">Lihat Rekap Ticket</a></p></section></main>;
}
