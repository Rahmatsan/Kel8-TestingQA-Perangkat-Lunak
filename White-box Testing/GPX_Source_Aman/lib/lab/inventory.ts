// Domain Inventory dan Cycle Count SINTETIS untuk White-Box Testing.
// Seluruh SKU, lokasi, dan pergerakan adalah dummy, tanpa koneksi WMS.
export type Bin={id:string;sku:string;qty:number;capacity:number};
export type BinTransfer={id:string;from:string;to:string;qty:number;sku:string;at:string};
export type CountResult={id:string;bin:string;sku:string;systemQty:number;physicalQty:number;delta:number;at:string};
export const INITIAL_BINS:Bin[]=[
 {id:"SIM-BIN-A1",sku:"SIM-SKU-01",qty:25,capacity:50},
 {id:"SIM-BIN-A2",sku:"SIM-SKU-01",qty:15,capacity:50},
 {id:"SIM-BIN-B1",sku:"SIM-SKU-02",qty:45,capacity:70},
 {id:"SIM-BIN-B2",sku:"SIM-SKU-02",qty:0,capacity:70}
];
export function validateBins(rows:Bin[]):string[]{
 const errors:string[]=[],seen=new Set<string>();
 for(const x of rows){
  if(!/^SIM-BIN-[A-Z0-9-]+$/.test(x.id))errors.push("Bin harus memiliki prefix SIM-BIN-.");
  if(seen.has(x.id))errors.push("Bin duplikat.");
  seen.add(x.id);
  if(!/^SIM-SKU-[0-9]{2}$/.test(x.sku))errors.push("SKU dummy tidak valid.");
  if(!Number.isSafeInteger(x.qty)||!Number.isSafeInteger(x.capacity)||x.qty<0||x.capacity<1||x.qty>x.capacity)errors.push("Kapasitas atau jumlah tidak valid.");
 }
 return errors;
}
export function transferBin(rows:Bin[],from:string,to:string,qty:number):Bin[]{
 if(validateBins(rows).length)throw Error("Data bin awal tidak valid.");
 if(from===to)throw Error("Bin asal dan tujuan harus berbeda.");
 if(!Number.isSafeInteger(qty)||qty<=0)throw Error("Transfer membutuhkan jumlah bulat positif.");
 const src=rows.find(x=>x.id===from),dest=rows.find(x=>x.id===to);
 if(!src||!dest)throw Error("Bin sumber atau tujuan tidak ditemukan.");
 if(src.sku!==dest.sku)throw Error("SKU pada kedua bin berbeda.");
 if(src.qty<qty)throw Error("Stok bin sumber tidak mencukupi.");
 if(dest.qty+qty>dest.capacity)throw Error("Kapasitas bin tujuan tidak cukup.");
 return rows.map(row=>row.id===src.id?{...row,qty:row.qty-qty}:row.id===dest.id?{...row,qty:row.qty+qty}:row);
}
export function createCount(rows:Bin[],binId:string,physicalQty:number,id:string,at:string):CountResult{
 const bin=rows.find(x=>x.id===binId);
 if(!bin)throw Error("Lokasi tidak ditemukan.");
 if(!Number.isSafeInteger(physicalQty)||physicalQty<0)throw Error("Jumlah fisik harus bilangan bulat nonnegatif.");
 if(!id||!Number.isFinite(Date.parse(at)))throw Error("ID atau waktu count tidak valid.");
 return {id,bin:binId,sku:bin.sku,systemQty:bin.qty,physicalQty,delta:physicalQty-bin.qty,at};
}
export function inventorySummary(rows:Bin[]){
 return {locations:rows.length,used:rows.filter(x=>x.qty>0).length,empty:rows.filter(x=>x.qty===0).length,units:rows.reduce((s,x)=>s+x.qty,0),freeCapacity:rows.reduce((s,x)=>s+x.capacity-x.qty,0)};
}
export function countSummary(rows:CountResult[]){
 return {counts:rows.length,match:rows.filter(x=>x.delta===0).length,plus:rows.filter(x=>x.delta>0).length,minus:rows.filter(x=>x.delta<0).length,absDelta:rows.reduce((s,x)=>s+Math.abs(x.delta),0)};
}
