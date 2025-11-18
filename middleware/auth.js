// middleware/auth.js
export default defineNuxtRouteMiddleware((to, from) => {
    const user = useSupabaseUser()

    // Jika user belum login DAN mencoba akses route admin (selain login)
    if (!user.value && to.path !== '/admin/login') {
        // Redirect ke halaman login
        return navigateTo('/admin/login')
    }

    // Jika user SUDAH login DAN mencoba akses halaman login lagi
    else if (user.value && to.path === '/admin/login') {
        // Redirect ke dashboard
        return navigateTo('/admin/dashboard')
    }

    // Jika tidak ada masalah, lanjutkan navigasi
})