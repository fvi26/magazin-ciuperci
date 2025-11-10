Schema cromatică - Etapa 1
=================================

Paleta aleasă (folosită cu Adobe Color ca referință):

- Culoarea principală (culoarea din mijloc): #6B8E23 (Olive Drab)
- Culoare secundară: #556B2F (Dark Olive Green)
- Accent cald: #C08A2E (Golden Brown)
- Highlight deschis: #D3E992 (Pale Lime)
- Background neutru: #F9F6F0 (Off-white)

Motivație și legătura cu tema site-ului:

- Am ales o schemă de culori inspirată din tonuri naturale și pământii pentru a reflecta tema produselor (ciuperci, natură, agricultură). Verdele (#6B8E23 și #556B2F) evocă prospețimea, naturalețea și sănătatea — potrivit pentru un magazin de ciuperci. Accentul cald (#C08A2E) sugerează nuanțele pământii ale pălăriilor de ciuperci și dă contrast vizual fără a fi agresiv. Highlight-ul deschis (#D3E992) este folosit pentru elemente interactive și evidențieri (buton, hover), iar background-ul neutru (#F9F6F0) oferă o bază calmă care dezvăluie fotografiile produselor.

Psihologia culorilor (pe scurt):

- Verde: calmează, inspiră încredere și asociere cu natură/sănătate.
- Maro/auriu: transmite stabilitate, căldură și legătură cu pământul/alimentație.
- Tonuri deschise: oferă senzație de spațiu curat și profesional.

Instrucțiuni implementare CSS:

- În interiorul tag-ului `body` am definit variabile CSS pentru culorile din paletă și variabile derivate (background, text, border, highlight etc.).
- În `resurse/css/style.css` s-au înlocuit culorile fixe (majoritatea) cu variabilele definite. Pentru a modifica schema cromatică în viitor, schimbați doar valorile din `body` (variabilele globale).

Lista variabilelor definite (exemplu):

- --color-primary: #6B8E23
- --color-secondary: #556B2F
- --color-accent: #C08A2E
- --color-highlight: #D3E992
- --color-bg: #F9F6F0
- Variabile derivate: --bg, --text, --card-bg, --muted, --border, --footer-bg, --link, etc.

Fișierul CSS principal actualizat: `resurse/css/style.css` (variabile în `body` și utilizare în restul fișierului).

Observații:
- Am păstrat umbrele și efectele (box-shadow) neschimbate (valori rgba) pentru consistență.
- Dacă doriți o variantă mai rece sau mai caldă a paletei, pot genera 2 alternative și le testăm vizual.

---
Data: 2025-09-04
