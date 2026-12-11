"use client";
import {useState} from "react";
import {authorizeDemo} from "../../lib/lab/domain";
import {setRole} from "../../lib/lab/browser-store";
export default function LoginDemo(){
 const [user,setUser]=useState("SIM-TESTER"),[password,setPassword]=useState(""),[role,setSelectedRole]=useState("tester"),[message,setMessage]=useState("");
 function login(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(!/^SIM-[A-Za-z0-9_-]{2,30}$/.test(user.trim())){setMessage("Gunakan identitas dummy awalan SIM-.");return;}
  if(password!=="DEMO123"){setMessage("Gunakan password latihan DEMO123.");return;}
  if(!authorizeDemo(role,"dashboard")){setMessage("Role tidak diizinkan.");return;}
  setRole(role);window.location.assign("/dashboard");
 }
 return <main className="lab narrow"><div className="top"><p>LOGIN • LATIHAN WHITE-BOX</p><h1>GPX (Sandbox)</h1><small>Bukan login GPX produksi. Password DEMO123 hanya untuk simulasi.</small></div>
 <form onSubmit={login} className="panel"><label>Kode peserta dummy<input value={user} onChange={e=>setUser(e.target.value)} required/></label><label>Role demo<select value={role} onChange={e=>setSelectedRole(e.target.value)}><option value="admin">Admin</option><option value="tester">Tester</option><option value="viewer">Viewer</option></select></label><label>Password demonstrasi<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required placeholder="DEMO123"/></label><p className="hint">Password latihan: <code>DEMO123</code>. Tidak ada server autentikasi.</p><button type="submit">Login Demo</button>{message&&<p className="err" role="alert">{message}</p>}</form></main>;
}
