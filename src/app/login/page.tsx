"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [status,setStatus] = useState<"idle"|"loading"|"error">("idle");
  const [message,setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const next = new URLSearchParams(window.location.search).get("next") || "/dashboard";
      window.location.href = next;
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to sign in.");
    }
  }

  return <main className="container" style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:"40px 0"}}>
    <form onSubmit={submit} className="panel" style={{width:"min(420px,100%)",padding:28}}>
      <Link href="/" style={{fontWeight:800,fontSize:20}}>✦ Nexora<span className="gradient-text">AI</span></Link>
      <h1 style={{fontSize:30,margin:"28px 0 8px"}}>Welcome back</h1>
      <p className="muted" style={{margin:"0 0 22px"}}>Sign in to your workspace.</p>
      <label style={{display:"block",fontSize:13,fontWeight:700,marginBottom:7}}>Email</label>
      <input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",padding:12,borderRadius:10,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)",marginBottom:14}}/>
      <label style={{display:"block",fontSize:13,fontWeight:700,marginBottom:7}}>Password</label>
      <input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%",padding:12,borderRadius:10,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)",marginBottom:18}}/>
      {message && <p role="alert" style={{color:"#ef6a6a",fontSize:13}}>{message}</p>}
      <button className="btn btn-primary" type="submit" disabled={status==="loading"} style={{width:"100%"}}>{status==="loading"?"Signing in...":"Sign in"}</button>
      <p className="muted" style={{textAlign:"center",fontSize:13,marginBottom:0}}>New to Nexora? <Link href="/register" className="gradient-text" style={{fontWeight:700}}>Create an account</Link></p>
    </form>
  </main>;
}
