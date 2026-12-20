# Siasat pengikatan fungsi

## Arahan

Pengikatan fungsi membolehkan kod anda menyimpan blob ke storan blob dengan memulangkannya daripada `main` fungsi. Akaun Azure Storage, koleksi dan butiran lain dikonfigurasikan dalam `function.json` fail.

Apabila menggunakan Azure atau teknologi Microsoft yang lain, sumber maklumat terbaik ialah [dokumentasi Microsoft di docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). Dalam tugasan ini, anda perlu membaca dokumentasi pengikatan Azure Functions untuk mengetahui cara menyediakan pengikatan output.

Antara halaman yang boleh dirujuk sebagai permulaan ialah:

* [Konsep pencetus dan pengikatan Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Gambaran keseluruhan pengikatan storan Azure Blob untuk Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Pengikatan output storan Azure Blob untuk Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Rubrik

| Kriteria | Cemerlang | Memadai | Perlu Penambahbaikan |
| -------- | --------- | -------- | ----------------- |
| Konfigurasikan pengikatan output storan blob | Berjaya mengkonfigurasikan pengikatan output, memulangkan blob dan menyimpannya dalam storan blob | Berjaya mengkonfigurasikan pengikatan output atau memulangkan blob, tetapi tidak berjaya menyimpannya dalam storan blob |  Tidak berjaya mengkonfigurasikan pengikatan output |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->