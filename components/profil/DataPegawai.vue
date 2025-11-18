<template>
  <div class="content-card">
    <h2>Data Pegawai & Tenaga Pendidik</h2>
    <p>
      [Nama Sekolah] didukung oleh tenaga pendidik dan kependidikan
      yang profesional di bidangnya.
    </p>

    <Swiper :modules="[Navigation, Pagination]" :slides-per-view="1" :space-between="30"
      :pagination="{ clickable: true }" :navigation="true" :breakpoints="{
        '576': {
          slidesPerView: 2,
        },
        '992': {
          slidesPerView: 3,
        }
      }" class="pegawai-slider">
      <SwiperSlide v-for="pegawai in pegawaiList" :key="pegawai.id">
        <div class="pegawai-card">
          <div class="pegawai-foto-placeholder">
          </div>
          <h3>{{ pegawai.nama }}</h3>
          <p>{{ pegawai.jabatan }}</p>
        </div>
      </SwiperSlide>

    </Swiper>
  </div>
</template>

<script setup>
// Import modul-modul Swiper
import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// DUMMY: Data ini nanti akan diambil dari database
const pegawaiList = [
  { id: 1, nama: "Dr. Budi Santoso, M.Pd.", jabatan: "Kepala Sekolah" },
  { id: 2, nama: "Siti Aminah, S.Pd.", jabatan: "Guru Matematika" },
  { id: 3, nama: "Ahmad Wijaya, S.Kom.", jabatan: "Guru TIK" },
  { id: 4, nama: "Dewi Lestari, S.S.", jabatan: "Guru Bahasa Indonesia" },
  { id: 5, nama: "Eko Prasetyo, S.Pd.", jabatan: "Guru Olahraga" },
  { id: 6, nama: "Rina Marlina, S.E.", jabatan: "Staf Administrasi" },
];
</script>

<style scoped>
/* Style dasar (card, h2, p) sama seperti VisiMisi.vue */
.content-card {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

h2 {
  font-size: 1.8rem;
  font-weight: 600;
  color: #007bff;
  margin-top: 0;
}

p {
  font-size: 1rem;
  line-height: 1.7;
  color: #555;
  margin-bottom: 1.5rem;
}

/* --- Kartu Pegawai --- */
.pegawai-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  text-align: center;
  padding: 1.5rem 1rem;
  /* Beri tinggi minimum agar slider rapi */
  min-height: 280px;
}

.pegawai-foto-placeholder {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color: #e0e0e0;
  margin: 0 auto 1rem auto;
}

.pegawai-card h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0.5rem 0;
  color: #333;
}

.pegawai-card p {
  font-size: 0.9rem;
  color: #777;
  margin: 0;
}

/* Style panah Swiper agar lebih pas */
:deep(.swiper-button-next),
:deep(.swiper-button-prev) {
  color: #007bff;
}

:deep(.swiper-pagination-bullet-active) {
  background-color: #007bff;
}
</style>