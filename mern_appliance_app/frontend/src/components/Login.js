import React, {useState} from "react";
import API from "../api";
export default function Login({onLogin}){
  const [username,setUsername]=useState("admin");
  const [password,setPassword]=useState("admin123");
  const [err,setErr]=useState("");
  async function submit(e){ e.preventDefault(); setErr(""); try{ const res = await API.post("/auth/login", { username, password }); onLogin({ username: res.data.username }, res.data.token); }catch(e){ setErr(e?.response?.data?.error || "Login failed"); } }
  return (
    <div className="card" style={{maxWidth:420, margin:"40px auto"}}>
      <h1>Appliance Manager</h1>
      <form onSubmit={submit} style={{display:"grid",gap:10,marginTop:12}}>
        <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="button">Login</button>
        {err && <div style={{color:"red"}}>{err}</div>}
        <div className="small">default: admin / admin123 (create via register route)</div>
      </form>
    </div>
  )
}