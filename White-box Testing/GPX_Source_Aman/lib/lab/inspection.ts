// Inspeksi fiktif untuk pengujian percabangan, tanpa aset asli.
export type InspectionStatus="GOOD"|"FOLLOW_UP";
export type Inspection={id:string;area:string;subject:string;status:InspectionStatus;note:string;at:string};
export function addInspection(rows:Inspection[],item:Inspection):Inspection[]{
 if(!/^SIM-AREA-[A-Z0-9-]{2,30}$/.test(item.area))throw Error("Area dummy wajib menggunakan prefix SIM-AREA-.");
 if(item.subject.trim().length<3)throw Error("Objek minimal tiga karakter.");
 if(item.status!=="GOOD"&&item.status!=="FOLLOW_UP")throw Error("Status tidak valid.");
 if(item.status==="FOLLOW_UP"&&item.note.trim().length<5)throw Error("Follow-up membutuhkan catatan sedikitnya 5 karakter.");
 if(rows.some(x=>x.id===item.id))throw Error("ID inspeksi sudah ada.");
 if(!Number.isFinite(Date.parse(item.at)))throw Error("Tanggal inspeksi tidak valid.");
 return [...rows,item];
}
export function inspectionSummary(rows:Inspection[]){
 return {total:rows.length,good:rows.filter(x=>x.status==="GOOD").length,followUp:rows.filter(x=>x.status==="FOLLOW_UP").length};
}
