# Projekt: Kokteli

Aplikacija za upravljanje koktelima izrađena u sklopu kolegija **Informatički projekt 2** i **Algoritmi u primjeni** (FPMOZ, 2026.). Sustav koristi lokalni Node.js poslužitelj za pohranu i rad s podacima.

## Što aplikacija radi?
Aplikacija omogućuje potpuni rad s bazom koktela (CRUD):
* Pregled svih koktela iz baze.
* Pretraživanje po nazivu ili sastojcima.
* Dodavanje novih koktela.
* Uređivanje postojećih koktela.
* Brisanje koktela uz potvrdu.
* Paginacija za lakši pregled.

## Tehnologije:
* **Vue.js 3** (Frontend framework)
* **Vuetify 3** (Dizajn i komponente)
* **Node.js & Express** (Backend poslužitelj - `server.js`)
* **Axios** (Povezivanje frontenda i backenda)
* **SweetAlert2** (3rd party Alert)

## Kako pokrenuti projekt?

Da bi aplikacija radila, potrebno je pokrenuti i poslužitelj i sučelje:

1. **Instalacija paketa:**
   U glavnoj mapi pokrenite:
   `npm install`

2. **Pokretanje Backend poslužitelja:**
   U terminalu pokrenite:
   `node server.js`

3. **Pokretanje Frontend aplikacije:**
   Otvorite **novi** prozor terminala i pokrenite:
   `npm run dev`

Aplikacija će biti dostupna na adresi koja se pojavi u terminalu.
