<template>
    <div class="admin-layout">
        <aside class="admin-sidebar">
            <div class="sidebar-header">
                <NuxtLink to="/admin/dashboard">
                    <img src="../assets/images/logo-sekolah.svg" alt="Logo" class="sidebar-logo" />
                    <span>Admin Panel</span>
                </NuxtLink>
            </div>
            <nav class="sidebar-nav">
                <ul>
                    <li>
                        <NuxtLink to="/admin/dashboard">Dashboard</NuxtLink>
                    </li>
                    <li>
                        <NuxtLink to="/admin/berita">Kelola Berita</NuxtLink>
                    </li>
                </ul>
            </nav>
            <div class="sidebar-footer">
                <button @click="handleLogout" class="logout-button">Logout</button>
            </div>
        </aside>

        <main class="admin-content">
            <slot />
        </main>
    </div>
</template>

<script setup>
// Logout logic using Supabase
const supabase = useSupabaseClient()
const router = useRouter()

const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
        console.error('Error logging out:', error)
        alert('Gagal logout: ' + error.message)
    } else {
        // Redirect ke halaman login setelah logout
        router.push('/admin/login')
    }
}
</script>

<style scoped>
.admin-layout {
    display: flex;
    min-height: 100vh;
}

/* Sidebar Styling */
.admin-sidebar {
    width: 250px;
    /* Lebar sidebar */
    background-color: #2c3e50;
    /* Biru gelap */
    color: #ecf0f1;
    /* Teks putih keabuan */
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    /* Mencegah sidebar menyusut */
}

.sidebar-header {
    padding: 1.5rem 1rem;
    border-bottom: 1px solid #34495e;
}

.sidebar-header a {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 600;
}

.sidebar-logo {
    height: 30px;
    margin-right: 0.75rem;
    filter: brightness(0) invert(1);
    /* Buat logo jadi putih */
}

.sidebar-nav {
    flex-grow: 1;
    /* Navigasi mengisi sisa ruang */
    padding-top: 1rem;
}

.sidebar-nav ul {
    list-style: none;
    padding: 0;
    margin: 0;
}

.sidebar-nav li a {
    display: block;
    padding: 0.8rem 1.5rem;
    color: #bdc3c7;
    /* Warna link abu */
    text-decoration: none;
    transition: background-color 0.2s, color 0.2s;
    border-left: 3px solid transparent;
    /* Indikator aktif */
}

.sidebar-nav li a:hover {
    background-color: #34495e;
    color: #ffffff;
}

/* Style untuk link aktif */
.sidebar-nav li a.router-link-exact-active {
    background-color: #34495e;
    color: #ffffff;
    font-weight: 500;
    border-left-color: #3498db;
    /* Biru terang */
}

.sidebar-footer {
    padding: 1rem;
    border-top: 1px solid #34495e;
}

.logout-button {
    width: 100%;
    padding: 0.75rem;
    background-color: #e74c3c;
    /* Merah */
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 500;
    transition: background-color 0.3s;
}

.logout-button:hover {
    background-color: #c0392b;
    /* Merah gelap */
}

/* Konten Utama Styling */
.admin-content {
    flex-grow: 1;
    /* Konten mengisi sisa lebar */
    background-color: #f4f7f6;
    /* Abu muda */
    padding: 2rem;
    overflow-y: auto;
    /* Scroll jika konten panjang */
}
</style>