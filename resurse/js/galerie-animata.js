/**
 * Galeria Animată pentru Etapa 5 - Tehnici Web
 * O singură imagine vizibilă; tranziția la următoarea se face prin decuparea (clip-path: circle)
 * imaginii curente, centrată, care descrește; de la un punct al animației pornește și o rotație,
 * micșorându-și și opacitatea (implementat în CSS prin @keyframes exit-clip-rotate).
 */
class GalerieAnimata {
    constructor(containerID, jsonPath) {
        this.containerID = containerID;
        this.jsonPath = jsonPath;
        this.imagini = [];
        this.container = null;
        this.isPaused = false;
        this.indexCurent = 0;
        this.animationInterval = null;
     this.inTransition = false;
        this.numarImaginiAleator = this.genereazaNumarImparAleator();
        
        console.log(`🍄 Galerie Animată inițializată cu ${this.numarImaginiAleator} imagini`);
    }
    
    /**
     * Generează un număr impar aleator între 5 și 11
     */
    genereazaNumarImparAleator() {
        const numereImpare = [5, 7, 9, 11];
        return numereImpare[Math.floor(Math.random() * numereImpare.length)];
    }
    
    /**
     * Încarcă datele JSON cu imaginile
     */
    async incarcaImagini() {
        try {
            const response = await fetch(this.jsonPath);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();

            // Ia ultimele N imagini definite în JSON (distincte)
            const n = Math.min(this.numarImaginiAleator, data.imagini.length);
            const ultimele = data.imagini.slice(-n);
            // Elimină eventualele duplicate după src
            const distincte = [];
            const vazute = new Set();
            for (const img of ultimele) {
                if (!vazute.has(img.src)) {
                    vazute.add(img.src);
                    distincte.push(img);
                }
            }
            this.imagini = distincte;
            return this.imagini;
        } catch (error) {
            console.error('🍄 Eroare la încărcarea imaginilor:', error);
            // Fallback cu imagini implicite
            this.imagini = this.getImaginiImplicite().slice(0, this.numarImaginiAleator);
            return this.imagini;
        }
    }
    
    /**
     * Selectează aleator imaginile din listă
     */
    selecteazaImaginiAleatoare(listaImagini, numar) {
        const imaginiAmestecate = [...listaImagini].sort(() => Math.random() - 0.5);
        return imaginiAmestecate.slice(0, numar);
    }
    
    /**
     * Imagini implicite în caz de eroare
     */
    getImaginiImplicite() {
        return [
            { src: "/resurse/imagini/ciuperci champignion.jpg", alt: "Champignon", descriere: "Champignon proaspete" },
            { src: "/resurse/imagini/ciuperci shiitake.jpg", alt: "Shiitake", descriere: "Shiitake medicinale" },
            { src: "/resurse/imagini/ciuperci creite.jpeg", alt: "Creite", descriere: "Creite de pădure" },
            { src: "/resurse/imagini/ciuperci galbiori.jpg", alt: "Gălbiori", descriere: "Gălbiori de toamnă" },
            { src: "/resurse/imagini/ciuperci manatarcijpg.jpg", alt: "Mănătărci", descriere: "Mănătărci de câmp" },
            { src: "/resurse/imagini/colectie de ciuperci proaspete.jpg", alt: "Colecție", descriere: "Colecție variată" },
            { src: "/resurse/imagini/ciuperci bureti iuti.jpg", alt: "Bureți", descriere: "Bureți de pădure" }
        ];
    }
    
    /**
     * Creează galeria cu o singură imagine vizibilă
     */
    creeazaGalerieSingulara() {
        this.container = document.getElementById(this.containerID);
        // asigură id-ul corect (ar trebui să existe deja în DOM)
        this.container.id = this.containerID;
        this.container.innerHTML = '';

        // wrapper pentru cadrele imaginilor (respectă border-image padding)
        const wrapper = document.createElement('div');
        wrapper.className = 'cadru-imagini';
        this.container.appendChild(wrapper);

        this.imagini.forEach((img, index) => {
            const divImagine = document.createElement('div');
            // doar prima imagine activă; restul invizibile (opacity: 0 prin CSS implicit)
            divImagine.className = `imagine-galerie ${index === 0 ? 'active' : ''}`;
            divImagine.setAttribute('data-index', index);

            const imgElement = document.createElement('img');
            imgElement.src = img.src;
            imgElement.alt = img.alt;
            imgElement.title = img.descriere;
            imgElement.loading = 'lazy';

            divImagine.appendChild(imgElement);
            wrapper.appendChild(divImagine);
        });
        
        // Adaugă evenimente
        this.adaugaEvenimente();
        
        // Începe animația
        this.startAnimatie();
        
        console.log(`🍄 Galerie cu imagine singulară creată cu ${this.imagini.length} imagini`);
    }
    
    /**
     * Adaugă evenimente pentru interacțiune
     */
    adaugaEvenimente() {
    // Pause pe hover pentru întreaga galerie
        this.container.addEventListener('mouseenter', () => {
            this.isPaused = true;
            this.container.classList.add('paused');
            console.log('🍄 Animație pausată');
        });
        
        this.container.addEventListener('mouseleave', () => {
            this.isPaused = false;
            this.container.classList.remove('paused');
            console.log('🍄 Animație reluată');
        });
        
    // Click pe imagine pentru detalii
        this.container.addEventListener('click', (event) => {
            if (event.target.tagName === 'IMG') {
                const img = event.target;
                console.log(`🍄 Click pe: ${img.alt} - ${img.title}`);
                this.afiseazaDetaliiImagine(img);
            }
        });
    }
    
    /**
     * Începe animația ciclică - exact ca în videoclip
     */
    startAnimatie() {
        // Interval pentru schimbarea imaginilor; durata ieșirii este în CSS (2s)
        // Adăugăm o pauză mică între tranziții pentru lizibilitate.
        const durataIesireMs = 2000;
        const pauzaIntreTranzitiiMs = 1200;
        const ciclulMs = durataIesireMs + pauzaIntreTranzitiiMs; // ~3.2s per imagine

        this.animationInterval = setInterval(() => {
            if (!this.isPaused) {
                this.tranzitieUrmatoareaImagine();
            }
        }, ciclulMs);
    }
    
    /**
     * Tranzitie la următoarea imagine - exact ca în videoclip
     */
    tranzitieUrmatoareaImagine() {
    if (this.inTransition) return; // prevenim suprapunerea tranzițiilor

    const imagineaCurenta = this.container.querySelector('.imagine-galerie.active');
    const indexUrmator = (this.indexCurent + 1) % this.imagini.length;
    const imagineaUrmatoare = this.container.querySelector(`[data-index="${indexUrmator}"]`);

    if (!imagineaCurenta || !imagineaUrmatoare) return;

    this.inTransition = true;

    // Afișează imaginea următoare dedesubt (va fi dezvăluită de clip-path-ul curent)
    imagineaUrmatoare.classList.add('active');
    // Pornește animația de ieșire pe imaginea curentă (clip-path centru + rotație + fade)
    imagineaCurenta.classList.add('exit-animation');

    // La finalul animației CSS, curățăm starea imaginii curente
    const onAnimEnd = (ev) => {
        if (ev.animationName !== 'exit-clip-rotate') return;
        imagineaCurenta.classList.remove('exit-animation');
        imagineaCurenta.classList.remove('active');
        // Resetăm orice stil inline rămas accidental
        imagineaCurenta.style.removeProperty('animation');

        this.indexCurent = indexUrmator;
        this.inTransition = false;
        imagineaCurenta.removeEventListener('animationend', onAnimEnd);
    };
    imagineaCurenta.addEventListener('animationend', onAnimEnd);
    }
    
    /**
     * Afișează detalii despre imaginea selectată
     */
    afiseazaDetaliiImagine(imgElement) {
        // Crează un tooltip temporar
        const tooltip = document.createElement('div');
        tooltip.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(139, 69, 19, 0.95);
            color: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            z-index: 1000;
            max-width: 300px;
            text-align: center;
        `;
        
        tooltip.innerHTML = `
            <h3>${imgElement.alt}</h3>
            <p>${imgElement.title}</p>
            <button onclick="this.parentElement.remove()" style="
                background: #D2691E;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                margin-top: 10px;
            ">Închide</button>
        `;
        
        document.body.appendChild(tooltip);
        
        // Auto-remove după 3 secunde
        setTimeout(() => {
            if (tooltip.parentElement) {
                tooltip.remove();
            }
        }, 3000);
    }
    
    /**
     * Oprește animația
     */
    stopAnimatie() {
        if (this.animationInterval) {
            clearInterval(this.animationInterval);
            this.animationInterval = null;
        }
    }
    
    /**
     * Inițializează galeria
     */
    async init() {
        try {
            console.log('🍄 Inițializez galeria animată...');
            
            // Încarcă imaginile
            await this.incarcaImagini();
            
            // Creează galeria
            this.creeazaGalerieSingulara();
            
            console.log('✅ Galeria animată a fost inițializată cu succes!');
            
        } catch (error) {
            console.error('❌ Eroare la inițializarea galeriei:', error);
            
            // Fallback - afișează un mesaj de eroare
            const container = document.getElementById(this.containerID);
            container.innerHTML = `
                <div style="text-align: center; color: #8B4513; padding: 40px;">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Galeria animată nu poate fi încărcată momentan.</p>
                </div>
            `;
        }
    }
}

// expune clasa în global (în caz că e nevoie)
window.GalerieAnimata = GalerieAnimata;
