# Playlunia v1.0.40.12 – GitHub Pages

**Izdanje:** `web-full`  
**Predviđeni repozitorij:** `kids-world`  
Svih 48 igara, bez oznaka Free/Premium; puna web-verzija za testiranje.

Kompletno samostalno web-izdanje (HTML, CSS, JS, slike, zvukovi, PWA i offline resursi). Nema Android/Gradle datoteka ni npm ovisnosti. Prikaz animiranog pokretanja izveden je u pregledniku; Android sistemska animacija pripada samo APK-u.

## Objava
1. Izvezi JSON sigurnosnu kopiju napretka iz prethodne aplikacije. Sačuvaj kopiju postojećeg repozitorija (npr. commit/tag).
2. Raspakiraj ZIP u praznu lokalnu mapu. `index.html`, `sw.js`, `art/`, `audio/`, `icons/` i `.nojekyll` moraju biti neposredno u korijenu repozitorija, a ne unutar `www/` ili dodatne podmape.
3. Zamijeni datoteke web-izdanja u repozitoriju i ukloni zastarjele datoteke stare distribucije. Ne briši `.git` ili vlastite GitHub postavke; ne briši `.nojekyll`. Commit i push u `main` (ili granu koju koristi postojeći Pages).
4. Settings → Pages: postojeći izvor objave, primjerice Deploy from a branch, `main`, `/ (root)`. U Actions provjeri uspješnu objavu. Otvori postojeću Pages adresu.
5. U aplikaciji provjeri verziju v1.0.40.12, katalog i jezik. Ako je stari service worker još aktivan, koristi ponuđeno ažuriranje offline izdanja ili zatvori sve kartice te aplikacije i ponovno otvori. Ne briši podatke preglednika prije izvoza kopije.
6. Nakon pripreme offline resursa provjeri ponovno pokretanje bez internetske veze.

## Važna ograničenja
- Cijeli klijentski izvor svih 48 igara prisutan je i u Free Preview izdanju. Javni GitHub Pages omogućuje preuzimanje tih datoteka. Zaključavanje u JavaScriptu nije zaštita licence; ne objavljuj ove pakete javno ako želiš sačuvati komercijalni kod. QA namijenjen internom razvoju. Za javnu promociju prije licenciranja koristi odvojenu prezentacijsku stranicu bez koda igara.
- Naplata, obnova kupnje i stvarna komercijalna licenca nisu implementirane. Ovo nije konačno komercijalno izdanje.
- Ključevi lokalne pohrane ostaju isti radi kompatibilnosti. Različite putanje na istoj GitHub Pages domeni mogu dijeliti profile i napredak. Ne testiraj istodobno oba izdanja u istom profilu preglednika; koristi zasebne profile preglednika za neovisne podatke. Promjena domene zahtijeva izvoz/uvoz.
- Naziv u aplikaciji je Playlunia; ime repozitorija i URL mogu ostati stari. Nije izvršena objava niti preimenovanje repozitorija.
- Politika privatnosti još nije finalizirana. U javnom testiranju izbjegavati osobne podatke djece.
- Obavijesti i licence za postojeće vanjske grafičke resurse: `THIRD_PARTY_DISCOVERY.txt` (Natural Earth, Noto Emoji).

## Lokalna provjera (bez npm-a)
U ovoj mapi pokreni `python -m http.server 8040 --bind 127.0.0.1` i otvori `http://localhost:8040/`. Za drugi paket odaberi drugi port.
