# Visualisasikan data GDD menggunakan Jupyter Notebook

## Petunjuk

Dalam pelajaran ini, Anda mengumpulkan data GDD menggunakan sensor IoT. Untuk mendapatkan data GDD yang baik, Anda perlu mengumpulkan data selama beberapa hari. Untuk membantu memvisualisasikan data suhu dan menghitung GDD, Anda dapat menggunakan alat seperti [Jupyter Notebooks](https://jupyter.org) untuk menganalisis data.

Mulailah dengan mengumpulkan data selama beberapa hari. Anda perlu memastikan kode server berjalan sepanjang waktu perangkat IoT Anda beroperasi, baik dengan menyesuaikan pengaturan manajemen daya maupun menjalankan sesuatu seperti [skrip Python ini untuk menjaga sistem tetap aktif](https://github.com/jaqsparow/keep-system-active).

Setelah memiliki data suhu, Anda dapat menggunakan Jupyter Notebook di repo ini untuk memvisualisasikannya dan menghitung GDD. Jupyter Notebook memadukan kode dan petunjuk dalam blok-blok yang disebut *sel*, yang sering kali berisi kode Python. Anda dapat membaca petunjuk, lalu menjalankan setiap blok kode satu per satu. Anda juga dapat mengedit kodenya. Misalnya, di notebook ini Anda dapat mengedit suhu dasar yang digunakan untuk menghitung GDD bagi tanaman Anda.

1. Buat folder bernama `gdd-calculation`

1. Unduh file [gdd.ipynb](./code-notebook/gdd.ipynb) dan salin ke dalam `gdd-calculation` folder tersebut.

1. Salin file `temperature.csv` yang dibuat oleh server MQTT

1. Buat lingkungan virtual Python baru di `gdd-calculation` folder tersebut.

1. Instal beberapa paket pip untuk Jupyter Notebook, beserta pustaka yang diperlukan untuk mengelola dan membuat plot data:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Jalankan notebook di Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter akan berjalan dan membuka notebook di browser Anda. Ikuti petunjuk di notebook untuk memvisualisasikan suhu yang diukur dan menghitung hari derajat pertumbuhan.

    ![The jupyter notebook](../../../../../translated_images/id/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Rubrik

| Kriteria | Sangat Baik | Memadai | Perlu Peningkatan |
| -------- | --------- | -------- | ----------------- |
| Mengumpulkan data | Mengumpulkan data setidaknya selama 2 hari penuh | Mengumpulkan data setidaknya selama 1 hari penuh | Mengumpulkan sejumlah data |
| Menghitung GDD | Berhasil menjalankan notebook dan menghitung GDD | Berhasil menjalankan notebook | Tidak dapat menjalankan notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->