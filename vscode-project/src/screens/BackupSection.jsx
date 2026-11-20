import React, { useRef } from "react";
import { Card, Btn } from "../components/ui.jsx";

// Backup dos saves (menu inicial): baixar um save como arquivo e restaurar de um arquivo.
function BackupSection({ saves, onExport, onImport, message }) {
  const input = useRef(null);
  return (
    <div className="bg-[#0B1220] text-slate-100 px-4 pb-10">
      <div className="max-w-lg mx-auto">
        <Card>
          <div className="font-bold mb-1">Backup dos saves</div>
          <div className="text-xs text-slate-400 mb-3">Baixe um save como arquivo para guardar ou levar para outro aparelho, e restaure quando quiser.</div>
          {saves.length === 0 && <div className="text-xs text-slate-500 mb-3">Nenhum save para baixar ainda.</div>}
          {saves.map((s) => (
            <div key={s.id} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0 text-sm">
              <span className="truncate pr-2">{s.label}</span>
              <button onClick={() => onExport(s.id)} className="text-xs font-semibold text-sky-300 shrink-0 px-2.5 py-1 rounded-md border border-sky-400/30 bg-sky-400/10">Baixar</button>
            </div>
          ))}
          <input ref={input} type="file" accept="application/json,.json" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) onImport(f); e.target.value = ""; }} />
          <Btn variant="ghost" className="w-full mt-3" onClick={() => input.current?.click()}>Restaurar de um arquivo</Btn>
          {message && <div className="text-[11px] text-amber-300 mt-2">{message}</div>}
        </Card>
      </div>
    </div>
  );
}

export { BackupSection };
