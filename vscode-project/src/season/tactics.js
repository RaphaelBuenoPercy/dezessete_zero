import { SCHEME_META } from "../engine/coachesGen.js";

// Helpers puros da tela de Táticas: estilos prontos, leitura da identidade do time, projeções e
// conselhos que cruzam as táticas com a força real do elenco (ranking dos setores na liga).
// As fórmulas de blitz, man e 4ª descida espelham engine/simulation.js (estimativas, não promessas).

const PLAYS_PER_GAME = 62;

const PERSONNEL = [
  { key: "p11", code: "11", rb: 1, te: 1, wr: 3, blurb: "O padrão: equilíbrio entre passe e corrida.", tags: ["equilibrado"] },
  { key: "p12", code: "12", rb: 1, te: 2, wr: 2, blurb: "Um bloqueador extra. Corrida mais forte e menos blitz sofrido, mas sem o WR3 em campo.", tags: ["corrida +", "blitz sofrido -"] },
  { key: "p21", code: "21", rb: 2, te: 1, wr: 2, blurb: "Formação pesada de corrida. Bloqueio máximo e poucas opções de rota.", tags: ["corrida ++", "blitz sofrido --"] },
  { key: "p10", code: "10", rb: 1, te: 0, wr: 4, blurb: "Quatro recebedores. Mais opções de passe, mas corrida e proteção mais fracas.", tags: ["recebedores +", "corrida -"] },
];

const norm = (p) => ({ ...p, p10: Math.max(0, 100 - p.p11 - p.p12 - p.p21) });

const PRESETS = [
  { id: "balanced", name: "Equilibrado", blurb: "Mistura passe e corrida e não arrisca à toa.", values: { passRatio: 0.55, aggressive: 0.5, rb2CarryShare: 0.2, lightFormationShare: 20, personnel: norm({ p11: 55, p12: 20, p21: 15 }) } },
  { id: "west_coast", name: "West Coast", blurb: "Passes curtos e ritmo, com corrida para segurar a bola.", values: { passRatio: 0.62, aggressive: 0.5, rb2CarryShare: 0.25, lightFormationShare: 25, personnel: norm({ p11: 60, p12: 20, p21: 5 }) } },
  { id: "air_raid", name: "Air Raid", blurb: "Quatro recebedores, muito volume de passe e risco alto.", values: { passRatio: 0.76, aggressive: 0.65, rb2CarryShare: 0.15, lightFormationShare: 40, personnel: norm({ p11: 40, p12: 5, p21: 0 }) } },
  { id: "ground", name: "Ground and pound", blurb: "Formações pesadas, bola no chão e relógio rodando.", values: { passRatio: 0.38, aggressive: 0.4, rb2CarryShare: 0.3, lightFormationShare: 5, personnel: norm({ p11: 30, p12: 35, p21: 30 }) } },
  { id: "gambler", name: "Tudo ou nada", blurb: "4ª descida, blitz e big plays: vive no limite.", values: { passRatio: 0.6, aggressive: 0.9, rb2CarryShare: 0.2, lightFormationShare: 30, personnel: norm({ p11: 50, p12: 15, p21: 10 }) } },
  { id: "safe", name: "Cautela", blurb: "Chuta com segurança, blitza pouco e evita erros.", values: { passRatio: 0.5, aggressive: 0.15, rb2CarryShare: 0.25, lightFormationShare: 10, personnel: norm({ p11: 55, p12: 25, p21: 15 }) } },
];

function distanceTo(preset, t) {
  const v = preset.values, pp = t.personnel || {};
  const persDiff = ["p11", "p12", "p21", "p10"].reduce((s, k) => s + Math.abs((v.personnel[k] ?? 0) - (pp[k] ?? 0)), 0) / 4;
  return Math.abs(v.passRatio - t.passRatio) * 100 + Math.abs(v.aggressive - t.aggressive) * 70
    + Math.abs(v.rb2CarryShare - (t.rb2CarryShare ?? 0.2)) * 40 + persDiff * 0.4;
}
function nearestPreset(t) {
  const ranked = PRESETS.map((p) => ({ p, d: distanceTo(p, t) })).sort((a, b) => a.d - b.d);
  return { preset: ranked[0].p, exact: ranked[0].d < 4 };
}

function identity(t) {
  const pass = t.passRatio >= 0.66 ? "Ataque aéreo" : t.passRatio >= 0.58 ? "Ataque que prefere o passe" : t.passRatio <= 0.42 ? "Jogo terrestre" : t.passRatio <= 0.5 ? "Ataque que prefere a corrida" : "Ataque equilibrado";
  const risk = t.aggressive >= 0.75 ? "e muito agressivo" : t.aggressive >= 0.6 ? "e agressivo" : t.aggressive <= 0.25 ? "e muito conservador" : t.aggressive <= 0.4 ? "e conservador" : "e de risco moderado";
  return `${pass} ${risk}`;
}

const biasOf = (coach, key) => SCHEME_META[coach?.scheme]?.[key] || 0;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function offenseProjection(t, coaches) {
  const bias = biasOf(coaches?.OC, "passBias");
  const eff = clamp(t.passRatio + bias, 0.05, 0.95);
  const passes = Math.round(PLAYS_PER_GAME * eff), runs = PLAYS_PER_GAME - passes;
  const rb2Share = t.rb2CarryShare ?? 0.2;
  const rb2 = Math.round(runs * rb2Share);
  return { bias, eff, passes, runs, rb2Runs: rb2, rb1Runs: runs - rb2 };
}

// Defesa e decisões: o slider "agressividade" alimenta a 4ª descida (ataque) E o blitz/man (defesa).
function defenseProjection(t, coaches) {
  const blitzBias = biasOf(coaches?.DC, "blitzBias"), manBias = biasOf(coaches?.DC, "manBias");
  const goBias = biasOf(coaches?.SC, "goBias"), fgBias = biasOf(coaches?.SC, "fgRangeBias");
  const aggrDef = clamp(t.aggressive + blitzBias, 0, 1);
  const blitz = clamp(0.13 + (aggrDef - 0.5) * 0.35, 0.05, 0.46);
  const man = clamp(0.48 + (aggrDef - 0.5) * 0.4 + manBias, 0.1, 0.85);
  const goAggr = t.aggressive + goBias;
  return { blitzBias, manBias, goBias, fgBias, aggrDef, blitz, man, goesForIt: goAggr > 0.6, goAggr, maxKick: 55 + fgBias };
}

// Conselhos que cruzam a tática com o elenco. strength = groupStrength(...) (média e ranking por setor).
function fitInsights(tab, t, strength, roster) {
  const out = [];
  const r = (g) => strength?.[g]?.rank, total = strength?.QB?.total || 32;
  const add = (tone, text) => out.push({ tone, text });
  if (strength) {
    if (tab === "offense") {
      if (t.passRatio >= 0.62 && r("QB") > total * 0.62) add("bad", `Você passa muito, mas o QB é só o ${r("QB")}º da liga. Considere mais corrida.`);
      if (t.passRatio >= 0.62 && r("OL") > total * 0.7) add("warn", `A linha ofensiva é a ${r("OL")}ª da liga: com tanto passe, espere mais sacks e pressões.`);
      if (t.passRatio >= 0.62 && r("QB") <= 8 && r("WR") <= 12) add("good", `QB (${r("QB")}º) e recebedores (${r("WR")}º) de nível alto sustentam o ataque aéreo.`);
      if (t.passRatio <= 0.46 && (r("RB") > total * 0.7 || r("OL") > total * 0.7)) add("warn", `Você corre bastante, mas ${r("RB") > total * 0.7 ? `o RB é o ${r("RB")}º` : `a linha é a ${r("OL")}ª`} da liga. A corrida pode render pouco.`);
      if (t.passRatio <= 0.46 && r("RB") <= 8 && r("OL") <= 12) add("good", `RB (${r("RB")}º) e linha (${r("OL")}º) fortes: a corrida é uma arma de verdade.`);
      if (t.passRatio < 0.52 && r("QB") <= 6) add("info", `Seu QB é o ${r("QB")}º da liga e pede mais bolas no ar.`);
    } else {
      if (t.aggressive >= 0.7 && r("CB") > total * 0.62) add("bad", `Muito blitz e man com cornerbacks fracos (${r("CB")}º): espere big plays sofridos.`);
      if (t.aggressive >= 0.7 && r("DL") <= 12) add("good", `Pressão agressiva combina com a linha defensiva (${r("DL")}ª da liga).`);
      if (t.aggressive <= 0.3 && r("DL") <= 6) add("warn", `A linha defensiva é a ${r("DL")}ª da liga e está subaproveitada: blitzar mais renderia sacks.`);
      if (t.aggressive <= 0.3 && r("CB") <= 6 && r("S") <= 10) add("good", `Secundária forte (CB ${r("CB")}º, S ${r("S")}º) sustenta uma defesa mais conservadora.`);
    }
  }
  if (tab === "offense") {
    const by = (s) => roster.find((p) => p.slot === s);
    const rb1 = by("RB1"), rb2 = by("RB2"), wr1 = by("WR1"), wr3 = by("WR3"), te1 = by("TE1");
    if (rb1 && rb2 && (rb2.attrs?.SPD ?? 0) >= (rb1.attrs?.SPD ?? 0) - 3 && (t.rb2CarryShare ?? 0.2) < 0.25) add("info", `${rb2.name} tem velocidade parecida com a de ${rb1.name}: dá para dividir mais as corridas.`);
    if (rb1 && rb1.age >= 29 && (t.rb2CarryShare ?? 0.2) < 0.25) add("info", `${rb1.name} tem ${rb1.age} anos: dividir mais com o RB2 poupa desgaste.`);
    if (wr1 && wr3 && wr1.ovr - wr3.ovr >= 15 && (t.personnel?.p10 ?? 0) >= 15) add("warn", `${wr3.name} (WR3) é bem mais fraco que ${wr1.name}: o 10 personnel expõe isso.`);
    if (te1 && (te1.attrs?.RBK ?? 0) >= 78 && (t.personnel?.p12 ?? 0) < 20) add("info", `${te1.name} bloqueia muito bem: o 12 personnel tende a render com ele em campo.`);
  }
  return out.slice(0, 4);
}

export { PLAYS_PER_GAME, PERSONNEL, PRESETS, nearestPreset, identity, offenseProjection, defenseProjection, fitInsights, norm };
