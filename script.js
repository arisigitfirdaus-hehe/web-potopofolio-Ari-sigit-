// Menambahkan efek interaktif pada Navbar saat digulir ke bawah
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('navbar-scrolled', 'shadow-xl');
        } else {
            navbar.classList.remove('navbar-scrolled', 'shadow-xl');
        }
    });
});