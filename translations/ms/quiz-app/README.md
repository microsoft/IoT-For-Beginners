# Kuiz

Ini ialah kuiz sebelum dan selepas kuliah untuk [IoT for Beginners](https://aka.ms/iot-beginners). Aplikasi ini menggunakan Vue 3, Vue Router 4 dan Vue I18n 11, dengan Vite untuk pembangunan dan binaan produksi.

Soalan kuiz digabungkan daripada `src/assets/translations`. Kekalkan format JSON sedia ada semasa mengedit soalan; teks soalan dipaparkan sebagai teks biasa, bukan HTML atau ungkapan mesej terjemahan.

## Persediaan projek

Pasang Node.js 22.12 atau yang lebih baharu dalam siri Node 22, atau Node 24 atau yang lebih baharu. Dari folder `quiz-app` , pasang versi tepat yang direkodkan dalam fail kunci:

```sh
npm ci
```

Mulakan pelayan pembangunan, kemudian buka URL localhost yang dipaparkan dalam terminal anda:

```sh
npm run serve
```

Pelayan pembangunan terikat pada `127.0.0.1`. Pastikan ia setempat: ini bukan pelayan produksi dan tidak sepatutnya didedahkan kepada Internet.

## Bina dan semak

Bina fail produksi statik dalam `dist`, kemudian semak kod sumber dengan ESLint:

```sh
npm run build
npm run lint
```

Untuk mencuba binaan produksi secara setempat, jalankan `npm run preview`. Kedua-dua arahan pembangunan dan pratonton hanya untuk kegunaan setempat.

Ujian regresi pelayar meliputi keempat-empat lokal yang disokong, jawapan dan penyelesaian kuiz, navigasi serta input lokal yang tidak disokong. Selepas membina aplikasi kuiz di atas, jalankan arahan ini dari akar repositori untuk memasang kebergantungan dan pelayar ujian, kemudian jalankan ujian:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Melaksanakan ke Azure

Laksanakan kandungan `quiz-app/dist`, bukan pepohon sumber atau pelayan pembangunan. Dalam [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), sambungkan fork anda dan gunakan tetapan binaan ini:

| Tetapan | Nilai |
| --- | --- |
| Lokasi aplikasi | `quiz-app` |
| Lokasi API | Biarkan kosong |
| Lokasi output | `dist` |
| Node.js | Versi yang disokong oleh `package.json` |

Biarkan Azure menjana aliran kerja pelaksanaan dan simpan token pelaksanaannya sebagai rahsia GitHub Actions. Jangan sekali-kali meletakkan token itu dalam kod sumber.

Fail `public/staticwebapp.config.json` yang disertakan menghala semula laluan sisi klien seperti `/quiz/1` kepada `index.html`, supaya memuat semula URL kuiz berfungsi. Hos statik lain memerlukan sandaran sejarah yang sama. Untuk melaksanakan di bawah subdirektori, tetapkan pilihan Vite `base` dalam `vite.config.mjs`; penghala menggunakan asas itu secara automatik.

Penghargaan: Berdasarkan [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->