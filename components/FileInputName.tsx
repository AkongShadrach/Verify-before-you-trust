"use client";
import { useEffect } from "react";
export default function FileInputName(){
  useEffect(()=>{
    function onChange(event:Event){
      const input=event.target as HTMLInputElement|null;
      if(!input||input.type!=="file") return;
      const file=input.files?.[0]; if(!file) return;
      input.dataset.selectedFile=file.name;
      let label=input.parentElement?.querySelector<HTMLElement>(".vbt-selected-file");
      if(!label){label=document.createElement("span");label.className="vbt-selected-file";input.insertAdjacentElement("afterend",label)}
      label.textContent=file.name;
    }
    document.addEventListener("change",onChange,true);
    return()=>document.removeEventListener("change",onChange,true);
  },[]);
  return <style>{`.vbt-selected-file{display:inline-block;margin-left:8px;color:var(--muted);font-size:.9rem;vertical-align:middle;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.settings-card input[type=file][data-selected-file]{color:transparent}@media(max-width:700px){.vbt-selected-file{display:block;margin:8px 0 0;max-width:100%}}`}</style>;
}
