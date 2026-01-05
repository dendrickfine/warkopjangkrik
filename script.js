// --- TOGGLE MENU MOBILE ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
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

// --- EFEK SCROLL NAVBAR (Opsional) ---
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.5)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
    }
});