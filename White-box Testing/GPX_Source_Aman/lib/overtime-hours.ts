export function verifiedOvertimeHours(shift:string,inValue?:string|null,outValue?:string|null):number|null {
 if(!inValue||!outValue)return null;
 const timeIn=new Date(inValue.replace(" ","T")).getTime();
 const timeOut=new Date(outValue.replace(" ","T")).getTime();
 if(!Number.isFinite(timeIn)||!Number.isFinite(timeOut)||timeIn===timeOut)return null;
 let diff=(timeOut-timeIn)/3600000;
 if(diff<0&&diff>=-24)diff+=24;
 if(diff<=0||diff>24)return null;
 const rounded=Math.floor(diff*2+1e-8)/2;
 const base=shift==="INSENTIF - 12 JAM"?0:shift.includes("9 Jam")?9:12;
 return Math.max(0,Math.floor((rounded-base)*2+1e-8)/2);
}
export function overtimeMatch(requested:number,verified:number|null) {
 const shortage=verified===null?null:Math.max(0,requested-verified);
 return {shortage,needsApproval:verified===null||shortage!>0,label:verified===null?"Finger belum lengkap":shortage!>0?"Kurang "+shortage!.toLocaleString("id-ID")+" jam":"Cocok"};
}
