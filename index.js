// index.js - server Express pentru magazin-ciuperci
const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

// Setare EJS ca view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Cerinta 20: Creare foldere generate automat
let vect_foldere = ["temp"];
vect_foldere.forEach(f => {
  let cale = path.join(__dirname, f);
  if (!fs.existsSync(cale)) fs.mkdirSync(cale);
});

// Cerinta 13: obGlobal si initErori
global.obGlobal = { obErori: null };
function initErori() {
  let eroriRaw = require('./erori.json');
  // Pentru fiecare eroare, se va seta calea ABSOLUTĂ în proprietatea imagine (folosind proprietatea cale_baza)
  eroriRaw.info_erori.forEach(e => {
    e.imagine = path.join(__dirname, 'resurse', 'imagini', 'erori', e.imagine);
  });
  eroriRaw.eroare_default.imagine = path.join(__dirname, 'resurse', 'imagini', 'erori', eroriRaw.eroare_default.imagine);
  obGlobal.obErori = eroriRaw;
}
initErori();

// Cerinta 14: Functie afisareEroare
function afisareEroare(res, identificator, titlu, text, imagine) {
  let eroare = obGlobal.obErori.info_erori.find(e => e.identificator == identificator) || obGlobal.obErori.eroare_default;
  
  // Convertesc calea absolută înapoi în cale web pentru browser
  let imagineWeb = imagine || eroare.imagine.replace(__dirname, '').replace(/\\/g, '/');
  
  res.status(eroare.status ? identificator : 200).render("pagini/eroare", {
    titlu: titlu || eroare.titlu,
    text: text || eroare.text,
    imagine: imagineWeb
  });
}

// Cerinta 18: Eroare 400 la acces .ejs (TREBUIE să fie ÎNAINTEA oricăror alte rute!)
app.use(/\.ejs$/, function(req, res, next){
  console.log('[403/400-mw] .ejs direct access:', req.url);
  afisareEroare(res, 400);
});

// Cerinta 17: Eroare 403 la acces folder resurse fara fisier - DOAR pentru directoare (TREBUIE să fie ÎNAINTEA servire statice!)
app.use('/resurse', function(req, res, next){
  // Verifică dacă este cerere către un director (fără extensie și fără slash final)
  const reqUrl = req.originalUrl || req.url;
  if (path.extname(reqUrl) === '' && !reqUrl.endsWith('/')) {
    console.log('[403] acces director resurse:', reqUrl);
    return afisareEroare(res, 403);
  }
  next();
});

// Reguli suplimentare pentru /resurse (folosim middleware pe req.path, mai robust):
app.use((req, res, next) => {
  const p = req.path || req.url;
  if (!p.startsWith('/resurse')) return next();

  // Segmentul final din cale
  const parts = p.split('/').filter(Boolean);
  const last = parts.length ? parts[parts.length - 1] : '';

  // Dacă este exact /resurse sau se termină cu slash => probabil folder -> 403
  if (p === '/resurse' || p.endsWith('/')) {
    console.log('[403-resurse] blocked (resurse root or trailing slash):', p);
    return afisareEroare(res, 403);
  }

  // Dacă ultimul segment nu are extensie (fără punct) => tratăm ca folder -> 403
  if (!path.extname(last)) {
    console.log('[403-resurse] blocked (no extension):', p);
    return afisareEroare(res, 403);
  }

  // Altfel, este probabil un fișier cu extensie -> lăsăm mai departe
  next();
});

// Servire resurse statice (DUPĂ verificarea erorilor)
app.use('/resurse', express.static(path.join(__dirname, 'resurse')));

// Servire explicită pentru erori.json
app.get('/erori.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'erori.json'));
});

// Cerinta 19: Favicon
app.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(__dirname, 'resurse/ico/favicon.ico'));
});

// Afișare căi pentru cerință
console.log('__dirname:', __dirname);
console.log('__filename:', __filename);
console.log('process.cwd():', process.cwd());
// Observație: __dirname și process.cwd() pot fi diferite dacă rulezi scriptul din alt folder

// Cerinta 8: Prima pagină (index) trebuie să se poată accesa cu /, /index, /home
app.get(['/', '/index', '/home'], (req, res) => {
  res.render('pagini/index', { ip: req.ip, titlu: "FungiShop - Magazinul tău de ciuperci" });
});

// Cerinta 15: Pagina suplimentara /despre
app.get('/despre', (req, res) => {
  res.render('pagini/despre', { titlu: "Despre - FungiShop" });
});

// Rute de test rapide pentru erori (utile pentru debugging / demonstrare)
app.get('/eroare/400', (req, res) => {
  afisareEroare(res, 400);
});

app.get('/eroare/403', (req, res) => {
  afisareEroare(res, 403);
});

// Cerinta 9, 10: Ruta generică cu tratare erori (compatibil Express 5+)
app.use((req, res, next) => {
  // Excludem explicit cererile către .json (și eventual alte extensii statice)
  if (req.url.endsWith('.json')) {
    return next();
  }
  // Fallback: dacă cineva încearcă să acceseze direct un .ejs, returnăm 400
  if (req.url.endsWith('.ejs')) {
    console.log('[DEBUG] direct .ejs request detected -> 400 for', req.url);
    return afisareEroare(res, 400);
  }

  // Dacă cererea este pentru un fișier (are extensie), nu încercăm render - returnăm 404
  // (ex: /src/file.txt sau /resurse/absolut/file.jpg)
  if (path.extname(req.path)) {
    console.log('[DEBUG] request targets file extension, returning 404:', req.path);
    return afisareEroare(res, 404);
  }

  let numePagina = req.url.substring(1);
  if (!numePagina) numePagina = "index";
  // Titlu generic, dar poți personaliza pentru fiecare pagină dacă vrei
  let titlu = numePagina.charAt(0).toUpperCase() + numePagina.slice(1) + " - FungiShop";
  console.log('[DEBUG] cerere pagina:', numePagina, '-> view =', "pagini/" + numePagina);
  res.render("pagini/" + numePagina, { ip: req.ip, titlu }, function(err, html) {
    if (err) {
      console.error('[DEBUG] eroare render pentru', numePagina, err && err.message);
      if (err.message && err.message.startsWith("Failed to lookup view")) {
        afisareEroare(res, 404);
      } else {
        afisareEroare(res, null, "Eroare server", err.message);
      }
    } else {
      res.send(html);
    }
  });
});

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Serverul rulează pe http://localhost:${PORT}`);
});
