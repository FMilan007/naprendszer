import { API_URL } from "./config.js";
const form = document.querySelector("#planet-form");
const status = document.querySelector("#form-status");
const types = document.querySelector("#tipus_id");
try {
  const response = await fetch(`${API_URL}/tipusok`);
  if (!response.ok) throw new Error("A bolygótípusok betöltése sikertelen.");
  const rows = await response.json();
  types.innerHTML = '<option value="">Válassz típust…</option>';
  for (const type of rows) {
    const option = document.createElement("option");
    option.value = type.tipus_id;
    option.textContent = type.tipus_neve;
    types.append(option);
  }
} catch (error) {
  types.innerHTML = '<option value="">Nem sikerült betölteni</option>';
  status.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
}
form.addEventListener("submit", async event => {
  event.preventDefault();
  const payload = {
    neve: form.neve.value.trim(),
    tipus_id: Number(types.value),
    tomeg: Number(form.tomeg.value),
    egyenlitori_sugar: Number(form.egyenlitori_sugar.value),
    holdak_szama: Number(form.holdak_szama.value),
    nap_tavolsag: Number(form.nap_tavolsag.value),
    fold_tavolsag: form.fold_tavolsag.value === "" ? null : Number(form.fold_tavolsag.value),
    url: form.url.value.trim(),
    leiras: form.leiras.value.trim()
  };
  try {
    const response = await fetch(`${API_URL}/ujbolygo`, {
      method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.uzenet || "A mentés nem sikerült.");
    status.innerHTML = `<div class="alert alert-success">${data.uzenet} Azonosító: ${data.bolygo_id}</div>`;
    window.location.href = "bolygok.html";
  } catch (error) {
    status.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
  }
});
