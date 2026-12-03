import { API_URL } from "./config.js";
const tbody = document.querySelector("#delete-list");
const status = document.querySelector("#delete-status");
async function load() {
  try {
    const response = await fetch(`${API_URL}/bolygok`);
    if (!response.ok) throw new Error("A bolygólista betöltése sikertelen.");
    const planets = await response.json();
    tbody.replaceChildren();
    for (const p of planets) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${p.bolygo_id}</td><td></td><td></td><td><button class="btn btn-sm btn-danger">Törlés</button></td>`;
      tr.children[1].textContent = p.neve;
      tr.children[2].textContent = p.tipus_neve;
      tr.querySelector("button").addEventListener("click", () => removePlanet(p.bolygo_id, p.neve));
      tbody.append(tr);
    }
    if (!planets.length) tbody.innerHTML = '<tr><td colspan="4">Nincs megjeleníthető bolygó.</td></tr>';
  } catch (error) {
    status.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
  }
}
async function removePlanet(id, name) {
  if (!confirm(`Biztosan törlöd ezt a bolygót: ${name}?`)) return;
  try {
    const response = await fetch(`${API_URL}/torles`, {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({id})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.uzenet || "A törlés sikertelen.");
    status.innerHTML = `<div class="alert alert-success">${data.uzenet}</div>`;
    await load();
  } catch (error) {
    status.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
  }
}
load();
