<template>
    <nav class="navbar-container">
        <div class="navbar-logo">
            <NuxtLink to="/">
                <img src="../assets/images/logo-sekolah.svg" alt="Logo Sekolah" />
                <span>Nama Sekolah</span>
            </NuxtLink>
        </div>

        <button class="navbar-toggle" @click="toggleMenu" aria-label="Toggle navigation">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <ul class="navbar-links" :class="{ 'is-open': isMenuOpen }">
            <li @click="closeMenu">
                <NuxtLink to="/">Beranda</NuxtLink>
            </li>
            <li @click="closeMenu">
                <NuxtLink to="/#profil">Profile</NuxtLink>
            </li>
            <li @click="closeMenu">
                <NuxtLink to="/#informasi">Informasi</NuxtLink>
            </li>
            <li @click="closeMenu">
                <NuxtLink to="/#galeri">Galeri</NuxtLink>
            </li>
            <li @click="closeMenu">
                <NuxtLink to="/ppdb" class="navbar-cta">Daftar PPDB</NuxtLink>
            </li>
        </ul>
    </nav>
</template>

<script setup>
import { ref } from 'vue'

// State untuk mengontrol menu mobile (buka/tutup)
const isMenuOpen = ref(false)

// Fungsi untuk toggle (buka/tutup) menu
const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
}

// Fungsi untuk menutup menu (dipakai saat link di-klik di mobile)
const closeMenu = () => {
    isMenuOpen.value = false
}
</script>

<style scoped>
/* 'scoped' berarti CSS ini HANYA berlaku untuk komponen ini */
.navbar-container {
    width: 100%;
    padding: 1rem 2rem;
    background-color: #ffffff;
    border-bottom: 1px solid #eaeaea;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    position: relative;
    box-sizing: border-box;

    position: sticky;
    /* 1. Ubah dari 'relative' */
    top: 0;
    /* 2. Tentukan untuk menempel di paling atas */
    z-index: 100;
    /* 3. Pastikan di atas semua konten lain */
}

/* --- PERUBAHAN DI SINI --- */

.navbar-logo {
    /* Logo hanya jadi container, tidak perlu flex */
    position: relative;
    z-index: 11;
}

/* Style tag <a> (NuxtLink) di dalam .navbar-logo */
.navbar-logo a {
    display: flex;
    align-items: center;
    font-size: 1.25rem;
    font-weight: 600;
    color: #333;
    /* Set warna teks */
    text-decoration: none;
    /* Hilangkan garis bawah link */
}

/* Style gambar di dalam link logo */
.navbar-logo img {
    height: 40px;
    margin-right: 0.75rem;
    /* Tambahkan margin kanan lagi */
}

/* --- AKHIR PERUBAHAN --- */


.navbar-links {
    list-style: none;
    display: flex;
    margin: 0;
    padding: 0;
    gap: 1.5rem;
    align-items: center;
}

.navbar-links a {
    text-decoration: none;
    color: #333;
    font-weight: 500;
    transition: color 0.3s;
    padding: 0.5rem 0;
}

.navbar-links a:hover {
    color: #007bff;
}

.navbar-cta {
    background-color: #007bff;
    color: #ffffff !important;
    padding: 0.5rem 1rem !important;
    border-radius: 6px;
    transition: background-color 0.3s;
}

.navbar-cta:hover {
    background-color: #0056b3;
    color: #ffffff !important;
}

/* --- Tombol Hamburger --- */
.navbar-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    z-index: 11;
}

.navbar-toggle span {
    display: block;
    width: 25px;
    height: 3px;
    background-color: #333;
    margin: 5px 0;
    transition: all 0.3s;
}

/* --- Media Query untuk Responsif --- */
@media (max-width: 768px) {
    .navbar-container {
        padding: 0.75rem 1rem;
    }

    .navbar-links {
        display: none;
        flex-direction: column;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        background-color: #ffffff;
        padding-top: 6rem;
        z-index: 10;
        align-items: center;
        gap: 1rem;
        box-sizing: border-box;
    }

    .navbar-links.is-open {
        display: flex;
    }

    .navbar-toggle {
        display: block;
    }

    .navbar-cta {
        padding: 0.75rem 1.5rem;
    }
}
</style>