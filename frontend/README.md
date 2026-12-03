# Naprendszer webalkalmazás

## Könyvtárak
- `backend/`: Express + MySQL REST API
- `frontend/`: Bootstrap alapú, reszponzív magyar felület
- `db/naprendszer.sql`: a megadott adatbázis-dump
- `postman/Backend_teszt.postman_collection.json`: importálható Postman-kollekció

## Indítás
1. MySQL-ben futtasd a `db/naprendszer.sql` fájlt. A dump az adatbázist `naprendszer` néven hozza létre.
2. Másold a `backend/.env.example` fájlt `backend/.env` néven, és állítsd be a saját MySQL hozzáférési adatokat. A `DBPORT` értéke a helyi MySQL-portod legyen (gyakori: 3306).
3. Terminálban: `cd backend`, majd `npm install`, végül `npm run dev`.
4. A frontend kiszolgálásához indíts egy statikus webszervert a `frontend` mappára (például VS Code Live Server). Az `index.html` közvetlen megnyitása `file://` címmel a modulok miatt nem ajánlott.
5. Ha a backend nem a `http://localhost:3000` címen fut, módosítsd a `frontend/js/config.js` fájlban az `API_URL` értékét.

## API végpontok
- `GET /api/bolygok`
- `POST /api/torles` body: `{"id": 1}`
- `POST /api/ujbolygo` body: `neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, leiras, url`; `fold_tavolsag` opcionális
- `GET /api/tipusok`

A SQL-dump a típusokat a `bolygo_tipusok` táblában tárolja, és a bolygóképekhez `url` mezőt tartalmaz; a backend ehhez igazodik.
