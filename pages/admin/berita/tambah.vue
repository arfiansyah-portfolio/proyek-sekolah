<template>
    <div>
        <h1 class="page-title">Tambah Berita / Pengumuman Baru</h1>

        <form @submit.prevent="handleSubmit" class="form-container">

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
                <input type="file" id="image" @change="handleFileChange" accept="image/*" />
                <p v-if="formData.imageFile">File dipilih: {{ formData.imageFile.name }}</p>
                <p v-if="isCompressing" class="compressing-msg">Mengompres gambar...</p>
            </div>

            <div class="form-group-checkbox">
                <input type="checkbox" id="isPublished" v-model="formData.isPublished" />
                <label for="isPublished">Langsung Publikasikan?</label>
            </div>

            <div class="form-actions">
                <NuxtLink to="/admin/berita" class="btn btn-cancel">Batal</NuxtLink>
                <button type="submit" class="btn btn-submit" :disabled="isLoading || isCompressing">
                    {{ isLoading ? 'Menyimpan...' : (isCompressing ? 'Mengompres...' : 'Simpan Berita') }}
                </button>
            </div>
            <p v-if="errorMsg" class="error-message">{{ errorMsg }}</p>

        </form>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue' // Import onMounted
import { QuillEditor } from '@vueup/vue-quill'   // Import QuillEditor
import '@vueup/vue-quill/dist/vue-quill.snow.css'; // Import Quill CSS
import imageCompression from 'browser-image-compression'; // Import compression library

definePageMeta({
    layout: 'admin',
    middleware: 'auth'
});

const router = useRouter();
const isLoading = ref(false);
const errorMsg = ref('');
const isCompressing = ref(false);
const supabase = useSupabaseClient();

const formData = ref({
    title: '',
    category: '',
    content: '', // Quill will populate this with HTML
    imageFile: null,
    isPublished: true,
});

// Quill Editor options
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
    console.log("File selected:", formData.value.imageFile);
};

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

    let imageUrl = null;
    let fileToUpload = null;

    try {
        // 1. COMPRESS IMAGE if file selected
        if (formData.value.imageFile) {
            isCompressing.value = true;
            isLoading.value = true; // Also disable button during compression
            console.log("Compressing image...");
            const options = {
                maxSizeMB: 1,
                maxWidthOrHeight: 1920,
                useWebWorker: true,
            }
            try {
                const compressedFileBlob = await imageCompression(formData.value.imageFile, options);
                fileToUpload = new File([compressedFileBlob], formData.value.imageFile.name, {
                    type: compressedFileBlob.type,
                    lastModified: Date.now()
                });
                console.log(`Compressed from ${formData.value.imageFile.size / 1024 / 1024} MB to ${fileToUpload.size / 1024 / 1024} MB`);
            } catch (compressionError) {
                console.error('Image compression error:', compressionError);
                errorMsg.value = `Gagal mengompres gambar: ${compressionError.message}. Menggunakan file asli.`;
                fileToUpload = formData.value.imageFile; // Fallback
            } finally {
                isCompressing.value = false;
            }
        }

        // 2. UPLOAD IMAGE
        if (fileToUpload) {
            console.log("Uploading file to Supabase...");
            const fileExt = fileToUpload.name.split('.').pop();
            const filePath = `public/${Date.now()}-${slug}.${fileExt}`;

            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('post-image') // Your bucket name
                .upload(filePath, fileToUpload);

            if (uploadError) {
                throw new Error(`Supabase Storage Error: ${uploadError.message}`);
            }

            const { data: urlData } = supabase.storage
                .from('post-image')
                .getPublicUrl(filePath);

            if (!urlData || !urlData.publicUrl) {
                throw new Error('Failed to get public URL after upload.');
            }
            imageUrl = urlData.publicUrl;
            console.log("File uploaded successfully. URL:", imageUrl);
        }

        // 3. Prepare data for API
        const dataToSend = {
            title: formData.value.title,
            slug: slug,
            content: formData.value.content, // Quill content (HTML)
            category: formData.value.category || null,
            is_published: formData.value.isPublished,
            image_url: imageUrl,
        };

        // 4. Call the POST API endpoint
        const response = await $fetch('/api/posts', {
            method: 'POST',
            body: dataToSend
        });

        console.log('API Response:', response);
        alert('Berita berhasil disimpan!');
        router.push('/admin/berita');

    } catch (err) {
        console.error("Error saving post:", err);
        errorMsg.value = `Gagal menyimpan berita: ${err.message || 'Error tidak diketahui'}`;
    } finally {
        isLoading.value = false;
        isCompressing.value = false;
    }
};

// Ensure Quill loads correctly on client-side
onMounted(() => {
    // Can be empty if just needed for CSS loading trigger
});

</script>

<style scoped>
/* ... (Existing styles for .page-title, .form-container, .form-group, etc.) ... */
.page-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 1.5rem;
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

/* Keep this for fallback or other textareas */
.form-group small {
    margin-top: 0.3rem;
    color: #777;
    font-size: 0.85rem;
}

/* Styling for Quill Editor */
.form-group :deep(.ql-editor) {
    min-height: 200px;
    /* Minimum typing area height */
    font-size: 1rem;
    /* Match other inputs */
    line-height: 1.6;
}

.form-group :deep(.ql-toolbar.ql-snow) {
    border-top-left-radius: 6px;
    border-top-right-radius: 6px;
    border: 1px solid #ccc;
    /* Match input border */
    border-bottom: 0;
    /* Remove bottom border */
}

.form-group :deep(.ql-container.ql-snow) {
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
    border: 1px solid #ccc;
    /* Match input border */
    font-size: 1rem;
    height: auto;
    /* Allow container to grow */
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
</style>