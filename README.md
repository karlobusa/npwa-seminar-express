# Katalog dalmatinskih vina

Seminar iz Express.js-a za NPWA. React i Parcel rade u pregledniku i razvojnom okruženju klijenta. Node.js i Express pomoću Mongoosea dohvaćaju katalog iz lokalne MongoDB baze `npwa`, kolekcije `vina`.

## Pokretanje

Potrebni su Node.js 22, npm i lokalni MongoDB. Otvori terminal u mapi `seminar-express`. Nakon raspakiravanja u svakom dijelu prvi put pokreni `npm ci` za instaliranje zaključanih ovisnosti. Za to može trebati internet.

### MongoDB

Na Fedori se za lokalni razvoj koristi Podman. Kontejner sluša samo na lokalnoj adresi računala, a podaci se čuvaju u imenovanom volumenu. Ova lokalna konfiguracija nema autentikaciju baze.

Prvi put stvori kontejner.

```sh
podman run -d --name npwa-mongodb -p 127.0.0.1:27017:27017 -v npwa-mongodb-data:/data/db docker.io/library/mongo:8.0
```

Pri idućim pokretanjima koristi postojeći kontejner.

```sh
podman start npwa-mongodb
```

Provjeri dostupnost baze.

```sh
podman exec npwa-mongodb mongosh --quiet --eval 'db.adminCommand({ ping: 1 })'
```

Za prvi uvoz iz korijena seminara izvrši sljedeće.

```sh
podman exec -i npwa-mongodb mongoimport --db npwa --collection vina --jsonArray --mode upsert --upsertFields id < server/vina.json
podman exec -it npwa-mongodb mongosh npwa
```

U mongo shellu pokreni `db.vina.find()` i `db.vina.countDocuments()`. Očekuju se četiri vina. Ponovni uvoz ažurira zapise s istim ID-em prema početnim podacima, pa ga izvršavaj kada želiš obnoviti katalog.

### Express i React

Prvi terminal pokreće API. MongoDB mora raditi, a port 3001 biti slobodan. Ugasi Mockoon ako ga koristi.

```sh
cd server
npm ci
npm start
```

Drugi terminal pokreće klijenta.

```sh
cd client
npm ci
npm run dev
```

Otvori http://localhost:5173 i ostavi oba terminala otvorena. Za zaustavljanje pritisni Ctrl+C u svakom terminalu. U mapi client dostupni su i `npm run lint` te `npm run build`. U mapi server sintaksu provjeri s `node --check app.js`.

## Organizacija klijentskog koda

Glavna komponenta `client/src/App.jsx` definira rute i navigaciju te ih obuhvaća Providerom košarice. Komponente stranica, rezultata i modala nalaze se u `client/src/components/`, svaka u svojoj datoteci.

- `Katalog.jsx` prikazuje filter i dohvaća podatke.
- `Rezultati.jsx` prikazuje filtrirana vina i gumbe za detalje.
- `RutaDetalja.jsx` čita ID iz rute i predaje ga klasi Details.
- `Details.jsx` prikazuje detalje vina kao klasna komponenta.
- `Kosarica.jsx` prikazuje stavke košarice iz Contexta.
- `Modal.jsx` prikazuje potvrdu kroz Portal.

Vlastiti hook `useDropdown.jsx` nalazi se u `client/src/hooks/`. U `client/src/context/` nalaze se objekt `kosaricaContext.js` i `KosaricaProvider.jsx`, koji čuva stanje i funkciju dodavanja vina. Ulazna datoteka `main.jsx` i stilovi nalaze se u `client/src/`.

## Provjera rada

1. Odaberi Bijelo i Pošip, zatim Crno. Očekuj Sve sorte, Plavac mali i Babić.
2. Prikaži sva crna vina, zatim samo Babić. Vrati se na Bijelo, odaberi Pošip i pritisni Prikaži vina.
3. Otvori Detalji za Grgić Pošip. Dodaj u košaricu i odaberi Ne. Ponovi dodavanje pa odaberi Da. U košarici je jedna stavka s količinom 2. Stanje traje do osvježavanja stranice.

API sluša samo na 127.0.0.1. U trećem terminalu probaj sljedeće zahtjeve.

```sh
curl -i http://127.0.0.1:3001/vrste
curl -i http://127.0.0.1:3001/sorte
curl -i http://127.0.0.1:3001/vrste/bijelo/sorte
curl -i http://127.0.0.1:3001/vrste/crno/sorte
curl -i http://127.0.0.1:3001/vina
```

Ruta `/vrste` izdvaja vrste, a `/sorte` izdvaja sve sorte. Ruta `/vrste/:vrsta/sorte` koristi parametar vrste. Svaka opcija ima id i naziv. Nepoznata vrsta daje prazan niz. Ruta `/vina` vraća niz svih vina. Klijent ga filtrira za rezultate i za pojedinačni prikaz. Ako u pregledniku nema podataka, provjeri da na 3001 odgovara ovaj API i pogledaj Network i Console.

## Podaci i izvori

Podaci u `server/vina.json` ručno su izdvojeni iz javnih kataloških zapisa Mive za boce od 0,75 l. Naziv, vinarija, sorta, berba, alkohol i prikazana cijena odnose se na te zapise. Opisi su sažeti, a identifikatori prilagođeni URL-u. Iznosi su snimka cijena iz kataloga u eurima za prikaz, bez ažuriranja uživo. Berbe i cijene na webu mogu se promijeniti.

- [Grgić Pošip](https://www.miva.com.hr/catalog/product-238) · 2024. · 26,98 €
- [Zure Grk](https://www.miva.com.hr/asortiman/proizvod-2558) · 2025. · 29,85 €
- [Grgić Plavac mali](https://www.miva.com.hr/asortiman/proizvod-239) · 2021. · 36,60 €
- [Testament Babić](https://www.miva.com.hr/asortiman/proizvod-855) · 2022. · 16,00 €

JSON datoteka služi početnom uvozu podataka. Express pri svakom zahtjevu izvršava upit nad modelom `Vino`. Sve vrste i sorte izvode se iz zapisa u MongoDB-u.
