<template>
    <div class="page-wrapper">
        <h1 class="page-title">Arsip Informasi & Berita</h1>
        <p class="page-subtitle">
            Semua pengumuman, berita kegiatan, dan informasi penting dari [Nama Sekolah].
        </p>

        <div class="arsip-grid">
            
            <article 
              v-for="berita in allBerita" 
              :key="berita.id" 
              class="berita-card"
              :class="{ 'highlight-pengumuman': berita.kategori === 'PENGUMUMAN' }" 
            >
                <img :src="berita.imageUrl" alt="Gambar Berita" class="berita-image">
                <div class="berita-content">
                    <span class="berita-meta">{{ berita.tanggal }} | {{ berita.kategori }}</span>
                    <h3 class="berita-title">{{ berita.judul }}</h3>
                    <p class="berita-excerpt">{{ berita.excerpt }}</p>
                    <NuxtLink :to="berita.link" class="berita-link">
                        Baca Selengkapnya →
                    </NuxtLink>
                </div>
            </article>

        </div>

    </div>
</template>

<script setup>
import { ref } from 'vue'

// --- DATA DUMMY (Sama seperti di halaman detail) ---
const allBerita = ref([
    {
        id: 1, // Pastikan ID unik
        slug: "juara-olimpiade-sains",
        judul: "Siswa [Nama Sekolah] Raih Juara 1 Olimpiade Sains Nasional",
        tanggal: "20 OKT 2025",
        kategori: "PRESTASI",
        excerpt: "Siswa kami, Budi Doremi, berhasil mengharumkan nama sekolah dengan meraih medali emas...",
        imageUrl: "https://picsum.photos/600/400?random=1", // Ubah random agar unik
        link: "/berita/juara-olimpiade-sains"
    },
    {
        id: 3, // ID unik
        slug: "jadwal-uts-ganjil",
        judul: "Pengumuman: Jadwal Ujian Tengah Semester Ganjil",
        tanggal: "15 OKT 2025",
        kategori: "PENGUMUMAN", // Ini akan di-highlight
        excerpt: "Ujian Tengah Semester (UTS) Ganjil akan dilaksanakan mulai tanggal 1 s/d 8 November...",
        imageUrl: "https://picsum.photos/600/400?random=2", // Ubah random agar unik
        link: "/berita/jadwal-uts-ganjil"
    },
    {
        id: 2, // ID unik
        slug: "peringatan-sumpah-pemuda-1", // Buat slug unik jika judul sama
        judul: "Peringatan Hari Sumpah Pemuda di [Nama Sekolah]",
        tanggal: "18 OKT 2025",
        kategori: "KEGIATAN",
        excerpt: "Upacara bendera dan berbagai lomba kreatif diadakan untuk merayakan Sumpah Pemuda...",
        imageUrl: "https://picsum.photos/600/400?random=3", // Ubah random agar unik
        link: "/berita/peringatan-sumpah-pemuda-1"
    },{
        id: 4, // ID unik
        slug: "peringatan-sumpah-pemuda-2", // Buat slug unik jika judul sama
        judul: "Peringatan Hari Sumpah Pemuda di [Nama Sekolah]",
        tanggal: "18 OKT 2025",
        kategori: "KEGIATAN",
        excerpt: "Upacara bendera dan berbagai lomba kreatif diadakan untuk merayakan Sumpah Pemuda...",
        imageUrl: "https://picsum.photos/600/400?random=4", // Ubah random agar unik
        link: "/berita/peringatan-sumpah-pemuda-2"
    },{
        id: 5, // ID unik
        slug: "peringatan-sumpah-pemuda-3", // Buat slug unik jika judul sama
        judul: "Peringatan Hari Sumpah Pemuda di [Nama Sekolah]",
        tanggal: "18 OKT 2025",
        kategori: "KEGIATAN",
        excerpt: "Upacara bendera dan berbagai lomba kreatif diadakan untuk merayakan Sumpah Pemuda...",
        imageUrl: "https://picsum.photos/600/400?random=5", // Ubah random agar unik
        link: "/berita/peringatan-sumpah-pemuda-3"
    },
    // Tambahkan lebih banyak data dummy jika perlu
])
</script>

<style scoped>
.page-wrapper {
    max-width: 1200px;
    margin: 2rem auto;
    padding: 0 1rem;
}

.page-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #333;
    text-align: center;
    margin-bottom: 0.5rem;
}

.page-subtitle {
    font-size: 1.1rem;
    color: #555;
    text-align: center;
    max-width: 600px;
    margin: 0 auto 2.5rem auto;
}

/* --- Grid Arsip --- */
.arsip-grid {
    display: grid;
    /* Grid responsif: 3 kolom di desktop, 2 tablet, 1 HP */
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
}

/* --- Style Kartu Berita --- */
.berita-card {
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    overflow: hidden;
    transition: transform 0.3s;
    display: flex;
    flex-direction: column;
    position: relative; /* Diperlukan untuk border */
}

.berita-card:hover {
    transform: translateY(-5px);
}

/* --- PERUBAHAN: CSS untuk Highlight --- */
.berita-card.highlight-pengumuman {
  background-color: #fffbeb; /* Background kuning muda */
  border-left: 5px solid #ffc107; /* Garis kuning tebal di kiri */
}
/* ------------------------------------ */


.berita-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
}

.berita-content {
    padding: 1.5rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}

.berita-meta {
    font-size: 0.8rem;
    font-weight: 600;
    color: #007bff;
    text-transform: uppercase;
}

.berita-title {
    font-size: 1.2rem;
    font-weight: 600;
    color: #333;
    margin: 0.5rem 0;
}

.berita-excerpt {
    font-size: 0.9rem;
    color: #555;
    line-height: 1.6;
    margin-bottom: 1rem;
    flex-grow: 1;
}

.berita-link {
    text-decoration: none;
    color: #007bff;
    font-weight: 600;
    font-size: 0.9rem;
    margin-top: auto;
}

/* --- Responsif Grid Arsip --- */
@media (max-width: 992px) {
    .arsip-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 576px) {
    .arsip-grid {
        grid-template-columns: 1fr;
    }
}
</style>