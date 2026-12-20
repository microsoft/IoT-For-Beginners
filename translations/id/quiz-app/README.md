# Kuis

Berikut adalah kuis sebelum dan sesudah kuliah untuk [IoT untuk Pemula](https://aka.ms/iot-beginners). Aplikasi ini menggunakan Vue 3, Vue Router 4, dan Vue I18n 11, dengan Vite untuk pengembangan dan build produksi.

Soal kuis dikemas dari `src/assets/translations`. Pertahankan format JSON yang sudah ada saat mengedit soal; teks soal ditampilkan sebagai teks biasa, bukan HTML atau ekspresi pesan terjemahan.

## Penyiapan proyek

Instal Node.js 22.12 atau yang lebih baru pada jalur Node 22, atau Node 24 atau yang lebih baru. Dari `quiz-app` direktori, instal versi persis yang tercatat di lockfile:

```sh
npm ci
```

Jalankan server pengembangan, lalu buka URL localhost yang dicetak di terminal:

```sh
npm run serve
```

Server pengembangan mendengarkan pada `127.0.0.1`. Gunakan hanya secara lokal: ini bukan server produksi dan tidak boleh diekspos ke Internet.

## Build dan pemeriksaan

Bangun file produksi statis di `dist`, lalu periksa kode sumber dengan ESLint:

```sh
npm run build
npm run lint
```

Untuk mencoba build produksi secara lokal, jalankan `npm run preview`. Perintah pengembangan dan pratinjau hanya untuk penggunaan lokal.

Pengujian regresi browser mencakup keempat lokal yang didukung, jawaban dan penyelesaian kuis, navigasi, serta masukan lokal yang tidak didukung. Setelah membangun aplikasi kuis di atas, jalankan perintah berikut dari direktori root repositori untuk memasang dependensi dan browser pengujian, lalu jalankan pengujiannya:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Penerapan ke Azure

Terapkan isi dari `quiz-app/dist`, bukan pohon sumber atau server pengembangan. Di [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), hubungkan fork Anda dan gunakan setelan build berikut:

| Setelan | Nilai |
| --- | --- |
| Lokasi aplikasi | `quiz-app` |
| Lokasi API | Biarkan kosong |
| Lokasi output | `dist` |
| Node.js | Versi yang didukung oleh `package.json` |

Biarkan Azure membuat alur kerja penerapan dan simpan token penerapannya sebagai rahasia GitHub Actions. Jangan pernah memasukkan token ke dalam kode sumber.

File konfigurasi yang disertakan `public/staticwebapp.config.json` menulis ulang rute sisi klien seperti `/quiz/1` menjadi `index.html`, sehingga memuat ulang URL kuis berfungsi. Host statis lainnya memerlukan fallback riwayat yang sama. Untuk menerapkan di subdirektori, atur opsi `base` di `vite.config.mjs`; router menggunakan basis tersebut secara otomatis.

Kredit: Berdasarkan [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->