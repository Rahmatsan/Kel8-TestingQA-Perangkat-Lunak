// SKELETON / DEMO, bukan handler API asli GPX.
// Semua request ditolak; tidak ada koneksi data produksi.
import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({ok:false,message:'Endpoint demo tidak memiliki data'},{status:501}); }
export async function POST(){ return NextResponse.json({ok:false,message:'Endpoint demo tidak memiliki data'},{status:501}); }
