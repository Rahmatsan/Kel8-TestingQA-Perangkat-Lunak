import { NextResponse } from 'next/server';
// STUB DEMONSTRASI: bukan endpoint autentikasi produksi.
export async function POST() {
  return NextResponse.json({ok:false,message:'Autentikasi dinonaktifkan pada paket publik.'},{status:501});
}
