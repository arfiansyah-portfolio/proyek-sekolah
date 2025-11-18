<template>
    <div>
        <h1 class="dashboard-title">Selamat Datang, Admin!</h1>
        <p class="dashboard-subtitle">
            Ini adalah ringkasan singkat dari website Anda.
        </p>

        <div class="dashboard-grid">
            <div class="widget-card">
                <h2>Berita & Pengumuman</h2>
                <p class="widget-value">3</p>
                <NuxtLink to="/admin/berita" class="widget-link">
                    Kelola Berita →
                </NuxtLink>
            </div>

            <div class="widget-card">
                <h2>Pendaftar PPDB</h2>
                <p class="widget-value">0</p>
                <NuxtLink to="/admin/ppdb" class="widget-link">
                    Lihat Pendaftar →
                </NuxtLink>
            </div>

            <div class="widget-card placeholder">
                <h2>Placeholder</h2>
                <p class="widget-value">-</p>
                <span class="widget-link">Coming Soon</span>
            </div>
        </div>

        <div class="shortcut-section">
            <h2>Aksi Cepat</h2>
            <NuxtLink to="/admin/berita/tambah" class="btn-shortcut">
                + Tambah Berita Baru
            </NuxtLink>
        </div>

    </div>
</template>

<script setup>
// Memberi tahu Nuxt untuk menggunakan layout 'admin'
definePageMeta({
    layout: 'admin',
    middleware: 'auth' // Kita akan buat middleware ini
});
</script>

<style scoped>
.dashboard-title {
    font-size: 2rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 0.5rem;
}

.dashboard-subtitle {
    font-size: 1.1rem;
    color: #555;
    margin-top: 0;
    margin-bottom: 2rem;
}

/* Grid Widget */
.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    /* Responsif */
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.widget-card {
    background-color: #ffffff;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.widget-card h2 {
    font-size: 1.1rem;
    font-weight: 600;
    color: #555;
    margin: 0 0 0.5rem 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.widget-value {
    font-size: 2.5rem;
    font-weight: 700;
    color: #007bff;
    margin: 0 0 1rem 0;
}

.widget-link {
    text-decoration: none;
    color: #007bff;
    font-weight: 500;
    font-size: 0.9rem;
}

.widget-card.placeholder .widget-link {
    color: #aaa;
    cursor: default;
}

/* Shortcut Section */
.shortcut-section {
    background-color: #ffffff;
    padding: 1.5rem;
    border-radius: 8px;
    margin-top: 2rem;
}

.shortcut-section h2 {
    font-size: 1.3rem;
    font-weight: 600;
    color: #333;
    margin: 0 0 1rem 0;
}

.btn-shortcut {
    display: inline-block;
    background-color: #28a745;
    /* Hijau */
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 500;
    transition: background-color 0.3s;
}

.btn-shortcut:hover {
    background-color: #218838;
    /* Hijau gelap */
}
</style>