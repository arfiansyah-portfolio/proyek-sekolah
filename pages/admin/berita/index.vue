<template>
    <div>
        <h1 class="page-title">Kelola Berita & Pengumuman</h1>

        <div class="table-actions">
            <input type="text" placeholder="Cari berita..." class="search-input" v-model="searchTerm"
                @input="handleSearch" />
            <NuxtLink to="/admin/berita/tambah" class="btn-add">
                + Tambah Berita Baru
            </NuxtLink>
        </div>

        <div v-if="pending" class="loading-state">Memuat data...</div>
        <div v-else-if="error" class="error-state">
            Gagal memuat data: {{ error.message }}
        </div>

        <div v-else class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Judul</th>
                        <th>Kategori</th>
                        <th>Tanggal Terbit</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="berita in filteredBerita" :key="berita.id">
                        <td>{{ berita.title }}</td>
                        <td>{{ berita.category || '-' }}</td>
                        <td>{{ formatDate(berita.tanggalTerbit) }}</td>
                        <td>
                            <span class="status-badge" :class="berita.isPublished ? 'published' : 'unpublished'">
                                {{berita.isPublished ? 'Published' : 'Draft' }}
                            </span>
                        </td>
                        <td class="action-buttons">
                            <NuxtLink :to="`/berita/${berita.slug}`" target="_blank" class="btn btn-view" title="Lihat">
                                👁️</NuxtLink>
                            <NuxtLink :to="`/admin/berita/edit/${berita.id}`" class="btn btn-edit" title="Edit">✏️
                            </NuxtLink>
                            <button @click="togglePublish(berita)" class="btn btn-publish"
                                :title="berita.isPublished ? 'Unpublish' : 'Publish'">
                                {{ berita.isPublished ? '⬇️' : '⬆️' }}
                            </button>
                            <button @click="deleteBerita(berita.id)" class="btn btn-delete" title="Hapus">🗑️</button>
                        </td>
                    </tr>
                    <tr v-if="!pending && filteredBerita.length === 0">
                        <td colspan="5" class="no-data">
                            {{ searchTerm ? 'Tidak ada berita cocok dengan pencarian.' : 'Belum ada berita.' }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="pagination">
            <span>Halaman 1 dari 1</span> <button disabled>&lt; Sebelumnya</button>
            <button disabled>Berikutnya &gt;</button>
        </div>

    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Terapkan layout admin dan middleware auth
definePageMeta({
    layout: 'admin',
    middleware: 'auth'
});

// --- 1. FETCH DATA FROM API ---
// data: beritaList -> Memberi nama alias 'beritaList' pada 'data' yang di-return useFetch
// pending -> Status loading (true/false)
// error -> Objek error jika fetch gagal
// refresh -> Fungsi untuk memuat ulang data
const { data: beritaList, pending, error, refresh } = await useFetch('/api/posts');

// console.table(beritaList.value); // Debug: Tampilkan data yang di-fetch

// Tampilkan error di console jika fetch gagal
if (error.value) {
    console.error("Error fetching posts on page:", error.value);
    // Anda bisa menampilkan pesan error yang lebih user-friendly di template
}

// --- Search Logic ---
const searchTerm = ref('');
// Computed property untuk memfilter data berdasarkan searchTerm
const filteredBerita = computed(() => {
    // Jika data sedang loading, error, atau kosong, return array kosong
    if (pending.value || error.value || !beritaList.value) {
        return [];
    }
    // Jika tidak ada keyword pencarian, tampilkan semua data
    if (!searchTerm.value) {
        return beritaList.value;
    }
    // Jika ada keyword, filter data
    const lowerSearch = searchTerm.value.toLowerCase();
    return beritaList.value.filter(berita =>
        (berita.title && berita.title.toLowerCase().includes(lowerSearch)) || // Cek null/undefined
        (berita.category && berita.category.toLowerCase().includes(lowerSearch)) // Cek null/undefined
    );
});

// --- Action Handlers ---
const handleSearch = () => {
    // Tidak perlu logic tambahan karena filtering dihandle oleh computed property
    console.log('Mencari:', searchTerm.value);
};

// Fungsi (dummy) untuk toggle status publish
const togglePublish = async (beritaItem) => {
    const newStatus = !beritaItem.isPublished;
    console.log(`Attempting to set ${beritaItem.title} to ${newStatus ? 'Published' : 'Draft'} via API`);

    try {
        // 1. Call the API endpoint PATCH
        await $fetch(`/api/posts/${beritaItem.id}`, {
            method: 'PATCH',
            body: { is_published: newStatus }
        });

        alert('Status update sent to server!');

        // 2. ONLY call refresh() to get the latest data
        await refresh();
        console.log('Data refreshed from server.');

    } catch (err) {
        console.error("Error updating status via API:", err);
        alert(`Gagal mengubah status: ${err.data?.statusMessage || err.message}`);
        // No rollback needed as we didn't change local data first
    }
};

// Fungsi (dummy) untuk menghapus berita
const deleteBerita = async (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus berita ini?')) {
        console.log('Attempting to delete post with ID:', id);
        try {
            // Call the DELETE API endpoint
            await $fetch(`/api/posts/${id}`, { method: 'DELETE' });

            alert('Berita berhasil dihapus!');
            // Refresh the data list after successful deletion
            await refresh();
        } catch (err) {
            console.error("Error deleting post via API:", err);
            alert(`Gagal menghapus berita: ${err.data?.statusMessage || err.message}`);
        }
    }
};
// --- Helper untuk format tanggal ---
const formatDate = (dateString) => {
    // Tambah pengecekan jika dateString null atau undefined
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    try {
        return new Date(dateString).toLocaleDateString('id-ID', options);
    } catch (e) {
        console.error("Invalid date format:", dateString);
        return '-'; // Return strip jika format tidak valid
    }
};
</script>

<style scoped>
.page-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 1.5rem;
}

/* State Loading & Error */
.loading-state,
.error-state {
    text-align: center;
    padding: 2rem;
    font-style: italic;
    color: #777;
}

.error-state {
    color: #dc3545;
    font-weight: 500;
}


/* Aksi di atas tabel */
.table-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.search-input {
    padding: 0.6rem 1rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 0.9rem;
    width: 300px;
}

.btn-add {
    background-color: #28a745;
    color: white;
    padding: 0.7rem 1.2rem;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 500;
    transition: background-color 0.3s;
}

.btn-add:hover {
    background-color: #218838;
}

/* Tabel */
.table-container {
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    overflow-x: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th,
td {
    padding: 0.9rem 1rem;
    text-align: left;
    border-bottom: 1px solid #eee;
    vertical-align: middle;
    /* Jaga agar konten sel vertikal di tengah */
}

th {
    background-color: #f8f9fa;
    font-weight: 600;
    font-size: 0.85rem;
    /* Sedikit lebih kecil */
    color: #555;
    text-transform: uppercase;
    white-space: nowrap;
}

td {
    font-size: 0.95rem;
    color: #333;
}

td.action-buttons {
    white-space: nowrap;
}

/* Badge Status */
.status-badge {
    padding: 0.3rem 0.6rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    white-space: nowrap;
}

.status-badge.published {
    background-color: #e7f5ec;
    color: #28a745;
}

.status-badge.unpublished {
    background-color: #fffbeb;
    color: #ffc107;
}

/* Tombol Aksi */
.action-buttons .btn {
    background: none;
    border: none;
    padding: 0.4rem;
    margin-right: 0.5rem;
    cursor: pointer;
    font-size: 1rem;
    opacity: 0.8;
    transition: opacity 0.2s;
    vertical-align: middle;
    /* Jaga agar ikon sejajar */
}

/* Hapus margin kanan di tombol terakhir */
.action-buttons .btn:last-child {
    margin-right: 0;
}

.action-buttons .btn:hover {
    opacity: 1;
}

.btn-view {
    color: #007bff;
    text-decoration: none;
}

.btn-edit {
    color: #ffc107;
    text-decoration: none;
}

.btn-publish {
    color: #17a2b8;
}

.btn-delete {
    color: #dc3545;
}

/* Pesan jika data kosong */
.no-data {
    text-align: center;
    padding: 2rem;
    color: #777;
    font-style: italic;
}

/* Pagination */
.pagination {
    margin-top: 1.5rem;
    text-align: right;
}

.pagination span {
    margin-right: 1rem;
    font-size: 0.9rem;
    color: #555;
}

.pagination button {
    padding: 0.5rem 1rem;
    margin-left: 0.5rem;
    border: 1px solid #ccc;
    background-color: #fff;
    border-radius: 4px;
    cursor: pointer;
}

.pagination button:disabled {
    color: #aaa;
    cursor: not-allowed;
    background-color: #f8f9fa;
}

/* Responsif */
@media (max-width: 768px) {
    .table-actions {
        flex-direction: column;
        gap: 0.75rem;
        /* Tambah gap */
        align-items: stretch;
    }

    .search-input {
        width: 100%;
        box-sizing: border-box;
        /* Pastikan padding tidak menambah lebar */
    }

    th,
    td {
        padding: 0.7rem 0.8rem;
        font-size: 0.9rem;
        /* Perkecil font di mobile */
    }

    th {
        font-size: 0.8rem;
    }
}
</style>