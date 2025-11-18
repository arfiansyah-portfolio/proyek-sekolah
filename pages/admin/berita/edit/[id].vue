<template>
    <div>
        <h1 class="page-title">Edit Berita / Pengumuman</h1>

        <div v-if="pending" class="loading-state">Memuat data berita...</div>
        <div v-else-if="error || !postData" class="error-state">
            Gagal memuat data berita. Silakan coba lagi. (Error: {{ error?.message }})
        </div>

        <form v-else @submit.prevent="handleSubmit" class="form-container">

            <div class="form-group">
                <label for="title">Judul Berita</label>
                <input type="text" id="title" v-model="formData.title" required />
                <small>URL Slug: /berita/{{ slugPreview }}</small>
            </div>

            <div class="form-group">
                <label for="category">Kategori</label>
                <select id="category" v-model="formData.category">
                    <option value="">-- Pilih Kategori --</option>
                    <option value="PENGUMUMAN">Pengumuman</option>
                    <option value="BERITA">Berita</option>
                    <option value="PRESTASI">Prestasi</option>
                    <option value="KEGIATAN">Kegiatan</option>
                </select>
            </div>

            <div class="form-group">
                <label for="content">Isi Berita</label>
                <QuillEditor id="content" theme="snow" contentType="html" :toolbar="editorOptions.modules.toolbar"
                    v-model:content="formData.content" style="min-height: 250px;" />
            </div>

            <div class="form-group">
                <label for="image">Gambar Unggulan (Opsional)</label>
                <div v-if="currentImageUrl" class="image-preview">
                    <img :src="currentImageUrl" alt="Current Image">
                    <span>Gambar saat ini. Pilih file baru untuk mengganti.</span>
                </div>
                <input type="file" id="image" @change="handleFileChange" accept="image/*" />
                <p v-if="formData.imageFile">File baru dipilih: {{ formData.imageFile.name }}</p>
                <p v-if="isCompressing" class="compressing-msg">Mengompres gambar...</p>
            </div>

            <div class="form-group-checkbox">
                <input type="checkbox" id="isPublished" v-model="formData.isPublished" />
                <label for="isPublished">Publikasikan?</label>
            </div>

            <div class="form-actions">
                <NuxtLink to="/admin/berita" class="btn btn-cancel">Batal</NuxtLink>
                <button type="submit" class="btn btn-submit" :disabled="isLoading || isCompressing">
                    {{ isLoading ? 'Menyimpan...' : (isCompressing ? 'Mengompres...' : 'Update Berita') }}
                </button>
            </div>
            <p v-if="errorMsg" class="error-message">{{ errorMsg }}</p>

        </form>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { QuillEditor } from '@vueup/vue-quill'   // Import QuillEditor
import '@vueup/vue-quill/dist/vue-quill.snow.css'; // Import Quill CSS
import imageCompression from 'browser-image-compression'; // Import compression library


definePageMeta({
    layout: 'admin',
    middleware: 'auth'
});

const route = useRoute();
const router = useRouter();
const postId = route.params.id;
const supabase = useSupabaseClient(); // Get Supabase client

const postData = ref(null);
const pending = ref(true);
const error = ref(null);
const isLoading = ref(false); // Form submission loading
const isCompressing = ref(false); // Compression loading
const errorMsg = ref('');
const currentImageUrl = ref('');

const formData = ref({
    title: '',
    category: '',
    content: '', // Quill will populate this
    imageFile: null,
    isPublished: false,
});

// Quill Editor options (same as add form)
const editorOptions = {
    theme: 'snow',
    modules: {
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'link'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['clean']
        ]
    }
};

// Fetch existing post data
onMounted(async () => {
    pending.value = true; // Set loading true
    error.value = null; // Reset error
    try {
        const fetchedPost = await $fetch(`/api/posts/${postId}`);
        if (!fetchedPost) throw new Error('Post not found');

        postData.value = fetchedPost;
        formData.value.title = fetchedPost.title || '';
        formData.value.category = fetchedPost.category || '';
        formData.value.content = fetchedPost.content || ''; // Load HTML content into Quill
        formData.value.isPublished = fetchedPost.isPublished || false;
        currentImageUrl.value = fetchedPost.imageUrl || ''; // Use mapped imageUrl

    } catch (err) {
        console.error("Error fetching post data:", err);
        error.value = err;
        errorMsg.value = `Gagal memuat data: ${err.message || 'Error'}`;
    } finally {
        pending.value = false;
    }
});

const slugPreview = computed(() => {
    return formData.value.title
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
});

const handleFileChange = (event) => {
    const file = event.target.files[0];
    formData.value.imageFile = file || null;
    console.log("New file selected:", formData.value.imageFile);
};

// Handle form submission (Update)
const handleSubmit = async () => {
    isLoading.value = true;
    isCompressing.value = false;
    errorMsg.value = '';

    const slug = slugPreview.value;
    if (!slug) {
        errorMsg.value = 'Judul tidak boleh kosong.';
        isLoading.value = false;
        return;
    }

    let newImageUrl = null;
    let fileToUpload = null;

    try {
        // 1. COMPRESS IMAGE if new file selected
        if (formData.value.imageFile) {
            isCompressing.value = true;
            isLoading.value = true;
            console.log("Compressing new image...");
            // ... (compression logic using imageCompression - same as add form) ...
            const options = { maxSizeMB: 1, maxWidthOrHeight: 1920, useWebWorker: true }
            try {
                const compressedFileBlob = await imageCompression(formData.value.imageFile, options);
                fileToUpload = new File([compressedFileBlob], formData.value.imageFile.name, { type: compressedFileBlob.type, lastModified: Date.now() });
                console.log(`Compressed from ${formData.value.imageFile.size / 1024 / 1024} MB to ${fileToUpload.size / 1024 / 1024} MB`);
            } catch (compressionError) {
                console.error('Image compression error:', compressionError);
                errorMsg.value = `Gagal kompres gambar: ${compressionError.message}. Menggunakan file asli.`;
                fileToUpload = formData.value.imageFile; // Fallback
            } finally {
                isCompressing.value = false;
            }
        }

        // 2. UPLOAD NEW IMAGE if exists
        if (fileToUpload) {
            console.log("Uploading new file to Supabase...");
            // TODO: Optionally delete the old image using `currentImageUrl.value` before uploading new one
            const fileExt = fileToUpload.name.split('.').pop();
            const filePath = `public/${Date.now()}-${slug}.${fileExt}`;

            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('post-images')
                .upload(filePath, fileToUpload);

            if (uploadError) throw new Error(`Supabase Storage Error: ${uploadError.message}`);

            const { data: urlData } = supabase.storage
                .from('post-images')
                .getPublicUrl(filePath);

            if (!urlData || !urlData.publicUrl) throw new Error('Failed to get public URL.');
            newImageUrl = urlData.publicUrl;
            console.log("New image uploaded. URL:", newImageUrl);
        }

        // 3. Prepare data to send (Only include image_url if it changed)
        const dataToSend = {
            title: formData.value.title,
            slug: slug,
            content: formData.value.content,
            category: formData.value.category || null,
            is_published: formData.value.isPublished,
            // Only send image_url if a *new* image was uploaded successfully
            ...(newImageUrl !== null && { image_url: newImageUrl }),
        };
        // If no new image was uploaded (newImageUrl is null), the backend PATCH
        // should NOT update the image_url field, keeping the existing one.

        // 4. Call the PATCH API endpoint
        const response = await $fetch(`/api/posts/${postId}`, {
            method: 'PATCH',
            body: dataToSend
        });

        console.log('API Update Response:', response);
        alert('Berita berhasil diupdate!');
        router.push('/admin/berita');

    } catch (err) {
        console.error("Error updating post:", err);
        errorMsg.value = `Gagal mengupdate berita: ${err.message || 'Error tidak diketahui'}`;
    } finally {
        isLoading.value = false;
        isCompressing.value = false;
    }
};

// Ensure Quill loads correctly on client-side
onMounted(() => {
    // Already handling fetch here
});
</script>

<style scoped>
/* Reuse styles from tambah.vue */
.page-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 1.5rem;
}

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

.form-container {
    background-color: #ffffff;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #333;
}

.form-group input[type="text"],
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 1rem;
    box-sizing: border-box;
}

.form-group input[type="file"] {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 0.9rem;
}

.form-group textarea {
    min-height: 150px;
    resize: vertical;
}

.form-group small {
    margin-top: 0.3rem;
    color: #777;
    font-size: 0.85rem;
}

/* Image Preview */
.image-preview {
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
    color: #555;
}

.image-preview img {
    max-height: 60px;
    border-radius: 4px;
    border: 1px solid #eee;
}

.compressing-msg {
    font-size: 0.9rem;
    font-style: italic;
    color: #007bff;
    margin-top: 0.5rem;
}

.form-group-checkbox {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
}

.form-group-checkbox input[type="checkbox"] {
    width: 1.1rem;
    height: 1.1rem;
}

.form-group-checkbox label {
    margin-bottom: 0;
    font-weight: 500;
}

.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 2rem;
    border-top: 1px solid #eee;
    padding-top: 1.5rem;
}

.btn {
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.3s, color 0.3s, border-color 0.3s;
    border: 1px solid transparent;
}

.btn-submit {
    background-color: #007bff;
    color: white;
}

.btn-submit:hover:not(:disabled) {
    background-color: #0056b3;
}

.btn-submit:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
}

.btn-cancel {
    background-color: #f8f9fa;
    color: #333;
    border-color: #ccc;
}

.btn-cancel:hover {
    background-color: #e2e6ea;
}

.error-message {
    color: #dc3545;
    margin-top: 1rem;
    text-align: right;
}

/* Quill Editor Styles */
.form-group :deep(.ql-editor) {
    min-height: 200px;
    font-size: 1rem;
    line-height: 1.6;
}

.form-group :deep(.ql-toolbar.ql-snow) {
    border-top-left-radius: 6px;
    border-top-right-radius: 6px;
    border: 1px solid #ccc;
    border-bottom: 0;
}

.form-group :deep(.ql-container.ql-snow) {
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
    border: 1px solid #ccc;
    font-size: 1rem;
    height: auto;
}
</style>