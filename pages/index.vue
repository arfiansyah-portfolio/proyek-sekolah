<template>
    <div>
        <HeroSection />

        <section id="profil" class="section-wrapper">
            <LazyProfileSection />
        </section>

        <section id="informasi" class="section-wrapper alt-bg">
            <LazyInformasiSection />
        </section>

        <section id="galeri" class="section-wrapper">
            <LazyGaleriSection />
        </section>

    </div>
</template>

<script setup>
// Kosong, karena semua logika ada di dalam komponen
</script>

<style scoped>
.section-wrapper {
    margin-top: 2rem;
    scroll-margin-top: 80px;
}

/* Memberi warna latar berbeda agar tidak monoton */
.alt-bg {
    background-color: #f9f9f9;
}

/* Placeholder style (HAPUS NANTI) */
.placeholder-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 4rem 1rem;
    text-align: center;
    min-height: 300px;
}

.placeholder-content h1 {
    font-size: 2.5rem;
    color: #333;
}

.placeholder-content p {
    font-size: 1.2rem;
    color: #777;
}


h1 {
    color: #333;
}
</style>