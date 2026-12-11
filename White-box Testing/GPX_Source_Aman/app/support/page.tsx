import Link from "next/link";
const links=[
 {href:"/support/asset",title:"Inventory Asset",hint:"Pencarian kode aset dan status dummy."},
 {href:"/support/counting",title:"Cycle Count",hint:"Input fisik dan delta."},
 {href:"/support/counting/dashboard",title:"Dashboard Cycle Count",hint:"Perbandingan plus/minus/cocok."},
 {href:"/support/inspection",title:"Inspection",hint:"Checklist dan tindak lanjut fiktif."},
 {href:"/support/event-center",title:"Event Center",hint:"Gabungan riwayat aktivitas."},
 {href:"/stock-keeper/inventory-report",title:"Bin Inventory",hint:"Laporan lokasi, stok dan kapasitas."},
 {href:"/stock-keeper/transactions",title:"Bin Transfer",hint:"Aturan transfer per SKU dan kapasitas."}
];
export default function SupportIndex(){
 return <main className="lab"><div className="top"><p>SUPPORT / WHITE-BOX LAB</p><h1>Pusat Modul Simulasi</h1><small>Semua fitur menggunakan data dummy. Tidak terhubung ke modul produksi.</small></div>
 <section className="panel"><div className="cards">{links.map(x=><Link className="card" href={x.href} key={x.href}><h2>{x.title}</h2><p>{x.hint}</p></Link>)}</div></section></main>;
}