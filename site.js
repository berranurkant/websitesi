// DOM Yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    // Sayfalar arası geçiş
    const navLinks = document.querySelectorAll('.nav-links a, .dizi-card');
    const pages = document.querySelectorAll('.page');
    
    // Navigasyon linklerine tıklama olayı
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href') || this.getAttribute('data-target');
            if (!targetId || targetId === '#') return;
            
            // Aktif sayfayı değiştir
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            const targetPage = document.querySelector(targetId);
            if (targetPage) {
                targetPage.classList.add('active');
                
                // Navigasyon aktif öğesini güncelle
                document.querySelectorAll('.nav-links a').forEach(navLink => {
                    navLink.classList.remove('active');
                });
                
                // Eğer bir navigasyon linkine tıklandıysa
                if (this.classList.contains('nav-link') || this.tagName === 'A') {
                    this.classList.add('active');
                } else {
                    // Ana sayfadaki kartlara tıklandıysa ilgili navigasyon linkini aktif yap
                    const correspondingNavLink = document.querySelector(`.nav-links a[href="${targetId}"]`);
                    if (correspondingNavLink) {
                        correspondingNavLink.classList.add('active');
                    }
                }
                
                // Mobil menüyü kapat
                const navLinksContainer = document.querySelector('.nav-links');
                if (navLinksContainer.classList.contains('active')) {
                    navLinksContainer.classList.remove('active');
                }
                
                // Sayfanın başına kaydır
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobil menü toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinksContainer.classList.toggle('active');
        });
    }
    
    // Sayfa yüklendiğinde URL'deki hash'e göre sayfa aç
    const hash = window.location.hash;
    if (hash) {
        const targetPage = document.querySelector(hash);
        if (targetPage) {
            // Tüm sayfaları gizle
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // Hedef sayfayı göster
            targetPage.classList.add('active');
            
            // Navigasyon aktif öğesini güncelle
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === hash) {
                    link.classList.add('active');
                }
            });
        }
    }
    
    // Footer yılı güncelle
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('footer p:first-child');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
    
    // Oyuncu resimleri için rastgele renk oluştur
    const oyuncuImgElements = document.querySelectorAll('.oyuncu-img');
    const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#d35400'];
    
    oyuncuImgElements.forEach(img => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        img.style.backgroundColor = randomColor;
    });
    
    // Dizi kartlarına hover efekti geliştirmesi
    const diziCards = document.querySelectorAll('.dizi-card');
    diziCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const cardContent = this.querySelector('.card-content h3');
            if (cardContent) {
                cardContent.style.color = '#e74c3c';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const cardContent = this.querySelector('.card-content h3');
            if (cardContent) {
                cardContent.style.color = '#2c3e50';
            }
        });
    });
});