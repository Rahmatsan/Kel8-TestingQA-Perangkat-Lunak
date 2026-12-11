// Reference: Top 10 Packer (Monthly)!G15 = ROUND(AVERAGE(Packer!L6:L)+AVERAGE(Packer!M6:M))
// Candidate Packer!AB (total output) must be strictly greater than G15.
export type PackerOutputTotal = {totalOrder:number;totalItem:number;totalGabungan:number};
export function packerAllAverage<T extends PackerOutputTotal>(workers:readonly T[]):number{
 if(!workers.length)return 0;
 const sum=workers.reduce((acc,row)=>{
   acc.order+=Number(row.totalOrder)||0;
   acc.item+=Number(row.totalItem)||0;
   return acc;
 },{order:0,item:0});
 return Math.round(sum.order/workers.length+sum.item/workers.length);
}
export function eligibleMonthlyPackers<T extends {totalGabungan:number}>(
 workers:readonly T[],allAverage:number
):T[]{
 return workers.filter(worker=>Number(worker.totalGabungan)>allAverage);
}
export type PackerMonthlyPeriod={start:string;endInclusive:string;endExclusive:string};
export function packerMonthlyWindow(month:string):PackerMonthlyPeriod{
 const match=/^(\d{4})-(0[1-9]|1[0-2])$/.exec(month);
 if(!match)throw Error("Bulan harus format YYYY-MM.");
 const year=Number(match[1]),monthNumber=Number(match[2]);
 const prev=new Date(Date.UTC(year,monthNumber-2,21)).toISOString().slice(0,10);
 return {start:prev,endInclusive:month+"-20",endExclusive:month+"-21"};
}
