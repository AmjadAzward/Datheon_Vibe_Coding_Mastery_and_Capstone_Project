"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [status,setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [message,setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const supabase = createClient();
      const { data,error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName.trim() },
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      });
      if (error) throw error;
      if (data.session) window.location.href = "/dashboard";
      else {
        setStatus("success");
        setMessage("Check your email to confirm your account.");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to create account.");
    }
  }

  return <main className="container" style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:"40px 0"}}>
    <form onSubmit={submit} className="panel" style={{width:"min(420px,100%)",padding:28}}>
      <Link href="/" style={{fontWeight:800,fontSize:20}}>✦ Nexora<span className="gradient-text">AI</span></Link>
      <h1 style={{fontSize:30,margin:"28px 0 8px"}}>Create your workspace</h1>
      <p className="muted" style={{margin:"0 0 22px"}}>Start organizing work with Nexora.</p>
      <label style={{display:"block",fontSize:13,fontWeight:700,marginBottom:7}}>Full name</label>
      <input required value={fullName} onChange={e=>setFullName(e.target.value)} autoComplete="name" style={{width:"100%",padding:12,borderRadius:10,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)",marginBottom:14}}/>
      <label style={{display:"block",fontSize:13,fontWeight:700,marginBottom:7}}>Email</label>
      <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" style={{width:"100%",padding:12,borderRadius:10,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)",marginBottom:14}}/>
      <label style={{display:"block",fontSize:13,fontWeight:700,marginBottom:7}}>Password</label>
      <input required type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password" style={{width:"100%",padding:12,borderRadius:10,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)",marginBottom:18}}/>
      {message && <p role={status==="error"?"alert":"status"} style={{color:status==="error"?"#ef6a6a":"#69c99b",fontSize:13}}>{message}</p>}
      <button className="btn btn-primary" type="submit" disabled={status==="loading"} style={{width:"100%"}}>{status==="loading"?"Creating account...":"Create account"}</button>
      <p className="muted" style={{textAlign:"center",fontSize:13,marginBottom:0}}>Already have an account? <Link href="/login" className="gradient-text" style={{fontWeight:700}}>Sign in</Link></p>
    </form>
  </main>;
}
