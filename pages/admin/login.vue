<template>
    <div class="login-container">
        <div class="login-box">
            <h2>Admin Login</h2>
            <form @submit.prevent="handleLogin">
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" v-model="email" required />
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" v-model="password" required />
                </div>
                <button type="submit" class="btn-login" :disabled="loading">
                    {{ loading ? 'Loading...' : 'Login' }}
                </button>
                <p v-if="errorMsg" class="error-message">{{ errorMsg }}</p>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

// Pastikan modul Supabase sudah diinstal & dikonfigurasi di nuxt.config.ts
const supabase = useSupabaseClient()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

// Define layout khusus untuk halaman login (tanpa navbar/footer publik)
definePageMeta({
    layout: 'auth', // Kita akan buat layout ini nanti
})

const handleLogin = async () => {
    loading.value = true
    errorMsg.value = ''
    try {
        const { error } = await supabase.auth.signInWithPassword({
            email: email.value,
            password: password.value,
        })
        if (error) throw error
        // Jika sukses, redirect ke dashboard admin
        router.push('/admin/dashboard')
    } catch (error) {
        errorMsg.value = 'Login gagal: ' + error.message
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background-color: #f4f7f6;
}

.login-box {
    background-color: #ffffff;
    padding: 2.5rem;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
    text-align: center;
}

h2 {
    margin-top: 0;
    margin-bottom: 1.5rem;
    color: #333;
}

.form-group {
    margin-bottom: 1.5rem;
    text-align: left;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #555;
}

.form-group input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 1rem;
    box-sizing: border-box;
}

.btn-login {
    width: 100%;
    padding: 0.85rem;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s;
}

.btn-login:hover:not(:disabled) {
    background-color: #0056b3;
}

.btn-login:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
}

.error-message {
    color: #dc3545;
    margin-top: 1rem;
}
</style>