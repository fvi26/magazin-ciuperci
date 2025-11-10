/**
 * Cookie Banner Management - Etapa 7, Cerința custom 3
 * Gestionează bannerul animat de cookie-uri și cookie-urile utilizatorului
 */

class CookieBannerManager {
    constructor() {
        this.cookieAcceptedName = 'cookie_banner_accepted';
        this.userTrackingCookie = 'user_last_activity';
    this.bannerElement = null;
    // seconds to wait before showing the OK button (normal / presentation)
    this.showOkDelayNormal = 8; // show OK after 8s by default
    this.showOkDelayPresentation = 2; // faster for presentation testing
    // protect flag: banner must stay until user clicks OK
    this._protectRemoval = true;
    this._bannerObserver = null;
    this._okTimeout = null;
    // internal flag to avoid re-entrancy when re-adding the banner
    this._readding = false;
    // interval id used to enforce persistent visibility until user accepts
    this._visibilityEnforcer = null;
    // whether banner is currently animating into view
    this._animating = false;
    this.init();
    }

    /**
     * Inițializează bannerul și logica cookie-urilor
     */
    init() {
        console.log('🍪 Cookie Banner Manager se inițializează...');
        
        // Verifică dacă cookie-ul de acceptare există
        const cookieExists = this.getCookie(this.cookieAcceptedName);
        console.log('Cookie existent:', cookieExists);
        
        if (!cookieExists) {
            console.log('🍪 Creez banner-ul...');
            this.createBanner();
        } else {
            console.log('🍪 Banner-ul nu se afișează - cookie-ul există deja');
        }
        
        // Setează cookie-ul de tracking pentru utilizator
        this.updateUserActivity();
        
        // Afișează informații despre cookie-ul utilizatorului
        this.displayUserCookieInfo();
        
        console.log('🍪 Cookie Banner Manager inițializat');
    }

    /**
     * Creează și inserează bannerul în pagină
     */
    createBanner() {
        console.log('🍪 Creez elementul banner...');
        
        // Creează elementul banner
        // Dacă există deja, nu recrea (idempotent)
        if (document.getElementById('cookie-banner')) {
            this.bannerElement = document.getElementById('cookie-banner');
            return;
        }

        this.bannerElement = document.createElement('div');
        this.bannerElement.id = 'cookie-banner';
        
        this.bannerElement.innerHTML = `
            <div class="banner-text">Acesta este un proiect școlar!</div>
            <div class="cookie-question">Acceptați cookie-uri pentru o experiență optimă?</div>
            <button class="accept-btn" onclick="cookieBannerManager.acceptCookies()">OK</button>
        `;
        
        console.log('🍪 Element banner creat:', this.bannerElement);
        
        // Inserează în body
        document.body.appendChild(this.bannerElement);
        // Ensure a visible animation: start from scale(0)/opacity:0, then transition to final state
        try {
        this._animating = true;
        // apply initial inline state
        this.bannerElement.style.transform = 'scale(0)';
        this.bannerElement.style.opacity = '0';
        // ensure transition applies (3s)
        this.bannerElement.style.transition = 'transform 3s ease, opacity 3s ease';
            // trigger layout and then the end state
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    this.bannerElement.style.transform = 'scale(1)';
            this.bannerElement.style.opacity = '0.85';
                });
            });
        // clear animating flag after animation duration
        setTimeout(() => { this._animating = false; }, 3200);
        } catch (e) {
            // ignore if styling fails
            this._animating = false;
        }
        // Hide OK initially until animation/timeout completes
        const btn = this.bannerElement.querySelector('.accept-btn');
        if (btn) {
            // hide via class for CSS transition
            btn.classList.add('ok-hidden');
            const delaySec = this.isPresentationMode() ? this.showOkDelayPresentation : this.showOkDelayNormal;
            // Ensure OK does not appear before the banner animation finishes (5s) in normal mode
            const minRevealMs = this.isPresentationMode() ? 0 : 3000;
            // clear any previous OK timeout
            if (this._okTimeout) {
                clearTimeout(this._okTimeout);
                this._okTimeout = null;
            }
            this._okTimeout = setTimeout(() => {
                // reveal OK button with fade-in
                btn.classList.remove('ok-hidden');
                btn.classList.add('ok-visible');
                this._okTimeout = null;
            }, Math.max(minRevealMs, Math.max(0, delaySec * 1000)));
        }
        
        // Protect the banner from accidental removal by other scripts.
        // If the banner node disappears while _protectRemoval is true, recreate it.
        if (!this._bannerObserver && typeof MutationObserver !== 'undefined') {
            this._bannerObserver = new MutationObserver((mutations) => {
                // If already re-adding, skip
                if (this._readding) return;

                const exists = document.getElementById('cookie-banner');
                if (!exists && this._protectRemoval) {
                    console.warn('🍪 Banner was removed unexpectedly; re-adding (protected)');
                    // prevent recursion
                    this._readding = true;
                    // small delay to avoid tight mutation loops
                    setTimeout(() => {
                        try {
                            this.createBanner();
                        } finally {
                            this._readding = false;
                        }
                    }, 50);
                }
            });

            // observe the body for child additions/removals
            this._bannerObserver.observe(document.body, { childList: true, subtree: true });
        }

        // Start an enforcer that repeatedly ensures the banner stays visible
        // This protects against other scripts toggling .hidden/.hiding or removing the node.
        if (!this._visibilityEnforcer) {
            this._visibilityEnforcer = setInterval(() => {
                try {
                    if (!this._protectRemoval) {
                        clearInterval(this._visibilityEnforcer);
                        this._visibilityEnforcer = null;
                        return;
                    }

                    const el = document.getElementById('cookie-banner');
                    if (!el) {
                        // re-add if missing (guarded by _readding)
                        if (!this._readding) {
                            this._readding = true;
                            setTimeout(() => {
                                try { this.createBanner(); } finally { this._readding = false; }
                            }, 50);
                        }
                        return;
                    }

                    // enforce visible styles (important) and remove hiding class if added accidentally
                    el.style.setProperty('display', 'flex', 'important');
                    el.style.setProperty('visibility', 'visible', 'important');
                    // don't override during the entrance animation
                    if (!this._animating) {
                        el.style.setProperty('opacity', '0.75', 'important');
                    }
                    el.classList.remove('hidden');
                    // do not remove .hiding if acceptCookies intentionally added it; only remove if still protected
                    if (this._protectRemoval && !this._animating) el.classList.remove('hiding');
                } catch (e) {
                    // ignore transient errors
                }
            }, 700);
        }

        console.log('🍪 Banner cookie creat și afișat în DOM');
        console.log('🍪 Banner element în DOM:', document.getElementById('cookie-banner'));
    }

    /**
     * Acceptă cookie-urile și ascunde bannerul
     */
    acceptCookies() {
        // Setează cookie-ul de acceptare (7 zile, pentru prezentare 6 secunde)
        const expirationDays = this.isPresentationMode() ? (6/86400) : 7; // 6 secunde vs 7 zile
        this.setCookie(this.cookieAcceptedName, 'true', expirationDays);

        // Ascunde bannerul cu animație (adică îi adăugăm clasa hiding și-l eliminăm după tranziție)
        if (this.bannerElement) {
            // disable protection so the observer won't re-add while we intentionally remove
            this._protectRemoval = false;
            // clear any pending OK reveal timeout
            if (this._okTimeout) {
                clearTimeout(this._okTimeout);
                this._okTimeout = null;
            }
            // disconnect observer (we're intentionally removing)
            if (this._bannerObserver) {
                try { this._bannerObserver.disconnect(); } catch (e) { /* ignore */ }
                this._bannerObserver = null;
            }
            // clear visibility enforcer if running
            if (this._visibilityEnforcer) {
                try { clearInterval(this._visibilityEnforcer); } catch (e) { }
                this._visibilityEnforcer = null;
            }
            this.bannerElement.classList.add('hiding');
            // după tranziție eliminăm elementul din DOM
            setTimeout(() => {
                if (this.bannerElement && this.bannerElement.parentElement) {
                    this.bannerElement.parentElement.removeChild(this.bannerElement);
                    this.bannerElement = null;
                }
            }, 500);
        }
        console.log('🍪 Cookie-uri acceptate, banner ascuns (cookie setat)');
    }

    /**
     * Detectează dacă suntem în modul prezentare (pentru cookie expirare rapidă)
     */
    isPresentationMode() {
        return window.location.search.includes('presentation') || 
               window.location.hash.includes('presentation') ||
               localStorage.getItem('presentation_mode') === 'true';
    }

    /**
     * Actualizează activitatea utilizatorului (cookie secundar)
     */
    updateUserActivity() {
        const activity = {
            lastPage: window.location.pathname,
            timestamp: new Date().toISOString(),
            pageTitle: document.title,
            userAgent: navigator.userAgent.substring(0, 50) + '...'
        };
        
        this.setCookie(this.userTrackingCookie, JSON.stringify(activity), 30); // 30 zile
        console.log('📊 Activitate utilizator actualizată:', activity);
    }

    /**
     * Afișează informații despre cookie-ul utilizatorului
     */
    displayUserCookieInfo() {
        const userActivity = this.getCookie(this.userTrackingCookie);
        if (!userActivity) return;

        try {
            const activity = JSON.parse(userActivity);
            const lastVisit = new Date(activity.timestamp);
            const now = new Date();
            const timeDiff = Math.round((now - lastVisit) / (1000 * 60)); // minute

            if (timeDiff > 1) { // Doar dacă nu e prima vizită în sesiunea curentă
                this.showUserInfo(activity, timeDiff);
            }
        } catch (e) {
            console.warn('Eroare la parsarea cookie-ului utilizator:', e);
        }
    }

    /**
     * Afișează notificarea cu informații utilizator
     */
    showUserInfo(activity, timeDiff) {
        const infoElement = document.createElement('div');
        infoElement.className = 'user-cookie-info';
        
        const timeText = timeDiff < 60 ? 
            `${timeDiff} minute` : 
            `${Math.round(timeDiff/60)} ore`;
            
        infoElement.innerHTML = `
            <button class="close-info" onclick="this.parentElement.remove()">×</button>
            <strong>Bine ai revenit!</strong><br>
            Ultima vizită: ${timeText} în urmă<br>
            <small>Pagină: ${activity.pageTitle}</small>
        `;
        
        document.body.appendChild(infoElement);
        
        // Animație de apariție
        setTimeout(() => {
            infoElement.classList.add('visible');
        }, 1000);
        
        // Auto-remove după 8 secunde
        setTimeout(() => {
            if (infoElement.parentElement) {
                infoElement.classList.remove('visible');
                setTimeout(() => infoElement.remove(), 500);
            }
        }, 8000);
    }

    /**
     * Setează un cookie
     */
    setCookie(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        const expiresString = expires.toUTCString();
        
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expiresString}; path=/`;
        console.log(`🍪 Cookie setat: ${name} (expira în ${days} zile)`);
    }

    /**
     * Obține valoarea unui cookie
     */
    getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) {
                return decodeURIComponent(c.substring(nameEQ.length, c.length));
            }
        }
        return null;
    }

    /**
     * Șterge un cookie specific
     */
    deleteCookie(name) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
        console.log(`🗑️ Cookie șters: ${name}`);
    }

    /**
     * Șterge toate cookie-urile
     */
    deleteAllCookies() {
        const cookies = document.cookie.split(";");
        
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i];
            const eqPos = cookie.indexOf("=");
            const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
            if (name) {
                this.deleteCookie(name);
            }
        }
        
        console.log('🗑️ Toate cookie-urile au fost șterse');
        
        // Reîncarcă pagina pentru a vedea efectul
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// Inițializează managerul la încărcarea paginii
let cookieBannerManager;

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM loaded, inițializez Cookie Banner Manager...');
    cookieBannerManager = new CookieBannerManager();
    
    // Fac disponibil și la nivel global pentru debugging
    window.cookieBannerManager = cookieBannerManager;
    
    console.log('🚀 Cookie Banner Manager inițializat:', cookieBannerManager);
});

// Funcții globale pentru debugging/testare
function deleteCookie(name) {
    if (cookieBannerManager) {
        cookieBannerManager.deleteCookie(name);
    }
}

function deleteAllCookies() {
    if (cookieBannerManager) {
        cookieBannerManager.deleteAllCookies();
    }
}

// Funcție pentru a forța afișarea banner-ului (debugging)
function showBanner() {
    if (cookieBannerManager) {
        console.log('🔧 Forțez afișarea banner-ului...');
        cookieBannerManager.deleteCookie(cookieBannerManager.cookieAcceptedName);
        cookieBannerManager.createBanner();
    }
}

// Helper: afișează toate cookie-urile în consolă
function showAllCookies() {
    try {
        console.log('🍪 Toate cookie-urile:', document.cookie || '(none)');
        const cookies = document.cookie ? document.cookie.split(';') : [];
        cookies.forEach(cookie => {
            const [name, ...rest] = cookie.trim().split('=');
            const value = rest.join('=');
            console.log(`- ${name}: ${decodeURIComponent(value || '')}`);
        });
    } catch (e) {
        console.warn('Eroare la afișarea cookie-urilor:', e);
    }
}

// Helper: verifică statusul banner-ului și al managerului
function checkBannerStatus() {
    const banner = document.getElementById('cookie-banner');
    console.log('🔍 Banner element:', banner);
    if (banner) console.log('🔍 Computed styles:', window.getComputedStyle(banner));
    console.log('🔍 CookieBannerManager:', window.cookieBannerManager || '(nu este inițializat)');
}

// Export pentru alte module dacă e necesar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CookieBannerManager;
}
