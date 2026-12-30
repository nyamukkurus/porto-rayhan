# Portofolio Personal — Rayhan Maulana, S.T.

Website portofolio profesional, modern, dan responsif untuk **Rayhan Maulana, S.T.** (Lulusan S1 Teknik Informatika Universitas Muhammadiyah Prof. DR. HAMKA - UHAMKA).

Dirancang khusus dengan tema **Cybersecurity & Tech Dark Mode** (`slate-950` / `zinc-950`, aksen `emerald-400` & `cyan-400`, Google Fonts `Inter` & `JetBrains Mono`).

---

## 🚀 Fitur Unggulan

- **Cybersecurity & Tech Design System**: Tampilan dark mode bertema keamanan siber profesional dengan efek glow, glassmorphism, dan terminal Linux interaktif.
- **Filter Proyek Interaktif**: Tab filter kategori (Semua, Cybersecurity, Web Dev, Infrastruktur) dengan transisi animasi halus berbasis Vanilla JavaScript.
- **Modal Detail Proyek**: Jendela pop-up dinamis menampilkan deskripsi lengkap, metodologi audit (NIST SP 800-115, PTES), tautan publikasi jurnal IDEALIS, dan tautan GitHub.
- **Copy Email Instan**: Fitur salin alamat email ke clipboard dalam satu klik dilengkapi notifikasi toast modern.
- **Form Kontak Terintegrasi**: Formulir kontak interaktif yang siap disambungkan ke layanan Formspree, EmailJS, atau mailto fallback bawaan.
- **Responsif Sepenuhnya**: Tampilan optimal di perangkat smartphone, tablet, laptop, dan monitor desktop (Mobile-First Design).
- **Performa Cepat Tanpa Build Step**: Menggunakan HTML5 murni, Tailwind CSS via CDN, dan Vanilla JavaScript tanpa dependensi kompilasi yang rumit.

---

## 📁 Struktur Direktori

```text
porto-rayhan/
├── assets/
│   └── js/
│       └── main.js       # Data proyek, filter kategori, modal, toast, dan interaktivitas
│   └── docs/
│       └── CV RAYHAN.pdf # Berkas CV aktif yang ditautkan oleh tombol Unduh CV
├── index.html            # Halaman utama portofolio lengkap
└── README.md             # Dokumentasi proyek & panduan deployment
```

---

## 💻 Cara Menjalankan Secara Lokal

Ada beberapa cara mudah untuk menjalankan website ini di komputer lokal:

### Opsi 1: Buka Langsung di Browser
Cukup klik dua kali berkas `index.html` atau klik kanan > **Open with** > Google Chrome / Microsoft Edge / Firefox.

### Opsi 2: Menggunakan VS Code Live Server (Direkomendasikan)
1. Buka folder `porto-rayhan` di Visual Studio Code.
2. Pasang ekstensi **Live Server** (oleh Ritwick Dey).
3. Klik kanan pada berkas `index.html` dan pilih **Open with Live Server** (atau klik tombol **Go Live** di status bar kanan bawah).

### Opsi 3: Menggunakan Python Web Server
Jalankan perintah berikut di PowerShell atau terminal:
```powershell
python -m http.server 3000
```
Buka browser dan akses: `http://localhost:3000`

### Opsi 4: Menggunakan Node.js / npx serve
```bash
npx serve .
```

---

## 🌐 Panduan Deployment

### 1. Deploy ke GitHub Pages (Gratis & Cepat)
1. Inisialisasi git dan buat commit:
   ```bash
   git init
   git add .
   git commit -m "feat: inisialisasi portofolio Rayhan Maulana, S.T."
   ```
2. Buat repositori baru di GitHub (misal: `porto-rayhan` atau `username.github.io`).
3. Hubungkan repositori lokal ke remote GitHub:
   ```bash
   git remote add origin https://github.com/<username-github>/porto-rayhan.git
   git branch -M main
   git push -u origin main
   ```
4. Di halaman repositori GitHub Anda:
   - Masuk ke menu **Settings** > **Pages**.
   - Pada bagian **Build and deployment** > **Source**, pilih **Deploy from a branch**.
   - Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1-2 menit, website Anda akan live di alamat:
   `https://<username-github>.github.io/porto-rayhan/`

---

### 2. Deploy ke Vercel (Performa CDN Global)

#### Melalui Dashboard Vercel:
1. Buka [vercel.com](https://vercel.com) dan login dengan akun GitHub Anda.
2. Klik **Add New...** > **Project**.
3. Import repositori GitHub Anda.
4. Pada konfigurasi build, biarkan pengaturan default (Framework Preset: **Other**).
5. Klik tombol **Deploy**. Website portofolio langsung aktif dengan HTTPS otomatis.

#### Melalui Vercel CLI:
```bash
npm install -g vercel
vercel
```
Ikuti instruksi singkat di terminal untuk konfirmasi deployment.

---

## 📬 Konfigurasi Form Kontak (Formspree / EmailJS)

Formulir kontak pada [index.html](index.html) saat ini telah memiliki fallback otomatis ke protokol `mailto:`. Untuk menerima pesan langsung ke inbox email tanpa membuka aplikasi email klien:

### Integrasi Formspree (Gratis):
1. Daftar akun di [Formspree.io](https://formspree.io).
2. Buat formulir baru dan salin **Form Endpoint URL** (misal: `https://formspree.io/f/xv...`).
3. Karena `initContactForm()` saat ini memanggil `preventDefault()` dan menggunakan fallback `mailto:`, menambahkan atribut `action`/`method` saja tidak akan mengirim data ke Formspree.
4. Perbarui `initContactForm()` di [assets/js/main.js](assets/js/main.js) agar melakukan `fetch()` POST ke endpoint Formspree dengan `FormData`, lalu tampilkan toast sukses/error sesuai respons. Jika ingin memakai submit bawaan browser tanpa JavaScript, hapus `preventDefault()` dan tambahkan `action`/`method` pada form.

---

## 📄 Kustomisasi Berkas CV

Untuk mengaktifkan tombol **Unduh CV**:
1. Berkas aktif saat ini adalah `assets/docs/CV RAYHAN.pdf`.
2. Jika mengganti berkas, simpan PDF baru di `assets/docs/` dan gunakan nama file yang konsisten.
3. Ubah atribut `href` pada semua tombol "Unduh CV" di [index.html](index.html), dengan forward slash:
   ```html
   <a href="assets/docs/NAMA_FILE_CV.pdf" download="NAMA_FILE_CV.pdf" class="...">
     Unduh CV
   </a>
   ```

---

## 👤 Profil Pemilik Portofolio

- **Nama**: Rayhan Maulana, S.T.
- **Pendidikan**: S1 Teknik Informatika, Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)
- **Keahlian Utama**:
  - Junior Penetration Testing & Web Vulnerability Assessment (NIST SP 800-115, OWASP, PTES)
  - Full-Stack Web Development (Laravel, MySQL, Tailwind CSS, Supabase)
  - IT & Network Infrastructure (MikroTik RouterOS, Hikvision NVR/IPC, Structured Cabling)
- **Sertifikasi**:
  - MTCNA (MikroTik Certified Network Associate)
  - BNSP Junior Teknik Komputer dan Jaringan
  - HCSA-HACE (Hikvision Certified Security Associate)
  - MOS (Microsoft Office Specialist)
- **Domisili**: Jakarta Barat, DKI Jakarta, Indonesia
- **Email**: rayhanmaulanashodri19@gmail.com

---

© 2026 **Rayhan Maulana, S.T.** Hak Cipta Dilindungi.
