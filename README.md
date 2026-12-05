<div align="center">
  <h1>Laporan Kondisi Lapangan</h1>
  <p>Aplikasi mobile untuk pencatatan dan pemantauan kondisi lokasi lapangan secara lokal.</p>
  <p>
    <img src="https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&amp;logoColor=white" alt="Expo SDK 58">
    <img src="https://img.shields.io/badge/React%20Native-0.88.1-61DAFB?logo=react&amp;logoColor=20232A" alt="React Native 0.88.1">
    <img src="https://img.shields.io/badge/TypeScript-6.0.3-3178C6?logo=typescript&amp;logoColor=white" alt="TypeScript 6.0.3">
    <img src="https://img.shields.io/badge/Database-SQLite-003B57?logo=sqlite&amp;logoColor=white" alt="SQLite">
    <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS-3DDC84?logo=android&amp;logoColor=white" alt="Android and iOS">
  </p>
</div>

## Ringkasan

**Laporan Kondisi Lapangan** membantu pengguna mencatat temuan di lokasi, mengelompokkan tingkat kondisi, dan memperbarui laporan saat diperlukan. Data disimpan pada perangkat menggunakan SQLite, sehingga pencatatan dapat dilakukan tanpa koneksi internet setelah aplikasi terbuka.

## Fitur Utama

- Mencatat lokasi atau titik pantau dan deskripsi temuan.
- Menetapkan status **Aman**, **Perlu Perbaikan**, atau **Bahaya**.
- Melihat daftar laporan yang diurutkan dari data terbaru.
- Mengubah atau menghapus laporan; penghapusan memerlukan konfirmasi.
- Menyimpan laporan secara lokal pada perangkat.

## Tampilan Aplikasi

<div align="center">
  <table>
    <tr>
      <td align="center" valign="top">
        <strong>Daftar laporan</strong><br>
        <img src="assets/output/ss1.jpg" width="180" alt="Form input dan daftar laporan">
      </td>
      <td align="center" valign="top">
        <strong>Pengisian laporan</strong><br>
        <img src="assets/output/ss2.jpg" width="180" alt="Form laporan dengan status Perlu Perbaikan">
      </td>
      <td align="center" valign="top">
        <strong>Memperbarui laporan</strong><br>
        <img src="assets/output/ss3.jpg" width="180" alt="Form edit dan daftar laporan">
      </td>
    </tr>
  </table>
  <table>
    <tr>
      <td align="center" valign="top">
        <strong>Konfirmasi perubahan</strong><br>
        <img src="assets/output/ss4.jpg" width="180" alt="Pesan sukses setelah laporan diperbarui">
      </td>
      <td align="center" valign="top">
        <strong>Konfirmasi penghapusan</strong><br>
        <img src="assets/output/ss5.jpg" width="180" alt="Dialog konfirmasi penghapusan laporan">
      </td>
    </tr>
  </table>
</div>

## Teknologi

- React Native
- Expo SDK 58
- TypeScript
- `expo-sqlite`

## Persyaratan

- Node.js versi LTS dan npm
- Expo Go yang mendukung SDK 58, atau emulator/perangkat dengan development build yang sesuai

## Instalasi dan Menjalankan

Kloning repositori, kemudian pasang dependensi:

```bash
git clone <URL_REPOSITORI>
cd <DIREKTORI_REPOSITORI>
npm install
```

Jalankan server pengembangan:

```bash
npm run start
```

Buka Expo Go pada perangkat dan pindai QR code dari Expo CLI. Untuk koneksi LAN, pastikan perangkat dan komputer berada di jaringan yang sama.

Perintah tambahan:

```bash
npm run android
npm run ios
npm run web
```

Menjalankan iOS Simulator memerlukan macOS dan Xcode. Aplikasi ini ditujukan untuk Android dan iOS; menjalankan SQLite di web memerlukan konfigurasi tambahan untuk WebAssembly dan header browser.

## Penyimpanan Data

Laporan disimpan dalam database SQLite lokal bernama `laporan_lapangan.db`, pada tabel `laporan`. Data mencakup lokasi, status kondisi, deskripsi, dan tanggal pencatatan. Aplikasi tidak menyinkronkan data ke server atau perangkat lain.

## Lisensi

Informasi lisensi tersedia pada berkas [LICENSE](./LICENSE).
