export type ManpowerTenure={tenure_detail:string;tenure_year:string};

function parseDay(input:unknown):Date|null{
 const m=String(input??"").trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:$|[ T])/);
 if(!m)return null;
 const year=Number(m[1]),month=Number(m[2]),day=Number(m[3]);
 const value=new Date(Date.UTC(year,month-1,day));
 return value.getUTCFullYear()===year&&value.getUTCMonth()===month-1&&value.getUTCDate()===day?value:null;
}

function monthAnniversary(start:Date,months:number):Date{
 const year=start.getUTCFullYear();
 const month=start.getUTCMonth()+months;
 const day=start.getUTCDate();
 const first=new Date(Date.UTC(year,month,1));
 const lastDay=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
 return new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),Math.min(day,lastDay)));
}

export function wibToday():string{
 return new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
}

/** Calculate calendar-based tenure for UI/export, without overwriting historical HR fields. */
export function calculateManpowerTenure(
 joinDate:unknown,resignDate:unknown,workStatus:unknown,asOfDate:string=wibToday()
):ManpowerTenure|null{
 const start=parseDay(joinDate);
 if(!start)return null;
 const resignation=String(workStatus??"").trim().toUpperCase()==="RESIGN";
 const end=parseDay(resignation?resignDate:asOfDate);
 if(!end)return null;
 if(start.getTime()>end.getTime())return {tenure_detail:"CEK JOIN DATE",tenure_year:"CEK JOIN DATE"};
 let months=(end.getUTCFullYear()-start.getUTCFullYear())*12+(end.getUTCMonth()-start.getUTCMonth());
 if(end.getUTCDate()<start.getUTCDate())months--;
 months=Math.max(0,months);
 let pivot=monthAnniversary(start,months);
 while(pivot.getTime()>end.getTime()&&months>0){months--;pivot=monthAnniversary(start,months);}
 const days=Math.round((end.getTime()-pivot.getTime())/86400000);
 const years=Math.floor(months/12),remainingMonths=months%12;
 return {tenure_detail:`${years} TAHUN ${remainingMonths} BULAN ${days} HARI`,tenure_year:`${years} TAHUN`};
}
