<template>
  <div class="content-card">
    <h2>Tugas Pokok & Fungsi (Tupoksi)</h2>
    <p>
      Berikut adalah rincian tugas pokok dan fungsi dari setiap
      jabatan di [Nama Sekolah].
    </p>

    <details class="accordion-item" open>
      <summary>Kepala Sekolah</summary>
      <div class="accordion-content">
        <p>
          Bertanggung jawab atas seluruh manajemen sekolah, termasuk kurikulum,
          kegiatan kesiswaan, keuangan, dan hubungan masyarakat.
        </p>
        <ul>
          <li>Tugas 1...</li>
          <li>Tugas 2...</li>
        </ul>
      </div>
    </details>

    <details class="accordion-item">
      <summary>Wakil Kepala Sekolah Bidang Kurikulum</summary>
      <div class="accordion-content">
        <p>Membantu Kepala Sekolah dalam menyusun dan mengevaluasi kurikulum.</p>
        <ul>
          <li>Tugas 1...</li>
          <li>Tugas 2...</li>
        </ul>
      </div>
    </details>

    <details class="accordion-item">
      <summary>Wakil Kepala Sekolah Bidang Kesiswaan</summary>
      <div class="accordion-content">
        <p>Mengelola kegiatan ekstrakurikuler, disiplin siswa, dan layanan bimbingan.</p>
        <ul>
          <li>Tugas 1...</li>
          <li>Tugas 2...</li>
        </ul>
      </div>
    </details>
  </div>
</template>

<style scoped>
.content-card {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
h2 {
  font-size: 1.8rem;
  font-weight: 600;
  color: #007bff;
  margin-top: 0;
}
p {
  font-size: 1rem;
  line-height: 1.7;
  color: #555;
  margin-bottom: 1.5rem;
}

/* Style untuk Accordion */
.accordion-item {
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  margin-bottom: 0.5rem;
}
.accordion-item summary {
  padding: 1rem;
  font-weight: 600;
  cursor: pointer;
  outline: none;
}
.accordion-content {
  padding: 0 1rem 1rem 1rem;
  border-top: 1px solid #e0e0e0;
}
.accordion-content p, .accordion-content ul {
  margin-bottom: 0;
}
</style>