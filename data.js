// Dados da aplicação
const tabela = [
  {"pos": 1, "time": "Palmeiras", "j": 30, "v": 20, "e": 5, "d": 5, "gp": 55, "gc": 26, "sg": 29, "pts": 65},
  {"pos": 2, "time": "Flamengo", "j": 30, "v": 19, "e": 7, "d": 4, "gp": 59, "gc": 16, "sg": 43, "pts": 64},
  {"pos": 3, "time": "Cruzeiro", "j": 31, "v": 17, "e": 9, "d": 5, "gp": 45, "gc": 22, "sg": 23, "pts": 60},
  {"pos": 4, "time": "Mirassol", "j": 31, "v": 15, "e": 11, "d": 5, "gp": 52, "gc": 31, "sg": 21, "pts": 56},
  {"pos": 5, "time": "Bahia", "j": 31, "v": 15, "e": 7, "d": 9, "gp": 42, "gc": 35, "sg": 7, "pts": 52},
  {"pos": 6, "time": "Botafogo", "j": 31, "v": 13, "e": 9, "d": 9, "gp": 41, "gc": 28, "sg": 13, "pts": 48},
  {"pos": 7, "time": "Fluminense", "j": 31, "v": 14, "e": 5, "d": 12, "gp": 37, "gc": 37, "sg": 0, "pts": 47},
  {"pos": 8, "time": "São Paulo", "j": 31, "v": 12, "e": 8, "d": 11, "gp": 35, "gc": 33, "sg": 2, "pts": 44},
  {"pos": 9, "time": "Vasco", "j": 31, "v": 12, "e": 6, "d": 13, "gp": 49, "gc": 43, "sg": 6, "pts": 42},
  {"pos": 10, "time": "Corinthians", "j": 31, "v": 11, "e": 9, "d": 11, "gp": 34, "gc": 35, "sg": -1, "pts": 42},
  {"pos": 11, "time": "Grêmio", "j": 31, "v": 10, "e": 9, "d": 12, "gp": 33, "gc": 40, "sg": -7, "pts": 39},
  {"pos": 12, "time": "Ceará", "j": 31, "v": 10, "e": 8, "d": 13, "gp": 29, "gc": 29, "sg": 0, "pts": 38},
  {"pos": 13, "time": "Atlético-MG", "j": 30, "v": 9, "e": 10, "d": 11, "gp": 27, "gc": 32, "sg": -5, "pts": 37},
  {"pos": 14, "time": "Bragantino", "j": 31, "v": 10, "e": 6, "d": 15, "gp": 35, "gc": 49, "sg": -14, "pts": 36},
  {"pos": 15, "time": "Internacional", "j": 31, "v": 9, "e": 9, "d": 13, "gp": 35, "gc": 43, "sg": -8, "pts": 36},
  {"pos": 16, "time": "Santos", "j": 30, "v": 8, "e": 9, "d": 13, "gp": 31, "gc": 43, "sg": -12, "pts": 33},
  {"pos": 17, "time": "Vitória", "j": 31, "v": 7, "e": 10, "d": 14, "gp": 28, "gc": 47, "sg": -19, "pts": 31},
  {"pos": 18, "time": "Fortaleza", "j": 30, "v": 7, "e": 7, "d": 16, "gp": 28, "gc": 45, "sg": -17, "pts": 28},
  {"pos": 19, "time": "Juventude", "j": 31, "v": 7, "e": 5, "d": 19, "gp": 24, "gc": 58, "sg": -34, "pts": 26},
  {"pos": 20, "time": "Sport", "j": 30, "v": 2, "e": 11, "d": 17, "gp": 22, "gc": 49, "sg": -27, "pts": 17}
];

const escalacoes = {
  "partida": {
    "mandante": "São Paulo", 
    "visitante": "Flamengo", 
    "data_hora": "2025-11-05 21:30", 
    "estadio": "Vila Belmiro (Santos-SP)", 
    "fonte_info": "ESPN / 365Scores / ge"
  }, 
  "mandante": [
    {"n": 1, "nome": "Rafael", "pos": "GOL"}, 
    {"n": 2, "nome": "Ferraresi", "pos": "ZAG"}, 
    {"n": 3, "nome": "Sabino", "pos": "ZAG"}, 
    {"n": 4, "nome": "Arboleda", "pos": "ZAG"}, 
    {"n": 5, "nome": "Maílton", "pos": "LAD"}, 
    {"n": 6, "nome": "Bobadilla", "pos": "VOL"}, 
    {"n": 7, "nome": "Pablo Maia", "pos": "VOL"}, 
    {"n": 8, "nome": "Patryck", "pos": "LAE"}, 
    {"n": 10, "nome": "Marcos Antônio", "pos": "MEI"}, 
    {"n": 11, "nome": "Luciano", "pos": "ATA"}, 
    {"n": 12, "nome": "Lucas Moura", "pos": "ATA"}
  ], 
  "visitante": [
    {"n": 1, "nome": "Rossi", "pos": "GOL"}, 
    {"n": 2, "nome": "Emerson Royal", "pos": "LAD"}, 
    {"n": 3, "nome": "Léo Ortiz", "pos": "ZAG"}, 
    {"n": 4, "nome": "Léo Pereira", "pos": "ZAG"}, 
    {"n": 6, "nome": "Alex Sandro", "pos": "LAE"}, 
    {"n": 5, "nome": "Pulgar", "pos": "VOL"}, 
    {"n": 8, "nome": "Saúl", "pos": "VOL"}, 
    {"n": 10, "nome": "De Arrascaeta", "pos": "MEI"}, 
    {"n": 11, "nome": "Samuel Lino", "pos": "ATA"}, 
    {"n": 7, "nome": "Luiz Araújo", "pos": "ATA"}, 
    {"n": 9, "nome": "Gonzalo Plata", "pos": "ATA"}
  ]
};

const torneios = [
  {
    "id": "liberta-final", 
    "name": "Final da Libertadores 2025 — Palmeiras x Flamengo", 
    "date": "29/11/2025", 
    "location": "Estádio Monumental, Lima (PER)", 
    "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1600&auto=format&fit=crop", 
    "desc": "Decisão única confirmada pela Conmebol em Lima.", 
    "fonte": "ge.globo"
  }, 
  {
    "id": "copa-verde", 
    "name": "Copa Verde 2025", 
    "date": "jan–abr/2025", 
    "location": "N/CO + ES (diversas sedes)", 
    "image": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1600&auto=format&fit=crop", 
    "desc": "Mata-mata regional com clubes do Norte, Centro-Oeste e ES.", 
    "fonte": "ge.globo"
  }, 
  {
    "id": "copa-brasil-2025", 
    "name": "Copa do Brasil 2025 — Semifinais", 
    "date": "out/2025", 
    "location": "Diversos estádios", 
    "image": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1600&auto=format&fit=crop", 
    "desc": "Semifinalistas: Corinthians, Cruzeiro, Fluminense e Vasco.", 
    "fonte": "ge.globo"
  }
];