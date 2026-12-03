import { API_URL } from "./config.js";
const list = document.querySelector("#planet-list");
const statusBox = document.querySelector("#status");
const fmt = value => value === null || value === undefined ? "–" : Number(value).toLocaleString("hu-HU", {maximumFractionDigits:4});
function renderPlanet(p) {
  const travelDays = Number(p.fold_tavolsag ?? 0);
  const card = document.createElement("article");
  card.className = "col-12 col-md-6 col-xl-3";
  card.innerHTML = `<div class="card planet-card"><img class="card-img-top" alt="" loading="lazy"><div class="card-body">
    <h2 class="card-title"></h2><p class="text-secondary small"></p>
    <div class="table-responsive"><table class="table table-sm data-table mb-3"><tbody>
    <tr><th>Tömeg (Föld = 1)</th><td>${fmt(p.tomeg)}</td></tr>
    <tr><th>Egyenlítői sugár</th><td>${fmt(p.egyenlitori_sugar)}</td></tr>
    <tr><th>Holdak száma</th><td>${fmt(p.holdak_szama)}</td></tr>
    <tr><th>Naptávolság (AU)</th><td>${fmt(p.nap_tavolsag)}</td></tr>
    <tr><th>Földtávolság (AU)</th><td>${fmt(p.fold_tavolsag)}</td></tr></tbody></table></div>
    <p class="small">${p.leiras ?? ""}</p><button class="btn btn-outline-info btn-sm travel">Az odautazáshoz szükséges idő</button><p class="travel-result small mt-2 mb-0" aria-live="polite"></p>
    </div></div>`;
  const img = card.querySelector("img");
  img.src = p.url || "";
  img.alt = `A(z) ${p.neve} bolygó képe`;
  card.querySelector("h2").textContent = `${p.neve} – ${p.tipus_neve}`;
  card.querySelector(".text-secondary").textContent = `Azonosító: ${p.bolygo_id}`;
  card.querySelector(".travel").addEventListener("click", () => {
    const result = card.querySelector(".travel-result");
    result.textContent = `Fénysebességgel körülbelül ${fmt(travelDays)} nap lenne az út (a megadott Földtávolság alapján).`;
  });
  return card;
}
try {
  const response = await fetch(`${API_URL}/bolygok`);
  if (!response.ok) throw new Error("A bolygók lekérdezése nem sikerült.");
  const planets = await response.json();
  list.replaceChildren(...planets.map(renderPlanet));
  statusBox.className = "alert alert-success";
  statusBox.textContent = `${planets.length} bolygó betöltve.`;
} catch (error) {
  statusBox.className = "alert alert-danger";
  statusBox.textContent = `${error.message} Ellenőrizd, hogy fut-e a backend és elérhető-e az adatbázis.`;
}
