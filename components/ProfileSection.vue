<template>
    <div class="page-wrapper">
        <h1 class="page-title">Profil Sekolah</h1>

        <div class="tab-navigation">
            <button v-for="tab in tabs" :key="tab.id" :class="{ active: activeTab === tab.id }"
                @click="activeTab = tab.id">
                {{ tab.name }}
            </button>
        </div>

        <div class="tab-content">
            <KeepAlive>
                <component :is="activeComponent" />
            </KeepAlive>
        </div>
    </div>
</template>

<script setup>
// Hapus defineAsyncComponent dan watch
import { ref, shallowRef } from 'vue'

// --- 1. IMPORT SEMUA KOMPONEN LANGSUNG (EAGER LOADING) ---
import VisiMisi from '~/components/profil/VisiMisi.vue'
import StrukturOrganisasi from '~/components/profil/StrukturOrganisasi.vue'
import Tupoksi from '~/components/profil/Tupoksi.vue'
import DataPegawai from '~/components/profil/DataPegawai.vue'

// --- 2. Logika Tab ---
const activeTab = ref('visiMisi') // Tab default

// --- 3. Buat 'map' komponen yang sudah diimpor ---
// (Kita tidak perlu 'loadedComponents' atau 'watch' lagi)
const componentsMap = {
    visiMisi: VisiMisi,
    struktur: StrukturOrganisasi,
    tupoksi: Tupoksi,
    pegawai: DataPegawai,
}

const tabs = [
    { id: 'visiMisi', name: 'Visi & Misi' },
    { id: 'struktur', name: 'Struktur Organisasi' },
    { id: 'tupoksi', name: 'Tupoksi' },
    { id: 'pegawai', name: 'Data Pegawai' },
]

// --- 4. Gunakan computed untuk mengganti komponen ---
// Ini jauh lebih efisien daripada 'watch' jika komponen sudah dimuat
const activeComponent = computed(() => {
    return componentsMap[activeTab.value]
})
</script>

<style scoped>
/* Ini adalah style untuk bagian Profile */
.page-wrapper {
    /* Kita beri padding vertikal agar ada jarak saat di-scroll */
    padding: 3rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
    min-height: 100vh;
}

.page-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #333;
    text-align: center;
    /* Pusatkan judul */
    margin-bottom: 2.5rem;
}

/* --- Style untuk Tombol Tab --- */
.tab-navigation {
    display: flex;
    justify-content: center;
    /* Pusatkan tombol tab */
    border-bottom: 2px solid #e0e0e0;
    margin-bottom: 2rem;
}

.tab-navigation button {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    font-weight: 600;
    border: none;
    background-color: transparent;
    cursor: pointer;
    color: #555;
    border-bottom: 3px solid transparent;
    margin-bottom: -2px;
    transition: all 0.3s ease;
}

.tab-navigation button:hover {
    background-color: #f9f9f9;
    color: #000;
}

.tab-navigation button.active {
    color: #007bff;
    border-bottom-color: #007bff;
}
</style>