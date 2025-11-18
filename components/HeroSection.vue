<template>
  <div class="hero-container">
    
    <Swiper
      :modules="[Autoplay, EffectFade]"
      :slides-per-view="1"
      :loop="true"
      :effect="'fade'"
      :autoplay="{
        delay: 5000,
        disableOnInteraction: false,
      }"
      class="hero-swiper"
    >
      <SwiperSlide>
        <div class="slide-item">
          <img src="../assets/images/hero-fasilitas.jpg" alt="Fasilitas Sekolah" class="slide-bg" />
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div class="slide-item">
          <img src="../assets/images/hero-belajar.jpg" alt="Kegiatan Belajar" class="slide-bg" />
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div class="slide-item">
          <img src="../assets/images/hero-prestasi.jpg" alt="Prestasi Siswa" class="slide-bg" />
        </div>
      </SwiperSlide>
    </Swiper>

    <div class="hero-content">
      <h1>Selamat datang di Nama Sekolah</h1>
      <p>Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Telah Dibuka.</p>
      <NuxtLink to="/ppdb" class="btn btn-primary">Daftar PPDB Sekarang</NuxtLink>
    </div>

  </div>
</template>

<script setup>
// PERUBAHAN: Kita hanya import modul Autoplay dan Efek Fade
import { Autoplay, EffectFade } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'

// Import CSS fundamental Swiper
import 'swiper/css'
import 'swiper/css/effect-fade'
// PERUBAHAN: Kita HAPUS CSS navigation dan pagination
</script>

<style scoped>
/* PERUBAHAN: Hero container sekarang 100% tinggi layar */
.hero-container {
  width: 100%;
  height: 80vh; /* <-- Ganti ke 70% tinggi layar (atau 60vh, 80vh) */
  position: relative;
  background-color: #333;
}

/* Container untuk Swiper */
.hero-swiper {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1; /* Di belakang teks */
}

/* Setiap slide */
.slide-item {
  width: 100%;
  height: 80vh; /* <-- Samakan dengan .hero-container */
  position: relative;
}

/* Gambar background slide */
.slide-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover; /* Membuat gambar menutupi area */
  z-index: 1;
  /* Lapisan gelap agar teks mudah dibaca */
  filter: brightness(0.5); 
}

/* PERUBAHAN: Konten teks statis yang menimpa */
.hero-content {
  position: absolute;
  /* Trik centering vertikal & horizontal */
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  z-index: 2; /* Di atas Swiper */
  color: #ffffff;
  text-align: center;
  padding: 2rem;
  max-width: 700px;
  width: 90%; /* Lebar di mobile */
}

.hero-content h1 {
  font-size: 3rem; /* Ukuran font di desktop */
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.hero-content p {
  font-size: 1.25rem;
  margin-bottom: 2.5rem;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

/* --- Gaya Tombol (Button) --- */
.btn {
  text-decoration: none;
  padding: 0.85rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s;
  display: inline-block;
}

.btn-primary {
  background-color: #007bff; /* Warna biru (sesuai CTA navbar) */
  color: #ffffff;
}
.btn-primary:hover {
  background-color: #0056b3;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 123, 255, 0.3);
}

/* --- Responsif untuk Mobile --- */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.2rem; /* Perkecil font di mobile */
  }
  .hero-content p {
    font-size: 1.1rem;
    margin-bottom: 2rem;
  }
  
  .btn {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
  }
}
</style>