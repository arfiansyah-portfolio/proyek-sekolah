<template>
    <div class="page-wrapper">
        <h1 class="page-title">Galeri Kegiatan</h1>
        <p class="page-subtitle">
            Lihat keseruan dan dinamika kegiatan belajar, ekstrakurikuler, dan
            fasilitas di [Nama Sekolah].
        </p>

        <Swiper :modules="[Navigation, Pagination]" :slides-per-view="1" :space-between="20" :loop="true"
            :pagination="{ clickable: true }" :navigation="true" :breakpoints="{
                '576': {
                    slidesPerView: 2,
                },
                '768': {
                    slidesPerView: 3,
                },
                '992': {
                    slidesPerView: 4,
                }
            }" class="galeri-slider">
            <SwiperSlide v-for="foto in fotoList" :key="foto.id">
                <div class="foto-card clickable" @click="openImage(foto.imageUrl)">
                    <img :src="foto.imageUrl" :alt="foto.alt" />
                </div>
            </SwiperSlide>
        </Swiper>


        <div class="video-section">
            <h2 class="video-title">Video Profil Sekolah</h2>
            <div class="video-wrapper">
                <iframe width="560" height="315" src="https://www.youtube.com/embed/cswfR85D7jM?si=rqHXMLcY9zayD3zp"
                    title="YouTube video player" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </div>

        <div v-if="selectedImage" class="lightbox-overlay" @click="closeImage">
            <button class="lightbox-close" @click="closeImage">&times;</button>
            <div class="lightbox-content">
                <img :src="selectedImage" alt="Galeri Foto Fullscreen" />
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref } from 'vue'
// --- PERUBAHAN: Import modul Swiper ---
import { Navigation, Pagination } from 'swiper/modules' // <-- Autoplay sudah dihapus
import { Swiper, SwiperSlide } from 'swiper/vue'
// ...
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// --- DATA DUMMY FOTO (Saya tambahkan jadi 10) ---
const fotoList = ref([
    { id: 1, imageUrl: "https://picsum.photos/400/300?random=1", alt: "Foto Kegiatan 1" },
    { id: 2, imageUrl: "https://picsum.photos/400/300?random=2", alt: "Foto Kegiatan 2" },
    { id: 3, imageUrl: "https://picsum.photos/400/300?random=3", alt: "Foto Lab" },
    { id: 4, imageUrl: "https://picsum.photos/400/300?random=4", alt: "Foto Basket" },
    { id: 5, imageUrl: "https://picsum.photos/400/300?random=5", alt: "Foto Perpustakaan" },
    { id: 6, imageUrl: "https://picsum.photos/400/300?random=6", alt: "Foto Upacara" },
    { id: 7, imageUrl: "https://picsum.photos/400/300?random=7", alt: "Foto Prestasi" },
    { id: 8, imageUrl: "https://picsum.photos/400/300?random=8", alt: "Foto Lomba" },
    { id: 9, imageUrl: "https://picsum.photos/400/300?random=9", alt: "Foto Studi Tur" },
    { id: 10, imageUrl: "https://picsum.photos/400/300?random=10", alt: "Foto Ruang Kelas" },
]);

// --- LOGIKA LIGHTBOX (Tetap sama) ---
const selectedImage = ref(null)

const openImage = (imageUrl) => {
    selectedImage.value = imageUrl
}
const closeImage = () => {
    selectedImage.value = null
}
</script>

<style scoped>
.page-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    padding: 3rem 1rem;
    min-height: 80vh;
    /* PERUBAHAN: Beri ruang untuk pagination dots */
    padding-bottom: 5rem;
}

.page-title,
.page-subtitle {
    text-align: center;
}

.page-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 0.5rem;
}

.page-subtitle {
    font-size: 1.1rem;
    color: #555;
    max-width: 600px;
    margin: 0 auto 2.5rem auto;
}

/* --- PERUBAHAN: Hapus .galeri-grid --- */

/* Style untuk card, sekarang di dalam slide */
.foto-card {
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease;
    aspect-ratio: 4 / 3;
    width: 100%;
    /* Pastikan card mengisi slide */
}

.foto-card.clickable {
    cursor: pointer;
}

.foto-card.clickable:hover {
    transform: scale(1.05);
}

.foto-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

/* --- Video Section (Tetap sama) --- */
.video-section {
    margin-top: 3rem;
    text-align: center;
}

.video-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 1.5rem;
}

.video-wrapper {
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
    max-width: 800px;
    margin: 0 auto;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.video-wrapper iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

/* --- STYLE LIGHTBOX (Tetap sama) --- */
.lightbox-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 2rem;
    box-sizing: border-box;
}

.lightbox-content {
    position: relative;
    max-width: 90vw;
    max-height: 90vh;
}

.lightbox-content img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    max-width: 100%;
    max-height: 90vh;
}

.lightbox-close {
    position: absolute;
    top: 1rem;
    right: 2rem;
    font-size: 3rem;
    color: #ffffff;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 1001;
}

/* --- PERUBAHAN: Style Swiper Controls --- */
:deep(.swiper-button-next),
:deep(.swiper-button-prev) {
    color: #007bff;
    /* Ganti warna panah */
}

:deep(.swiper-pagination-bullet-active) {
    background-color: #007bff;
    /* Ganti warna titik aktif */
}
</style>