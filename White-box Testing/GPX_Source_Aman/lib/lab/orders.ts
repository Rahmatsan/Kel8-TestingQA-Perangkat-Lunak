// Order simulasi White-Box. Dilarang dipakai untuk membuat keputusan SLA GPX produksi.
export type Channel="SHOPEE"|"TIKTOK"|"GOJEK";
export type OrderStatus="CREATED"|"PACKED"|"DISPATCHED";
export type Order={id:string;channel:Channel;items:number;status:OrderStatus;createdAt:string;packedAt:string|null;dispatchedAt:string|null};
export const SEED_ORDERS:Order[]=[
 {id:"SIM-ORD-001",channel:"SHOPEE",items:3,status:"DISPATCHED",createdAt:"2026-12-12T00:00:00Z",packedAt:"2026-12-12T00:25:00Z",dispatchedAt:"2026-12-12T01:30:00Z"},
 {id:"SIM-ORD-002",channel:"TIKTOK",items:2,status:"PACKED",createdAt:"2026-12-12T00:15:00Z",packedAt:"2026-12-12T00:45:00Z",dispatchedAt:null},
 {id:"SIM-ORD-003",channel:"GOJEK",items:1,status:"CREATED",createdAt:"2026-12-12T01:00:00Z",packedAt:null,dispatchedAt:null}
];
export function createOrder(rows:Order[],order:Order):Order[]{
 if(!/^SIM-ORD-[0-9]{3,7}$/.test(order.id))throw Error("Order wajib memakai ID dummy SIM-ORD-001.");
 if(rows.some(r=>r.id===order.id))throw Error("Order number duplikat.");
 if(!(["SHOPEE","TIKTOK","GOJEK"] as string[]).includes(order.channel))throw Error("Channel tidak valid.");
 if(!Number.isSafeInteger(order.items)||order.items<1||order.items>999)throw Error("Total item harus 1–999.");
 if(!Number.isFinite(Date.parse(order.createdAt)))throw Error("Waktu dibuat tidak valid.");
 if(order.status!=="CREATED"||order.packedAt!==null||order.dispatchedAt!==null)throw Error("Order baru wajib CREATED.");
 return [...rows,order];
}
export function advanceOrder(rows:Order[],id:string,now:string):Order[]{
 const row=rows.find(x=>x.id===id);
 if(!row)throw Error("Order dummy tidak ditemukan.");
 const time=Date.parse(now);
 if(!Number.isFinite(time)||time<Date.parse(row.packedAt||row.createdAt))throw Error("Waktu transisi harus valid dan berurutan.");
 if(row.status==="DISPATCHED")throw Error("Order sudah selesai.");
 return rows.map(r=>r.id!==id?r:r.status==="CREATED"?{...r,status:"PACKED",packedAt:now}:{...r,status:"DISPATCHED",dispatchedAt:now});
}
export function dispatchMinutes(row:Order):number|null{
 if(!row.dispatchedAt)return null;
 return Math.max(0,Math.round((Date.parse(row.dispatchedAt)-Date.parse(row.createdAt))/60000));
}
export function orderSummary(rows:Order[],slaMinutes=120){
 const created=rows.length,packed=rows.filter(r=>r.status==="PACKED").length,dispatched=rows.filter(r=>r.status==="DISPATCHED").length;
 const finished=rows.filter(r=>r.status==="DISPATCHED");
 const onTime=finished.filter(r=>(dispatchMinutes(r)??Infinity)<=slaMinutes).length;
 return {created,packed,dispatched,notPacked:rows.filter(r=>r.status==="CREATED").length,totalItems:rows.reduce((s,r)=>s+r.items,0),onTime,late:dispatched-onTime,slaRate:dispatched?Math.round(onTime/dispatched*100):0};
}
export function filterOrders(rows:Order[],query:string,channel:string,status:string):Order[]{
 const q=query.trim().toUpperCase();
 return rows.filter(r=>(!channel||r.channel===channel)&&(!status||r.status===status)&&(!q||r.id.includes(q)));
}
