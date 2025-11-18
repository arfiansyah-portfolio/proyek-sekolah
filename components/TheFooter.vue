<template>
  <footer class="footer-container">
    <div class="footer-content">
      
      <div class="footer-column column-identitas">
        <img src="../assets/images/logo-sekolah.svg" alt="Logo Sekolah" class="footer-logo" />
        <h4 class="footer-school-name">Nama Sekolah</h4>
        <p>
          Jl. Pendidikan No. 123,<br />
          Kelurahan Cendekia, Kecamatan Ilmu,<br />
          Kota Pelajar 12345
        </p>
        <p>
          <strong>Telepon:</strong> (021) 123-4567<br />
          <strong>Email:</strong> info@namasekolah.sch.id
        </p>
        </div>

      <div class="footer-column column-links">
        <h4 class="footer-column-title">Tautan Cepat</h4>
        <ul>
          <li><NuxtLink to="/">Beranda</NuxtLink></li>
          <li><NuxtLink to="/#profil">Profil Sekolah</NuxtLink></li>
          <li><NuxtLink to="/#informasi">Informasi</NuxtLink></li>
          <li><NuxtLink to="/#galeri">Galeri</NuxtLink></li>
          <li><NuxtLink to="/ppdb">PPDB</NuxtLink></li>
          </ul>
      </div>

      <div class="footer-column column-social">
        <h4 class="footer-column-title">Ikuti Kami</h4>
        <div class="social-icons">
          <a href="#" target="_blank" aria-label="Facebook">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" width="24" height="24"><path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"/></svg>
          </a>
          <a href="#" target="_blank" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" width="24" height="24"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>
          </a>
          <a href="#" target="_blank" aria-label="YouTube">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" width="24" height="24"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg>
          </a>
        </div>
      </div>

    </div>

    <div class="footer-bottom">
      &copy; {{ currentYear }} Nama Sekolah. Hak Cipta Dilindungi.
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

// Mendapatkan tahun saat ini secara dinamis
const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
/* Container Utama Footer */
.footer-container {
  background-color: #2c3e50; /* Warna biru gelap */
  color: #bdc3c7; /* Warna teks abu-abu terang */
  padding-top: 3rem; /* Padding atas */
  padding-bottom: 1rem; /* Padding bawah */
}

/* Konten (Grid Kolom) */
.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: grid;
  /* 3 kolom di desktop, lebar disesuaikan */
  grid-template-columns: 2fr 1fr 1fr; 
  gap: 2rem;
  margin-bottom: 2rem;
}

/* Kolom Footer (Umum) */
.footer-column {
  font-size: 0.95rem;
  line-height: 1.6;
}

/* Kolom 1: Identitas */
.column-identitas .footer-logo {
  height: 50px;
  margin-bottom: 1rem;
}
.column-identitas .footer-school-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: #ffffff; /* Nama sekolah lebih terang */
  margin: 0 0 0.5rem 0;
}
.column-identitas p {
  margin: 0 0 1rem 0;
}
.column-identitas strong {
  color: #ecf0f1; /* Label kontak lebih terang */
}

/* Kolom 2 & 3: Judul */
.footer-column-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 1rem 0;
  border-bottom: 1px solid #7f8c8d; /* Garis bawah tipis */
  padding-bottom: 0.5rem;
}

/* Kolom 2: Tautan Cepat */
.column-links ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.column-links li {
  margin-bottom: 0.5rem;
}
.column-links a {
  text-decoration: none;
  color: #bdc3c7;
  transition: color 0.3s;
}
.column-links a:hover {
  color: #ffffff;
}

/* Kolom 3: Media Sosial */
.social-icons {
  display: flex;
  gap: 1rem;
}
.social-icons a {
  color: #bdc3c7;
  transition: color 0.3s;
}
.social-icons a:hover {
  color: #ffffff;
}

/* Baris Bawah: Copyright */
.footer-bottom {
  text-align: center;
  font-size: 0.85rem;
  color: #7f8c8d;
  border-top: 1px solid #34495e; /* Garis pemisah */
  padding-top: 1rem;
  margin-top: 2rem;
}

/* Responsif */
@media (max-width: 992px) {
  .footer-content {
    /* 2 kolom di tablet */
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .footer-content {
    /* 1 kolom di HP */
    grid-template-columns: 1fr;
    text-align: center; /* Pusatkan teks di HP */
  }
  .column-identitas .footer-logo {
    margin-left: auto;
    margin-right: auto;
  }
  .social-icons {
    justify-content: center; /* Pusatkan ikon medsos di HP */
  }
}
</style>