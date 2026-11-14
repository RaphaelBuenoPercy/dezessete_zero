import React, { useState } from "react";
import { clamp } from "../lib/rng.js";
import { CAP } from "../data/teams.js";
import { capUsed } from "../engine/playerGen.js";
import { moraleLabel } from "../season/morale.js";
import { isExpiring, extensionAsk } from "../season/contracts.js";
import { Card, Btn, TeamLogo, PlayerRow } from "../components/ui.jsx";
import { CoachCard, ImpactRow } from "../components/CoachCard.jsx";
import { ROLE_LABEL } from "../engine/coachesGen.js";
import { staffImpact } from "../engine/staffEffects.js";

// Elenco, escalação (depth chart + formation diagram) e táticas — as
// três telas de gestão do próprio time.

/* ============================================================
   CONTRACTS
   ============================================================ */

// Players in the final year of their deal. Each one asks for terms shaped
// by how they feel about the club — happy players discount, sour ones cost
// more, and a fed-up one won't sign at all. Anyone not extended leaves at
// the season rollover; "deixar ir" sends them to the market now, with a
// pull back toward your club.
function ContractsScreen({ myTeam, onExtend, onRelease, onBack }) {
  const expiring = myTeam.roster.filter(isExpiring).sort((a, b) => b.ovr - a.ovr);
  const used = capUsed(myTeam.roster);
  return (
    <div className="pb-24">
      {onBack && <button onClick={onBack} className="text-sm text-slate-400 mb-3">← Voltar</button>}
      <h2 className="text-xl font-black mb-1">Contratos</h2>
      <p className="text-xs text-slate-500 mb-4">
        Cap usado ${used.toFixed(1)}M / ${CAP}M · {expiring.length} contrato(s) no último ano. Quem não renovar sai ao fim da temporada.
      </p>
      {!expiring.length && <Card><div className="text-sm text-slate-400">Nenhum contrato vencendo agora — o elenco está estável. 👍</div></Card>}
      {expiring.map((p) => {
        const ask = extensionAsk(p);
        const mood = moraleLabel(p.morale ?? 65);
        const fits = ask.willing && used - p.salary + ask.salary <= CAP;
        return (
          <Card key={p.id} className="mb-3">
            <PlayerRow p={p} showMorale />
            <div className="flex items-center justify-between text-xs mt-2">
              <span className="text-slate-500">Moral: <span style={{ color: mood.color }} className="font-semibold">{mood.label}</span></span>
              {ask.willing
                ? <span className="text-slate-300">Pede <span className="font-bold">${ask.salary.toFixed(1)}M</span> · {ask.years} ano(s)</span>
                : <span className="text-red-400 font-semibold">Recusa renovar</span>}
            </div>
            {ask.willing && ask.note && <div className="text-[11px] text-slate-500 mt-1">{ask.note}</div>}
            {!ask.willing && <div className="text-[11px] text-red-400/80 mt-1">{ask.reason}</div>}
            {ask.willing && !fits && <div className="text-[11px] text-amber-400 mt-1">Sem espaço no cap pra esse contrato.</div>}
            <div className="flex gap-2 mt-3">
              <Btn className="flex-1" disabled={!fits} onClick={() => onExtend(p.id)}>Renovar</Btn>
              <Btn variant="ghost" onClick={() => onRelease(p.id)}>Deixar ir</Btn>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

/* ============================================================
   SCHEDULE / STANDINGS / PLAYOFFS
   ============================================================ */



/* ============================================================
   COMISSÃO TÉCNICA (coordenadores)
   ============================================================ */
function StaffScreen({ career, myTeam, go, onFire, onRenew }) {
  const [msg, setMsg] = useState("");
  const offseason = career.phase === "offseason";
  const impact = staffImpact(myTeam.roster, myTeam.coaches);
  const hires = (career.hcHires || []).slice(-4).reverse();
  const act = (fn, role) => { const r = fn(role); setMsg(r?.msg || ""); };
  return (
    <div className="pb-24">
      <h2 className="text-xl font-black mb-1">Comissão técnica</h2>
      <div className="text-xs text-slate-500 mb-3">Você é o Head Coach. Os coordenadores dão bônus nos atributos durante os jogos (o OVR guardado dos jogadores não muda). O nível é reputação: o rendimento real é imprevisível.</div>
      {Object.keys(impact).some((k) => Math.abs(impact[k]) >= 0.1) && <Card className="mb-3"><ImpactRow impact={impact} /></Card>}
      {msg && <div className="text-xs text-amber-300 mb-2">{msg}</div>}
      {["OC", "DC", "SC"].map((role) => {
        const co = myTeam.coaches?.[role];
        if (!co) {
          return (
            <Card key={role} className="mb-3 border-red-400/30">
              <div className="font-semibold text-sm mb-1">{ROLE_LABEL[role]}: vaga em aberto</div>
              <div className="text-xs text-slate-400 mb-3">Sem coordenador você joga sem bônus de esquema nessa área.</div>
              <Btn className="w-full" onClick={() => go("coachmarket")}>Ir ao mercado de técnicos</Btn>
            </Card>
          );
        }
        return (
          <CoachCard key={role} coach={co}>
            <div className="grid grid-cols-2 gap-2">
              <Btn variant="ghost" disabled={co.years > 2} onClick={() => act(onRenew, role)}>Renovar +2 anos</Btn>
              <Btn variant="danger" disabled={!offseason} onClick={() => act(onFire, role)}>Dispensar</Btn>
            </div>
            {co.years <= 1 && <div className="text-[10px] text-amber-300 mt-1.5">⚠️ Contrato acabando: renove, ou ele vai ao mercado.</div>}
            {!offseason && <div className="text-[10px] text-slate-500 mt-1.5">Só dá para dispensar na offseason.</div>}
          </CoachCard>
        );
      })}
      <Btn variant="ghost" className="w-full mb-3" onClick={() => go("coachmarket")}>Mercado de técnicos</Btn>
      {hires.length > 0 && (
        <Card>
          <div className="text-xs text-slate-400 mb-2">Carrossel recente: coordenadores promovidos a Head Coach</div>
          {hires.map((h, i) => (
            <div key={i} className="text-xs text-slate-300 py-1 border-b border-white/5 last:border-0">{h.year}: {h.name} ({h.role}, ex-{h.fromTeam}) → {h.teamAbbr}</div>
          ))}
        </Card>
      )}
    </div>
  );
}

// Elenco e escalação (LineupScreens.jsx) e táticas (TacticsScreen.jsx) foram redesenhados; re-exportados aqui para manter os imports do App.
export { RosterScreen, DepthChartScreen } from "./LineupScreens.jsx";
export { TacticsScreen } from "./TacticsScreen.jsx";
export { ContractsScreen, StaffScreen };
