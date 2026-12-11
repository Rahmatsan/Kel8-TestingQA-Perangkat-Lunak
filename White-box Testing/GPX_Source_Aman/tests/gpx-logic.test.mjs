import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateManpowerTenure} from '../lib/manpower-tenure.ts';
import {verifiedOvertimeHours,overtimeMatch} from '../lib/overtime-hours.ts';
import {packerAllAverage,eligibleMonthlyPackers,packerMonthlyWindow} from '../lib/top-ranking/rules.ts';
import {findReturnableAsset} from '../lib/inventory-asset-return.ts';
import {splitManpowerFinger} from '../lib/manpower-finger.ts';
import {localizedMetric,barPercent,previousMetric} from '../lib/analytics-format.ts';

// Semua input merupakan data dummy khusus untuk latihan White-Box.
test('WB-01: tenure tanggal valid',()=>{
 assert.equal(calculateManpowerTenure('2026-01-01',null,'ACTIVE','2026-02-01')?.tenure_detail,'0 TAHUN 1 BULAN 0 HARI');
});
test('WB-02: tenure tanggal join invalid',()=>{
 assert.equal(calculateManpowerTenure('2026-02-30',null,'ACTIVE','2026-03-01'),null);
});
test('WB-03: tenure tanggal bergabung di masa depan',()=>{
 assert.equal(calculateManpowerTenure('2027-01-01',null,'ACTIVE','2026-12-12')?.tenure_year,'CEK JOIN DATE');
});
test('WB-04: overtime tidak lengkap',()=>{
 assert.equal(verifiedOvertimeHours('9 Jam',null,'2026-10-01 18:00'),null);
});
test('WB-05: overtime hasil 2 jam',()=>{
 assert.equal(verifiedOvertimeHours('9 Jam','2026-10-01 08:00','2026-10-01 19:00'),2);
});
test('WB-06: overtime kekurangan pengajuan',()=>{
 assert.deepEqual(overtimeMatch(3,2),{shortage:1,needsApproval:true,label:'Kurang 1 jam'});
});
test('WB-07: ranking saat data kosong',()=>{
 assert.equal(packerAllAverage([]),0);
});
test('WB-08: ranking batas rata-rata strictly greater',()=>{
 const rows=[{totalOrder:10,totalItem:10,totalGabungan:20},{totalOrder:30,totalItem:30,totalGabungan:60}];
 assert.equal(packerAllAverage(rows),40);
 assert.deepEqual(eligibleMonthlyPackers(rows,40).map(x=>x.totalGabungan),[60]);
});
test('WB-09: periode ranking valid/invalid',()=>{
 assert.deepEqual(packerMonthlyWindow('2026-12'),{start:'2026-11-21',endInclusive:'2026-12-20',endExclusive:'2026-12-21'});
 assert.throws(()=>packerMonthlyWindow('2026-13'));
});
test('WB-10: aset tidak ditemukan jika kode kosong',()=>{
 const units=[{sku_code:'SKU-DEMO',asset_code:'AS-001',serial_number:'S-001',on_hand:false}];
 assert.equal(findReturnableAsset(units,'SKU-DEMO','',''),undefined);
});
test('WB-11: aset ditemukan setelah normalisasi kode',()=>{
 const units=[{sku_code:'SKU-DEMO',asset_code:'AS-001',serial_number:'S-001',on_hand:false}];
 assert.equal(findReturnableAsset(units,'SKU-DEMO',' as-001 ','')?.asset_code,'AS-001');
});
test('WB-12: Finger ID dari label mesin',()=>{
 assert.deepEqual(splitManpowerFinger('GP1: 123 | BC: 456','GP3'),{bc:'456',gp1:'123',gp3:'',inferredFromSite:false});
});
test('WB-13: Finger ID tanpa label dari site',()=>{
 assert.deepEqual(splitManpowerFinger('12345','GP 3'),{bc:'',gp1:'',gp3:'12345',inferredFromSite:true});
});
test('WB-14: parser angka Indonesia',()=>{
 assert.equal(localizedMetric('1.234,5'),1234.5);
 assert.equal(localizedMetric('12.5%'),12.5);
 assert.equal(localizedMetric('bukan angka'),null);
});
test('WB-15: rentang persentase dan pembanding',()=>{
 assert.equal(barPercent(120,100),100);
 assert.equal(barPercent(-20,100),0);
 assert.equal(previousMetric([10,null,20],2),10);
});
