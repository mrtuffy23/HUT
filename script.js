document.addEventListener('DOMContentLoaded', () => {
    const namaUlangTahun = "Wawa"; // Ganti dengan nama yang kamu tuju
    const namaSpan = document.getElementById('nama-ulang-tahun');
    const audio = document.getElementById('birthday-song');

    namaSpan.textContent = namaUlangTahun;

    // Putar musik secara otomatis setelah halaman dimuat
    // Catatan: Beberapa browser modern mungkin memblokir autoplay tanpa interaksi pengguna.
    // Jika musik tidak berbunyi otomatis, pengguna harus menekan tombol play.
    const playMusic = () => {
        audio.play().catch(e => {
            console.log("Autoplay failed:", e);
        });
    };

    // Panggil fungsi playMusic saat user mengklik atau menyentuh halaman
    document.body.addEventListener('click', playMusic, { once: true });
    document.body.addEventListener('touchstart', playMusic, { once: true });
});