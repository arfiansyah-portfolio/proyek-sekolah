<template>
  <div class="page-wrapper">
    <h1 class="page-title">Informasi Terbaru</h1>

    <div class="info-layout">

      <main class="info-main">

        <article v-for="berita in beritaList" :key="berita.id" class="berita-card"
          :class="{ 'highlight-pengumuman': berita.kategori === 'PENGUMUMAN' }">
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

        <div class="text-center mt-2">
          <NuxtLink to="/arsip-berita" class="btn-all">
            Lihat Semua Informasi
          </NuxtLink>
        </div>
      </main>

      <aside class="info-sidebar">

        <div class="widget">
          <h4 class="widget-title">Agenda Terdekat</h4>
          <ul class="agenda-list" v-if="sortedAgenda.length > 0">
            <li v-for="agenda in sortedAgenda" :key="agenda.id" class="agenda-item">
              <div class="agenda-tanggal">
                <span class="bulan">{{ agenda.bulan }}</span>
                <span class="tanggal">{{ agenda.tanggal }}</span>
              </div>
              <div class="agenda-info">
                <h5>{{ agenda.acara }}</h5>
                <span>{{ agenda.waktu }}</span>
              </div>
            </li>
          </ul>
          <p v-else class="no-agenda">Belum ada agenda terdekat.</p>
        </div>

        <div class="widget">
          <h4 class="widget-title">Kalender Akademik</h4>
          <a href="/dokumen/kalender-akademik-2025.pdf" target="_blank" class="btn-kalender">
            Unduh Kalender 2025/2026 (PDF)
          </a>
        </div>

      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue' // <-- Pastikan 'computed' di-import

// --- DATA DUMMY BERITA ---
const beritaList = ref([
  {
    id: 1,
    slug: "juara-olimpiade-sains",
    judul: "Siswa [Nama Sekolah] Raih Juara 1 Olimpiade Sains Nasional",
    tanggal: "20 OKT 2025",
    kategori: "PRESTASI",
    excerpt: "Siswa kami, Budi Doremi, berhasil mengharumkan nama sekolah dengan meraih medali emas...",
    imageUrl: "https://picsum.photos/600/400?random=1",
    link: "/berita/juara-olimpiade-sains"
  },
  {
    id: 3, // ID diubah agar unik
    slug: "jadwal-uts-ganjil",
    judul: "Pengumuman: Jadwal Ujian Tengah Semester Ganjil",
    tanggal: "15 OKT 2025",
    kategori: "PENGUMUMAN", // <-- Ini akan di-highlight
    excerpt: "Ujian Tengah Semester (UTS) Ganjil akan dilaksanakan mulai tanggal 1 s/d 8 November...",
    imageUrl: "https://picsum.photos/600/400?random=2",
    link: "/berita/jadwal-uts-ganjil"
  },
  {
    id: 2,
    slug: "peringatan-sumpah-pemuda",
    judul: "Peringatan Hari Sumpah Pemuda di [Nama Sekolah]",
    tanggal: "18 OKT 2025",
    kategori: "KEGIATAN",
    excerpt: "Upacara bendera dan berbagai lomba kreatif diadakan untuk merayakan Sumpah Pemuda...",
    imageUrl: "https://picsum.photos/600/400?random=3",
    link: "/berita/peringatan-sumpah-pemuda"
  },
])

// --- DATA DUMMY AGENDA (Dengan Tanggal Lengkap) ---
// PERUBAHAN: Menambahkan 'fullDate' untuk sorting
const agendaList = ref([
  {
    id: 1,
    bulan: "OKT",
    tanggal: "28",
    fullDate: "2025-10-28", // <-- Tanggal lengkap
    acara: "Rapat Orang Tua Murid Kelas XII",
    waktu: "09:00 WIB - Selesai | Aula Utama"
  },
  {
    id: 4, // ID unik
    bulan: "OKT",
    tanggal: "22", // <-- Tanggal dekat
    fullDate: "2025-10-22",
    acara: "Workshop Fotografi Ekskul",
    waktu: "14:00 WIB | Ruang Multimedia"
  },
  {
    id: 2,
    bulan: "NOV",
    tanggal: "01",
    fullDate: "2025-11-01",
    acara: "Pelaksanaan Ujian Tengah Semester",
    waktu: "07:00 WIB - Selesai | Ruang Kelas"
  },
  {
    id: 5, // ID unik
    bulan: "DES",
    tanggal: "05",
    fullDate: "2025-12-05", // <-- Tanggal jauh
    acara: "Class Meeting Akhir Semester",
    waktu: "08:00 WIB | Lapangan Sekolah"
  },
  {
    id: 3,
    bulan: "NOV",
    tanggal: "10",
    fullDate: "2025-11-10",
    acara: "Peringatan Hari Pahlawan",
    waktu: "07:30 WIB | Lapangan Upacara"
  },
  {
    id: 6, // ID unik (Contoh tanggal lewat)
    bulan: "SEP",
    tanggal: "15",
    fullDate: "2025-09-15",
    acara: "Lomba Cerdas Cermat Internal (Sudah Lewat)",
    waktu: "09:00 WIB"
  },
])

// --- LOGIKA BARU: Sorting & Limit Agenda ---
const sortedAgenda = computed(() => {
  const today = new Date();
  // Set jam ke 00:00:00 untuk perbandingan tanggal saja
  today.setHours(0, 0, 0, 0);

  return agendaList.value
    // 1. Filter: Ambil hanya agenda yang tanggalnya >= hari ini
    .filter(agenda => {
      const agendaDate = new Date(agenda.fullDate);
      agendaDate.setHours(0, 0, 0, 0); // Normalisasi jam
      return agendaDate >= today;
    })
    // 2. Sort: Urutkan berdasarkan tanggal terdekat
    .sort((a, b) => new Date(a.fullDate) - new Date(b.fullDate))
    // 3. Limit: Ambil maksimal 4 agenda teratas
    .slice(0, 4);
});
</script>

<style scoped>
/* ... (Style .page-wrapper, .page-title, .info-layout, .info-main, .info-sidebar, widget, dll tetap sama) ... */
.page-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1rem;
  min-height: 80vh;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  text-align: center;
  margin-bottom: 2.5rem;
}

.info-layout {
  display: flex;
  gap: 2rem;
}

.info-main {
  flex: 1;
  min-width: 0;
}

.info-sidebar {
  flex-basis: 300px;
  min-width: 300px;
  position: sticky;
  top: 100px;
  align-self: flex-start;
}

/* --- Style Kartu Berita --- */
.berita-card {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 1.5rem;
  overflow: hidden;
  transition: transform 0.3s;
  position: relative;
  /* Diperlukan untuk border kanan */
}

.berita-card:hover {
  transform: translateY(-5px);
}

/* --- PERUBAHAN: Style Highlight Pengumuman --- */
.berita-card.highlight-pengumuman {
  background-color: #fffbeb;
  /* Background kuning muda */
  border-left: 5px solid #ffc107;
  /* Garis kuning tebal di kiri */
}

/* Opsional: Jika ingin garis kuning di kanan */
/* .berita-card.highlight-pengumuman::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 5px;
  background-color: #ffc107; 
} */


.berita-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.berita-content {
  padding: 1.5rem;
}

.berita-meta {
  font-size: 0.8rem;
  font-weight: 600;
  color: #007bff;
  text-transform: uppercase;
}

.berita-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #333;
  margin: 0.5rem 0;
}

.berita-excerpt {
  font-size: 0.95rem;
  color: #555;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.berita-link {
  text-decoration: none;
  color: #007bff;
  font-weight: 600;
  font-size: 0.9rem;
}

.text-center {
  text-align: center;
}

.mt-2 {
  margin-top: 2rem;
}

.btn-all {
  text-decoration: none;
  background-color: #007bff;
  color: #ffffff;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 500;
  transition: background-color 0.3s;
}

.btn-all:hover {
  background-color: #0056b3;
}

/* --- Style Widget Sidebar --- */
.widget {
  background-color: #ffffff;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 1.5rem;
}

.widget-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 1rem 0;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.75rem;
}

/* Agenda List */
.agenda-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.agenda-item {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.agenda-tanggal {
  background-color: #f0f8ff;
  border-radius: 6px;
  text-align: center;
  padding: 0.5rem;
  font-weight: 700;
  color: #007bff;
  min-width: 50px;
}

.agenda-tanggal .bulan {
  font-size: 0.8rem;
  display: block;
}

.agenda-tanggal .tanggal {
  font-size: 1.3rem;
  display: block;
}

.agenda-info h5 {
  font-size: 0.95rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.25rem 0;
}

.agenda-info span {
  font-size: 0.85rem;
  color: #777;
}

.no-agenda {
  /* Style jika tidak ada agenda */
  font-size: 0.9rem;
  color: #777;
  font-style: italic;
  text-align: center;
}

/* Tombol Kalender */
.btn-kalender {
  display: block;
  text-decoration: none;
  background-color: #f0f0f0;
  color: #333;
  padding: 0.75rem;
  border-radius: 6px;
  font-weight: 500;
  text-align: center;
  transition: background-color 0.3s;
}

.btn-kalender:hover {
  background-color: #e0e0e0;
}

/* --- Responsif --- */
@media (max-width: 992px) {
  .info-layout {
    flex-direction: column;
  }

  .info-sidebar {
    position: static;
    width: 100%;
    min-width: unset;
    flex-basis: auto;
  }
}
</style>