// Paksa browser tidak mengingat posisi scroll terakhir saat refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
    // Jika user mengakses via link ber-ID (misal: index.html#gallery)
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            // Beri jeda sedikit agar layout selesai dirender
            setTimeout(() => {
                smoothScrollTo(target, 800);
            }, 300);
        }
    }
});

AOS.init({
    duration: 1000, // Durasi animasi (dalam milidetik)
    once: true,     // Animasi hanya berjalan sekali saat scroll ke bawah
  });

    // Fungsi untuk animasi scroll dengan durasi kustom
    function smoothScrollTo(element, duration) {
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - 130; // 130 adalah offset navbar
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        // Fungsi Easing (Membuat gerakan melambat di akhir/slow down)
        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    }

    // Menghubungkan tombol navbar ke fungsi scroll
    document.querySelectorAll('.nav-link, .link-button, .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if (targetId.startsWith('#') && targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    // Ubah angka 1500 di bawah ini untuk mengatur kecepatan
                    // Semakin besar angkanya, semakin lambat animasinya (1500ms = 1.5 detik)
                    smoothScrollTo(targetElement, 750);

                    // Update class active
                    document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
    // LOGIKA PAGINASI GALLERY
    const itemsPerPage = 6;
    let currentPage = 1;
    const items = document.querySelectorAll('.gallery-item');
    const totalPages = Math.ceil(items.length / itemsPerPage);

    const prevBtn = document.getElementById('prevGallery');
    const nextBtn = document.getElementById('nextGallery');

    function showPage(page) {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        items.forEach((item, index) => {
            if (index >= start && index < end) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });

        // Update status tombol
        prevBtn.disabled = (page === 1);
        nextBtn.disabled = (page === totalPages);
        
        // Update warna tombol active
        if (!nextBtn.disabled) nextBtn.classList.add('active'); else nextBtn.classList.remove('active');
        if (!prevBtn.disabled) prevBtn.classList.add('active'); else prevBtn.classList.remove('active');
    }

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            showPage(currentPage);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage);
        }
    });

    // Inisialisasi tampilan pertama
    showPage(currentPage);