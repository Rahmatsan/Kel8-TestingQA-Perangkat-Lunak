// Layanan ticket dummy untuk latihan state transition white-box.
export type TicketStatus="OPEN"|"IN_PROGRESS"|"CLOSED";
export type TicketPriority="LOW"|"MEDIUM"|"HIGH";
export type Ticket={id:string;title:string;priority:TicketPriority;status:TicketStatus;createdAt:string;updatedAt:string};
export function validateTicketTitle(title:string):string[]{
 const t=title.trim(),errors:string[]=[];
 if(t.length<5)errors.push("Judul tiket minimal 5 karakter.");
 if(t.length>120)errors.push("Judul tiket maksimal 120 karakter.");
 return errors;
}
export function createTicket(rows:Ticket[],ticket:Ticket):Ticket[]{
 const problems=validateTicketTitle(ticket.title);
 if(problems.length)throw new Error(problems.join(" "));
 if(rows.some(r=>r.id===ticket.id))throw Error("Ticket ID duplikat.");
 if(!["LOW","MEDIUM","HIGH"].includes(ticket.priority))throw Error("Prioritas tidak valid.");
 if(ticket.status!=="OPEN")throw Error("Tiket baru harus OPEN.");
 return [...rows,ticket];
}
export function transitionTicket(rows:Ticket[],id:string,status:TicketStatus,at:string):Ticket[]{
 const target=rows.find(t=>t.id===id);
 if(!target)throw Error("Tiket tidak ditemukan.");
 if(!Number.isFinite(Date.parse(at)))throw Error("Waktu tidak valid.");
 if(!(["OPEN","IN_PROGRESS","CLOSED"] as string[]).includes(status))throw Error("Status tidak valid.");
 const allowed:Record<TicketStatus,TicketStatus[]>={OPEN:["IN_PROGRESS"],IN_PROGRESS:["OPEN","CLOSED"],CLOSED:[]};
 if(!allowed[target.status].includes(status))throw Error("Perpindahan status tidak diizinkan.");
 return rows.map(t=>t.id===id?{...t,status,updatedAt:at}:t);
}
export function ticketSummary(rows:Ticket[]){
 return {total:rows.length,open:rows.filter(t=>t.status==="OPEN").length,progress:rows.filter(t=>t.status==="IN_PROGRESS").length,closed:rows.filter(t=>t.status==="CLOSED").length};
}
