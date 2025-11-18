<template>
    <div class="page-wrapper">
        <div class="berita-detail-container" v-if="!pending && berita">

            <h1 class="berita-title">{{ berita.title }}</h1>

            <div class="berita-meta">
                <span>{{ berita.tanggal }}</span> | <span>{{ berita.category }}</span>
            </div>

            <img v-if="berita.imageUrl" :src="berita.imageUrl" alt="Gambar Berita" class="berita-image">

            <div class="berita-content" v-html="berita.content"></div>

            <div class="kembali-wrapper">
                <NuxtLink to="/#informasi" class="btn-kembali">
                    ← Kembali ke Informasi
                </NuxtLink>
            </div>

        </div>
        <div v-else-if="pending" class="loading">
            Memuat berita...
        </div>
        <div v-else class="loading">
            Berita tidak ditemukan.
        </div>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
// We don't need the separate 'slug' const for useFetch anymore

// Access route.params.slug DIRECTLY in the URL string
const { data: berita, pending, error } = await useFetch(`/api/berita/${route.params.slug}`, {
    key: `berita-${route.params.slug}`
});

// Handle errors (same as before)
if (error.value) {
    console.error("Error fetching berita:", error.value);
    throw createError({
        statusCode: error.value.statusCode || 404,
        statusMessage: error.value.statusMessage || 'Berita tidak ditemukan',
        fatal: true
    });
}
</script>
<style scoped>
.page-wrapper {
    padding: 2rem 1rem;
}

.berita-detail-container {
    max-width: 800px;
    /* Batasi lebar konten agar mudah dibaca */
    margin: 0 auto;
    background-color: #ffffff;
    padding: 2rem 3rem;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.berita-title {
    font-size: 2.2rem;
    font-weight: 700;
    color: #333;
    margin-top: 0;
    margin-bottom: 0.5rem;
    line-height: 1.3;
}

.berita-meta {
    font-size: 0.9rem;
    color: #777;
    margin-bottom: 1.5rem;
}

.berita-meta span {
    margin-right: 0.5rem;
}

.berita-image {
    width: 100%;
    max-height: 400px;
    /* Batasi tinggi gambar */
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 2rem;
}

.berita-content {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #333;
}

.berita-content h2 {
    font-size: 1.6rem;
    font-weight: 600;
    margin-top: 2rem;
    margin-bottom: 1rem;
}

.berita-content p {
    margin-bottom: 1.5rem;
}

.berita-content ul {
    margin-bottom: 1.5rem;
    padding-left: 1.5rem;
}

.berita-content li {
    margin-bottom: 0.5rem;
}

.kembali-wrapper {
    margin-top: 2.5rem;
    border-top: 1px solid #eee;
    padding-top: 1.5rem;
}

.btn-kembali {
    text-decoration: none;
    color: #007bff;
    font-weight: 500;
}

.btn-kembali:hover {
    text-decoration: underline;
}

.loading {
    text-align: center;
    font-size: 1.2rem;
    color: #777;
    padding: 4rem 0;
}

@media (max-width: 768px) {
    .berita-detail-container {
        padding: 1.5rem;
    }

    .berita-title {
        font-size: 1.8rem;
    }

    .berita-content {
        font-size: 1rem;
    }
}
</style>