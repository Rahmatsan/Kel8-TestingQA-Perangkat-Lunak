import Link from "next/link";
export default function ConsumablesTransactionIndex(){return <main className="lab"><div className="top"><p>CONSUMABLES / TRANSACTION • WHITE-BOX LAB</p><h1>Pusat Transaksi Dummy</h1><small>Setiap menu merupakan simulasi lokal tanpa koneksi inventaris asli.</small></div>
 <section className="panel"><div className="cards">
 <Link className="card" href="/consumables"><h2>Input IN / OUT</h2><p>Input saldo, tolak qty tidak valid atau stok minus.</p></Link>
 <Link className="card" href="/consumables/stock/all"><h2>Stock All</h2><p>Rekalkulasi stok per SKU dummy.</p></Link>
 <Link className="card" href="/consumables/dashboard"><h2>Dashboard</h2><p>Ringkasan angka masuk dan keluar.</p></Link>
 <Link className="card" href="/consumables/master-data"><h2>Master SKU</h2><p>Produk sintetis dan lookup.</p></Link>
 <Link className="card" href="/consumables/daily-report"><h2>Daily Report</h2><p>Filter tanggal dan rekap transaksi.</p></Link>
 </div></section></main>;}