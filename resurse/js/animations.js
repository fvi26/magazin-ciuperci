// Funcții pentru animații și interactivitate

document.addEventListener("DOMContentLoaded", function() {
    // Animații la scroll
    const fadeElements = document.querySelectorAll('section, article, aside');
    
    // Adaugă clasa fade-in la toate elementele care trebuie animate
    fadeElements.forEach(element => {
        element.classList.add('fade-in');
    });
    
    // Observer pentru a detecta când elementele devin vizibile
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Opțional: oprește observarea după ce elementul a devenit vizibil
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // 15% din element trebuie să fie vizibil
    });
    
    // Observă toate elementele care trebuie animate
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // Animație pentru meniul de navigare
    const navItems = document.querySelectorAll('nav ul li');
    navItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animated');
    });
    
    // Buton de scroll sus
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Arată/ascunde butonul în funcție de poziția de scroll
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTop.style.opacity = '1';
                backToTop.style.visibility = 'visible';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.visibility = 'hidden';
            }
        });
    }
    
    // Animație pentru Details/Summary
    const detailsElements = document.querySelectorAll('details');
    detailsElements.forEach(detail => {
        detail.addEventListener('toggle', function() {
            if (detail.open) {
                detail.classList.add('open');
            } else {
                detail.classList.remove('open');
            }
        });
    });
    
    // Hover effect pentru imaginea cu hartă
    const imageMap = document.querySelector('.harta-ciuperci img');
    if (imageMap) {
        const areas = document.querySelectorAll('map[name="ciuperci-map"] area');
        
        areas.forEach(area => {
            area.addEventListener('mouseenter', function() {
                const alt = this.getAttribute('alt');
                showTooltip(alt, this);
            });
            
            area.addEventListener('mouseleave', function() {
                hideTooltip();
            });
        });
        
        function showTooltip(text, area) {
            let tooltip = document.getElementById('map-tooltip');
            
            if (!tooltip) {
                tooltip = document.createElement('div');
                tooltip.id = 'map-tooltip';
                tooltip.style.position = 'absolute';
                const css = getComputedStyle(document.body);
                const secondary = css.getPropertyValue('--color-secondary').trim();
                tooltip.style.backgroundColor = secondary;
                tooltip.style.color = 'white';
                tooltip.style.padding = '5px 10px';
                tooltip.style.borderRadius = '4px';
                tooltip.style.zIndex = '100';
                tooltip.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
                tooltip.style.transition = 'opacity 0.3s';
                document.body.appendChild(tooltip);
            }
            
            tooltip.textContent = text;
            
            // Poziționează tooltip-ul lângă zona hărții
            const coords = area.getAttribute('coords').split(',');
            const x = parseInt(coords[0]);
            const y = parseInt(coords[1]);
            
            const mapRect = imageMap.getBoundingClientRect();
            const tooltipX = mapRect.left + x;
            const tooltipY = mapRect.top + y;
            
            tooltip.style.left = (tooltipX + window.scrollX) + 'px';
            tooltip.style.top = (tooltipY + window.scrollY - 30) + 'px';
            tooltip.style.opacity = '1';
        }
        
        function hideTooltip() {
            const tooltip = document.getElementById('map-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '0';
            }
        }
    }
    
    // Efect de hover pentru toate imaginile din pagină
    const images = document.querySelectorAll('img:not([usemap])');
    images.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Animație pentru textul accentuat
    const emphasisText = document.querySelectorAll('em, strong, b');
    emphasisText.forEach(element => {
            element.addEventListener('mouseenter', function() {
            const css = getComputedStyle(document.body);
            const highlight = css.getPropertyValue('--color-highlight').trim();
            this.style.color = highlight;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.color = '';
        });
    });
});
