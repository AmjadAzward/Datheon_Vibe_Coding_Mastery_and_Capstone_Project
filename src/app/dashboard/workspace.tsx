"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Plus, Trash2, Sparkles, LayoutDashboard, ListTodo, FolderKanban, LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { createClient } from "@/lib/supabase/client";

type Task = { id:string; title:string; is_complete:boolean };

export function DashboardWorkspace({ userId, displayName }: { userId:string; displayName:string }) {
  const supabase = createClient();
  const [tasks,setTasks] = useState<Task[]>([]);
  const [newTask,setNewTask] = useState("");
  const [prompt,setPrompt] = useState("");
  const [aiResult,setAiResult] = useState("");
  const [loading,setLoading] = useState(true);
  const [aiLoading,setAiLoading] = useState(false);
  const [error,setError] = useState("");

  async function loadTasks() {
    setLoading(true);
    const { data,error } = await supabase.from("tasks").select("id,title,is_complete").order("created_at",{ascending:false});
    if (error) setError(error.message);
    else setTasks(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadTasks();
    const channel = supabase.channel(`tasks-${userId}`)
      .on("postgres_changes",{event:"*",schema:"public",table:"tasks",filter:`user_id=eq.${userId}`},loadTasks)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [userId]);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setError("");
    const { error } = await supabase.from("tasks").insert({ user_id:userId,title,is_complete:false });
    if (error) setError(error.message);
    else setNewTask("");
  }

  async function updateTask(task: Task) {
    const { error } = await supabase.from("tasks").update({is_complete:!task.is_complete}).eq("id",task.id);
    if (error) setError(error.message);
  }

  async function deleteTask(id: string) {
    const { error } = await supabase.from("tasks").delete().eq("id",id);
    if (error) setError(error.message);
  }

  async function runAI(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setAiLoading(true);
    setError("");
    setAiResult("");
    try {
      const response = await fetch("/api/ai",{method:"POST",headers:{ "Content-Type":"application/json" },body:JSON.stringify({prompt})});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to process the AI request.");
      setAiResult(data.result);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to process the AI request.");
    } finally {
      setAiLoading(false);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return <main className="container" style={{padding:"25px 0 70px"}}>
    <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:35}}><Link href="/" style={{fontWeight:800,fontSize:20}}>✦ Nexora<span className="gradient-text">AI</span></Link><div style={{display:"flex",gap:10}}><ThemeToggle/><button className="btn btn-plain" type="button" onClick={logout}><LogOut size={15}/> Logout</button></div></header>
    <div style={{display:"grid",gridTemplateColumns:"220px 1fr",gap:25}}>
      <aside className="panel" style={{padding:18,height:"fit-content"}}><div className="muted" style={{fontSize:11,fontWeight:800,letterSpacing:1}}>WORKSPACE</div>{[[LayoutDashboard,"Overview"],[FolderKanban,"Projects"],[ListTodo,"My tasks"]].map(([Icon,label]:any,i)=><div key={label} style={{display:"flex",gap:10,padding:"13px 8px",color:i===0?"var(--accent)":"var(--muted)",fontSize:14}}><Icon size={17}/>{label}</div>)}</aside>
      <section><div className="muted" style={{fontSize:13}}>YOUR WORKSPACE / OVERVIEW</div><h1 style={{fontSize:34,letterSpacing:-1,margin:"9px 0"}}>Welcome, {displayName}</h1><p className="muted">A focused place to keep your next steps moving.</p>
        {error && <p role="alert" style={{color:"#ef6a6a",fontSize:13}}>{error}</p>}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12,margin:"25px 0"}}>{[["Open tasks",String(tasks.filter(t=>!t.is_complete).length)],["Completed",String(tasks.filter(t=>t.is_complete).length)],["Total tasks",String(tasks.length)]].map(([a,b])=><div className="panel" key={a} style={{padding:18}}><div className="muted" style={{fontSize:12}}>{a}</div><b style={{fontSize:29,display:"block",marginTop:7}}>{b}</b></div>)}</div>
        <div className="panel" style={{padding:22}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}><h2 style={{margin:0,fontSize:19}}>My tasks</h2>{loading&&<span className="muted" style={{fontSize:12}}>Loading...</span>}</div>
          <form onSubmit={addTask} style={{display:"flex",gap:9,margin:"20px 0"}}><input required value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Add a task..." style={{flex:1,minWidth:0,padding:12,borderRadius:10,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)"}}/><button className="btn btn-primary" type="submit"><Plus size={16}/> Add</button></form>
          {tasks.map(task=><div key={task.id} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 0",borderTop:"1px solid var(--line)"}}><input type="checkbox" checked={task.is_complete} onChange={()=>updateTask(task)}/><span style={{flex:1,textDecoration:task.is_complete?"line-through":"none",color:task.is_complete?"var(--muted)":"var(--text)"}}>{task.title}</span><button aria-label="Delete task" onClick={()=>deleteTask(task.id)} style={{background:"transparent",border:0,color:"var(--muted)",cursor:"pointer"}}><Trash2 size={16}/></button></div>)}
        </div>
        <div className="panel" style={{marginTop:16,padding:20}}>
          <div style={{display:"flex",gap:13,alignItems:"center"}}><Sparkles color="#9a8cff"/><b>Nexora AI</b></div>
          <form onSubmit={runAI} style={{marginTop:14}}>
            <textarea required maxLength={8000} value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Ask for a project plan, summary, or next steps..." style={{width:"100%",minHeight:90,resize:"vertical",padding:12,borderRadius:10,border:"1px solid var(--line)",background:"var(--bg)",color:"var(--text)"}}/>
            <button className="btn btn-primary" type="submit" disabled={aiLoading} style={{marginTop:10}}>{aiLoading?"Generating...":"Generate with AI"}</button>
          </form>
          {aiResult&&<div style={{marginTop:16,padding:14,borderRadius:10,background:"var(--bg)",whiteSpace:"pre-wrap",lineHeight:1.7}}>{aiResult}</div>}
        </div>
      </section>
    </div>
    <style jsx>{`@media(max-width:700px){main>div{grid-template-columns:1fr!important}aside{display:none}}`}</style>
  </main>;
}
