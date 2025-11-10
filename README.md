# 🍄 FungiShop - Magazin Online de Ciuperci

Magazin online de ciuperci proaspete, uscate și produse din ciuperci. Proiect școlar pentru cursul de Tehnici Web.

## 📋 Funcționalități

- **� Magazin online** cu funcționalitate coș parțial implementată:
  - UI pentru adăugare produse cu cantitate (kg)
  - JavaScript pentru logica coșului (`shop.js`)  

- **🍄 Catalog produse**: Champignon (25 lei/kg) și Shiitake (45 lei/kg)
- **🎬 Videoclipuri YouTube** embedded cu iframe pentru ghiduri ciuperci
- **📱 Design responsive** cu CSS Grid layout (8 zone responsive)
- **🎨 Galerie animată** de imagini cu efecte CSS
- **📊 Tabel interactiv** cu statistici vânzări
- **📄 PDF viewer** integrat pentru ghid ciuperci
- **🌐 Server Express** cu template engine EJS
- **⚠️ Gestionare erori** personalizate (403, 404, 400) cu imagini custom
- **🎭 Efecte CSS avansate**: animații, hover effects, gradient backgrounds

## 🚀 Instalare și Rulare

### Cerințe
- Node.js (versiunea 14+ recomandată)
- npm

### Pași de instalare

1. **Clonează repository-ul**
```bash
git clone <url-repository>
cd magazin-ciuperci
```

2. **Instalează dependențele**
```bash
npm install
```

3. **Pornește serverul**
```bash
# Server principal (recomandat)
npm start

# Sau server de test
npm run start:test

# Pentru development cu auto-restart
npm run dev
```

4. **Deschide în browser**
```
http://localhost:8080
```

## 📁 Structura Proiectului

```
magazin-ciuperci/
├── index.js              # Server Express principal
├── test-server.js         # Server de test alternativ
├── index.html            # Pagină statică (opțională)
├── package.json          # Dependențe și scripturi
├── erori.json            # Configurare erori personalizate
├── views/                # Template-uri EJS
│   ├── pagini/
│   │   ├── index.ejs     # Pagina principală
│   │   ├── despre.ejs    # Pagina despre
│   │   └── eroare.ejs    # Pagina de eroare
│   └── fragmente/
│       ├── header.ejs    # Header comun
│       ├── footer.ejs    # Footer comun
│       └── head.ejs      # Meta tags comune
├── resurse/              # Resurse statice
│   ├── css/             # Stiluri CSS/SCSS
│   ├── js/              # JavaScript
│   ├── imagini/         # Imagini produse
│   ├── json/            # Date JSON
│   └── ico/             # Favicons
└── build/               # Build tools (Sass compiler)
```

## 🛒 Funcționalități Coș de Cumpărături

**Status: Parțial implementat** 🚧
- **📝 Cod JavaScript** - logica completă în `shop.js`
- **🎯 Event listeners** - pentru butoanele `.add-to-cart`
- **📦 Gestionare produse** - array pentru stocarea produselor
- **� Calcul preț total** - funcții implementate
- **📋 UI container** - `#cart-container` pentru afișare
- **⚠️ Necesită debugging** - funcționalitatea trebuie testată în browser

*Pentru dezvoltatori: verificați dacă JavaScript-ul se încarcă corect și dacă nu sunt erori în consolă*

## 🎨 Tehnologii Folosite

- **Backend**: Node.js + Express
- **Template Engine**: EJS
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS Grid, Flexbox, animații CSS custom
- **Build Tools**: Sass compiler pentru SCSS
- **Responsive Design**: Mobile-first approach

## 📱 Pagini Disponibile

- `/` - Pagina principală (index)
- `/despre` - Informații despre magazin
- `/index`, `/home` - Alternative pentru pagina principală
- **Gestionare erori** pentru rute inexistente

## 🔧 Configurare și Personalizare

### Modificarea portului
Editează `PORT` în `index.js` sau `test-server.js`:
```javascript
const PORT = 3000; // schimbă de la 8080
```

### Adăugare produse noi
Editează secțiunea magazin din `views/pagini/index.ejs` sau creează o bază de date pentru produse.

### Customizare erori
Modifică `erori.json` pentru personalizarea mesajelor de eroare.

## 🚨 Probleme Comune

### Eroare "Cannot find module 'express'"
```bash
npm install express ejs
```

### Port ocupat (EADDRINUSE)
Schimbă portul în cod sau oprește procesul care folosește portul 8080:
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Probleme cu path-urile resurselor
Asigură-te că rulezi serverul din directorul rădăcină al proiectului.

## 📝 To-Do / Îmbunătățiri Necesare

**Prioritate înaltă:**
- [ ] **🐛 Debug coș cumpărături**: Testare și fixing a funcționalității JavaScript
- [ ] **🔧 Verificare încărcare shop.js**: Console errors și event listeners
- [ ] **🎯 Testare UI interactions**: Click pe butoane "Adaugă în coș"

**Funcționalități viitoare:**
- [ ] **Expansiune produse**: Adăugare mai multe tipuri ciuperci (Pleurotus, Enoki, etc.)
- [ ] **Bază de date**: Migrare de la hardcoded la MongoDB/SQLite
- [ ] **Autentificare**: Sistem login/register pentru utilizatori
- [ ] **Procesare plăți**: Integrare Stripe/PayPal pentru plăți reale
- [ ] **Panel admin**: Interfață pentru gestionare produse și comenzi
- [ ] **API REST**: Endpoint-uri pentru aplicații mobile
- [ ] **Testing**: Unit tests cu Jest/Mocha pentru funcțiile JavaScript
- [ ] **Deployment**: Containerizare Docker + CI/CD pipeline
- [ ] **Optimizare**: Lazy loading imagini, minificare CSS/JS
- [ ] **Securitate**: Validare server-side, sanitizare input-uri

## 👨‍💻 Contribuții

Proiect dezvoltat pentru cursul de Tehnici Web. 
Pentru sugestii sau îmbunătățiri, creează un issue sau pull request.

## 📄 Licență

MIT License - vezi fișierul LICENSE pentru detalii.

---

**Nota**: Acesta este un proiect educațional și nu este destinat folosirii în producție fără securizări suplimentare.