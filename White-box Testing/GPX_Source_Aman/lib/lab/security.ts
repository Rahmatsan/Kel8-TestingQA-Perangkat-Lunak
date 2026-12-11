// Simulasi keamanan untuk tujuan uji, tanpa identitas asli atau kamera.
export type SecurityEvent={id:string;person:string;action:"OUT"|"IN";reason:string;at:string};
export function validateSecurityEvent(person:string,action:string,reason:string,at:string):string[]{
 const errors:string[]=[];
 if(!/^SIM-[0-9]{3,6}$/.test(person.trim()))errors.push("Gunakan ID dummy SIM-001.");
 if(action!=="OUT"&&action!=="IN")errors.push("Arah tidak dikenal.");
 if(!reason.trim()||reason.trim().length>150)errors.push("Alasan wajib 1–150 karakter.");
 if(!Number.isFinite(Date.parse(at)))errors.push("Waktu tidak valid.");
 return errors;
}
export function recordSecurityEvent(rows:SecurityEvent[],event:SecurityEvent):SecurityEvent[]{
 const errors=validateSecurityEvent(event.person,event.action,event.reason,event.at);
 if(errors.length)throw Error(errors.join(" "));
 if(rows.some(r=>r.id===event.id))throw Error("ID transaksi duplikat.");
 const latest=rows.filter(r=>r.person===event.person).slice().sort((a,b)=>b.at.localeCompare(a.at))[0];
 if(!latest&&event.action==="IN")throw Error("Belum ada catatan keluar untuk peserta ini.");
 if(latest&&Date.parse(event.at)<Date.parse(latest.at))throw Error("Waktu transaksi lebih lama dari catatan terakhir.");
 if(latest?.action===event.action)throw Error(event.action==="OUT"?"Karyawan dummy masih tercatat di luar.":"Karyawan dummy belum keluar.");
 return [...rows,event];
}
export function securitySummary(rows:SecurityEvent[]){
 return {total:rows.length,out:rows.filter(r=>r.action==="OUT").length,in:rows.filter(r=>r.action==="IN").length,
 unique:[...new Set(rows.map(r=>r.person))].length};
}
