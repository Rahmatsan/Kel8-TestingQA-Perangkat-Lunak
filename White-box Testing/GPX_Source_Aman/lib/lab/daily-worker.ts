// Kalkulator jam kerja dummy, bukan perhitungan gaji/insentif aktual.
export type WorkerShift={code:string;date:string;start:string;end:string;restMinutes:number};
function minutes(time:string):number {
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error("Jam harus HH:mm.");
 return Number(time.slice(0,2))*60+Number(time.slice(3));
}
export function workerShiftSummary(shift:WorkerShift){
 if(!/^SIM-[A-Z0-9-]{2,24}$/.test(shift.code))throw Error("Gunakan kode dummy SIM-XXX.");
 const dateFormat=/^\d{4}-\d{2}-\d{2}$/.test(shift.date);
 const parsed=Date.parse(shift.date+"T00:00:00Z");
 if(!dateFormat||!Number.isFinite(parsed)||new Date(parsed).toISOString().slice(0,10)!==shift.date)throw Error("Tanggal kalender tidak valid.");
 let elapsed=minutes(shift.end)-minutes(shift.start);
 if(elapsed<0)elapsed+=1440; // shift lintas tengah malam
 if(elapsed===0)throw Error("Waktu kerja tidak boleh nol.");
 if(!Number.isSafeInteger(shift.restMinutes)||shift.restMinutes<0||shift.restMinutes>=elapsed)throw Error("Istirahat tidak valid.");
 const net=elapsed-shift.restMinutes;
 // Contoh kasus: target net normal 10 jam dan rest 2 jam.
 return {elapsed,rest:shift.restMinutes,net,regular:Math.min(net,600),overtime:Math.max(0,net-600)};
}
