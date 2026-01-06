// --- TOGGLE MENU MOBILE ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.style.transform = navLinks.classList.contains('active') ? 'rotate(90deg)' : 'rotate(0)';
});

// Tutup menu saat link diklik
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.style.transform = 'rotate(0)';
    });
});

// Tutup menu saat scroll
window.addEventListener('scroll', () => {
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        hamburger.style.transform = 'rotate(0)';
    }
});

// --- FUNGSI PESAN WHATSAPP ---
function pesan(namaMenu) {
    // GANTI NOMOR DI BAWAH INI DENGAN NOMOR KAMU (Format: 628xxx)
    const nomorOwner = "6282112345678"; 
    
    const pesanText = `Halo Warkop Jangkrik! Saya mau pesan *${namaMenu}*. Apakah stok masih ada?`;
    
    // Membuat URL WhatsApp API
    const waURL = `https://wa.me/${nomorOwner}?text=${encodeURIComponent(pesanText)}`;
    
    // Buka di tab baru
    window.open(waURL, '_blank');
}

// --- EFEK SCROLL NAVBAR ---
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 6px 25px rgba(0,0,0,0.4)";
    } else {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
    }
});

// --- SMOOTH SCROLL UNTUK INTERNAL LINKS ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});