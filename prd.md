# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# MQ-AKADEMIK
## School Academic Management System

| Informasi | Detail |
|---|---|
| Nama Produk | MQ-Akademik |
| Versi Dokumen | 1.0.0 |
| Status | Product Specification |
| Platform | Web Application |
| Target Pengguna | Sekolah MQ |
| Jenjang Pendidikan | SD dan SMP |
| Bahasa | Indonesia |
| Arsitektur | Frontend dan Backend Terpisah |
| Database | PostgreSQL |
| Backend | Node.js + NestJS |
| Frontend | React + TypeScript |
| ORM | Prisma |
| UI Framework | Tailwind CSS + shadcn/ui |

**Tagline:**

Digitalisasi Akademik, Integrasi Penilaian, dan Pelaporan Hasil Belajar.

---

# BAB 1. PENDAHULUAN

## 1.1 Latar Belakang

MQ-Akademik merupakan platform sistem informasi akademik berbasis web yang dirancang untuk mendukung pengelolaan administrasi dan kegiatan akademik Sekolah MQ, khususnya jenjang Sekolah Dasar (SD) dan Sekolah Menengah Pertama (SMP).

Pengelolaan nilai, data siswa, pembagian kelas, administrasi guru, dan penerbitan rapor membutuhkan sistem yang terintegrasi agar seluruh proses dapat berjalan secara efektif, terstruktur, dan terdokumentasi.

MQ-Akademik dikembangkan sebagai pusat pengelolaan data akademik yang memungkinkan administrator, kepala sekolah, guru, dan wali kelas bekerja dalam satu sistem dengan hak akses masing-masing.

Sistem tidak hanya berfungsi sebagai tempat memasukkan nilai, tetapi juga menjadi sarana monitoring, pengolahan, pemeriksaan, pengesahan, dan pengarsipan hasil belajar siswa.

## 1.2 Visi Produk

Menjadi platform pengelolaan akademik sekolah yang terintegrasi, profesional, akurat, transparan, dan mudah digunakan.

## 1.3 Misi Produk

1. Digitalisasi pengelolaan data akademik.
2. Menyederhanakan proses input nilai siswa.
3. Meningkatkan akurasi pengolahan nilai.
4. Mempermudah guru dalam menyusun hasil penilaian.
5. Mempercepat penerbitan rapor.
6. Menyediakan arsip akademik secara terpusat.
7. Mendukung monitoring perkembangan akademik siswa.
8. Menjaga keamanan dan konsistensi data sekolah.

## 1.4 Tujuan Pengembangan

- Mengurangi penggunaan dokumen penilaian manual.
- Mengintegrasikan data siswa, guru, kelas, dan mata pelajaran.
- Mempermudah proses penilaian setiap semester.
- Mengurangi kesalahan perhitungan nilai.
- Mempermudah pemeriksaan dan pengesahan rapor.
- Menyediakan laporan akademik secara real-time.
- Menyimpan histori akademik setiap siswa.

## 1.5 Ruang Lingkup

Sistem mencakup:

1. Manajemen pengguna.
2. Manajemen data sekolah.
3. Manajemen guru.
4. Manajemen siswa.
5. Manajemen kelas.
6. Manajemen mata pelajaran.
7. Manajemen tahun ajaran.
8. Manajemen semester.
9. Pembagian tugas mengajar.
10. Pengaturan komponen penilaian.
11. Input nilai siswa.
12. Pengolahan nilai akhir.
13. Pengelolaan deskripsi capaian.
14. Pengolahan rapor.
15. Pemeriksaan dan pengesahan rapor.
16. Penerbitan rapor PDF.
17. Monitoring akademik.
18. Laporan dan arsip akademik.
19. Audit aktivitas pengguna.

---

# BAB 2. IDENTITAS DAN KONSEP PRODUK

## 2.1 Identitas Brand

Nama: MQ-Akademik

Deskripsi: School Academic Management System.

Tagline: Digitalisasi Akademik, Integrasi Penilaian, dan Pelaporan Hasil Belajar.

## 2.2 Karakter Produk

MQ-Akademik harus memiliki karakter:

- Formal.
- Profesional.
- Modern.
- Minimalis.
- Institusional.
- Mudah dipahami.
- Konsisten.
- Responsif.

## 2.3 Identitas Visual

Warna utama:

| Elemen | Kode Warna |
|---|---|
| Primary Blue | #206BC4 |
| Dark Blue | #1B4F91 |
| Light Blue | #E8F1FC |
| Success | #2FB344 |
| Warning | #F59F00 |
| Background | #F5F7FA |
| Surface | #FFFFFF |
| Text Primary | #344054 |
| Text Secondary | #667085 |
| Border | #E5E7EB |

Tipografi:
- Inter.
- Plus Jakarta Sans.

Ikon:
- Lucide React.

Logo:
- Menggunakan identitas MQ.
- Dapat berupa kombinasi buku, pendidikan, dan simbol akademik.
- Logo sekolah dapat diunggah melalui pengaturan sistem.

---

# BAB 3. PENGGUNA DAN HAK AKSES

Sistem menggunakan Role-Based Access Control (RBAC) dan Permission-Based Access Control.

## 3.1 Super Administrator

Hak akses:
- Mengelola seluruh pengguna.
- Mengelola role dan permission.
- Mengelola konfigurasi sistem.
- Mengelola profil sekolah.
- Mengelola seluruh data akademik.
- Mengakses seluruh jenjang.
- Melihat seluruh aktivitas.
- Mengelola pengaturan keamanan.
- Mengelola backup dan arsip.

## 3.2 Administrator / Operator Sekolah

Hak akses:
- Mengelola data siswa.
- Mengelola data guru.
- Mengelola kelas.
- Mengelola mata pelajaran.
- Mengelola tahun ajaran.
- Mengelola semester.
- Mengelola pembagian tugas mengajar.
- Mengelola data akademik.
- Memantau kelengkapan nilai.
- Mengelola arsip rapor.

Administrator hanya dapat melakukan tindakan sesuai permission yang diberikan.

## 3.3 Kepala Sekolah

Hak akses:
- Melihat dashboard akademik.
- Memantau aktivitas pengisian nilai.
- Melihat rekap nilai.
- Melihat perkembangan akademik.
- Memeriksa rapor.
- Menyetujui atau mengembalikan rapor.
- Melakukan pengesahan rapor.
- Mengunduh laporan.
- Melihat histori akademik.

## 3.4 Guru Mata Pelajaran

Hak akses:
- Melihat kelas yang diajar.
- Melihat daftar siswa.
- Melihat mata pelajaran yang diampu.
- Menginput nilai.
- Mengedit nilai sesuai periode.
- Menginput deskripsi capaian.
- Mengimpor nilai dari Excel.
- Mengekspor nilai.
- Mengirim nilai untuk diperiksa.
- Melihat status pengumpulan nilai.

Guru hanya dapat mengakses kelas dan mata pelajaran yang menjadi tanggung jawabnya.

## 3.5 Wali Kelas

Hak akses:
- Melihat seluruh siswa dalam kelas.
- Melihat nilai seluruh mata pelajaran di kelasnya.
- Memeriksa kelengkapan nilai.
- Memeriksa identitas siswa.
- Menginput catatan wali kelas.
- Menginput rekap kehadiran jika diaktifkan.
- Memeriksa rapor.
- Mengajukan rapor kepada kepala sekolah.
- Mengunduh rapor kelas.

## 3.6 Siswa

Hak akses opsional:
- Melihat profil sendiri.
- Melihat nilai yang telah dipublikasikan.
- Melihat rapor.
- Mengunduh rapor PDF.
- Melihat histori rapor.

Siswa tidak dapat mengubah data penilaian.

## 3.7 Orang Tua / Wali Murid

Hak akses opsional:
- Melihat informasi siswa yang menjadi tanggung jawabnya.
- Melihat rapor yang telah diterbitkan.
- Mengunduh rapor.
- Melihat informasi akademik.
- Menerima notifikasi penerbitan rapor.

Akun orang tua harus terhubung dengan identitas siswa yang sah.

## 3.8 Permission Matrix

| Modul | Super Admin | Operator | Kepala Sekolah | Guru | Wali Kelas |
|---|---|---|---|---|---|
| Dashboard | Full | Full | View | View | View |
| Data Guru | Full | CRUD | View | Self | View |
| Data Siswa | Full | CRUD | View | View | Class |
| Data Kelas | Full | CRUD | View | View | Class |
| Mata Pelajaran | Full | CRUD | View | View | View |
| Input Nilai | Full | Monitor | View | Assigned | Class |
| Pengolahan Rapor | Full | Manage | Approve | View | Review |
| Pengesahan | Full | Configurable | Approve | - | Submit |
| Laporan | Full | Full | Full | Assigned | Class |
| Pengaturan | Full | Limited | - | - | - |

Semua hak akses harus diperiksa kembali di backend, bukan hanya dengan menyembunyikan menu di frontend.

---

# BAB 4. MODUL DAN FITUR FUNGSIONAL

## 4.1 Authentication & User Management

Fitur:
- Login.
- Logout.
- Refresh token.
- Ubah password.
- Lupa password.
- Reset password.
- Manajemen akun.
- Manajemen role.
- Manajemen permission.
- Aktivasi dan deaktivasi akun.
- Riwayat login.

Persyaratan:
- Password di-hash menggunakan algoritma yang aman.
- Refresh token dikelola secara aman.
- Akun yang dinonaktifkan tidak dapat login.
- Session dapat dicabut oleh administrator.
- Sistem memiliki proteksi brute force.

## 4.2 Dashboard

Dashboard menjadi halaman utama setelah pengguna login.

### Dashboard Super Admin / Operator

Menampilkan:
- Total siswa aktif.
- Total guru aktif.
- Total kelas.
- Total mata pelajaran.
- Jenjang SD.
- Jenjang SMP.
- Tahun ajaran aktif.
- Semester aktif.
- Statistik pengisian nilai.
- Persentase kelengkapan rapor.
- Aktivitas terbaru.

### Dashboard Kepala Sekolah

Menampilkan:
- Ringkasan akademik.
- Statistik jumlah siswa.
- Statistik guru.
- Progres pengisian nilai.
- Progres pengolahan rapor.
- Daftar rapor menunggu persetujuan.
- Rekapitulasi hasil belajar.

### Dashboard Guru

Menampilkan:
- Kelas yang diampu.
- Mata pelajaran yang diajar.
- Jumlah siswa.
- Nilai belum lengkap.
- Penilaian yang masih berupa draft.
- Deadline pengumpulan nilai.
- Status penilaian.

### Dashboard Wali Kelas

Menampilkan:
- Identitas kelas.
- Jumlah siswa.
- Daftar mata pelajaran.
- Progres nilai setiap mata pelajaran.
- Rapor belum lengkap.
- Rapor menunggu pemeriksaan.
- Status pengajuan rapor.

Dashboard harus bersifat dinamis berdasarkan data sebenarnya.

## 4.3 Manajemen Profil Sekolah

Fitur:
- Nama resmi sekolah.
- Logo sekolah.
- Jenjang pendidikan.
- NPSN jika tersedia.
- Alamat.
- Nomor telepon.
- Email.
- Nama kepala sekolah.
- Identitas penandatangan.
- Informasi tambahan.

Data ini digunakan untuk kebutuhan tampilan aplikasi dan dokumen rapor.

## 4.4 Manajemen Data Guru

Field:
- NIP jika tersedia.
- NUPTK jika tersedia.
- Nama lengkap.
- Jenis kelamin.
- Tempat lahir.
- Tanggal lahir.
- Alamat.
- Nomor telepon.
- Email.
- Pendidikan terakhir.
- Jabatan.
- Status kepegawaian.
- Status aktif.
- Akun pengguna.

Fitur:
- Tambah guru.
- Edit guru.
- Detail guru.
- Hapus dengan konfirmasi.
- Impor Excel.
- Ekspor Excel.
- Pencarian.
- Filter.
- Pagination.
- Riwayat penugasan mengajar.

## 4.5 Manajemen Data Siswa

Field:
- NIS.
- NISN.
- Nama lengkap.
- Jenis kelamin.
- Tempat lahir.
- Tanggal lahir.
- Agama jika diperlukan oleh kebijakan sekolah.
- Alamat.
- Nama orang tua/wali.
- Nomor telepon orang tua.
- Tahun masuk.
- Jenjang.
- Status siswa.
- Foto siswa jika diperlukan.

Fitur:
- CRUD siswa.
- Impor Excel.
- Ekspor Excel.
- Pencarian.
- Filter kelas.
- Filter jenjang.
- Filter status.
- Detail histori akademik.
- Mutasi kelas.
- Kelulusan.
- Alumni.

Data historis siswa tidak boleh hilang ketika siswa naik kelas atau lulus.

## 4.6 Manajemen Jenjang dan Tingkat

Sistem mendukung dua jenjang:

SD:
- Kelas I.
- Kelas II.
- Kelas III.
- Kelas IV.
- Kelas V.
- Kelas VI.

SMP:
- Kelas VII.
- Kelas VIII.
- Kelas IX.

Jenjang harus dapat dikembangkan melalui konfigurasi, bukan ditanam secara permanen dalam kode.

## 4.7 Manajemen Kelas

Field:
- Nama kelas.
- Jenjang.
- Tingkat.
- Tahun ajaran.
- Wali kelas.
- Kapasitas siswa.
- Status kelas.

Fitur:
- Membuat kelas.
- Mengedit kelas.
- Menentukan wali kelas.
- Menambahkan siswa.
- Mengeluarkan siswa.
- Melihat daftar siswa.
- Riwayat kelas.
- Rekap jumlah siswa.

Satu siswa hanya boleh memiliki satu penempatan kelas aktif pada periode akademik yang sama.

## 4.8 Manajemen Mata Pelajaran

Field:
- Kode mata pelajaran.
- Nama mata pelajaran.
- Jenjang.
- Tingkat kelas.
- Kelompok mata pelajaran.
- Deskripsi.
- Status aktif.

Fitur:
- CRUD mata pelajaran.
- Pengelompokan.
- Pengaturan mata pelajaran berdasarkan jenjang.
- Pengaturan mata pelajaran berdasarkan tingkat.
- Pengaturan urutan tampil di rapor.

## 4.9 Tahun Ajaran dan Semester

Fitur:
- Tambah tahun ajaran.
- Edit tahun ajaran.
- Aktifkan tahun ajaran.
- Semester ganjil.
- Semester genap.
- Periode input nilai.
- Periode pemeriksaan rapor.
- Periode penerbitan rapor.
- Penguncian periode akademik.

Ketentuan:
- Satu periode aktif harus jelas untuk setiap jenjang.
- Histori tahun ajaran tidak boleh dihapus sembarangan.
- Nilai semester sebelumnya tetap dapat dilihat.
- Perubahan status harus dicatat.

## 4.10 Pembagian Tugas Mengajar

Administrator dapat menentukan:
- Guru pengampu.
- Mata pelajaran.
- Jenjang.
- Tingkat.
- Kelas.
- Tahun ajaran.
- Semester.

Sistem harus mendukung satu guru mengajar beberapa kelas.

Guru hanya dapat melakukan input nilai sesuai penugasan aktif.

## 4.11 Assessment Management

Modul inti untuk mengelola proses penilaian siswa.

### Komponen Penilaian

Sistem mendukung:
- Tugas.
- Penilaian formatif.
- Penilaian sumatif.
- Praktik.
- Proyek.
- Komponen tambahan sesuai kebijakan sekolah.

Komponen harus dapat diatur oleh administrator.

### Pengaturan Penilaian

Administrator dapat mengatur:
- Nama komponen.
- Bobot komponen.
- Rentang nilai.
- Jumlah penilaian.
- Formula perhitungan.
- Aturan pembulatan.
- Periode penilaian.
- Status aktif.

Formula tidak boleh ditentukan secara permanen oleh developer.

### Input Nilai

Tampilan tabel:

| No | Nama Siswa | Tugas | Formatif | Sumatif | Nilai Akhir |
|---|---|---:|---:|---:|---:|
| 1 | Siswa A | 85 | 88 | 90 | Otomatis |
| 2 | Siswa B | 80 | 82 | 85 | Otomatis |
| 3 | Siswa C | 90 | 88 | 92 | Otomatis |

Fitur:
- Input nilai langsung pada tabel.
- Keyboard navigation.
- Validasi rentang nilai.
- Simpan draft.
- Simpan perubahan.
- Impor Excel.
- Ekspor Excel.
- Pencarian siswa.
- Filter kelas.
- Filter mata pelajaran.
- Status kelengkapan.
- Riwayat perubahan nilai.

### Validasi Nilai

- Nilai tidak boleh melebihi rentang yang dikonfigurasi.
- Nilai tidak boleh berisi data yang tidak valid.
- Komponen wajib harus lengkap sebelum pengajuan.
- Nilai harus terhubung dengan siswa, kelas, guru, dan periode yang benar.
- Perubahan nilai harus dicatat.

### Perhitungan Nilai

Perhitungan nilai akhir dilakukan di backend.

Contoh formula ilustratif:

Nilai Akhir = (Nilai Tugas × Bobot Tugas) + (Nilai Formatif × Bobot Formatif) + (Nilai Sumatif × Bobot Sumatif).

Bobot harus memenuhi aturan konfigurasi sekolah.

Contoh ini hanya ilustrasi, bukan ketentuan penilaian resmi MQ.

Gunakan Decimal pada database untuk menghindari kesalahan presisi.

## 4.12 Learning Description

Modul deskripsi capaian pembelajaran.

Fitur:
- Input deskripsi manual.
- Template deskripsi.
- Pengaturan deskripsi per mata pelajaran.
- Deskripsi berdasarkan capaian siswa.
- Preview deskripsi.
- Edit sebelum penguncian nilai.

Deskripsi harus dapat mencerminkan kemampuan dan perkembangan siswa, bukan sekadar kalimat otomatis yang sama untuk semua siswa.

## 4.13 Report Card Management

Modul utama untuk menghasilkan rapor.

### Komponen Rapor

1. Logo dan identitas sekolah.
2. Nama sekolah.
3. Identitas peserta didik.
4. NIS dan NISN.
5. Jenjang.
6. Kelas.
7. Semester.
8. Tahun ajaran.
9. Daftar mata pelajaran.
10. Nilai akhir.
11. Deskripsi capaian.
12. Catatan wali kelas.
13. Rekap kehadiran jika digunakan.
14. Ekstrakurikuler jika digunakan.
15. Pengesahan kepala sekolah.
16. Tanggal penerbitan.

### Fitur Rapor

- Preview rapor.
- Generate PDF.
- Download PDF.
- Print.
- Cetak seluruh kelas.
- Arsip rapor.
- Filter semester.
- Filter tahun ajaran.
- Histori penerbitan.
- Penguncian rapor.

Format rapor harus dapat dikonfigurasi berdasarkan format yang digunakan Sekolah MQ.

Jangan menganggap seluruh format rapor SD dan SMP pasti sama.

## 4.14 Approval Workflow

Alur pemeriksaan:

1. Guru menyelesaikan nilai.
2. Guru mengajukan nilai.
3. Wali kelas memeriksa kelengkapan.
4. Wali kelas mengajukan rapor.
5. Kepala sekolah memeriksa rapor.
6. Kepala sekolah menyetujui atau mengembalikan.
7. Rapor disahkan.
8. Rapor diterbitkan.
9. Rapor diarsipkan.

Setiap tahapan memiliki:
- Status.
- Pengguna yang melakukan tindakan.
- Waktu tindakan.
- Catatan.
- Riwayat perubahan.

## 4.15 Monitoring Akademik

Menampilkan:
- Persentase pengisian nilai.
- Guru belum mengisi nilai.
- Kelas belum lengkap.
- Mata pelajaran belum lengkap.
- Nilai yang menunggu pemeriksaan.
- Rapor menunggu persetujuan.
- Rapor sudah diterbitkan.

Filter:
- Jenjang.
- Tingkat.
- Kelas.
- Guru.
- Mata pelajaran.
- Tahun ajaran.
- Semester.

## 4.16 Reporting & Export

Laporan:
- Rekap nilai siswa.
- Rekap nilai kelas.
- Rekap nilai mata pelajaran.
- Rekap nilai per jenjang.
- Rekap nilai per semester.
- Rekap pengisian guru.
- Rekap penerbitan rapor.
- Laporan perkembangan akademik.

Format:
- PDF.
- Excel.
- Print.

## 4.17 Notification Center

Notifikasi internal:
- Periode input nilai dibuka.
- Batas pengumpulan nilai.
- Nilai belum lengkap.
- Nilai dikembalikan.
- Nilai disetujui.
- Rapor menunggu pemeriksaan.
- Rapor disahkan.
- Rapor diterbitkan.

Notifikasi harus dapat dibaca dan memiliki status sudah/belum dibaca.

## 4.18 Activity Log

Mencatat:
- Login.
- Logout.
- Tambah data.
- Edit data.
- Hapus data.
- Perubahan nilai.
- Pengajuan nilai.
- Persetujuan rapor.
- Pengesahan rapor.
- Ekspor data.

Audit log tidak boleh dapat diubah secara bebas oleh pengguna biasa.

---

# BAB 5. ALUR BISNIS SISTEM

## 5.1 Alur Awal Tahun Ajaran

1. Administrator membuat tahun ajaran.
2. Administrator membuat semester.
3. Administrator memperbarui data guru.
4. Administrator memperbarui data siswa.
5. Administrator membuat kelas.
6. Administrator menempatkan siswa.
7. Administrator menetapkan wali kelas.
8. Administrator mengatur mata pelajaran.
9. Administrator menetapkan guru pengampu.
10. Sistem siap digunakan.

## 5.2 Alur Input Nilai

1. Guru login.
2. Guru membuka dashboard.
3. Guru memilih kelas.
4. Guru memilih mata pelajaran.
5. Sistem menampilkan daftar siswa.
6. Guru menginput nilai.
7. Guru menyimpan draft.
8. Sistem melakukan validasi.
9. Guru melengkapi seluruh komponen wajib.
10. Guru mengajukan nilai.
11. Sistem mengubah status menjadi Diajukan.

## 5.3 Alur Pemeriksaan Rapor

1. Wali kelas login.
2. Wali kelas membuka kelas yang menjadi tanggung jawabnya.
3. Sistem menampilkan progres penilaian.
4. Wali kelas memeriksa nilai setiap mata pelajaran.
5. Wali kelas mengisi catatan.
6. Wali kelas memeriksa identitas siswa.
7. Wali kelas mengajukan rapor.
8. Kepala sekolah melakukan pemeriksaan.
9. Kepala sekolah menyetujui atau mengembalikan.
10. Rapor disahkan dan diterbitkan.

## 5.4 Status Penilaian

- Draft.
- In Progress.
- Submitted.
- Revision Required.
- Approved.
- Locked.

## 5.5 Status Rapor

- Not Started.
- In Review.
- Waiting Approval.
- Revision Required.
- Approved.
- Published.
- Archived.

Perubahan status harus melalui aturan transisi yang ditentukan backend.

---

# BAB 6. UI/UX REQUIREMENTS

## 6.1 Design Direction

Gunakan konsep Government Education Dashboard.

Desain harus:
- Bersih.
- Formal.
- Minimalis.
- Profesional.
- Konsisten.
- Mudah dipahami guru.
- Nyaman untuk penggunaan jangka panjang.

Hindari:
- Gradient berlebihan.
- Warna terlalu mencolok.
- Animasi berlebihan.
- Terlalu banyak card.
- Layout yang padat.
- Penggunaan ikon tanpa fungsi.

## 6.2 Layout Utama

Sidebar:
- Logo MQ-Akademik.
- Dashboard.
- Data Master.
- Data Akademik.
- Penilaian.
- Rapor.
- Monitoring.
- Laporan.
- Pengaturan.

Topbar:
- Breadcrumb.
- Tahun ajaran aktif.
- Semester aktif.
- Notifikasi.
- Profil pengguna.
- Logout.

Main Content:
- Page title.
- Page description.
- Filter.
- Statistik.
- Tabel.
- Form.
- Pagination.

## 6.3 Reusable Components

Buat komponen:
- AppSidebar.
- AppHeader.
- Breadcrumb.
- PageHeader.
- StatCard.
- DataTable.
- SearchInput.
- FilterDropdown.
- FormField.
- FormDialog.
- ConfirmationDialog.
- StatusBadge.
- Pagination.
- EmptyState.
- LoadingState.
- ErrorState.
- NotificationDropdown.

## 6.4 Responsive Design

Aplikasi harus mendukung:
- Desktop.
- Laptop.
- Tablet.
- Smartphone.

Tabel input nilai harus memiliki pengalaman penggunaan yang baik di perangkat kecil.

Gunakan horizontal scrolling atau tampilan alternatif yang sesuai, bukan memaksakan seluruh kolom dalam layar sempit.

## 6.5 UX Requirements

- Setiap aksi memiliki feedback.
- Form memiliki validasi.
- Tombol memiliki loading state.
- Tabel memiliki empty state.
- Error ditampilkan dengan bahasa yang mudah dipahami.
- Hapus data memerlukan konfirmasi.
- Data yang belum disimpan harus memiliki peringatan ketika pengguna meninggalkan halaman.

---

# BAB 7. TECHNICAL ARCHITECTURE

## 7.1 Architecture Overview

Gunakan arsitektur frontend dan backend terpisah.

Frontend:
React + TypeScript + Vite.

Backend:
Node.js + NestJS + TypeScript.

Database:
PostgreSQL.

ORM:
Prisma.

Komunikasi:
REST API menggunakan JSON.

## 7.2 Frontend Stack

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- shadcn/ui.
- React Router.
- TanStack Query.
- Axios.
- React Hook Form.
- Zod.
- Recharts.
- TanStack Table.
- Lucide React.

## 7.3 Backend Stack

- Node.js LTS.
- NestJS.
- TypeScript.
- Prisma ORM.
- PostgreSQL.
- Passport.
- JWT.
- bcrypt atau Argon2.
- class-validator.
- class-transformer.
- Swagger.
- ExcelJS.
- PDF generation library.
- Pino atau NestJS Logger.

## 7.4 Backend Architecture

Gunakan modular architecture.

Setiap modul memiliki:
- Module.
- Controller.
- Service.
- DTO.
- Guards.
- Policies jika diperlukan.

Controller hanya menangani request dan response.

Business logic berada dalam service.

Akses database dilakukan melalui Prisma Service.

## 7.5 Frontend Architecture

Gunakan feature-based architecture.

Pisahkan:
- Pages.
- Components.
- Layouts.
- Features.
- Hooks.
- Services.
- Types.
- Utils.
- Routes.

Hindari komponen React yang terlalu besar.

Gunakan reusable components dan typed API services.

## 7.6 API Versioning

Semua endpoint menggunakan prefix:

/api/v1/

Dokumentasikan seluruh endpoint melalui Swagger.

## 7.7 API Response Standard

Format sukses:

{
  "success": true,
  "message": "Data berhasil diproses",
  "data": {},
  "meta": null
}

Format error:

{
  "success": false,
  "message": "Terjadi kesalahan",
  "errors": {},
  "statusCode": 422
}

Gunakan HTTP status code yang sesuai.

---

# BAB 8. DATABASE DESIGN

## 8.1 Database

Nama database:

mq_akademik

Engine:
PostgreSQL.

ORM:
Prisma.

Primary Key:
UUID.

## 8.2 Daftar Entitas Utama

### Authentication
1. users
2. roles
3. permissions
4. user_roles
5. role_permissions
6. refresh_tokens

### School
7. school_profiles
8. education_levels
9. system_settings

### Human Resources
10. teachers
11. teacher_assignments

### Students
12. students
13. parents
14. student_guardians

### Academic Structure
15. academic_years
16. semesters
17. grades
18. classrooms
19. classroom_students
20. subjects
21. subject_groups
22. teaching_assignments

### Assessment
23. assessment_components
24. assessment_schemes
25. assessment_weights
26. assessments
27. student_assessments
28. student_final_grades
29. learning_descriptions

### Report Cards
30. report_cards
31. report_card_details
32. report_card_approvals
33. report_card_templates
34. report_card_publications

### Supporting Modules
35. attendance_summaries
36. extracurriculars
37. student_extracurriculars
38. notifications
39. activity_logs
40. file_attachments

## 8.3 Database Requirements

- Gunakan UUID sebagai primary key entitas utama.
- Gunakan foreign key.
- Gunakan index untuk pencarian.
- Gunakan unique constraints.
- Gunakan Decimal/Numeric untuk nilai.
- Gunakan JSONB hanya untuk konfigurasi fleksibel.
- Gunakan database transactions.
- Gunakan soft delete untuk data yang membutuhkan histori.
- Gunakan created_at dan updated_at.
- Gunakan deleted_at apabila soft delete diperlukan.
- Gunakan migration melalui Prisma.

## 8.4 Relasi Penting

- Satu guru dapat memiliki banyak penugasan mengajar.
- Satu kelas memiliki banyak siswa.
- Satu siswa dapat memiliki histori kelas.
- Satu mata pelajaran dapat diajarkan di beberapa kelas.
- Satu guru dapat mengajar beberapa mata pelajaran.
- Satu siswa memiliki banyak hasil penilaian.
- Satu siswa memiliki banyak rapor.
- Satu rapor memiliki banyak detail mata pelajaran.
- Satu rapor memiliki histori persetujuan.

Relasi harus mempertimbangkan tahun ajaran dan semester agar data historis tetap akurat.

## 8.5 Data Integrity

Sistem harus mencegah:
- Penilaian ganda.
- Penempatan siswa ganda pada periode yang sama.
- Penugasan guru yang tidak valid.
- Penghapusan data yang masih memiliki relasi penting.
- Penerbitan rapor dengan nilai wajib yang belum lengkap.

---

# BAB 9. SECURITY REQUIREMENTS

Implementasikan:

1. Authentication.
2. Authorization.
3. RBAC.
4. Password hashing.
5. Secure token handling.
6. CSRF protection jika menggunakan cookie authentication.
7. XSS protection.
8. SQL injection prevention.
9. Request validation.
10. Rate limiting.
11. CORS configuration.
12. Secure HTTP headers.
13. Audit logging.
14. Session revocation.
15. Database backup.
16. HTTPS.

## 9.1 Token Management

Rekomendasi:
- Access token berumur pendek.
- Refresh token berumur lebih panjang.
- Refresh token disimpan secara aman.
- Refresh token disimpan dalam bentuk hash di database.
- Gunakan HttpOnly, Secure, SameSite cookie untuk refresh token.
- Terapkan rotasi refresh token.
- Sediakan mekanisme pencabutan session.

## 9.2 Data Privacy

- Data siswa hanya dapat diakses pengguna berwenang.
- Guru hanya mengakses siswa dalam penugasannya.
- Wali kelas hanya mengakses kelas tanggung jawabnya.
- Siswa hanya dapat melihat data sendiri.
- Orang tua hanya dapat melihat anak yang terhubung dengannya.
- Ekspor data harus dicatat.
- Informasi sensitif tidak boleh ditampilkan sembarangan.

## 9.3 Audit Trail

Catat:
- User ID.
- Action.
- Entity.
- Entity ID.
- Timestamp.
- IP address jika tersedia.
- Informasi perubahan sebelum dan sesudah untuk tindakan yang relevan.

---

# BAB 10. NON-FUNCTIONAL REQUIREMENTS

## 10.1 Performance

- Gunakan pagination.
- Optimalkan query database.
- Hindari N+1 query.
- Gunakan caching untuk data referensi.
- Optimalkan pemrosesan laporan.
- Gunakan background jobs untuk proses berat jika diperlukan.

## 10.2 Reliability

- Gunakan database transaction.
- Backup berkala.
- Logging terstruktur.
- Error handling.
- Validasi data.
- Mekanisme pemulihan dari kegagalan proses.

## 10.3 Maintainability

- TypeScript strict mode.
- Modular architecture.
- Clean code.
- Dokumentasi API.
- Automated testing.
- Konsistensi penamaan.
- Reusable components.

## 10.4 Scalability

Sistem harus mampu dikembangkan untuk:
- Peningkatan jumlah siswa.
- Penambahan kelas.
- Penambahan guru.
- Penambahan tahun ajaran.
- Penambahan fitur akademik.
- Portal orang tua dan siswa.

## 10.5 Availability

Sediakan mekanisme monitoring aplikasi, backup, dan pemulihan layanan.

Target operasional dan kapasitas infrastruktur ditetapkan setelah mengetahui jumlah pengguna dan kondisi server sekolah.

---

# BAB 11. API ENDPOINT SPECIFICATION

Seluruh endpoint menggunakan /api/v1/.

## Authentication

POST /auth/login  
POST /auth/logout  
POST /auth/refresh  
POST /auth/forgot-password  
POST /auth/reset-password  
GET /auth/me

## Users

GET /users  
POST /users  
GET /users/:id  
PATCH /users/:id  
DELETE /users/:id

## Teachers

GET /teachers  
POST /teachers  
GET /teachers/:id  
PATCH /teachers/:id  
DELETE /teachers/:id

## Students

GET /students  
POST /students  
GET /students/:id  
PATCH /students/:id  
DELETE /students/:id

## Classrooms

GET /classrooms  
POST /classrooms  
GET /classrooms/:id  
PATCH /classrooms/:id  
DELETE /classrooms/:id

## Subjects

GET /subjects  
POST /subjects  
PATCH /subjects/:id  
DELETE /subjects/:id

## Academic Years

GET /academic-years  
POST /academic-years  
PATCH /academic-years/:id  
POST /academic-years/:id/activate

## Teaching Assignments

GET /teaching-assignments  
POST /teaching-assignments  
PATCH /teaching-assignments/:id  
DELETE /teaching-assignments/:id

## Assessments

GET /assessments  
POST /assessments  
GET /assessments/:id  
PATCH /assessments/:id  
POST /assessments/:id/submit  
POST /assessments/:id/return  
POST /assessments/:id/approve

## Student Grades

GET /student-grades  
POST /student-grades  
PATCH /student-grades/:id  
POST /student-grades/import  
GET /student-grades/export

## Report Cards

GET /report-cards  
GET /report-cards/:id  
POST /report-cards/generate  
POST /report-cards/:id/submit  
POST /report-cards/:id/approve  
POST /report-cards/:id/return  
POST /report-cards/:id/publish  
GET /report-cards/:id/pdf

## Reports

GET /reports/academic-summary  
GET /reports/grade-summary  
GET /reports/teacher-progress  
GET /reports/report-card-progress

## Notifications

GET /notifications  
PATCH /notifications/:id/read  
POST /notifications/read-all

Semua endpoint harus memiliki validasi, permission, error handling, dan dokumentasi Swagger.

---

# BAB 12. DEVELOPMENT ROADMAP

Pengembangan dilakukan secara bertahap.

## Phase 0 — Project Planning

- Analisis PRD.
- Finalisasi kebutuhan.
- Technical architecture.
- ERD.
- API design.
- UI/UX planning.
- Penetapan standar coding.

Output:
Dokumentasi arsitektur dan perencanaan.

## Phase 1 — Project Foundation

Frontend:
- Setup React.
- Setup TypeScript.
- Setup Vite.
- Setup Tailwind.
- Setup shadcn/ui.
- Setup routing.
- Setup layout.
- Setup API client.

Backend:
- Setup NestJS.
- Setup PostgreSQL.
- Setup Prisma.
- Setup Swagger.
- Setup environment.
- Setup logging.
- Setup exception handling.

Output:
Aplikasi dasar berhasil berjalan.

## Phase 2 — Authentication & RBAC

- Login.
- Logout.
- Refresh token.
- User management.
- Role management.
- Permission management.
- Protected routes.
- Backend guards.

Output:
Sistem login dan hak akses berfungsi.

## Phase 3 — Master Data

- Profil sekolah.
- Data guru.
- Data siswa.
- Data kelas.
- Data mata pelajaran.
- Tahun ajaran.
- Semester.
- Jenjang.
- Pembagian tugas mengajar.

Output:
Seluruh data master dapat dikelola.

## Phase 4 — Assessment Management

- Pengaturan komponen nilai.
- Pengaturan bobot.
- Input nilai.
- Validasi nilai.
- Perhitungan nilai.
- Deskripsi capaian.
- Import Excel.
- Export Excel.
- Pengajuan nilai.

Output:
Sistem penilaian dapat digunakan oleh guru.

## Phase 5 — Report Card Management

- Pengolahan rapor.
- Preview rapor.
- Catatan wali kelas.
- Pemeriksaan rapor.
- Persetujuan kepala sekolah.
- Pengesahan.
- Penerbitan PDF.
- Arsip rapor.

Output:
Rapor digital berhasil diterbitkan.

## Phase 6 — Monitoring & Reporting

- Dashboard akademik.
- Monitoring pengisian nilai.
- Monitoring rapor.
- Rekapitulasi nilai.
- Laporan akademik.
- Notification center.
- Activity log.

Output:
Monitoring akademik terintegrasi.

## Phase 7 — Quality Assurance

- Unit testing.
- Integration testing.
- API testing.
- Permission testing.
- Security testing.
- Performance testing.
- Responsive testing.
- UAT.

Output:
Aplikasi siap untuk deployment setelah dinyatakan lolos pengujian.

## Phase 8 — Deployment

- Konfigurasi server.
- Setup PostgreSQL.
- Setup environment production.
- Build React.
- Deploy NestJS.
- Konfigurasi Nginx.
- HTTPS.
- Database migration.
- Backup.
- Monitoring.

Output:
MQ-Akademik berjalan pada server produksi.

---

# BAB 13. TESTING REQUIREMENTS

## 13.1 Authentication Testing

- Login berhasil.
- Login gagal.
- Logout.
- Refresh token.
- Session expired.
- Akun nonaktif.
- Password reset.

## 13.2 Authorization Testing

- Guru tidak dapat mengakses kelas lain.
- Wali kelas tidak dapat mengakses kelas yang bukan tanggung jawabnya.
- Siswa tidak dapat melihat rapor siswa lain.
- Operator tidak dapat melakukan tindakan tanpa permission.
- Kepala sekolah dapat mengesahkan sesuai kewenangan.

## 13.3 Assessment Testing

- Nilai valid.
- Nilai tidak valid.
- Nilai kosong.
- Nilai duplikat.
- Perhitungan bobot.
- Pembulatan.
- Perubahan nilai.
- Penguncian nilai.
- Import Excel.

## 13.4 Report Card Testing

- Rapor lengkap.
- Rapor tidak lengkap.
- Rapor PDF.
- Format rapor.
- Pengesahan.
- Publikasi.
- Arsip semester.
- Histori rapor.

## 13.5 Database Testing

- Foreign key.
- Unique constraint.
- Transaction.
- Relasi data.
- Soft delete.
- Histori akademik.
- Migration dan rollback yang aman.

---

# BAB 14. ACCEPTANCE CRITERIA

Aplikasi versi awal dianggap memenuhi kebutuhan apabila:

1. Pengguna dapat login sesuai role.
2. Administrator dapat mengelola data guru.
3. Administrator dapat mengelola data siswa.
4. Administrator dapat mengelola kelas SD dan SMP.
5. Administrator dapat mengatur mata pelajaran.
6. Administrator dapat mengatur tahun ajaran.
7. Administrator dapat membagikan tugas mengajar.
8. Guru dapat melakukan input nilai.
9. Sistem dapat menghitung nilai akhir sesuai konfigurasi.
10. Sistem dapat memvalidasi nilai.
11. Guru dapat mengajukan nilai.
12. Wali kelas dapat memeriksa kelengkapan nilai.
13. Kepala sekolah dapat memeriksa dan mengesahkan rapor.
14. Sistem dapat menghasilkan rapor PDF.
15. Rapor dapat diarsipkan.
16. Sistem dapat menampilkan laporan akademik.
17. Sistem memiliki audit log.
18. Sistem memiliki pembatasan hak akses.
19. Sistem dapat digunakan melalui desktop dan smartphone.
20. Seluruh fitur utama terhubung dengan PostgreSQL.

---

# BAB 15. FUTURE DEVELOPMENT

Fitur yang dapat dikembangkan setelah versi awal:

1. Portal siswa.
2. Portal orang tua.
3. Sistem absensi siswa.
4. Sistem absensi guru.
5. Manajemen ekstrakurikuler.
6. Catatan perkembangan siswa.
7. Notifikasi WhatsApp.
8. QR Code verifikasi rapor.
9. Digital signature.
10. Sistem pembayaran sekolah.
11. Analisis perkembangan akademik.
12. Integrasi dengan sistem pendidikan eksternal.
13. Mobile application.

Fitur tersebut tidak boleh menghambat penyelesaian MVP.

---

# BAB 16. PROJECT STRUCTURE

Gunakan monorepo dengan struktur:

mq-akademik/
│
├── apps/
│   ├── frontend/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── assets/
│   │   │   ├── components/
│   │   │   ├── layouts/
│   │   │   ├── pages/
│   │   │   ├── features/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── routes/
│   │   │   ├── types/
│   │   │   ├── utils/
│   │   │   └── lib/
│   │   └── package.json
│   │
│   └── backend/
│       ├── src/
│       │   ├── auth/
│       │   ├── users/
│       │   ├── roles/
│       │   ├── permissions/
│       │   ├── students/
│       │   ├── teachers/
│       │   ├── classrooms/
│       │   ├── subjects/
│       │   ├── academic-years/
│       │   ├── assessments/
│       │   ├── report-cards/
│       │   ├── notifications/
│       │   ├── dashboard/
│       │   ├── common/
│       │   └── prisma/
│       └── package.json
│
├── packages/
│   └── shared-types/
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── docs/
│   ├── PRD.md
│   ├── ERD.md
│   ├── API.md
│   ├── ARCHITECTURE.md
│   └── DEPLOYMENT.md
│
├── .env.example
├── README.md
└── package.json

Struktur tersebut merupakan target organisasi project. OpenCode boleh menyesuaikan lokasi Prisma schema dan migration sesuai konfigurasi Prisma yang dipilih, asalkan konsisten.

---

# BAB 17. ENVIRONMENT CONFIGURATION

Contoh environment backend:

DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/mq_akademik?schema=public"

JWT_ACCESS_SECRET="CHANGE_THIS_SECRET"
JWT_REFRESH_SECRET="CHANGE_THIS_SECRET"

PORT=3000
NODE_ENV=development

FRONTEND_URL=http://localhost:5173

Jangan pernah menyimpan password database atau secret production di repository.

Buat .env.example tanpa kredensial asli.

---

# BAB 18. INSTRUCTIONS FOR OPENCODE

## 18.1 Role

Anda bertindak sebagai:

- Senior Software Architect.
- Senior React Developer.
- Senior NestJS Developer.
- PostgreSQL Database Engineer.
- UI/UX Engineer.
- QA Engineer.
- DevOps Engineer.

Tugas utama adalah membangun MQ-Akademik sesuai seluruh spesifikasi PRD.

## 18.2 Development Principles

1. Baca seluruh PRD sebelum coding.
2. Pahami seluruh kebutuhan bisnis.
3. Jangan langsung membuat seluruh aplikasi sekaligus.
4. Gunakan TypeScript strict mode.
5. Gunakan clean architecture dan modular design.
6. Terapkan separation of concerns.
7. Gunakan reusable components.
8. Gunakan database migrations.
9. Terapkan validasi pada frontend dan backend.
10. Terapkan authorization pada seluruh endpoint.
11. Hindari penggunaan any.
12. Jangan membuat fitur palsu.
13. Jangan menggunakan dummy data untuk menggantikan backend.
14. Jangan mengabaikan error.
15. Jangan menghapus data historis.
16. Dokumentasikan perubahan penting.

## 18.3 Database Rules

- Gunakan PostgreSQL.
- Gunakan Prisma ORM.
- Gunakan UUID.
- Gunakan foreign key.
- Gunakan Decimal untuk nilai.
- Gunakan transaksi untuk operasi penting.
- Gunakan migration.
- Buat seed awal secara aman.
- Jangan memasukkan kredensial asli ke repository.

## 18.4 Frontend Rules

- Gunakan React dan TypeScript.
- Gunakan Vite.
- Gunakan Tailwind CSS.
- Gunakan shadcn/ui.
- Gunakan React Router.
- Gunakan TanStack Query.
- Gunakan Axios.
- Gunakan React Hook Form.
- Gunakan Zod.
- Buat halaman responsif.
- Semua tombol harus berfungsi.
- Semua form harus terhubung ke API.
- Semua tabel harus menggunakan data backend.
- Gunakan loading, empty, success, dan error state.

## 18.5 Backend Rules

- Gunakan NestJS.
- Gunakan REST API.
- Gunakan Prisma.
- Gunakan DTO.
- Gunakan service layer.
- Gunakan guards.
- Gunakan decorators untuk permission.
- Gunakan Swagger.
- Gunakan centralized error handling.
- Gunakan structured logging.
- Gunakan transaction untuk proses akademik penting.

## 18.6 Business Rules

- Jangan menentukan kebijakan nilai sendiri.
- Jangan mengarang format rapor resmi sekolah.
- Jangan mengarang identitas sekolah.
- Jangan mengarang logo.
- Jangan mengarang nama guru.
- Jangan mengunci formula penilaian.
- Buat konfigurasi untuk kebutuhan yang belum dipastikan.
- Gunakan data awal yang dapat diubah administrator.
- Pertahankan histori akademik.

## 18.7 Quality Rules

Setiap fase harus:
- Dapat dijalankan.
- Memiliki database migration yang sesuai.
- Memiliki validasi.
- Memiliki pengujian.
- Tidak memiliki error kritis.
- Memiliki dokumentasi yang relevan.

Jangan menyatakan fitur selesai apabila belum diuji.

## 18.8 First Execution Task

Jangan langsung membangun keseluruhan aplikasi.

Mulai dengan:

1. Membaca dan menganalisis PRD.
2. Memeriksa lingkungan project.
3. Membuat technical architecture.
4. Membuat ERD.
5. Membuat database schema.
6. Menyusun role dan permission matrix.
7. Menyusun API endpoint.
8. Menyusun struktur folder.
9. Menyusun UI/UX wireframe.
10. Menyusun development roadmap.
11. Mengidentifikasi asumsi dan kebutuhan informasi yang belum tersedia.

Setelah selesai, tampilkan laporan analisis dan rencana implementasi.

Tunggu persetujuan sebelum memulai implementasi keseluruhan.

---

# BAB 19. PROJECT SUCCESS METRICS

Keberhasilan pengembangan MQ-Akademik diukur berdasarkan:

| Indikator | Target |
|---|---|
| Pengelolaan data master | Berfungsi |
| Input nilai | Berfungsi |
| Perhitungan nilai | Sesuai konfigurasi |
| Pemeriksaan rapor | Berfungsi |
| Pengesahan rapor | Berfungsi |
| Ekspor PDF | Berfungsi |
| Pengarsipan | Berfungsi |
| RBAC | Teruji |
| Audit log | Berfungsi |
| Responsive UI | Desktop dan mobile |
| Database integrity | Lulus pengujian |
| Dokumentasi | Tersedia |

---

# PENUTUP

MQ-Akademik dirancang sebagai platform pengelolaan akademik terintegrasi untuk Sekolah MQ pada jenjang SD dan SMP.

Prioritas utama pengembangan adalah membangun sistem yang stabil, aman, mudah digunakan, dan mampu mendukung proses penilaian serta penerbitan rapor secara digital.

Pengembangan dilakukan secara bertahap dengan mengutamakan kebutuhan utama sekolah, menjaga integritas data, dan memastikan setiap fitur memiliki fungsi nyata.

**PROJECT:** MQ-AKADEMIK  
**VERSION:** 1.0.0  
**PRIMARY STACK:** React + NestJS + PostgreSQL + Prisma  
**PLATFORM:** Web Application  
**TARGET:** Sekolah MQ — SD & SMP