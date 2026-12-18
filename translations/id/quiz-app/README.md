# Kuis

Ini adalah kuis sebelum dan sesudah kuliah untuk [IoT for Beginners](https://aka.ms/iot-beginners). Aplikasi ini menggunakan Vue 3, Vue Router 4, dan Vue I18n 11, dengan Vite untuk pengembangan dan build produksi.

Pertanyaan kuis disertakan dari `src/assets/translations`. Pertahankan format JSON yang ada saat mengedit pertanyaan; teks pertanyaan ditampilkan sebagai teks biasa, bukan HTML atau ekspresi pesan terjemahan.

## Penyiapan proyek

Instal Node.js 22.12 atau versi lebih baru pada jalur Node 22, atau Node 24 atau versi lebih baru. Dari folder `quiz-app` , instal versi persis yang tercatat di file lock:

```sh
npm ci
```

Jalankan server pengembangan, lalu buka URL localhost yang tercetak di terminal:

```sh
npm run serve
```

Server pengembangan terikat ke `127.0.0.1`. Jalankan secara lokal: server ini bukan server produksi dan tidak boleh diekspos ke Internet.

## Build dan pemeriksaan

Buat file produksi statis di `dist`, lalu periksa kode sumber dengan ESLint:

```sh
npm run build
npm run lint
```

Untuk mencoba build produksi secara lokal, jalankan `npm run preview`. Perintah pengembangan dan pratinjau hanya untuk penggunaan lokal.

Pengujian regresi browser mencakup keempat lokal yang didukung, jawaban dan penyelesaian kuis, navigasi, serta masukan lokal yang tidak didukung. Setelah membangun aplikasi kuis di atas, jalankan perintah ini dari root repositori untuk menginstal dependensi pengujian dan browser, lalu jalankan pengujiannya:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Men-deploy ke Azure

Deploy konten dari `quiz-app/dist`, bukan pohon sumber atau server pengembangan. Di [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), hubungkan fork Anda dan gunakan pengaturan build berikut:

| Pengaturan | Nilai |
| --- | --- |
| Lokasi aplikasi | `quiz-app` |
| Lokasi API | Biarkan kosong |
| Lokasi output | `dist` |
| Node.js | Versi yang didukung oleh `package.json` |

Biarkan Azure membuat alur kerja deployment dan menyimpan token deployment sebagai rahasia GitHub Actions. Jangan pernah mencantumkan token dalam kode sumber.

File `public/staticwebapp.config.json` yang disertakan menulis ulang rute sisi klien seperti `/quiz/1` menjadi `index.html`, sehingga URL kuis tetap berfungsi saat dimuat ulang. Host statis lainnya memerlukan fallback riwayat yang sama. Untuk melakukan deployment di bawah subdirektori, atur opsi Vite `base` di `vite.config.mjs`; router menggunakan basis tersebut secara otomatis.

Kredit: Berdasarkan [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->