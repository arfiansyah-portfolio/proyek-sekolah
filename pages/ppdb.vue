<template>
    <div class="page-wrapper">
        <div class="ppdb-container">
            <div v-if="isOpen">
                <h1 class="page-title">Formulir Pendaftaran Siswa Baru</h1>
                <p class="page-subtitle" v-if="currentStep !== 3">
                    Tahun Ajaran 2026/2027. Pastikan data yang Anda masukkan sudah benar
                    sesuai dengan dokumen (Kartu Keluarga & Akta Kelahiran).
                </p>

                <div class="alur-wrapper">
                    <div class="alur-step" :class="{ active: currentStep >= 1 }">
                        <span class="step-icon">
                            <svg v-if="currentStep > 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                                fill="currentColor">
                                <path
                                    d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
                            </svg>
                            <span v-else>1</span>
                        </span>
                        <p>Isi Formulir&nbsp;&nbsp;&nbsp;</p>
                    </div>
                    <div class="alur-line" :class="{ active: currentStep >= 2 }"></div>
                    <div class="alur-step" :class="{ active: currentStep >= 2 }">
                        <span class="step-icon">
                            <svg v-if="currentStep > 2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                                fill="currentColor">
                                <path
                                    d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
                            </svg>
                            <span v-else>2</span>
                        </span>
                        <p>Konfirmasi Data&nbsp;&nbsp;&nbsp;</p>
                    </div>
                    <div class="alur-line" :class="{ active: currentStep >= 3 }"></div>
                    <div class="alur-step" :class="{ active: currentStep >= 3 }">
                        <span class="step-icon">
                            <svg v-if="currentStep === 3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                                fill="currentColor">
                                <path
                                    d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
                            </svg>
                            <span v-else>3</span>
                        </span>
                        <p>Selesai</p>
                    </div>
                </div>

                <form class="ppdb-form" v-if="currentStep === 1" @submit.prevent="handleSubmit">

                    <fieldset>
                        <legend>Data Diri Calon Siswa</legend>
                        <div class="form-grid">
                            <div class="form-group full-width">
                                <label for="nama_lengkap">Nama Lengkap (Sesuai Akta)</label>
                                <input type="text" id="nama_lengkap" v-model="formData.nama_lengkap" required />
                            </div>
                            <div class="form-group">
                                <label for="nik">NIK (Sesuai Kartu Keluarga)</label>
                                <input type="text" id="nik" v-model="formData.nik" required />
                            </div>
                            <div class="form-group">
                                <label for="nisn">NISN (Nomor Induk Siswa Nasional)</label>
                                <input type="text" id="nisn" v-model="formData.nisn" required />
                            </div>
                            <div class="form-group">
                                <label for="jenis_kelamin">Jenis Kelamin</label>
                                <select id="jenis_kelamin" v-model="formData.jenis_kelamin" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="L">Laki-laki</option>
                                    <option value="P">Perempuan</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="agama">Agama</label>
                                <select id="agama" v-model="formData.agama" required>
                                    <option value="">-- Pilih --</option>
                                    <option>Islam</option>
                                    <option>Kristen Protestan</option>
                                    <option>Kristen Katolik</option>
                                    <option>Hindu</option>
                                    <option>Buddha</option>
                                    <option>Khonghucu</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="tempat_lahir">Tempat Lahir</label>
                                <input type="text" id="tempat_lahir" v-model="formData.tempat_lahir" required />
                            </div>
                            <div class="form-group">
                                <label for="tanggal_lahir">Tanggal Lahir</label>
                                <input type="date" id="tanggal_lahir" v-model="formData.tanggal_lahir" required />
                            </div>
                            <div class="form-group full-width">
                                <label for="alamat_siswa">Alamat Lengkap (Sesuai KK)</label>
                                <textarea id="alamat_siswa" rows="3" v-model="formData.alamat_siswa"
                                    required></textarea>
                            </div>
                            <div class="form-group">
                                <label for="no_hp_siswa">Nomor Telepon/HP Siswa (Opsional)</label>
                                <input type="tel" id="no_hp_siswa" v-model="formData.no_hp_siswa" />
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend>Data Sekolah Asal</legend>
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="nama_sekolah">Nama Sekolah Asal</label>
                                <input type="text" id="nama_sekolah" v-model="formData.nama_sekolah" required />
                            </div>
                            <div class="form-group">
                                <label for="npsn_sekolah">NPSN Sekolah Asal</label>
                                <input type="text" id="npsn_sekolah" v-model="formData.npsn_sekolah" />
                            </div>
                            <div class="form-group full-width">
                                <label for="alamat_sekolah_asal">Alamat Sekolah Asal</label>
                                <textarea id="alamat_sekolah_asal" rows="2"
                                    v-model="formData.alamat_sekolah_asal"></textarea>
                            </div>
                            <div class="form-group">
                                <label for="nilai_rapor">Rata-rata Nilai Rapor (Sem 1-5)</label>
                                <input type="text" id="nilai_rapor" v-model="formData.nilai_rapor"
                                    placeholder="Contoh: 85.50" />
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend>Jalur & Pilihan Jurusan</legend>
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="jalur_pendaftaran">Jalur Pendaftaran</label>
                                <select id="jalur_pendaftaran" v-model="formData.jalur_pendaftaran" required>
                                    <option value="">-- Pilih Jalur --</option>
                                    <option value="Zonasi">Zonasi</option>
                                    <option value="Afirmasi">Afirmasi (KIP/Keluarga Tidak Mampu)</option>
                                    <option value="Prestasi">Prestasi</option>
                                    <option value="Perpindahan">Perpindahan Orang Tua</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="pilihan_jurusan_1">Pilihan 1 (Jurusan)</label>
                                <select id="pilihan_jurusan_1" v-model="formData.pilihan_jurusan_1" required>
                                    <option value="">-- Pilih Jurusan --</option>
                                    <option value="IPA">IPA / MIPA</option>
                                    <option value="IPS">IPS / IIS</option>
                                    <option value="Bahasa">Bahasa & Budaya</option>
                                    <option value="Lainnya">Lainnya</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="pilihan_jurusan_2">Pilihan 2 (Jurusan)</label>
                                <select id="pilihan_jurusan_2" v-model="formData.pilihan_jurusan_2">
                                    <option value="">-- Pilih Jurusan (Opsional) --</option>
                                    <option value="IPA">IPA / MIPA</option>
                                    <option value="IPS">IPS / IIS</option>
                                    <option value="Bahasa">Bahasa & Budaya</option>
                                    <option value="Lainnya">Lainnya</option>
                                </select>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend>Data Orang Tua / Wali</legend>
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="nama_ayah">Nama Ayah Kandung</label>
                                <input type="text" id="nama_ayah" v-model="formData.nama_ayah" required />
                            </div>
                            <div class="form-group">
                                <label for="pekerjaan_ayah">Pekerjaan Ayah</label>
                                <select id="pekerjaan_ayah" v-model="formData.pekerjaan_ayah">
                                    <option value="">-- Pilih --</option>
                                    <option>Tidak Bekerja</option>
                                    <option>PNS/TNI/POLRI</option>
                                    <option>Karyawan Swasta</option>
                                    <option>Wiraswasta/Wirausaha</option>
                                    <option>Petani/Nelayan/Buruh</option>
                                    <option>Pensiunan</option>
                                    <option>Lainnya</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="pendidikan_ayah">Pendidikan Terakhir Ayah</label>
                                <select id="pendidikan_ayah" v-model="formData.pendidikan_ayah">
                                    <option value="">-- Pilih --</option>
                                    <option>Tidak Sekolah</option>
                                    <option>SD Sederajat</option>
                                    <option>SMP Sederajat</option>
                                    <option>SMA Sederajat</option>
                                    <option>D1/D2/D3</option>
                                    <option>S1/D4</option>
                                    <option>S2/S3</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="penghasilan_ayah">Penghasilan per Bulan (Ayah)</label>
                                <select id="penghasilan_ayah" v-model="formData.penghasilan_ayah">
                                    <option value="">-- Pilih --</option>
                                    <option>Kurang dari Rp 1.000.000</option>
                                    <option>Rp 1.000.000 - Rp 3.000.000</option>
                                    <option>Rp 3.000.000 - Rp 5.000.000</option>
                                    <option>Lebih dari Rp 5.000.000</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label for="nama_ibu">Nama Ibu Kandung</label>
                                <input type="text" id="nama_ibu" v-model="formData.nama_ibu" required />
                            </div>
                            <div class="form-group">
                                <label for="pekerjaan_ibu">Pekerjaan Ibu</label>
                                <select id="pekerjaan_ibu" v-model="formData.pekerjaan_ibu">
                                    <option value="">-- Pilih --</option>
                                    <option>Ibu Rumah Tangga</option>
                                    <option>Tidak Bekerja</option>
                                    <option>PNS/TNI/POLRI</option>
                                    <option>Karyawan Swasta</option>
                                    <option>Wiraswasta/Wirausaha</option>
                                    <option>Lainnya</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="pendidikan_ibu">Pendidikan Terakhir Ibu</label>
                                <select id="pendidikan_ibu" v-model="formData.pendidikan_ibu">
                                    <option value="">-- Pilih --</option>
                                    <option>Tidak Sekolah</option>
                                    <option>SD Sederajat</option>
                                    <option>SMP Sederajat</option>
                                    <option>SMA Sederajat</option>
                                    <option>D1/D2/D3</option>
                                    <option>S1/D4</option>
                                    <option>S2/S3</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="penghasilan_ibu">Penghasilan per Bulan (Ibu)</label>
                                <select id="penghasilan_ibu" v-model="formData.penghasilan_ibu">
                                    <option value="">-- Pilih --</option>
                                    <option>Tidak Berpenghasilan</option>
                                    <option>Kurang dari Rp 1.000.000</option>
                                    <option>Rp 1.000.000 - Rp 3.000.000</option>
                                    <option>Rp 3.000.000 - Rp 5.000.000</option>
                                    <option>Lebih dari Rp 5.000.000</option>
                                </select>
                            </div>
                            <div class="form-group full-width">
                                <label for="no_hp_ortu">No. HP/WhatsApp Orang Tua (Aktif)</label>
                                <input type="tel" id="no_hp_ortu" v-model="formData.no_hp_ortu" required />
                            </div>
                        </div>
                    </fieldset>

                    <div class="submit-wrapper">
                        <button type="submit" class="btn-submit">
                            Konfirmasi Data
                        </button>
                    </div>
                </form>

                <div class="konfirmasi-wrapper" v-if="currentStep === 2">
                    <h2>Mohon Periksa Kembali Data Anda</h2>
                    <p>Pastikan tidak ada kesalahan penulisan sebelum mengirim data.</p>

                    <div class="konfirmasi-data">
                        <div class="data-grup">
                            <h4>Data Siswa</h4>
                            <div class="data-row">
                                <span class="data-label">Nama Lengkap</span>
                                <span class="data-value">{{ formData.nama_lengkap }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">NIK</span>
                                <span class="data-value">{{ formData.nik }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">NISN</span>
                                <span class="data-value">{{ formData.nisn }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Jenis Kelamin</span>
                                <span class="data-value">{{ formData.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'
                                    }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Tempat, Tgl Lahir</span>
                                <span class="data-value">{{ formData.tempat_lahir }}, {{ formData.tanggal_lahir
                                    }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Alamat</span>
                                <span class="data-value">{{ formData.alamat_siswa }}</span>
                            </div>
                        </div>

                        <div class="data-grup">
                            <h4>Data Pendaftaran</h4>
                            <div class="data-row">
                                <span class="data-label">Sekolah Asal</span>
                                <span class="data-value">{{ formData.nama_sekolah }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Nilai Rapor</span>
                                <span class="data-value">{{ formData.nilai_rapor }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Jalur Pendaftaran</span>
                                <span class="data-value">{{ formData.jalur_pendaftaran }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Pilihan 1</span>
                                <span class="data-value">{{ formData.pilihan_jurusan_1 }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Pilihan 2</span>
                                <span class="data-value">{{ formData.pilihan_jurusan_2 || '-' }}</span>
                            </div>
                        </div>

                        <div class="data-grup">
                            <h4>Data Orang Tua</h4>
                            <div class="data-row">
                                <span class="data-label">No. HP/WA</span>
                                <span class="data-value">{{ formData.no_hp_ortu }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Nama Ayah</span>
                                <span class="data-value">{{ formData.nama_ayah }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Pendidikan Ayah</span>
                                <span class="data-value">{{ formData.pendidikan_ayah }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Penghasilan Ayah</span>
                                <span class="data-value">{{ formData.penghasilan_ayah }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Nama Ibu</span>
                                <span class="data-value">{{ formData.nama_ibu }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Pendidikan Ibu</span>
                                <span class="data-value">{{ formData.pendidikan_ibu }}</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Penghasilan Ibu</span>
                                <span class="data-value">{{ formData.penghasilan_ibu }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="submit-wrapper-konfirmasi">
                        <button type="button" class="btn-edit" @click="goToEdit">
                            Sunting
                        </button>
                        <button type="button" class="btn-submit" @click="finalSubmit">
                            Kirim
                        </button>
                    </div>
                </div>

                <div class="selesai-wrapper" v-if="currentStep === 3">

                    <div class="selesai-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                            <path
                                d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256s256-114.6 256-256S397.4 0 256 0zM371.8 211.8l-128 128C239.3 344.4 232.8 346.7 226.3 346.7s-13-2.2-17.8-7l-64-64c-9.9-9.9-9.9-26 0-35.9s26-9.9 35.9 0l46.2 46.2l110.2-110.2c9.9-9.9 26-9.9 35.9 0s9.9 26 0 35.9z" />
                        </svg>
                    </div>

                    <h2 class="sukses-title">Pendaftaran Berhasil!</h2>
                    <p>
                        Terima kasih, data pendaftaran Anda telah berhasil kami terima.
                        Informasi selanjutnya akan kami kirimkan melalui No. WhatsApp Orang Tua/Wali.
                    </p>

                    <div class="submit-wrapper">
                        <NuxtLink to="/" class="btn-submit">Kembali ke Beranda</NuxtLink>
                    </div>
                </div>
            </div>

            <div v-else class="info-closed">
                <div class="closed-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512">
                        <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208s208-93.1 208-208S370.9 48 256 48zM232 152c0-13.3 10.7-24 24-24s24 10.7 24 24v96c0 13.3-10.7 24-24 24s-24-10.7-24-24V152zm24 232c-17.7 0-32-14.3-32-32s14.3-32 32-32
                32 14.3 32 32-14.3 32-32 32z" />
                    </svg>
                </div>
                <h2>Pendaftaran Belum Dibuka</h2>
                <p>
                    Terima kasih atas antusiasme Anda.
                    Saat ini proses <strong>Penerimaan Peserta Didik Baru (PPDB)</strong>
                    untuk Tahun Ajaran 2026/2027 <strong>BELUM DIBUKA</strong>.
                </p>
                <p>
                    Nantikan informasi resmi mengenai jadwal pembukaan pendaftaran
                    melalui <strong>pengumuman di website ini</strong> atau kanal resmi sekolah.
                </p>
                <p>
                    Pastikan Anda sudah menyiapkan dokumen penting seperti
                    <em>Kartu Keluarga, Akta Kelahiran, dan Rapor</em> agar siap
                    ketika pendaftaran resmi dibuka.
                </p>
                <div class="submit-wrapper">
                    <NuxtLink to="/" class="btn-submit">Kembali ke Beranda</NuxtLink>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentStep = ref(1)
const isOpen = ref(true)

// Updated formData structure
const formData = ref({
    nama_lengkap: '',
    nik: '',
    nisn: '',
    jenis_kelamin: '',
    agama: '',
    tempat_lahir: '',
    tanggal_lahir: '',
    alamat_siswa: '',
    no_hp_siswa: '',

    nama_sekolah: '',
    npsn_sekolah: '',
    alamat_sekolah_asal: '',
    nilai_rapor: '',

    jalur_pendaftaran: '',
    pilihan_jurusan_1: '',
    pilihan_jurusan_2: '',

    nama_ayah: '',
    pekerjaan_ayah: '',
    pendidikan_ayah: '',
    penghasilan_ayah: '',
    nama_ibu: '',
    pekerjaan_ibu: '',
    pendidikan_ibu: '',
    penghasilan_ibu: '',
    no_hp_ortu: '',
})

const handleSubmit = () => {
    currentStep.value = 2
}
const goToEdit = () => {
    currentStep.value = 1
}
const finalSubmit = () => {
    console.log("Data yang dikirim:", formData.value)
    alert("Data (dummy) berhasil dikirim ke server!");
    currentStep.value = 3
}
</script>

<style scoped>
.page-wrapper {
    background-color: #f4f7f6;
    padding: 2rem 1rem;
}

.ppdb-container {
    max-width: 900px;
    margin: 0 auto;
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    padding: 2rem 3rem;
    min-height: 80vh;
}

/* --- Judul & Alur --- */
.page-title {
    font-size: 2.2rem;
    font-weight: 700;
    color: #333;
    text-align: center;
    margin: 0;
}

.page-subtitle {
    font-size: 1rem;
    color: #555;
    text-align: center;
    margin-bottom: 2rem;
}

/* Stepper Styling */
.alur-wrapper {
    display: flex;
    align-items: center;
    width: 90%;
    margin: 2.5rem auto 2.5rem auto;
}

.alur-step {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #aaa;
    flex-shrink: 0;
}

.alur-step .step-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: #eee;
    font-weight: 600;
    transition: all 0.3s;
    border: 2px solid #eee;
    color: #aaa;
}

.alur-step .step-icon svg {
    width: 14px;
    height: 14px;
}

.alur-step p {
    margin: 0;
    font-weight: 500;
}

.alur-line {
    flex-grow: 1;
    height: 2px;
    background-color: #eee;
    transition: all 0.3s;
}

.alur-step.active {
    color: #007bff;
}

.alur-step.active .step-icon {
    background-color: #fff;
    border-color: #007bff;
    color: #007bff;
}

.alur-line.active {
    background-color: #007bff;
}


/* --- Formulir --- */
.ppdb-form fieldset {
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
}

.ppdb-form legend {
    font-size: 1.2rem;
    font-weight: 600;
    color: #007bff;
    padding: 0 0.5rem;
}

.form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group.full-width {
    grid-column: 1 / -1;
}

.form-group label {
    font-size: 0.9rem;
    font-weight: 500;
    color: #333;
    margin-bottom: 0.5rem;
}

.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 1rem;
    box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.2);
    outline: none;
}

.form-group input[type="file"] {
    padding: 0.5rem;
}

.form-hint {
    font-size: 0.9rem;
    color: #777;
    margin-top: 0;
}

.submit-wrapper {
    text-align: right;
    margin-top: 1rem;
}

.btn-submit {
    background-color: #007bff;
    color: #ffffff;
    border: none;
    padding: 0.85rem 2rem;
    font-size: 1rem;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.3s;
    text-decoration: none;
    display: inline-block;
}

.btn-submit:hover {
    background-color: #0056b3;
}


/* --- Tampilan Konfirmasi (Langkah 2) --- */
.konfirmasi-wrapper h2 {
    text-align: center;
    color: #333;
}

.konfirmasi-wrapper>p {
    text-align: center;
    color: #555;
    margin-top: -1rem;
    margin-bottom: 2rem;
}

.konfirmasi-data {
    background-color: #f9f9f9;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    padding: 1.5rem;
}

.data-grup {
    margin-bottom: 1.5rem;
}

.data-grup:last-child {
    margin-bottom: 0;
}

.data-grup h4 {
    font-size: 1.1rem;
    color: #007bff;
    border-bottom: 1px solid #e0e0e0;
    padding-bottom: 0.5rem;
    margin-top: 0;
    margin-bottom: 1rem;
}

/* Grid for alignment */
.data-row {
    display: grid;
    grid-template-columns: 150px 1fr;
    gap: 0.5rem;
    margin-bottom: 0.6rem;
    font-size: 1rem;
}

.data-label {
    color: #555;
    position: relative;
    padding-right: 0.5rem;
}

.data-label::after {
    content: ':';
    position: absolute;
    right: 0;
}

.data-value {
    color: #333;
    font-weight: 500;
    /* Made it slightly less bold */
    word-break: break-word;
}

.submit-wrapper-konfirmasi {
    display: flex;
    justify-content: space-between;
    margin-top: 2rem;
}

.btn-edit {
    background-color: #6c757d;
    color: #ffffff;
    border: none;
    padding: 0.85rem 2rem;
    font-size: 1rem;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.btn-edit:hover {
    background-color: #5a6268;
}


/* --- Tampilan Selesai (Langkah 3) --- */
.selesai-wrapper {
    text-align: center;
    padding: 4rem 2rem;
}

/* Checklist Icon 100x100 */
.selesai-icon {
    width: 100px;
    height: 100px;
    color: #28a745;
    margin: 0 auto 1.5rem auto;
}

.selesai-icon svg {
    width: 100%;
    height: 100%;
}

/* Success Title Green */
.selesai-wrapper .sukses-title {
    font-size: 2rem;
    color: #28a745;
    margin-bottom: 1rem;
}

.selesai-wrapper p {
    font-size: 1.1rem;
    color: #555;
    max-width: 600px;
    margin: 0 auto 2rem auto;
}

/* CTA Selesai center */
.selesai-wrapper .submit-wrapper {
    text-align: center;
}

/* --- Responsif --- */
@media (max-width: 768px) {
    .ppdb-container {
        padding: 1.5rem;
    }

    .form-grid {
        grid-template-columns: 1fr;
    }

    .submit-wrapper-konfirmasi {
        flex-direction: column-reverse;
        gap: 1rem;
    }

    .btn-submit,
    .btn-edit {
        width: 100%;
    }

    .alur-step p {
        display: none;
    }

    .alur-wrapper {
        width: 100%;
    }

    /* Confirmation layout on mobile */
    .data-row {
        grid-template-columns: 100px 1fr;
        /* Smaller label column */
    }


}

/* --- Style untuk Pendaftaran Belum Dibuka --- */
.info-closed {
    text-align: center;
    /* Pusatkan semua teks */
    padding: 4rem 2rem;
    /* Beri padding vertikal dan horizontal */
    max-width: 700px;
    /* Batasi lebar agar teks tidak terlalu panjang */
    margin: 2rem auto;
    /* Pusatkan container */
}

/* Style untuk ikon */
.info-closed .closed-icon {
    width: 100px;
    /* Ukuran ikon 100x100 */
    height: 100px;
    color: #ffc107;
    /* Warna kuning */
    margin: 0 auto 1.5rem auto;
    /* Jarak bawah dan pusatkan */
}

.info-closed .closed-icon svg {
    width: 100%;
    height: 100%;
}

/* Style untuk judul */
.info-closed h2 {
    font-size: 2rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 1rem;
}

/* Style untuk paragraf */
.info-closed p {
    font-size: 1.1rem;
    color: #555;
    line-height: 1.7;
    margin-bottom: 1rem;
}

.info-closed p strong {
    color: #dc3545;
    /* Beri warna merah untuk penekanan "belum dibuka" */
}

.info-closed p em {
    font-style: italic;
    color: #333;
}

/* Style untuk wrapper tombol */
.info-closed .submit-wrapper {
    text-align: center;
    /* Pusatkan tombol */
    margin-top: 2rem;
    /* Jarak atas tombol */
}

/* Style untuk tombol (gunakan style yang sama dengan .btn-submit) */
.info-closed .btn-submit {
    background-color: #007bff;
    color: #ffffff;
    border: none;
    padding: 0.85rem 2rem;
    font-size: 1rem;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.3s;
    text-decoration: none;
    display: inline-block;
}

.info-closed .btn-submit:hover {
    background-color: #0056b3;
}
</style>