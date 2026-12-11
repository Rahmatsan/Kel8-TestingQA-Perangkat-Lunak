// Aturan cuti SIMULASI untuk pembelajaran branch/condition coverage.
// Bukan kebijakan cuti GPX produksi atau interpretasi ketenagakerjaan.
export type LeaveStatus="PENDING"|"APPROVED"|"REJECTED";
export type LeaveRequest={id:string;employee:string;from:string;to:string;reason:string;status:LeaveStatus;createdAt:string};
function dateValue(iso:string):number {
 if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))throw Error("Tanggal harus YYYY-MM-DD.");
 const number=Date.parse(iso+"T00:00:00Z");
 if(!Number.isFinite(number)||new Date(number).toISOString().slice(0,10)!==iso)throw Error("Tanggal kalender tidak valid.");
 return number;
}
export function leaveDays(from:string,to:string):number {
 const first=dateValue(from),last=dateValue(to);
 if(first>last)throw Error("Tanggal selesai sebelum mulai.");
 const days=(last-first)/86400000+1;
 if(days>30)throw Error("Simulasi membatasi satu permintaan maksimal 30 hari.");
 return days;
}
export function leaveSummary(rows:LeaveRequest[],employee:string,allowance=12){
 const relevant=rows.filter(r=>r.employee===employee);
 const used=relevant.filter(r=>r.status==="APPROVED").reduce((s,r)=>s+leaveDays(r.from,r.to),0);
 const pending=relevant.filter(r=>r.status==="PENDING").reduce((s,r)=>s+leaveDays(r.from,r.to),0);
 return {allowance,used,pending,remaining:Math.max(0,allowance-used)};
}
export function requestLeave(rows:LeaveRequest[],item:LeaveRequest,allowance=12):LeaveRequest[]{
 if(!/^SIM-[A-Za-z0-9_-]{2,24}$/.test(item.employee))throw Error("Gunakan kode peserta dummy SIM-XXX.");
 if(!item.reason.trim()||item.reason.length>160)throw Error("Alasan wajib diisi, maksimal 160 karakter.");
 const days=leaveDays(item.from,item.to);
 if(item.status!=="PENDING")throw Error("Pengajuan baru wajib PENDING.");
 if(rows.some(r=>r.id===item.id))throw Error("ID pengajuan duplikat.");
 if(rows.some(r=>r.employee===item.employee&&r.status!=="REJECTED"&&item.from<=r.to&&item.to>=r.from))throw Error("Tanggal bentrok dengan pengajuan aktif.");
 const sum=leaveSummary(rows,item.employee,allowance);
 if(days+sum.pending>sum.remaining)throw Error("Saldo simulasi tidak mencukupi, termasuk pending.");
 return [...rows,item];
}
export function decideLeave(rows:LeaveRequest[],id:string,status:"APPROVED"|"REJECTED",allowance=12):LeaveRequest[]{
 const target=rows.find(r=>r.id===id);
 if(!target)throw Error("Pengajuan tidak ditemukan.");
 if(target.status!=="PENDING")throw Error("Pengajuan sudah diputuskan.");
 if(status!=="APPROVED"&&status!=="REJECTED")throw Error("Keputusan tidak valid.");
 const sum=leaveSummary(rows,target.employee,allowance);
 if(status==="APPROVED"&&leaveDays(target.from,target.to)>sum.remaining)throw Error("Saldo simulasi tidak cukup.");
 return rows.map(r=>r.id===id?{...r,status}:r);
}
