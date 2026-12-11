// Approval lembur simulasi. Angka jam bukan dasar penggajian.
export type OvertimeStatus="PENDING"|"APPROVED"|"REJECTED";
export type OvertimeRequest={id:string;employee:string;requested:number;verified:number|null;status:OvertimeStatus;date:string};
export function validateOvertimeRequest(row:OvertimeRequest):string[]{
 const errors:string[]=[];
 if(!/^SIM-[A-Z0-9-]{2,24}$/.test(row.employee))errors.push("ID peserta harus dummy SIM-.");
 if(!Number.isFinite(row.requested)||row.requested<=0||row.requested>24)errors.push("Jam pengajuan harus 0–24.");
 if(row.verified!==null&&(!Number.isFinite(row.verified)||row.verified<0||row.verified>24))errors.push("Jam finger tidak valid.");
 if(row.status!=="PENDING")errors.push("Pengajuan baru harus PENDING.");
 const datePattern=/^\d{4}-\d{2}-\d{2}$/.test(row.date);
 const value=Date.parse(row.date+"T00:00:00Z");
 if(!datePattern||!Number.isFinite(value)||new Date(value).toISOString().slice(0,10)!==row.date)errors.push("Tanggal kalender tidak valid.");
 return errors;
}
export function addOvertime(rows:OvertimeRequest[],item:OvertimeRequest):OvertimeRequest[]{
 const errors=validateOvertimeRequest(item);
 if(errors.length)throw Error(errors.join(" "));
 if(rows.some(r=>r.id===item.id))throw Error("ID duplikat.");
 if(rows.some(r=>r.employee===item.employee&&r.date===item.date&&r.status!=="REJECTED"))throw Error("Pengajuan tanggal tersebut sudah ada.");
 return [...rows,item];
}
export function approveOvertime(rows:OvertimeRequest[],id:string,decision:"APPROVED"|"REJECTED"):OvertimeRequest[]{
 const item=rows.find(x=>x.id===id);
 if(!item)throw Error("Pengajuan tidak ditemukan.");
 if(item.status!=="PENDING")throw Error("Sudah diproses.");
 if(decision!=="APPROVED"&&decision!=="REJECTED")throw Error("Keputusan invalid.");
 if(decision==="APPROVED"&&(item.verified===null||item.verified<item.requested))throw Error("Jam terverifikasi kurang, tidak bisa disetujui otomatis.");
 return rows.map(x=>x.id===id?{...x,status:decision}:x);
}
export function overtimeSummary(rows:OvertimeRequest[]){
 return {total:rows.length,pending:rows.filter(x=>x.status==="PENDING").length,approved:rows.filter(x=>x.status==="APPROVED").length,rejected:rows.filter(x=>x.status==="REJECTED").length};
}
