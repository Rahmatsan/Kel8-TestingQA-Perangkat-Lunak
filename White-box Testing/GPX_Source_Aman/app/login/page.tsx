'use client';
import { useState } from 'react';
export default function LoginPage() {
 const [username,setUsername]=useState('');
 const [password,setPassword]=useState('');
 const [message,setMessage]=useState('');
 function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
   event.preventDefault();
   if (!username.trim() || !password) {setMessage('Username dan password wajib diisi.'); return;}
   // Tidak melakukan autentikasi nyata.
   setMessage('DEMO: login tidak aktif. Tidak ada akun/data pengguna di paket ini.');
 }
 return <main><h1>GPX / Login ilustratif</h1><form onSubmit={handleSubmit}>
  <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} autoComplete="off"/></label>
  <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="off"/></label>
  <button type="submit">Masuk (Demo)</button><p role="status">{message}</p>
 </form></main>;
}
