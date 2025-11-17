// Render Tabela (Lógica)
function renderTabela() {
  const body = document.getElementById("tableBody");
  body.innerHTML = tabela.map(row => `
    <tr class="border-b border-neutral-100">
      <td class="py-2 pr-2 text-right text-neutral-500">${row.pos}</td>
      <td class="py-2 font-medium">${row.time}</td>
      <td class="py-2 text-center">${row.j}</td>
      <td class="py-2 text-center">${row.v}</td>
      <td class="py-2 text-center">${row.e}</td>
      <td class="py-2 text-center">${row.d}</td>
      <td class="py-2 text-center">${row.gp}</td>
      <td class="py-2 text-center">${row.gc}</td>
      <td class="py-2 text-center">${row.sg}</td>
      <td class="py-2 text-center font-semibold">${row.pts}</td>
    </tr>
  `).join("");
}

// Render Escalações
function renderEscalacoes() {
  const toLine = (a) => `
    <div class="flex items-center gap-2">
      <span class="min-w-6 text-right text-xs text-neutral-500">${a.n}</span>
      <span class="font-medium">${a.nome}</span>
      <span class="inline-flex items-center rounded-full border border-neutral-300 px-2 py-0.5 text-xs text-neutral-600">${a.pos}</span>
    </div>`;
  document.getElementById("mandante").innerHTML = escalacoes.mandante.map(toLine).join("");
  document.getElementById("visitante").innerHTML = escalacoes.visitante.map(toLine).join("");
}

// Render Torneios
function renderTorneios() {
  const grid = document.getElementById("torneiosGrid");
  grid.innerHTML = torneios.map(t => `
    <div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-soft transition hover:shadow-md">
      <img src="${t.image}" alt="${t.name}" class="h-40 w-full object-cover" loading="lazy"/>
      <div class="p-4 space-y-1">
        <h4 class="text-base font-semibold">${t.name}</h4>
        <p class="text-sm text-neutral-500">${t.date} • ${t.location}</p>
        <p class="text-sm text-neutral-600">${t.desc}</p>
        <p class="text-xs text-neutral-500">Fonte: ${t.fonte}</p>
      </div>
    </div>
  `).join("");
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
  renderTabela();
  renderEscalacoes();
  renderTorneios();
  document.getElementById("year").textContent = new Date().getFullYear();
});