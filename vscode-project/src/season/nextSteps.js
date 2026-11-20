import { CAP } from "../data/teams.js";
import { capUsed } from "../engine/playerGen.js";
import { isExpiring } from "./contracts.js";
import { lineupAlerts, isStarterSlot } from "./lineup.js";

// Painel "Próximos passos" do Hub: o que merece atenção agora, em ordem de importância, com atalho para
// a tela certa. `blocks: true` marca pendências que se perdem ao avançar a offseason (o Hub pede confirmação).

const ROLE_NAME = { OC: "Coordenador Ofensivo", DC: "Coordenador Defensivo" };

function nextSteps(career, team) {
  const steps = [];
  const add = (tone, text, go, label, blocks = false) => steps.push({ tone, text, go, label, blocks });
  const vacant = ["OC", "DC"].filter((r) => !team.coaches?.[r]);

  if (career.phase === "offseason") {
    const expiring = team.roster.filter(isExpiring).sort((a, b) => b.ovr - a.ovr);
    if (expiring.length) add("warn", `${expiring.length} contrato(s) vencendo, o melhor é ${expiring[0].name} (OVR ${expiring[0].ovr}). Quem não renovar vai embora.`, "contracts", "Contratos", true);
    const picksLeft = (career.futurePicks || []).filter((p) => p.currentOwner === team.abbr && p.year === career.year + 1).length;
    const total = (career.draftOrder?.length || 0) * 7;
    if (career.draftClass?.length && career.draftPickIndex < total && picksLeft > 0) add("warn", `O draft está em andamento e você ainda tem ${picksLeft} escolha(s).`, "draft", "Draft", true);
    if (vacant.length) add("warn", `Sem ${vacant.map((r) => ROLE_NAME[r]).join(" e ")}: contrate no mercado de técnicos.`, "coachmarket", "Mercado de técnicos", true);
    const room = CAP - capUsed(team.roster);
    if (room >= 8) add("info", `Você tem $${room.toFixed(1)}M de cap livre. Vale olhar a free agency.`, "freeagency", "Free agency");
  } else {
    const injured = team.roster.filter((p) => isStarterSlot(p.slot) && p.injuredWeeks > 0);
    const alerts = lineupAlerts(team);
    if (injured.length) add("warn", `${injured.length} titular(es) lesionado(s). Revise a escalação antes do jogo.`, "depth", "Escalação");
    else if (alerts.length) add("info", `A escalação tem ${alerts.length} ponto(s) de atenção.`, "depth", "Escalação");
    if (vacant.length) add("warn", `Sem ${vacant.map((r) => ROLE_NAME[r]).join(" e ")}: você joga sem os bônus de esquema.`, "coachmarket", "Mercado de técnicos");
    const avg = team.roster.reduce((s, p) => s + (p.morale ?? 65), 0) / team.roster.length;
    if (avg < 45) add("warn", `A moral do elenco está baixa (${Math.round(avg)}/100). Vitórias e boas decisões ajudam.`, "roster", "Elenco");
  }
  const order = { warn: 0, info: 1 };
  return steps.sort((a, b) => order[a.tone] - order[b.tone]);
}

// Sequência atual de resultados do time (V, D ou E) e quantos jogos seguidos.
function teamStreak(career, abbr) {
  let type = null, n = 0;
  for (let w = career.schedule.length - 1; w >= 0; w--) {
    const g = career.schedule[w].find((x) => x.home === abbr || x.away === abbr);
    if (!g || g.homeScore === undefined) continue;
    const mine = g.home === abbr ? g.homeScore : g.awayScore, theirs = g.home === abbr ? g.awayScore : g.homeScore;
    const r = mine === theirs ? "E" : mine > theirs ? "V" : "D";
    if (type === null) { type = r; n = 1; } else if (r === type) n++; else break;
  }
  return type ? { type, n } : null;
}

export { nextSteps, teamStreak };
