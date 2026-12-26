# Rudi Hartono — Personal Portfolio

Website portofolio pribadi dengan Next.js App Router, React, Tailwind CSS, dan Lucide icons.

## Menjalankan secara lokal

Persyaratan: Node.js 18.17+ dan npm.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Kustomisasi sebelum dipublikasikan

1. Edit `app/page.tsx` untuk memperbarui biografi, peran, proyek, kutipan, dan tautan media sosial.
2. Ganti email contoh `halo@rudielbugizi.my.id` dengan alamat email aktif.
3. Ganti tautan `#` pada LinkedIn, Instagram, dan GitHub dengan profil yang benar.
4. Tambahkan foto profil asli jika diinginkan. Desain awal menggunakan monogram RH agar tidak memakai foto atau identitas visual yang belum diberikan.
5. Periksa kembali deskripsi proyek dan riwayat jabatan agar sesuai dokumen/fakta yang ingin dipublikasikan.

## Deploy ke Vercel

### Cara termudah: GitHub
1. Buat repository baru di GitHub.
2. Unggah seluruh isi folder proyek ini.
3. Masuk ke https://vercel.com dan pilih **Add New → Project**.
4. Import repository GitHub.
5. Framework akan terdeteksi sebagai Next.js. Klik **Deploy**.

### Hubungkan domain
1. Di proyek Vercel buka **Settings → Domains**.
2. Tambahkan `rudielbugizi.my.id`.
3. Ikuti instruksi DNS yang ditampilkan Vercel di penyedia domain.
4. Setelah DNS tervalidasi, Vercel mengaktifkan HTTPS.

Untuk subdomain opini, tambahkan `opini.rudielbugizi.my.id` pada proyek terpisah dan arahkan DNS sesuai instruksi Vercel.

## Catatan
- Website ini merupakan starter yang siap dikembangkan dan dibangun dengan `npm run build`.
- Form kontak belum memakai backend; tombol email menggunakan `mailto:`.
- Bagian publikasi mengarah ke subdomain opini yang direncanakan. Ubah URL jika belum digunakan.
- Belum ada CMS. Untuk mengelola artikel tanpa mengubah kode, integrasikan CMS seperti Sanity, Contentful, atau WordPress headless pada tahap berikutnya.
