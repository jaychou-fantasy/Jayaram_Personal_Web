"use client";

import { useEffect, useState } from "react";

const storageKey = "portfolio.delivery.v1";
const valid = (value: string) => /^libdir_[a-z0-9_-]{12,160}$/i.test(value);
const labels = ["全部交付", "Stellar Front", "Pelagos", "AutoBattlelike Val"];

export default function DeliveryDock() {
  const [folders, setFolders] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function sync() {
      const setup = window.location.hash.startsWith("#deliveries=");
      let value = "";
      if (setup) {
        value = window.location.hash.slice("#deliveries=".length);
        history.replaceState(history.state, "", location.pathname + location.search);
      } else {
        try { value = localStorage.getItem(storageKey) || ""; } catch { return; }
      }
      const ids = value.split(".");
      if (ids.length !== labels.length || !ids.every(valid)) return;
      setFolders(ids);
      if (setup) {
        try { localStorage.setItem(storageKey, value); } catch { /* session only */ }
        setOpen(true);
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  if (!folders.length) return <div style={{textAlign:'right',padding:'8px 0'}}><a href="/archive.html" style={{color:'#aabcda',fontSize:13}}>私人交付库 ↗</a></div>;
  return <section aria-label="交付进度" style={{borderBottom:"1px solid var(--line)",padding:"14px 0"}}>
    <a href="/archive.html" style={{color:"#cce4ff",marginRight:24}}>查看最新交付 ↗</a><button type="button" onClick={()=>setOpen(!open)} aria-expanded={open}
      style={{background:"none", border:0, color:"#d7e6ff", fontSize:15, cursor:"pointer",padding:"6px 0"}}>
      备用资料库　{open ? "−" : "+"}
    </button>
    {open && <div style={{padding:"12px 0 18px"}}>
      <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
        {folders.map((id,i)=><a key={i} href={"https://chatgpt.com/library/d/"+id}
          target="_blank" rel="noopener noreferrer" style={{padding:"14px 18px",background:"#14243c",color:"#deebff",border:"1px solid #344d70",borderRadius:6,textDecoration:"none",fontSize:14}}>
          {labels[i]} ↗
        </a>)}
      </div>
      <p style={{color:"#aabcda",fontSize:13,lineHeight:1.7}}>在 ChatGPT 私人资料库中查看 PDF、地图和实测视频。请使用交付账号登录。</p>
      <button type="button" style={{color:"#aabcda",background:"none",border:0,padding:0,cursor:"pointer"}} onClick={()=>{
        try { localStorage.removeItem(storageKey); } catch { /* session only */ }
        setOpen(false); setFolders([]);
      }}>从此浏览器移除入口</button>
    </div>}
  </section>;
}

