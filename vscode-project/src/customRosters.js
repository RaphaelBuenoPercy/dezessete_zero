// ============================================================
// CUSTOM ROSTERS
// ============================================================
// Edite este arquivo para jogar com o elenco que você quiser: um time
// retrô, uma liga fictícia, o time dos seus sonhos, etc. Nenhum código
// do jogo precisa mudar — o App.jsx lê este arquivo automaticamente.
//
// Como funciona:
// - CUSTOM_ROSTERS é um objeto: a chave é a sigla do time (veja TEAM_META
//   em App.jsx para a lista de siglas, ex: "BUF", "SF", "KC"...).
// - Cada time pode definir "scheme" (opcional, "4-3" ou "3-4") e uma lista
//   de "players".
// - Você NÃO precisa preencher o elenco inteiro. Qualquer posição (slot)
//   que você não definir é preenchida automaticamente pelo gerador do
//   jogo, então dá pra customizar só o QB e o RB titular, por exemplo, e
//   deixar o resto aleatório.
// - Cada jogador customizado também não precisa ter todos os campos: o que
//   faltar é preenchido com valores automáticos (overall aleatório dentro
//   da faixa do "tier", atributos derivados do overall, etc).
//
// Campos de cada jogador:
//   slot   (obrigatório) - a posição no elenco. Lista completa abaixo.
//   name   - nome do jogador (padrão: nome aleatório)
//   pos    - posição real (padrão: a posição do slot, ex: RB1 -> "RB")
//   ovr    - overall de 1 a 99 (padrão: sorteado pelo tier do slot)
//   tier   - "star" | "starter" | "backup" | "bench" (só usado se "ovr"
//            não for definido, pra sortear o overall numa faixa)
//   attrs  - objeto com os 2 atributos secundários da posição, ex:
//            RB -> { SPD, POW } | QB -> { ARM, ACC } | WR -> { SPD, HND }
//            (o que não for definido é derivado do overall)
//   age, years, salary, dev - campos de carreira/contrato (opcionais)
//
// Slots disponíveis (ofensivos e especiais, iguais para todo mundo):
//   QB1, QB2, RB1, RB2, WR1, WR2, WR3, TE1, LT, LG, C, RG, RT,
//   CB1, CB2, CB3, S1, S2, K1, P1, BEN1..BEN5
// ATENÇÃO: a linha ofensiva NÃO segue o padrão numerado (nada de OL1,
// LG1, C1...). Os 5 slots de O-Line são nomeados pela posição real na
// linha: LT, LG, C, RG, RT — sem número.
// Slots defensivos de frente (dependem do "scheme" escolhido):
//   4-3 -> DE1, DE2, DT1, DT2, LB1, LB2, LB3
//   3-4 -> DE1, DE2, NT1, LB1, LB2, LB3, LB4
//
// Pares de atributos por posição (para o campo "attrs"):
//   QB: ARM, ACC   RB: SPD, POW   WR: SPD, HND   TE: HND, BLK
//   OL (LT/LG/C/RG/RT): RBK, PBK   DL: RSH, RUN   LB: COV, RUN
//   CB: COV, SPD   S: COV, TKL    K: POW, ACC    P: POW, ACC
//
// ------------------------------------------------------------
// EXEMPLO (apague os "//" para ativar). Isso monta um QB e um RB1
// customizados pro Buffalo, com o resto do elenco gerado normalmente:
//
// BUF: {
//   players: [
//     { slot: "QB1", name: "Meu QB Lendário", pos: "QB", ovr: 99,
//       attrs: { ARM: 99, ACC: 96 }, age: 27 },
//     { slot: "RB1", name: "Corredor Retrô", pos: "RB", ovr: 92,
//       attrs: { SPD: 95, POW: 80 } },
//   ],
// },
// ------------------------------------------------------------

const CUSTOM_ROSTERS_BASE = {
  // New Orleans Saints (existente)
  NO: {
    scheme: "4-3",
    players: [
      { slot: "QB1", name: "Tyler Shough", pos: "QB", ovr: 91, attrs: { ARM: 90, ACC: 92 }, age: 26 },
      { slot: "RB1", name: "Travis Etienne", pos: "RB", ovr: 85, attrs: { SPD: 88, POW: 82 }, age: 27 },
      { slot: "RB2", name: "Alvin Kamara", pos: "RB", ovr: 84, attrs: { SPD: 85, POW: 83 }, age: 27 },
      { slot: "WR1", name: "Chris Olave", pos: "WR", ovr: 93, attrs: { SPD: 95, HND: 91 }, age: 25 },
      { slot: "WR2", name: "DeVaughn Vele", pos: "WR", ovr: 84, attrs: { SPD: 82, HND: 86 }, age: 25 },
      { slot: "WR3", name: "Jordyn Tyson", pos: "WR", ovr: 83, attrs: { SPD: 83, HND: 83 }, age: 22 },
      { slot: "TE1", name: "Juwan Johnson", pos: "TE", ovr: 84, attrs: { HND: 87, BLK: 81 }, age: 30 },
      { slot: "LT", name: "Kelvin Banks Jr", pos: "OL", ovr: 84, attrs: { RBK: 85, PBK: 83 }, age: 22 },
      { slot: "LG", name: "David Edwards", pos: "OL", ovr: 89, attrs: { RBK: 87, PBK: 91 }, age: 29 },
      { slot: "C", name: "Erik McCoy", pos: "OL", ovr: 92, attrs: { RBK: 92, PBK: 92 }, age: 29 },
      { slot: "RG", name: "Cesar Ruiz", pos: "OL", ovr: 81, attrs: { RBK: 85, PBK: 83 }, age: 27 },
      { slot: "RT", name: "Talaese Fuaga", pos: "OL", ovr: 85, attrs: { RBK: 85, PBK: 85 }, age: 24 },
      { slot: "DE1", name: "Chase Young", pos: "DL", ovr: 92, attrs: { RSH: 86, RUN: 98 }, age: 28 },
      { slot: "DE2", name: "Carl Granderson", pos: "DL", ovr: 90, attrs: { RSH: 86, RUN: 94 }, age: 29 },
      { slot: "DT1", name: "Christen Miller", pos: "DL", ovr: 81, attrs: { RSH: 81, RUN: 81 }, age: 24 },
      { slot: "DT2", name: "Bryan Bresee", pos: "DL", ovr: 80, attrs: { RSH: 84, RUN: 76 }, age: 26 },
      { slot: "LB1", name: "Pete Werner", pos: "LB", ovr: 86, attrs: { COV: 85, RUN: 87 }, age: 27 },
      { slot: "LB2", name: "Kaden Eliss", pos: "LB", ovr: 84, attrs: { COV: 86, RUN: 82 }, age: 30 },
      { slot: "LB3", name: "Danny Stutsman", pos: "LB", ovr: 79, attrs: { COV: 79, RUN: 79 }, age: 25 },
      { slot: "CB1", name: "Kool-Aid McKinstry", pos: "CB", ovr: 83, attrs: { COV: 82, SPD: 84 }, age: 23 },
      { slot: "CB2", name: "Quincy Riley", pos: "CB", ovr: 80, attrs: { COV: 81, SPD: 79 }, age: 26 },
      { slot: "CB3", name: "Jonas Sanker", pos: "CB", ovr: 80, attrs: { COV: 82, SPD: 78 }, age: 23 },
      { slot: "S1", name: "Justin Reid", pos: "S", ovr: 82, attrs: { COV: 85, TKL: 79 }, age: 31 },
      { slot: "S2", name: "Julian Blackmon", pos: "S", ovr: 79, attrs: { COV: 79, TKL: 80 }, age: 25 },
      { slot: "K1", name: "Daniel Carlson", pos: "K", ovr: 83, attrs: { POW: 82, ACC: 84 }, age: 31 },
      { slot: "P1", name: "Ryan Wright", pos: "P", ovr: 76, attrs: { POW: 77, ACC: 75 }, age: 26 },
    ],
  },

  // Kansas City Chiefs
  KC: {
    scheme: "4-3",
    players: [
      { slot: "QB1", name: "Patrick Mahomes", pos: "QB", ovr: 99, attrs: { ARM: 99, ACC: 98 }, age: 29 },
      { slot: "QB2", name: "Carson Wentz", pos: "QB", ovr: 74, attrs: { ARM: 84, ACC: 72 }, age: 31 },
      { slot: "RB1", name: "Isiah Pacheco", pos: "RB", ovr: 89, attrs: { SPD: 91, POW: 92 }, age: 25 },
      { slot: "RB2", name: "Samaje Perine", pos: "RB", ovr: 78, attrs: { SPD: 82, POW: 84 }, age: 29 },
      { slot: "WR1", name: "Rashee Rice", pos: "WR", ovr: 88, attrs: { SPD: 90, HND: 89 }, age: 24 },
      { slot: "WR2", name: "Xavier Worthy", pos: "WR", ovr: 83, attrs: { SPD: 98, HND: 80 }, age: 21 },
      { slot: "WR3", name: "JuJu Smith-Schuster", pos: "WR", ovr: 80, attrs: { SPD: 84, HND: 86 }, age: 27 },
      { slot: "TE1", name: "Travis Kelce", pos: "TE", ovr: 97, attrs: { HND: 98, BLK: 74 }, age: 35 },
      { slot: "LT", name: "Wanya Morris", pos: "OL", ovr: 77, attrs: { RBK: 79, PBK: 75 }, age: 23 },
      { slot: "LG", name: "Joe Thuney", pos: "OL", ovr: 94, attrs: { RBK: 90, PBK: 97 }, age: 31 },
      { slot: "C", name: "Creed Humphrey", pos: "OL", ovr: 96, attrs: { RBK: 97, PBK: 94 }, age: 25 },
      { slot: "RG", name: "Trey Smith", pos: "OL", ovr: 91, attrs: { RBK: 95, PBK: 85 }, age: 25 },
      { slot: "RT", name: "Jawaan Taylor", pos: "OL", ovr: 81, attrs: { RBK: 78, PBK: 86 }, age: 26 },
      { slot: "DE1", name: "George Karlaftis", pos: "DL", ovr: 86, attrs: { RSH: 85, RUN: 87 }, age: 23 },
      { slot: "DE2", name: "Mike Danna", pos: "DL", ovr: 80, attrs: { RSH: 78, RUN: 83 }, age: 26 },
      { slot: "DT1", name: "Chris Jones", pos: "DL", ovr: 98, attrs: { RSH: 99, RUN: 92 }, age: 30 },
      { slot: "DT2", name: "Tershawn Wharton", pos: "DL", ovr: 78, attrs: { RSH: 80, RUN: 75 }, age: 26 },
      { slot: "LB1", name: "Nick Bolton", pos: "LB", ovr: 89, attrs: { COV: 82, RUN: 95 }, age: 24 },
      { slot: "LB2", name: "Drue Tranquill", pos: "LB", ovr: 83, attrs: { COV: 86, RUN: 80 }, age: 29 },
      { slot: "LB3", name: "Leo Chenal", pos: "LB", ovr: 81, attrs: { COV: 72, RUN: 92 }, age: 24 },
      { slot: "CB1", name: "Trent McDuffie", pos: "CB", ovr: 95, attrs: { COV: 96, SPD: 92 }, age: 24 },
      { slot: "CB2", name: "Jaylen Watson", pos: "CB", ovr: 81, attrs: { COV: 82, SPD: 88 }, age: 26 },
      { slot: "CB3", name: "Nazeeh Johnson", pos: "CB", ovr: 76, attrs: { COV: 75, SPD: 91 }, age: 24 },
      { slot: "S1", name: "Justin Reid", pos: "S", ovr: 83, attrs: { COV: 84, TKL: 81 }, age: 27 },
      { slot: "S2", name: "Bryan Cook", pos: "S", ovr: 80, attrs: { COV: 81, TKL: 79 }, age: 25 },
      { slot: "K1", name: "Harrison Butker", pos: "K", ovr: 95, attrs: { POW: 97, ACC: 94 }, age: 29 },
      { slot: "P1", name: "Matt Araiza", pos: "P", ovr: 81, attrs: { POW: 98, ACC: 75 }, age: 24 },
    ],
  },

  // San Francisco 49ers
  SF: {
    scheme: "4-3",
    players: [
      { slot: "QB1", name: "Brock Purdy", pos: "QB", ovr: 91, attrs: { ARM: 88, ACC: 96 }, age: 24 },
      { slot: "QB2", name: "Joshua Dobbs", pos: "QB", ovr: 73, attrs: { ARM: 80, ACC: 74 }, age: 29 },
      { slot: "RB1", name: "Christian McCaffrey", pos: "RB", ovr: 99, attrs: { SPD: 93, POW: 85 }, age: 28 },
      { slot: "RB2", name: "Jordan Mason", pos: "RB", ovr: 82, attrs: { SPD: 88, POW: 89 }, age: 25 },
      { slot: "WR1", name: "Deebo Samuel", pos: "WR", ovr: 92, attrs: { SPD: 92, HND: 90 }, age: 28 },
      { slot: "WR2", name: "Brandon Aiyuk", pos: "WR", ovr: 91, attrs: { SPD: 92, HND: 94 }, age: 26 },
      { slot: "WR3", name: "Jauan Jennings", pos: "WR", ovr: 84, attrs: { SPD: 84, HND: 90 }, age: 27 },
      { slot: "TE1", name: "George Kittle", pos: "TE", ovr: 97, attrs: { HND: 95, BLK: 92 }, age: 31 },
      { slot: "LT", name: "Trent Williams", pos: "OL", ovr: 99, attrs: { RBK: 99, PBK: 98 }, age: 36 },
      { slot: "LG", name: "Aaron Banks", pos: "OL", ovr: 80, attrs: { RBK: 82, PBK: 78 }, age: 27 },
      { slot: "C", name: "Jake Brendel", pos: "OL", ovr: 77, attrs: { RBK: 78, PBK: 76 }, age: 32 },
      { slot: "RG", name: "Dominick Puni", pos: "OL", ovr: 81, attrs: { RBK: 84, PBK: 80 }, age: 24 },
      { slot: "RT", name: "Colton McKivitz", pos: "OL", ovr: 75, attrs: { RBK: 78, PBK: 74 }, age: 28 },
      { slot: "DE1", name: "Nick Bosa", pos: "DL", ovr: 98, attrs: { RSH: 98, RUN: 95 }, age: 27 },
      { slot: "DE2", name: "Leonard Floyd", pos: "DL", ovr: 82, attrs: { RSH: 85, RUN: 78 }, age: 32 },
      { slot: "DT1", name: "Javon Hargrave", pos: "DL", ovr: 88, attrs: { RSH: 92, RUN: 83 }, age: 31 },
      { slot: "DT2", name: "Maliek Collins", pos: "DL", ovr: 80, attrs: { RSH: 82, RUN: 78 }, age: 29 },
      { slot: "LB1", name: "Fred Warner", pos: "LB", ovr: 99, attrs: { COV: 99, RUN: 96 }, age: 27 },
      { slot: "LB2", name: "Dre Greenlaw", pos: "LB", ovr: 89, attrs: { COV: 85, RUN: 92 }, age: 27 },
      { slot: "LB3", name: "De'Vondre Campbell", pos: "LB", ovr: 78, attrs: { COV: 78, RUN: 79 }, age: 31 },
      { slot: "CB1", name: "Charvarius Ward", pos: "CB", ovr: 90, attrs: { COV: 92, SPD: 90 }, age: 28 },
      { slot: "CB2", name: "Deommodore Lenoir", pos: "CB", ovr: 86, attrs: { COV: 86, SPD: 89 }, age: 25 },
      { slot: "CB3", name: "Isaac Yiadom", pos: "CB", ovr: 77, attrs: { COV: 78, SPD: 88 }, age: 28 },
      { slot: "S1", name: "Talanoa Hufanga", pos: "S", ovr: 86, attrs: { COV: 82, TKL: 90 }, age: 24 },
      { slot: "S2", name: "Ji'Ayir Brown", pos: "S", ovr: 81, attrs: { COV: 82, TKL: 80 }, age: 24 },
      { slot: "K1", name: "Jake Moody", pos: "K", ovr: 81, attrs: { POW: 94, ACC: 79 }, age: 24 },
      { slot: "P1", name: "Mitch Wishnowsky", pos: "P", ovr: 82, attrs: { POW: 84, ACC: 88 }, age: 32 },
    ],
  },

  // Baltimore Ravens (Exemplo de frente 3-4 usando os slots corretos)
  BAL: {
    scheme: "3-4",
    players: [
      { slot: "QB1", name: "Lamar Jackson", pos: "QB", ovr: 98, attrs: { ARM: 94, ACC: 92 }, age: 27 },
      { slot: "QB2", name: "Josh Johnson", pos: "QB", ovr: 70, attrs: { ARM: 78, ACC: 70 }, age: 38 },
      { slot: "RB1", name: "Derrick Henry", pos: "RB", ovr: 96, attrs: { SPD: 90, POW: 99 }, age: 30 },
      { slot: "RB2", name: "Justice Hill", pos: "RB", ovr: 79, attrs: { SPD: 89, POW: 74 }, age: 26 },
      { slot: "WR1", name: "Zay Flowers", pos: "WR", ovr: 87, attrs: { SPD: 94, HND: 86 }, age: 24 },
      { slot: "WR2", name: "Rashod Bateman", pos: "WR", ovr: 81, attrs: { SPD: 90, HND: 83 }, age: 24 },
      { slot: "WR3", name: "Nelson Agholor", pos: "WR", ovr: 78, attrs: { SPD: 88, HND: 79 }, age: 31 },
      { slot: "TE1", name: "Mark Andrews", pos: "TE", ovr: 94, attrs: { HND: 95, BLK: 82 }, age: 29 },
      { slot: "LT", name: "Ronnie Stanley", pos: "OL", ovr: 88, attrs: { RBK: 85, PBK: 91 }, age: 30 },
      { slot: "LG", name: "Andrew Vorhees", pos: "OL", ovr: 76, attrs: { RBK: 78, PBK: 75 }, age: 25 },
      { slot: "C", name: "Tyler Linderbaum", pos: "OL", ovr: 92, attrs: { RBK: 94, PBK: 90 }, age: 24 },
      { slot: "RG", name: "Daniel Faalele", pos: "OL", ovr: 75, attrs: { RBK: 78, PBK: 72 }, age: 24 },
      { slot: "RT", name: "Patrick Mekari", pos: "OL", ovr: 79, attrs: { RBK: 76, PBK: 82 }, age: 27 },
      { slot: "DE1", name: "Justin Madubuike", pos: "DL", ovr: 92, attrs: { RSH: 94, RUN: 89 }, age: 27 },
      { slot: "DE2", name: "Broderick Washington", pos: "DL", ovr: 76, attrs: { RSH: 70, RUN: 80 }, age: 27 },
      // Frente 3-4 requer um NT1 em vez de DT1 e DT2
      { slot: "NT1", name: "Michael Pierce", pos: "DL", ovr: 85, attrs: { RSH: 74, RUN: 94 }, age: 31 },
      { slot: "LB1", name: "Roquan Smith", pos: "LB", ovr: 96, attrs: { COV: 92, RUN: 97 }, age: 27 },
      { slot: "LB2", name: "Trenton Simpson", pos: "LB", ovr: 78, attrs: { COV: 78, RUN: 79 }, age: 23 },
      { slot: "LB3", name: "Odafe Oweh", pos: "LB", ovr: 84, attrs: { COV: 70, RUN: 85 }, age: 25 },
      // Frente 3-4 requer um LB4 adicional
      { slot: "LB4", name: "Kyle Van Noy", pos: "LB", ovr: 83, attrs: { COV: 72, RUN: 82 }, age: 33 },
      { slot: "CB1", name: "Marlon Humphrey", pos: "CB", ovr: 89, attrs: { COV: 90, SPD: 89 }, age: 28 },
      { slot: "CB2", name: "Brandon Stephens", pos: "CB", ovr: 82, attrs: { COV: 84, SPD: 88 }, age: 26 },
      { slot: "CB3", name: "Nate Wiggins", pos: "CB", ovr: 79, attrs: { COV: 80, SPD: 96 }, age: 21 },
      { slot: "S1", name: "Kyle Hamilton", pos: "S", ovr: 95, attrs: { COV: 96, TKL: 92 }, age: 23 },
      { slot: "S2", name: "Marcus Williams", pos: "S", ovr: 86, attrs: { COV: 88, TKL: 80 }, age: 28 },
      { slot: "K1", name: "Justin Tucker", pos: "K", ovr: 96, attrs: { POW: 98, ACC: 96 }, age: 34 },
      { slot: "P1", name: "Jordan Stout", pos: "P", ovr: 80, attrs: { POW: 84, ACC: 78 }, age: 26 },
    ],
  },
  // Detroit Lions
  DET: {
    scheme: "4-3",
    players: [
      { slot: "QB1", name: "Jared Goff", pos: "QB", ovr: 84, attrs: { ARM: 85, ACC: 90 }, age: 29 },
      { slot: "RB1", name: "Jahmyr Gibbs", pos: "RB", ovr: 89, attrs: { SPD: 94, POW: 78 }, age: 22 },
      { slot: "RB2", name: "David Montgomery", pos: "RB", ovr: 86, attrs: { SPD: 87, POW: 92 }, age: 27 },
      { slot: "WR1", name: "Amon-Ra St. Brown", pos: "WR", ovr: 95, attrs: { SPD: 90, HND: 98 }, age: 24 },
      { slot: "WR2", name: "Jameson Williams", pos: "WR", ovr: 81, attrs: { SPD: 97, HND: 78 }, age: 23 },
      { slot: "WR3", name: "Kalif Raymond", pos: "WR", ovr: 78, attrs: { SPD: 92, HND: 80 }, age: 30 },
      { slot: "TE1", name: "Sam LaPorta", pos: "TE", ovr: 89, attrs: { HND: 90, BLK: 75 }, age: 23 },
      { slot: "LT", name: "Taylor Decker", pos: "OL", ovr: 85, attrs: { RBK: 82, PBK: 88 }, age: 31 },
      { slot: "LG", name: "Graham Glasgow", pos: "OL", ovr: 80, attrs: { RBK: 82, PBK: 78 }, age: 32 },
      { slot: "C", name: "Frank Ragnow", pos: "OL", ovr: 93, attrs: { RBK: 94, PBK: 91 }, age: 28 },
      { slot: "RG", name: "Kevin Zeitler", pos: "OL", ovr: 84, attrs: { RBK: 82, PBK: 87 }, age: 34 },
      { slot: "RT", name: "Penei Sewell", pos: "OL", ovr: 97, attrs: { RBK: 98, PBK: 95 }, age: 24 },
      { slot: "DE1", name: "Aidan Hutchinson", pos: "DL", ovr: 92, attrs: { RSH: 94, RUN: 88 }, age: 24 },
      { slot: "DE2", name: "Josh Paschal", pos: "DL", ovr: 77, attrs: { RSH: 78, RUN: 80 }, age: 24 },
      { slot: "DT1", name: "Alim McNeill", pos: "DL", ovr: 85, attrs: { RSH: 82, RUN: 89 }, age: 24 },
      { slot: "DT2", name: "DJ Reader", pos: "DL", ovr: 88, attrs: { RSH: 74, RUN: 96 }, age: 30 },
      { slot: "LB1", name: "Alex Anzalone", pos: "LB", ovr: 81, attrs: { COV: 78, RUN: 84 }, age: 30 },
      { slot: "LB2", name: "Jack Campbell", pos: "LB", ovr: 78, attrs: { COV: 72, RUN: 86 }, age: 24 },
      { slot: "LB3", name: "Derrick Barnes", pos: "LB", ovr: 76, attrs: { COV: 70, RUN: 82 }, age: 25 },
      { slot: "CB1", name: "Carlton Davis III", pos: "CB", ovr: 82, attrs: { COV: 84, SPD: 89 }, age: 27 },
      { slot: "CB2", name: "Terrion Arnold", pos: "CB", ovr: 78, attrs: { COV: 79, SPD: 91 }, age: 21 },
      { slot: "CB3", name: "Amik Robertson", pos: "CB", ovr: 76, attrs: { COV: 77, SPD: 88 }, age: 26 },
      { slot: "S1", name: "Brian Branch", pos: "S", ovr: 87, attrs: { COV: 89, TKL: 85 }, age: 23 },
      { slot: "S2", name: "Kerby Joseph", pos: "S", ovr: 82, attrs: { COV: 85, TKL: 75 }, age: 23 },
      { slot: "K1", name: "Jake Bates", pos: "K", ovr: 74, attrs: { POW: 99, ACC: 72 }, age: 24 },
      { slot: "P1", name: "Jack Fox", pos: "P", ovr: 84, attrs: { POW: 95, ACC: 80 }, age: 28 },
    ],
  },

  // Philadelphia Eagles
  PHI: {
    scheme: "3-4",
    players: [
      { slot: "QB1", name: "Jalen Hurts", pos: "QB", ovr: 88, attrs: { ARM: 88, ACC: 86 }, age: 26 },
      { slot: "QB2", name: "Kenny Pickett", pos: "QB", ovr: 68, attrs: { ARM: 82, ACC: 72 }, age: 26 },
      { slot: "RB1", name: "Saquon Barkley", pos: "RB", ovr: 93, attrs: { SPD: 93, POW: 90 }, age: 27 },
      { slot: "RB2", name: "Kenneth Gainwell", pos: "RB", ovr: 77, attrs: { SPD: 88, POW: 75 }, age: 25 },
      { slot: "WR1", name: "DeVonta Smith", pos: "WR", ovr: 90, attrs: { SPD: 93, HND: 95 }, age: 25 },
      { slot: "WR2", name: "Jahan Dotson", pos: "WR", ovr: 78, attrs: { SPD: 90, HND: 81 }, age: 24 },
      { slot: "WR3", name: "Johnny Wilson", pos: "WR", ovr: 72, attrs: { SPD: 85, HND: 76 }, age: 23 },
      { slot: "TE1", name: "Dallas Goedert", pos: "TE", ovr: 85, attrs: { HND: 86, BLK: 82 }, age: 29 },
      { slot: "LT", name: "Jordan Mailata", pos: "OL", ovr: 90, attrs: { RBK: 92, PBK: 88 }, age: 27 },
      { slot: "LG", name: "Landon Dickerson", pos: "OL", ovr: 88, attrs: { RBK: 90, PBK: 85 }, age: 26 },
      { slot: "C", name: "Cam Jurgens", pos: "OL", ovr: 80, attrs: { RBK: 82, PBK: 79 }, age: 25 },
      { slot: "RG", name: "Mekhi Becton", pos: "OL", ovr: 77, attrs: { RBK: 80, PBK: 74 }, age: 25 },
      { slot: "RT", name: "Lane Johnson", pos: "OL", ovr: 95, attrs: { RBK: 92, PBK: 98 }, age: 34 },
      { slot: "DE1", name: "Jalen Carter", pos: "DL", ovr: 89, attrs: { RSH: 92, RUN: 85 }, age: 23 },
      { slot: "DE2", name: "Milton Williams", pos: "DL", ovr: 78, attrs: { RSH: 75, RUN: 80 }, age: 25 },
      { slot: "NT1", name: "Jordan Davis", pos: "DL", ovr: 82, attrs: { RSH: 70, RUN: 94 }, age: 24 },
      { slot: "LB1", name: "Nakobe Dean", pos: "LB", ovr: 78, attrs: { COV: 75, RUN: 82 }, age: 23 },
      { slot: "LB2", name: "Zack Baun", pos: "LB", ovr: 80, attrs: { COV: 77, RUN: 84 }, age: 27 },
      { slot: "LB3", name: "Bryce Huff", pos: "LB", ovr: 81, attrs: { COV: 65, RUN: 86 }, age: 26 },
      { slot: "LB4", name: "Josh Sweat", pos: "LB", ovr: 84, attrs: { COV: 68, RUN: 88 }, age: 27 },
      { slot: "CB1", name: "Darius Slay", pos: "CB", ovr: 88, attrs: { COV: 90, SPD: 89 }, age: 33 },
      { slot: "CB2", name: "Quinyon Mitchell", pos: "CB", ovr: 80, attrs: { COV: 81, SPD: 94 }, age: 23 },
      { slot: "CB3", name: "Cooper DeJean", pos: "CB", ovr: 78, attrs: { COV: 79, SPD: 91 }, age: 21 },
      { slot: "S1", name: "C.J. Gardner-Johnson", pos: "S", ovr: 84, attrs: { COV: 85, TKL: 80 }, age: 26 },
      { slot: "S2", name: "Reed Blankenship", pos: "S", ovr: 82, attrs: { COV: 80, TKL: 86 }, age: 25 },
      { slot: "K1", name: "Jake Elliott", pos: "K", ovr: 86, attrs: { POW: 92, ACC: 88 }, age: 29 },
      { slot: "P1", name: "Braden Mann", pos: "P", ovr: 78, attrs: { POW: 84, ACC: 80 }, age: 26 },
    ],
  },

  // Dallas Cowboys
  DAL: {
    scheme: "4-3",
    players: [
      { slot: "QB1", name: "Dak Prescott", pos: "QB", ovr: 89, attrs: { ARM: 89, ACC: 92 }, age: 31 },
      { slot: "RB1", name: "Rico Dowdle", pos: "RB", ovr: 79, attrs: { SPD: 87, POW: 81 }, age: 26 },
      { slot: "RB2", name: "Ezekiel Elliott", pos: "RB", ovr: 75, attrs: { SPD: 82, POW: 86 }, age: 29 },
      { slot: "WR1", name: "CeeDee Lamb", pos: "WR", ovr: 97, attrs: { SPD: 93, HND: 98 }, age: 25 },
      { slot: "WR2", name: "Brandin Cooks", pos: "WR", ovr: 81, attrs: { SPD: 92, HND: 82 }, age: 31 },
      { slot: "WR3", name: "Jalen Tolbert", pos: "WR", ovr: 78, attrs: { SPD: 89, HND: 79 }, age: 25 },
      { slot: "TE1", name: "Jake Ferguson", pos: "TE", ovr: 84, attrs: { HND: 86, BLK: 74 }, age: 25 },
      { slot: "LT", name: "Tyler Guyton", pos: "OL", ovr: 75, attrs: { RBK: 76, PBK: 74 }, age: 23 },
      { slot: "LG", name: "Tyler Smith", pos: "OL", ovr: 89, attrs: { RBK: 92, PBK: 86 }, age: 23 },
      { slot: "C", name: "Cooper Beebe", pos: "OL", ovr: 76, attrs: { RBK: 78, PBK: 75 }, age: 23 },
      { slot: "RG", name: "Zack Martin", pos: "OL", ovr: 96, attrs: { RBK: 94, PBK: 98 }, age: 33 },
      { slot: "RT", name: "Terence Steele", pos: "OL", ovr: 77, attrs: { RBK: 82, PBK: 72 }, age: 27 },
      { slot: "DE1", name: "DeMarcus Lawrence", pos: "DL", ovr: 89, attrs: { RSH: 85, RUN: 94 }, age: 32 },
      { slot: "DE2", name: "Marshawn Kneeland", pos: "DL", ovr: 75, attrs: { RSH: 78, RUN: 80 }, age: 23 },
      { slot: "DT1", name: "Kenny Clark", pos: "DL", ovr: 90, attrs: { RSH: 84, RUN: 92 }, age: 29 },
      { slot: "DT2", name: "Osa Odighizuwa", pos: "DL", ovr: 84, attrs: { RSH: 86, RUN: 80 }, age: 26 },
      { slot: "LB1", name: "Eric Kendricks", pos: "LB", ovr: 83, attrs: { COV: 84, RUN: 82 }, age: 32 },
      { slot: "LB2", name: "DeMarvion Overshown", pos: "LB", ovr: 78, attrs: { COV: 80, RUN: 76 }, age: 24 },
      { slot: "LB3", name: "Damone Clark", pos: "LB", ovr: 76, attrs: { COV: 72, RUN: 79 }, age: 24 },
      { slot: "CB1", name: "Trevon Diggs", pos: "CB", ovr: 88, attrs: { COV: 89, SPD: 92 }, age: 26 },
      { slot: "CB2", name: "DaRon Bland", pos: "CB", ovr: 90, attrs: { COV: 92, SPD: 90 }, age: 25 },
      { slot: "CB3", name: "Jourdan Lewis", pos: "CB", ovr: 80, attrs: { COV: 81, SPD: 88 }, age: 29 },
      { slot: "S1", name: "Malik Hooker", pos: "S", ovr: 82, attrs: { COV: 86, TKL: 74 }, age: 28 },
      { slot: "S2", name: "Donovan Wilson", pos: "S", ovr: 81, attrs: { COV: 78, TKL: 87 }, age: 29 },
      { slot: "K1", name: "Brandon Aubrey", pos: "K", ovr: 95, attrs: { POW: 99, ACC: 92 }, age: 29 },
      { slot: "P1", name: "Bryan Anger", pos: "P", ovr: 84, attrs: { POW: 86, ACC: 84 }, age: 36 },
    ],
  },
};

// ============================================================
// TODOS OS TIMES DA NFL
// ============================================================
// Elencos de referência (base: temporada 2025, titulares e especialistas) dos times que ainda não tinham
// elenco customizado. Formato compacto: [slot, nome, overall, idade]; a posição sai do slot e os atributos
// são derivados do overall pelo gerador. Os slots que faltam (reservas, QB2, RB2...) são gerados.
// As entradas acima (CUSTOM_ROSTERS_BASE) têm prioridade. Elencos mudam todo ano: ajuste os nomes à vontade.

const slotPos = (slot) => {
  if (slot.startsWith("QB")) return "QB";
  if (slot.startsWith("RB")) return "RB";
  if (slot.startsWith("WR")) return "WR";
  if (slot.startsWith("TE")) return "TE";
  if (["LT", "LG", "C", "RG", "RT"].includes(slot)) return "OL";
  if (/^(DE|DT|NT)/.test(slot)) return "DL";
  if (slot.startsWith("LB")) return "LB";
  if (slot.startsWith("CB")) return "CB";
  if (slot.startsWith("S")) return "S";
  return slot.startsWith("K") ? "K" : "P";
};
const team = (scheme, rows) => ({ scheme, players: rows.map(([slot, name, ovr, age]) => ({ slot, name, pos: slotPos(slot), ovr, age })) });

const NFL_ROSTERS = {
  ARI: team("3-4", [["QB1","Kyler Murray",85,28],["RB1","James Conner",84,31],["WR1","Marvin Harrison Jr",87,23],["WR2","Michael Wilson",80,25],["WR3","Zay Jones",74,30],["TE1","Trey McBride",92,26],
    ["LT","Paris Johnson Jr",82,24],["LG","Evan Brown",72,29],["C","Hjalte Froholdt",74,28],["RG","Isaiah Adams",74,25],["RT","Jonah Williams",76,27],
    ["DE1","Josh Sweat",85,28],["DE2","Darius Robinson",78,24],["NT1","Walter Nolen",80,22],["LB1","Zaven Collins",82,27],["LB2","Mack Wilson Sr",77,28],["LB3","Kyzir White",76,29],["LB4","Cameron Thomas",75,24],
    ["CB1","Will Johnson",84,22],["CB2","Garrett Williams",78,25],["CB3","Max Melton",75,24],["S1","Budda Baker",90,30],["S2","Jalen Thompson",80,28],["K1","Chad Ryland",78,26],["P1","Blake Gillikin",74,29]]),
  ATL: team("3-4", [["QB1","Michael Penix Jr",82,25],["RB1","Bijan Robinson",94,23],["WR1","Drake London",92,24],["WR2","Darnell Mooney",82,28],["WR3","Ray-Ray McCloud",74,29],["TE1","Kyle Pitts",85,25],
    ["LT","Jake Matthews",80,33],["LG","Matthew Bergeron",76,25],["C","Ryan Neuzil",74,27],["RG","Chris Lindstrom",92,28],["RT","Kaleb McGary",80,30],
    ["DE1","Leonard Floyd",78,33],["DE2","Ruke Orhorhoro",76,24],["NT1","Grady Jarrett",84,32],["LB1","Jalon Walker",80,22],["LB2","Divine Deablo",78,27],["LB3","Kaden Elliss",82,30],["LB4","Troy Andersen",76,26],
    ["CB1","A.J. Terrell",87,27],["CB2","Clark Phillips III",76,24],["CB3","Dee Alford",72,28],["S1","Jessie Bates III",90,29],["S2","Xavier Watts",80,24],["K1","Younghoe Koo",85,31],["P1","Bradley Pinion",78,31]]),
  BUF: team("4-3", [["QB1","Josh Allen",97,29],["RB1","James Cook",90,26],["WR1","Khalil Shakir",85,25],["WR2","Keon Coleman",80,22],["WR3","Curtis Samuel",76,29],["TE1","Dalton Kincaid",82,26],
    ["LT","Dion Dawkins",82,31],["LG","Connor McGovern",80,28],["C","Mitch Morse",80,32],["RG","O'Cyrus Torrence",85,26],["RT","Spencer Brown",86,28],
    ["DE1","Greg Rousseau",85,26],["DE2","Joey Bosa",84,30],["DT1","Ed Oliver",87,28],["DT2","DaQuan Jones",79,34],["LB1","Matt Milano",85,30],["LB2","Terrel Bernard",86,26],["LB3","Dorian Williams",76,26],
    ["CB1","Christian Benford",82,25],["CB2","Taron Johnson",83,30],["CB3","Tre'Davious White",76,31],["S1","Taylor Rapp",80,28],["S2","Cole Bishop",78,23],["K1","Tyler Bass",82,28],["P1","Cameron Johnston",76,33]]),
  CAR: team("4-3", [["QB1","Bryce Young",80,24],["RB1","Chuba Hubbard",82,26],["WR1","Tetairoa McMillan",82,21],["WR2","Xavier Legette",76,23],["WR3","Adam Thielen",75,35],["TE1","Tommy Tremble",74,25],
    ["LT","Ikem Ekwonu",80,25],["LG","Robert Hunt",82,29],["C","Austin Corbett",76,30],["RG","Damien Lewis",78,28],["RT","Taylor Moton",82,30],
    ["DE1","Nic Scourton",75,21],["DE2","D.J. Wonnum",74,28],["DT1","Derrick Brown",86,27],["DT2","A'Shawn Robinson",78,30],["LB1","Josey Jewell",78,30],["LB2","Trevin Wallace",76,23],["LB3","Christian Rozeboom",72,28],
    ["CB1","Jaycee Horn",88,26],["CB2","Mike Jackson",76,26],["CB3","Chau Smith-Wade",72,24],["S1","Tre'von Moehrig",82,26],["S2","Nick Scott",74,30],["K1","Ryan Fitzgerald",75,26],["P1","Sam Martin",74,35]]),
  CHI: team("4-3", [["QB1","Caleb Williams",84,24],["RB1","D'Andre Swift",82,27],["WR1","DJ Moore",85,29],["WR2","Rome Odunze",82,23],["WR3","Luther Burden III",76,22],["TE1","Colston Loveland",80,21],
    ["LT","Braxton Jones",74,26],["LG","Joe Thuney",94,33],["C","Drew Dalman",80,27],["RG","Jonah Jackson",74,29],["RT","Darnell Wright",84,24],
    ["DE1","Montez Sweat",86,29],["DE2","Dayo Odeyingbo",80,26],["DT1","Gervon Dexter",82,24],["DT2","Andrew Billings",74,30],["LB1","T.J. Edwards",84,29],["LB2","Tremaine Edmunds",85,28],["LB3","Noah Sewell",72,25],
    ["CB1","Jaylon Johnson",90,27],["CB2","Tyrique Stevenson",78,25],["CB3","Kyler Gordon",82,25],["S1","Kevin Byard",82,32],["S2","Jaquan Brisker",80,26],["K1","Cairo Santos",83,34],["P1","Tory Taylor",80,24]]),
  CIN: team("4-3", [["QB1","Joe Burrow",95,29],["RB1","Chase Brown",84,26],["WR1","Ja'Marr Chase",98,25],["WR2","Tee Higgins",90,27],["WR3","Andrei Iosivas",74,26],["TE1","Mike Gesicki",76,30],
    ["LT","Orlando Brown Jr",78,29],["LG","Dylan Fairchild",72,22],["C","Ted Karras",76,32],["RG","Cordell Volson",74,28],["RT","Amarius Mims",80,23],
    ["DE1","Trey Hendrickson",92,31],["DE2","Myles Murphy",80,25],["DT1","B.J. Hill",78,30],["DT2","Kris Jenkins",80,27],["LB1","Logan Wilson",80,29],["LB2","Germaine Pratt",82,29],["LB3","Oren Burks",70,30],
    ["CB1","Dax Hill",78,26],["CB2","Cam Taylor-Britt",80,26],["CB3","DJ Turner",76,25],["S1","Jordan Battle",76,25],["S2","Geno Stone",78,26],["K1","Evan McPherson",82,26],["P1","Ryan Rehkow",74,24]]),
  CLE: team("4-3", [["QB1","Shedeur Sanders",74,24],["RB1","Quinshon Judkins",82,22],["WR1","Jerry Jeudy",82,26],["WR2","Cedric Tillman",76,25],["WR3","Isaiah Bond",72,23],["TE1","David Njoku",84,30],
    ["LT","Dawand Jones",76,25],["LG","Joel Bitonio",90,34],["C","Ethan Pocic",78,30],["RG","Wyatt Teller",84,31],["RT","Jack Conklin",78,31],
    ["DE1","Myles Garrett",99,30],["DE2","Isaiah McGuire",76,26],["DT1","Mason Graham",84,22],["DT2","Maliek Collins",78,30],["LB1","Carson Schwesinger",82,22],["LB2","Jerome Baker",76,29],["LB3","Devin Bush",74,28],
    ["CB1","Denzel Ward",88,28],["CB2","Greg Newsome II",76,26],["CB3","Tyson Campbell",82,26],["S1","Grant Delpit",84,26],["S2","Ronnie Hickman",74,25],["K1","Andre Szmyt",76,27],["P1","Corey Bojorquez",74,29]]),
  DEN: team("4-3", [["QB1","Bo Nix",86,26],["RB1","J.K. Dobbins",82,27],["WR1","Courtland Sutton",86,30],["WR2","Marvin Mims Jr",78,24],["WR3","Troy Franklin",76,23],["TE1","Evan Engram",78,31],
    ["LT","Garett Bolles",78,34],["LG","Ben Powers",80,29],["C","Quinn Meinerz",86,27],["RG","Alex Palczewski",76,27],["RT","Mike McGlinchey",82,30],
    ["DE1","Nik Bonitto",90,27],["DE2","Jonathon Cooper",80,29],["DT1","Zach Allen",90,28],["DT2","D.J. Jones",80,31],["LB1","Alex Singleton",82,31],["LB2","Justin Strnad",74,29],["LB3","Dre Greenlaw",80,28],
    ["CB1","Pat Surtain II",97,26],["CB2","Riley Moss",80,26],["CB3","Ja'Quan McMillian",78,26],["S1","Talanoa Hufanga",82,26],["S2","Brandon Jones",78,28],["K1","Wil Lutz",80,31],["P1","Jeremy Crawshaw",80,27]]),
  GB: team("4-3", [["QB1","Jordan Love",88,27],["RB1","Josh Jacobs",88,28],["WR1","Jayden Reed",82,26],["WR2","Romeo Doubs",78,26],["WR3","Matthew Golden",78,22],["TE1","Tucker Kraft",84,25],
    ["LT","Rasheed Walker",78,26],["LG","Aaron Banks",80,28],["C","Elgton Jenkins",84,30],["RG","Sean Rhyan",72,26],["RT","Zach Tom",90,27],
    ["DE1","Rashan Gary",86,28],["DE2","Lukas Van Ness",80,25],["DT1","Kenny Clark",90,30],["DT2","Devonte Wyatt",80,27],["LB1","Edgerrin Cooper",80,24],["LB2","Quay Walker",82,25],["LB3","Isaiah McDuffie",76,27],
    ["CB1","Nate Hobbs",78,26],["CB2","Keisean Nixon",80,29],["CB3","Carrington Valentine",74,25],["S1","Xavier McKinney",90,26],["S2","Evan Williams",76,24],["K1","Brandon McManus",80,34],["P1","Daniel Whelan",76,27]]),
  HOU: team("4-3", [["QB1","C.J. Stroud",88,24],["RB1","Joe Mixon",82,30],["WR1","Nico Collins",92,27],["WR2","Christian Kirk",76,29],["WR3","Jayden Higgins",74,22],["TE1","Dalton Schultz",78,30],
    ["LT","Laremy Tunsil",88,32],["LG","Ed Ingram",70,26],["C","Jarrett Patterson",72,27],["RG","Tytus Howard",74,29],["RT","Aireontae Ersery",74,23],
    ["DE1","Will Anderson Jr",96,25],["DE2","Danielle Hunter",92,32],["DT1","Tommy Togiai",76,27],["DT2","Sheldon Rankins",78,31],["LB1","Azeez Al-Shaair",80,28],["LB2","Henry To'oTo'o",76,25],["LB3","Christian Harris",74,25],
    ["CB1","Derek Stingley Jr",90,25],["CB2","Kamari Lassiter",80,23],["CB3","Jaylin Smith",72,26],["S1","Calen Bullock",82,23],["S2","Jalen Pitre",80,27],["K1","Ka'imi Fairbairn",82,32],["P1","Tommy Townsend",80,29]]),
  IND: team("4-3", [["QB1","Daniel Jones",80,28],["RB1","Jonathan Taylor",94,27],["WR1","Michael Pittman Jr",84,28],["WR2","Josh Downs",82,24],["WR3","Alec Pierce",80,25],["TE1","Tyler Warren",82,22],
    ["LT","Bernhard Raimann",84,28],["LG","Quenton Nelson",90,30],["C","Tanor Bortolini",74,23],["RG","Will Fries",80,27],["RT","Braden Smith",78,30],
    ["DE1","Laiatu Latu",82,24],["DE2","Kwity Paye",78,27],["DT1","DeForest Buckner",88,31],["DT2","Grover Stewart",80,31],["LB1","Zaire Franklin",84,29],["LB2","Cameron McGrone",74,26],["LB3","E.J. Speed",72,28],
    ["CB1","Charvarius Ward",82,30],["CB2","Kenny Moore II",80,30],["CB3","JuJu Brents",76,25],["S1","Nick Cross",82,25],["S2","Cam Bynum",80,26],["K1","Spencer Shrader",78,27],["P1","Rigoberto Sanchez",74,30]]),
  JAX: team("4-3", [["QB1","Trevor Lawrence",86,26],["RB1","Tank Bigsby",76,24],["WR1","Brian Thomas Jr",90,23],["WR2","Travis Hunter",86,22],["WR3","Dyami Brown",74,26],["TE1","Brenton Strange",78,26],
    ["LT","Walker Little",76,26],["LG","Ezra Cleveland",76,28],["C","Robert Hainsey",72,27],["RG","Patrick Mekari",74,28],["RT","Anton Harrison",78,24],
    ["DE1","Travon Walker",90,25],["DE2","Josh Hines-Allen",94,28],["DT1","Arik Armstead",80,32],["DT2","DaVon Hamilton",76,28],["LB1","Devin Lloyd",88,27],["LB2","Foyesade Oluokun",84,30],["LB3","Ventrell Miller",74,26],
    ["CB1","Jarrian Jones",76,24],["CB2","Montaric Brown",74,27],["CB3","Greg Mabin",70,29],["S1","Andre Cisco",80,26],["S2","Antonio Johnson",74,24],["K1","Cam Little",85,23],["P1","Logan Cooke",78,29]]),
  LAC: team("3-4", [["QB1","Justin Herbert",92,28],["RB1","Omarion Hampton",84,22],["WR1","Ladd McConkey",88,24],["WR2","Quentin Johnston",80,24],["WR3","Keenan Allen",76,33],["TE1","Oronde Gadsden II",74,22],
    ["LT","Joe Alt",90,24],["LG","Zion Johnson",78,26],["C","Bradley Bozeman",76,31],["RG","Mekhi Becton",78,26],["RT","Jamaree Salyer",74,25],
    ["DE1","Khalil Mack",86,35],["DE2","Tuli Tuipulotu",82,25],["NT1","Teair Tart",76,27],["LB1","Daiyan Henley",82,25],["LB2","Junior Colson",72,23],["LB3","Denzel Perryman",76,32],["LB4","Odafe Oweh",82,27],
    ["CB1","Tarheeb Still",76,23],["CB2","Cam Hart",76,25],["CB3","Benjamin St-Juste",74,28],["S1","Derwin James Jr",92,29],["S2","Alohi Gilman",78,28],["K1","Cameron Dicker",85,26],["P1","J.K. Scott",76,30]]),
  LAR: team("3-4", [["QB1","Matthew Stafford",90,38],["RB1","Kyren Williams",86,25],["WR1","Puka Nacua",96,24],["WR2","Davante Adams",88,33],["WR3","Tutu Atwell",76,26],["TE1","Tyler Higbee",78,33],
    ["LT","Alaric Jackson",82,28],["LG","Steve Avila",82,24],["C","Coleman Shelton",74,29],["RG","Kevin Dotson",80,29],["RT","Rob Havenstein",82,33],
    ["DE1","Byron Young",80,27],["DE2","Jared Verse",88,24],["NT1","Kobie Turner",90,26],["LB1","Nate Landman",78,27],["LB2","Omar Speights",76,26],["LB3","Troy Reeder",70,31],["LB4","Nick Hampton",70,26],
    ["CB1","Darious Williams",78,32],["CB2","Cobie Durant",78,26],["CB3","Emmanuel Forbes",74,24],["S1","Kam Curl",80,26],["S2","Quentin Lake",76,25],["K1","Joshua Karty",76,24],["P1","Ethan Evans",76,25]]),
  LV: team("3-4", [["QB1","Geno Smith",80,35],["RB1","Ashton Jeanty",88,22],["WR1","Jakobi Meyers",82,29],["WR2","Tre Tucker",76,25],["WR3","Dont'e Thornton Jr",70,23],["TE1","Brock Bowers",94,23],
    ["LT","Kolton Miller",82,30],["LG","Jackson Powers-Johnson",80,24],["C","Jordan Meredith",72,25],["RG","Dylan Parham",76,26],["RT","DJ Glaze",72,24],
    ["DE1","Maxx Crosby",96,28],["DE2","Malcolm Koonce",76,27],["NT1","Christian Wilkins",86,30],["LB1","Robert Spillane",82,30],["LB2","Elandon Roberts",76,31],["LB3","Tyree Wilson",76,25],["LB4","Amari Burney",70,26],
    ["CB1","Jakorian Bennett",74,25],["CB2","Eric Stokes",76,27],["CB3","Darien Porter",72,23],["S1","Jeremy Chinn",78,27],["S2","Isaiah Pola-Mao",72,27],["K1","Matthew Wright",75,29],["P1","A.J. Cole",82,29]]),
  MIA: team("4-3", [["QB1","Tua Tagovailoa",84,28],["RB1","De'Von Achane",90,24],["WR1","Tyreek Hill",90,32],["WR2","Jaylen Waddle",86,27],["WR3","Malik Washington",72,24],["TE1","Jonnu Smith",80,30],
    ["LT","Patrick Paul",74,24],["LG","Jonah Savaiinaea",72,22],["C","Aaron Brewer",82,27],["RG","James Daniels",76,28],["RT","Austin Jackson",74,26],
    ["DE1","Chop Robinson",84,23],["DE2","Bradley Chubb",78,29],["DT1","Zach Sieler",84,30],["DT2","Jordan Phillips",74,31],["LB1","Jordyn Brooks",82,26],["LB2","Tyrel Dodson",76,27],["LB3","Willie Gay",72,28],
    ["CB1","Storm Duck",74,24],["CB2","Kader Kohou",76,26],["CB3","Rasul Douglas",72,30],["S1","Ifeatu Melifonwu",76,26],["S2","Ashtyn Davis",74,28],["K1","Jason Sanders",82,30],["P1","Jake Bailey",76,29]]),
  MIN: team("3-4", [["QB1","J.J. McCarthy",80,23],["RB1","Aaron Jones",84,31],["WR1","Justin Jefferson",98,26],["WR2","Jordan Addison",84,24],["WR3","Jalen Nailor",76,26],["TE1","T.J. Hockenson",84,28],
    ["LT","Christian Darrisaw",88,27],["LG","Donovan Jackson",80,22],["C","Ryan Kelly",78,32],["RG","Dalton Risner",74,30],["RT","Brian O'Neill",84,30],
    ["DE1","Jonathan Greenard",88,28],["DE2","Jalen Redmond",72,26],["NT1","Jonathan Allen",80,31],["LB1","Blake Cashman",82,29],["LB2","Ivan Pace Jr",76,25],["LB3","Eric Wilson",74,31],["LB4","Andrew Van Ginkel",84,30],
    ["CB1","Byron Murphy Jr",88,27],["CB2","Isaiah Rodgers",76,27],["CB3","Jeff Okudah",72,26],["S1","Harrison Smith",88,36],["S2","Josh Metellus",80,28],["K1","Will Reichard",78,25],["P1","Ryan Wright",76,26]]),
  NE: team("4-3", [["QB1","Drake Maye",90,23],["RB1","Rhamondre Stevenson",80,28],["WR1","Stefon Diggs",80,32],["WR2","DeMario Douglas",76,25],["WR3","Kayshon Boutte",74,24],["TE1","Hunter Henry",84,31],
    ["LT","Will Campbell",80,21],["LG","Jared Wilson",74,24],["C","Garrett Bradbury",74,30],["RG","Mike Onwenu",84,28],["RT","Morgan Moses",76,34],
    ["DE1","Harold Landry",84,30],["DE2","Milton Williams",86,26],["DT1","Christian Barmore",86,26],["DT2","Khyiris Tonga",74,28],["LB1","Jahlani Tavai",78,29],["LB2","Christian Elliss",76,28],["LB3","Anfernee Jennings",74,29],
    ["CB1","Christian Gonzalez",92,23],["CB2","Carlton Davis III",76,29],["CB3","Marcus Jones",72,28],["S1","Kyle Dugger",78,29],["S2","Jaylinn Hawkins",76,28],["K1","Andy Borregales",76,24],["P1","Bryce Baringer",80,26]]),
  NYG: team("3-4", [["QB1","Jaxson Dart",78,22],["RB1","Cam Skattebo",80,22],["WR1","Malik Nabers",92,22],["WR2","Wan'Dale Robinson",78,25],["WR3","Darius Slayton",76,28],["TE1","Theo Johnson",70,24],
    ["LT","Andrew Thomas",90,27],["LG","Jon Runyan Jr",74,26],["C","John Michael Schmitz",76,25],["RG","Greg Van Roten",70,35],["RT","Jermaine Eluemunor",78,30],
    ["DE1","Brian Burns",88,27],["DE2","Kayvon Thibodeaux",86,25],["NT1","Dexter Lawrence II",95,28],["LB1","Abdul Carter",88,21],["LB2","Bobby Okereke",82,29],["LB3","Micah McFadden",74,26],["LB4","Darius Muasau",70,26],
    ["CB1","Paulson Adebo",82,27],["CB2","Deonte Banks",76,26],["CB3","Cor'Dale Flott",74,24],["S1","Jevon Holland",82,26],["S2","Tyler Nubin",78,24],["K1","Jude McAtamney",74,25],["P1","Jamie Gillan",76,28]]),
  NYJ: team("4-3", [["QB1","Justin Fields",78,27],["RB1","Breece Hall",86,25],["WR1","Garrett Wilson",90,25],["WR2","Allen Lazard",74,30],["WR3","Josh Reynolds",72,31],["TE1","Mason Taylor",74,21],
    ["LT","Olu Fashanu",78,23],["LG","John Simpson",74,28],["C","Joe Tippmann",74,25],["RG","Alijah Vera-Tucker",80,26],["RT","Armand Membou",78,21],
    ["DE1","Jermaine Johnson II",80,26],["DE2","Will McDonald IV",78,25],["DT1","Quinnen Williams",90,28],["DT2","Harrison Phillips",76,29],["LB1","Quincy Williams",84,29],["LB2","Jamien Sherwood",74,26],["LB3","Chazz Surratt",70,27],
    ["CB1","Sauce Gardner",96,25],["CB2","D.J. Reed",82,29],["CB3","Brandon Stephens",74,27],["S1","Jordan Whitehead",76,28],["S2","Tony Adams",74,27],["K1","Nick Folk",74,40],["P1","Thomas Morstead",74,39]]),
  PIT: team("3-4", [["QB1","Aaron Rodgers",82,42],["RB1","Jaylen Warren",80,27],["WR1","DK Metcalf",86,28],["WR2","Calvin Austin III",78,26],["WR3","Roman Wilson",72,25],["TE1","Pat Freiermuth",80,27],
    ["LT","Broderick Jones",80,24],["LG","Isaac Seumalo",78,31],["C","Zach Frazier",80,24],["RG","Spencer Anderson",70,27],["RT","Troy Fautanu",78,24],
    ["DE1","Cameron Heyward",88,36],["DE2","Derrick Harmon",82,22],["NT1","Keeanu Benton",82,25],["LB1","T.J. Watt",96,31],["LB2","Alex Highsmith",84,28],["LB3","Patrick Queen",82,27],["LB4","Payton Wilson",78,25],
    ["CB1","Joey Porter Jr",84,25],["CB2","Jalen Ramsey",88,31],["CB3","Darius Slay",78,34],["S1","Jabrill Peppers",76,30],["S2","DeShon Elliott",76,29],["K1","Chris Boswell",88,35],["P1","Corliss Waitman",74,28]]),
  SEA: team("4-3", [["QB1","Sam Darnold",86,28],["RB1","Kenneth Walker III",86,25],["WR1","Jaxon Smith-Njigba",94,24],["WR2","Cooper Kupp",80,32],["WR3","Rashid Shaheed",80,28],["TE1","AJ Barner",72,24],
    ["LT","Charles Cross",84,25],["LG","Grey Zabel",78,22],["C","Jalen Sundell",72,26],["RG","Anthony Bradford",70,26],["RT","Abraham Lucas",76,28],
    ["DE1","Uchenna Nwosu",80,29],["DE2","Boye Mafe",82,27],["DT1","Leonard Williams",86,31],["DT2","Byron Murphy II",80,23],["LB1","Ernest Jones IV",88,27],["LB2","Tyrice Knight",74,25],["LB3","Patrick O'Connell",70,26],
    ["CB1","Devon Witherspoon",94,24],["CB2","Riq Woolen",82,26],["CB3","Josh Jobe",74,26],["S1","Julian Love",82,27],["S2","Coby Bryant",78,26],["K1","Jason Myers",82,34],["P1","Michael Dickson",82,30]]),
  TB: team("3-4", [["QB1","Baker Mayfield",88,30],["RB1","Bucky Irving",86,23],["WR1","Mike Evans",90,32],["WR2","Emeka Egbuka",82,22],["WR3","Chris Godwin",80,29],["TE1","Cade Otton",74,27],
    ["LT","Tristan Wirfs",94,27],["LG","Ben Bredeson",74,26],["C","Graham Barton",76,23],["RG","Cody Mauch",76,25],["RT","Luke Goedeke",80,27],
    ["DE1","YaYa Diaby",84,26],["DE2","Calijah Kancey",82,25],["NT1","Vita Vea",92,30],["LB1","Lavonte David",86,36],["LB2","SirVocea Dennis",76,25],["LB3","Anthony Nelson",74,28],["LB4","Haason Reddick",80,31],
    ["CB1","Jamel Dean",84,29],["CB2","Zyon McCollum",78,27],["CB3","Benjamin Morrison",76,22],["S1","Antoine Winfield Jr",94,27],["S2","Tykee Smith",78,25],["K1","Chase McLaughlin",82,29],["P1","Jake Camarda",76,25]]),
  TEN: team("4-3", [["QB1","Cam Ward",78,23],["RB1","Tony Pollard",82,28],["WR1","Calvin Ridley",84,31],["WR2","Tyler Lockett",74,33],["WR3","Chimere Dike",72,23],["TE1","Chig Okonkwo",72,26],
    ["LT","JC Latham",82,22],["LG","Peter Skoronski",84,24],["C","Lloyd Cushenberry",76,27],["RG","Dillon Radunz",72,27],["RT","Nicholas Petit-Frere",72,26],
    ["DE1","Jeffery Simmons",90,28],["DE2","Dre'Mont Jones",78,28],["DT1","T'Vondre Sweat",80,24],["DT2","Sebastian Joseph-Day",72,30],["LB1","Cedric Gray",78,24],["LB2","Kenneth Murray",78,27],["LB3","Otis Reese",72,26],
    ["CB1","L'Jarius Sneed",82,28],["CB2","Roger McCreary",76,26],["CB3","Jarvis Brownlee Jr",72,24],["S1","Amani Hooker",80,28],["S2","Kevin Winston Jr",74,25],["K1","Joey Slye",76,29],["P1","Ryan Stonehouse",80,26]]),
  WAS: team("4-3", [["QB1","Jayden Daniels",92,25],["RB1","Austin Ekeler",76,30],["WR1","Terry McLaurin",88,30],["WR2","Deebo Samuel",82,30],["WR3","Noah Brown",72,30],["TE1","Zach Ertz",78,35],
    ["LT","Brandon Coleman",72,25],["LG","Nick Allegretti",72,29],["C","Tyler Biadasz",78,29],["RG","Sam Cosmi",80,26],["RT","Josh Conerly Jr",74,22],
    ["DE1","Dante Fowler Jr",78,31],["DE2","Deatrich Wise Jr",74,31],["DT1","Daron Payne",88,29],["DT2","Jer'Zhan Newton",76,23],["LB1","Bobby Wagner",86,35],["LB2","Frankie Luvu",84,29],["LB3","Jordan Magee",72,24],
    ["CB1","Marshon Lattimore",84,29],["CB2","Trey Amos",74,23],["CB3","Mike Sainristil",78,25],["S1","Quan Martin",76,25],["S2","Will Harris",74,25],["K1","Matt Gay",80,31],["P1","Tress Way",78,35]]),
};

// Siglas alternativas: o elenco vale para o time seja qual for a sigla usada no TEAM_META.
const ABBR_ALIASES = { WAS: "WSH", LV: "LVR", JAX: "JAC", LAR: "LA", ARI: "ARZ", GB: "GNB", NE: "NWE", TB: "TAM", SF: "SFO", KC: "KAN", NO: "NOR" };
function withAliases(rosters) {
  const out = { ...rosters };
  Object.entries(ABBR_ALIASES).forEach(([a, b]) => {
    if (out[a] && !out[b]) out[b] = out[a];
    if (out[b] && !out[a]) out[a] = out[b];
  });
  return out;
}

// Os elencos escritos à mão acima têm prioridade sobre os de referência.
export const CUSTOM_ROSTERS = withAliases({ ...NFL_ROSTERS, ...CUSTOM_ROSTERS_BASE });
