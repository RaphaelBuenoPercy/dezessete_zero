import React, { useMemo, useState } from "react";
import { DEFAULT_PERSONNEL } from "../engine/simulation.js";
import { SCHEME_META } from "../engine/coachesGen.js";
import { groupStrength } from "../season/lineup.js";
import {
  PLAYS_PER_GAME, PERSONNEL, PRESETS, nearestPreset, identity, offenseProjection, defenseProjection, fitInsights,
} from "../season/tactics.js";
import { Card, TeamLogo } from "../components/ui.jsx";

// Táticas como um quadro de jogadas: cada ajuste mostra, na hora, o que ele significa em campo
// (jogadas por jogo, formações, blitz, 4ª descida) e como combina com o elenco que você realmente tem.

const SKY = "#38bdf8", EMBER = "#fb923c";
const PERS_COLOR = { p11: "#38bdf8", p12: "#34d399", p21: "#fbbf24", p10: "#a78bfa" };

// Controle deslizante próprio: trilha preenchida, marcas opcionais e área de toque alta (o input nativo fica por cima, invisível).
function Track({ value, min, max, color, onChange, label, marks = [] }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="relative h-11 mx-3 rounded-lg focus-within:ring-2 focus-within:ring-white/40">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2.5 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
      {marks.map((m) => (
        <div key={m.label} className="absolute top-1/2 -translate-y-1/2" style={{ left: `${((m.at - min) / (max - min)) * 100}%` }}>
          <div className="w-px h-6 bg-white/45 -translate-x-1/2" />
          <div className="absolute top-6 -translate-x-1/2 text-[9px] text-slate-400 whitespace-nowrap">{m.label}</div>
        </div>
      ))}
      <div className="absolute top-1/2 w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-lg" style={{ left: `${pct}%`, background: color }} />
      <input type="range" aria-label={label} min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))}
        className="absolute -inset-x-3 inset-y-0 w-[calc(100%+1.5rem)] h-full opacity-0 cursor-pointer" />
    </div>
  );
}

// Dez jogadas: setas curvas (passe) e retas (corrida), como num quadro de jogadas.
function PlayTape({ passes10 }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`A cada 10 jogadas, ${passes10} passes e ${10 - passes10} corridas`}>
      {Array.from({ length: 10 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 30" className="flex-1 h-9">
          {i < passes10 ? (
            <g stroke={SKY} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 27 V13 Q5 6 16 6" /><path d="M14 2.5 L19.5 6 L14 9.5" />
            </g>
          ) : (
            <g stroke="#94a3b8" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 27 V6" /><path d="M7.5 11 L12 5 L16.5 11" />
            </g>
          )}
        </svg>
      ))}
    </div>
  );
}

// Desenho da formação: 5 OL, QB, RBs, TEs e WRs.
const WR_POS = { 2: [[6, 20], [90, 20]], 3: [[6, 20], [90, 20], [76, 30]], 4: [[6, 20], [90, 20], [18, 30], [78, 30]] };
const TE_POS = { 0: [], 1: [[80, 24]], 2: [[80, 24], [16, 24]] };
const RB_POS = { 1: [[48, 48]], 2: [[40, 48], [56, 48]] };
function FormationGlyph({ rb, te, wr, color }) {
  return (
    <svg viewBox="0 0 96 58" className="w-24 h-14 shrink-0 rounded-md bg-[#0b2217] border border-white/10" aria-hidden="true">
      <line x1="0" y1="17" x2="96" y2="17" stroke="rgba(56,189,248,0.4)" strokeDasharray="3,2" />
      {[30, 39, 48, 57, 66].map((x) => <circle key={x} cx={x} cy={24} r="3.6" fill="#64748b" />)}
      <circle cx="48" cy="36" r="3.6" fill="#f1f5f9" />
      {RB_POS[rb].map(([x, y], i) => <circle key={`r${i}`} cx={x} cy={y} r="3.6" fill="#fbbf24" />)}
      {TE_POS[te].map(([x, y], i) => <circle key={`t${i}`} cx={x} cy={y} r="3.6" fill="#34d399" />)}
      {WR_POS[wr].map(([x, y], i) => <circle key={`w${i}`} cx={x} cy={y} r="3.6" fill={color} />)}
    </svg>
  );
}

function Insight({ tone, text }) {
  const c = tone === "bad" ? "#f87171" : tone === "warn" ? "#fbbf24" : tone === "good" ? "#4ade80" : "#38bdf8";
  return (
    <div className="flex gap-2 rounded-md bg-white/[0.04] px-2.5 py-2" style={{ borderLeft: `3px solid ${c}` }}>
      <span className="text-[13px] leading-snug text-slate-200">{text}</span>
    </div>
  );
}

function Stat({ big, label, note, color }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
      <div className="text-xl font-black tabular-nums leading-none" style={{ color }}>{big}</div>
      <div className="text-[11px] text-slate-300 mt-1">{label}</div>
      <div className="text-[10px] text-slate-500 leading-snug">{note}</div>
    </div>
  );
}

/* ============================================================
   TELA
   ============================================================ */

function TacticsScreen({ myTeam, career, tendencies, onChange }) {
  const [tab, setTab] = useState("offense");
  const t = tendencies;
  const personnel = t.personnel ?? DEFAULT_PERSONNEL;
  const set = (patch) => onChange({ ...t, ...patch });
  const setPersonnel = (key, v) => {
    const others = ["p11", "p12", "p21"].filter((k) => k !== key).reduce((s, k) => s + (personnel[k] ?? 0), 0);
    const capped = Math.max(0, Math.min(v, 100 - others));
    onChange({ ...t, personnel: { ...personnel, [key]: capped, p10: Math.max(0, 100 - capped - others) } });
  };

  const strength = useMemo(() => (career ? groupStrength(career.leagueTeams, myTeam) : null), [career, myTeam]);
  const coaches = myTeam.coaches || {};
  const full = { ...t, personnel };
  const { preset, exact } = nearestPreset(full);
  const off = offenseProjection(full, coaches);
  const def = defenseProjection(full, coaches);
  const insights = useMemo(() => fitInsights(tab, full, strength, myTeam.roster), [tab, t, strength, myTeam.roster]); // eslint-disable-line
  const rb1 = myTeam.roster.find((p) => p.slot === "RB1"), rb2 = myTeam.roster.find((p) => p.slot === "RB2");
  const aggrColor = `hsl(${Math.round(140 - def.aggrDef * 140)} 75% 55%)`;
  const rb2Share = t.rb2CarryShare ?? 0.2;

  return (
    <div className="pb-24">
      <div className="flex items-start gap-3 mb-3">
        <TeamLogo abbr={myTeam.abbr} size={40} />
        <div className="min-w-0">
          <h2 className="text-xl font-black leading-tight">Plano de jogo</h2>
          <div className="text-sm text-slate-200 leading-snug">{identity(full)}</div>
          <div className="text-[11px] text-slate-500">{exact ? `Estilo: ${preset.name}` : `Parecido com ${preset.name}`}, cerca de {PLAYS_PER_GAME} jogadas por jogo</div>
        </div>
      </div>

      <div className="text-xs text-slate-400 mb-1.5">Estilos prontos</div>
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
        {PRESETS.map((p) => {
          const on = exact && preset.id === p.id;
          return (
            <button key={p.id} onClick={() => set(p.values)} aria-pressed={on}
              className={`snap-start shrink-0 w-40 text-left rounded-lg border px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 ${on ? "border-white/60 bg-white/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"}`}>
              <div className="text-sm font-bold">{p.name}</div>
              <div className="text-[11px] text-slate-400 leading-snug mt-0.5">{p.blurb}</div>
            </button>
          );
        })}
      </div>

      <div className="flex gap-2 mt-2 mb-3" role="tablist" aria-label="Área da tática">
        {[["offense", "Ataque", "sky"], ["defense", "Defesa e decisões", "orange"]].map(([k, label, c]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`flex-1 text-sm font-semibold py-2 rounded-md border ${tab === k ? (c === "sky" ? "bg-sky-500/20 text-sky-200 border-sky-500/40" : "bg-orange-500/20 text-orange-200 border-orange-500/40") : "bg-white/5 text-slate-400 border-transparent"}`}>{label}</button>
        ))}
      </div>

      {insights.length > 0 && (
        <div className="space-y-1.5 mb-3">
          <div className="text-xs text-slate-400">Seu plano frente ao seu elenco</div>
          {insights.map((i, k) => <Insight key={k} {...i} />)}
        </div>
      )}

      {tab === "offense" ? (
        <>
          <Card className="mb-3">
            <div className="flex items-end justify-between mb-1">
              <div>
                <div className="text-xs text-slate-400">Passe contra corrida</div>
                <div className="text-3xl font-black tabular-nums leading-none"><span style={{ color: SKY }}>{Math.round(off.eff * 100)}%</span> <span className="text-sm font-semibold text-slate-400">passe</span></div>
              </div>
              <div className="text-right text-[11px] text-slate-400 leading-snug">
                <div>{off.passes} passes</div><div>{off.runs} corridas por jogo</div>
              </div>
            </div>
            <Track value={Math.round(t.passRatio * 100)} min={20} max={85} color={SKY} label="Percentual de passes" onChange={(v) => set({ passRatio: v / 100 })} />
            <div className="flex justify-between text-[10px] text-slate-500 -mt-0.5 mb-2"><span>corrida pesada</span><span>passe pesado</span></div>
            <PlayTape passes10={Math.round(off.eff * 10)} />
            {off.bias !== 0 && <div className="text-[11px] text-sky-300 mt-2">{coaches.OC?.scheme} do seu OC {off.bias > 0 ? "soma" : "tira"} {Math.abs(Math.round(off.bias * 100))} pontos: efetivo {Math.round(off.eff * 100)}% de passe.</div>}
          </Card>

          <Card className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-semibold">Quem carrega a bola</div>
              <div className="text-xs text-slate-400 tabular-nums">{Math.round(rb2Share * 100)}% para o RB2</div>
            </div>
            <div className="flex h-9 rounded-md overflow-hidden border border-white/10 text-[11px] font-semibold">
              <div className="flex items-center px-2 truncate" style={{ width: `${100 - rb2Share * 100}%`, background: "#fbbf2433", color: "#fcd34d" }}>{rb1 ? `${rb1.name}, ${off.rb1Runs} corridas` : "RB1"}</div>
              <div className="flex items-center px-2 truncate flex-1" style={{ background: "#38bdf822", color: "#7dd3fc" }}>{rb2Share >= 0.12 ? (rb2 ? `${rb2.name.split(" ").slice(-1)[0]}, ${off.rb2Runs}` : "RB2") : ""}</div>
            </div>
            <Track value={Math.round(rb2Share * 100)} min={0} max={50} color="#fbbf24" label="Percentual de corridas do RB2" onChange={(v) => set({ rb2CarryShare: v / 100 })} />
            <div className="flex justify-between text-[11px] text-slate-500 -mt-0.5">
              <span>{rb1 ? `${rb1.name}: OVR ${rb1.ovr}, ${rb1.age} anos` : ""}</span><span>{rb2 ? `${rb2.name}: OVR ${rb2.ovr}` : ""}</span>
            </div>
          </Card>

          <Card className="mb-3">
            <div className="text-sm font-semibold mb-2">Formações em campo</div>
            <div className="flex h-3 rounded-full overflow-hidden mb-3" role="img" aria-label="Distribuição das formações">
              {PERSONNEL.map((p) => <div key={p.key} style={{ width: `${personnel[p.key] ?? 0}%`, background: PERS_COLOR[p.key] }} />)}
            </div>
            {PERSONNEL.map((p) => (
              <div key={p.key} className="mb-3 last:mb-0">
                <div className="flex gap-3">
                  <FormationGlyph rb={p.rb} te={p.te} wr={p.wr} color={PERS_COLOR[p.key]} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-bold flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: PERS_COLOR[p.key] }} />{p.code} personnel</div>
                      <div className="text-sm font-black tabular-nums">{personnel[p.key] ?? 0}%</div>
                    </div>
                    <div className="text-[11px] text-slate-500">{p.rb} RB, {p.te} TE, {p.wr} WR</div>
                    <div className="text-[11px] text-slate-400 leading-snug">{p.blurb}</div>
                  </div>
                </div>
                {p.key === "p10"
                  ? <div className="text-[11px] text-slate-500 mt-1">Preenche o que sobra, automaticamente.</div>
                  : <Track value={personnel[p.key] ?? 0} min={0} max={100} color={PERS_COLOR[p.key]} label={`Percentual de ${p.code} personnel`} onChange={(v) => setPersonnel(p.key, v)} />}
              </div>
            ))}
          </Card>

          <Card className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-semibold">Formação vazia</div>
              <div className="text-xs text-slate-400 tabular-nums">{t.lightFormationShare ?? 20}% das vezes</div>
            </div>
            <div className="text-[11px] text-slate-400 mb-1">Só em 11 e 10 personnel: o RB vira recebedor extra. Mais uma rota, mas qualquer blitz chega sem ninguém para segurar.</div>
            <Track value={t.lightFormationShare ?? 20} min={0} max={60} color="#a78bfa" label="Percentual de formação vazia" onChange={(v) => set({ lightFormationShare: v })} />
            <div className="flex justify-between text-[10px] text-slate-500 -mt-0.5"><span>RB sempre bloqueia</span><span>RB solto</span></div>
          </Card>
        </>
      ) : (
        <>
          <Card className="mb-3">
            <div className="flex items-end justify-between mb-1">
              <div>
                <div className="text-xs text-slate-400">Agressividade</div>
                <div className="text-3xl font-black tabular-nums leading-none" style={{ color: aggrColor }}>{Math.round(t.aggressive * 100)}%</div>
              </div>
              <div className="text-right text-[11px] text-slate-400 leading-snug max-w-[11rem]">Vale para a defesa (blitz e cobertura) e para o ataque (4ª descida).</div>
            </div>
            <Track value={Math.round(t.aggressive * 100)} min={0} max={100} color={aggrColor} label="Agressividade" marks={[{ at: 60, label: "4ª descida" }]} onChange={(v) => set({ aggressive: v / 100 })} />
            <div className="flex justify-between text-[10px] text-slate-500 mt-4"><span>conservador</span><span>tudo ou nada</span></div>
          </Card>

          <div className="grid grid-cols-3 gap-2 mb-3">
            <Stat big={`${Math.round(def.blitz * 100)}%`} label="Blitz" note="das jogadas de passe do rival" color={EMBER} />
            <Stat big={`${Math.round(def.man * 100)}%`} label="Cobertura man" note="o resto é zona" color={EMBER} />
            <Stat big={def.goesForIt ? "Vai" : "Chuta"} label="4ª e curta" note={def.goesForIt ? "tenta com até 3 jardas" : "prefere punt ou FG"} color={def.goesForIt ? "#4ade80" : "#94a3b8"} />
          </div>

          <Card className="mb-3">
            <div className="text-sm font-semibold mb-2">O que esse perfil faz</div>
            <ul className="space-y-1.5 text-[13px] text-slate-300">
              <li>Mais agressividade aumenta blitz, sacks e turnovers, mas também os big plays que você sofre.</li>
              <li>No ataque, acima de 60% o time tenta a 4ª descida com até 3 jardas; abaixo disso prefere o chute.</li>
              <li>Field goals são tentados até uns {Math.round(def.maxKick)} jardas com este perfil.</li>
            </ul>
          </Card>

          <Card>
            <div className="text-sm font-semibold mb-2">Efeito dos seus coordenadores</div>
            {[["OC", "Ofensivo", (m) => (m.passBias ? `${m.passBias > 0 ? "+" : ""}${Math.round(m.passBias * 100)} pontos de passe` : "sem ajuste de estilo")],
              ["DC", "Defensivo", (m) => [m.blitzBias ? `blitz ${m.blitzBias > 0 ? "+" : ""}${Math.round(m.blitzBias * 100)}` : null, m.manBias ? `man ${m.manBias > 0 ? "+" : ""}${Math.round(m.manBias * 100)}` : null].filter(Boolean).join(", ") || "sem ajuste de estilo"],
              ["SC", "Special teams", (m) => [m.goBias ? `4ª descida ${m.goBias > 0 ? "+" : ""}${Math.round(m.goBias * 100)}` : null, m.fgRangeBias ? `FG ${m.fgRangeBias > 0 ? "+" : ""}${m.fgRangeBias} jd` : null].filter(Boolean).join(", ") || "sem ajuste de estilo"]].map(([role, label, txt]) => {
              const co = coaches[role];
              return (
                <div key={role} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0 text-sm">
                  <span className="text-slate-400">{label}</span>
                  {co ? <span className="text-right"><span className="font-semibold">{co.scheme}</span> <span className="text-[11px] text-slate-500">{txt(SCHEME_META[co.scheme] || {})}</span></span> : <span className="text-[11px] text-slate-500">vaga em aberto</span>}
                </div>
              );
            })}
          </Card>
        </>
      )}
    </div>
  );
}

export { TacticsScreen };
