"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function LeadForm() {
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");
  const [status,setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.from("leads").insert({ email: email.trim().toLowerCase() });
      if (error) throw error;
      setStatus("success");
      setMessage("You're on the list. We'll keep you posted.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to save your email.");
    }
  }
  return <form onSubmit={submit} style={{display:"flex",gap:9,flexWrap:"wrap"}}>
    <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address" aria-label="Email address" style={{flex:"1 1 190px",minWidth:0,padding:"13px 14px",borderRadius:11,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)"}}/>
    <button className="btn btn-primary" type="submit" disabled={status==="loading"}>{status==="loading"?"Joining...":"Join the list"}</button>
    {message && <span role="status" aria-live="polite" style={{width:"100%",fontSize:12,color:status==="error"?"#ef6a6a":"var(--muted)"}}>{message}</span>}
  </form>;
}