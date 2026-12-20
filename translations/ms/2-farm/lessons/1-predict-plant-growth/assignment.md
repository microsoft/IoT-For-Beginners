# Visualisasikan data GDD menggunakan Jupyter Notebook

## Arahan

Dalam pelajaran ini, anda mengumpulkan data GDD menggunakan sensor IoT. Untuk mendapatkan data GDD yang baik, anda perlu mengumpulkan data selama beberapa hari. Untuk membantu memvisualisasikan data suhu dan mengira GDD, anda boleh menggunakan alat seperti [Jupyter Notebooks](https://jupyter.org) untuk menganalisis data.

Mulakan dengan mengumpulkan data selama beberapa hari. Anda perlu memastikan kod pelayan anda berjalan sepanjang masa peranti IoT anda beroperasi, sama ada dengan melaraskan tetapan pengurusan kuasa atau menjalankan sesuatu seperti [skrip Python ini untuk memastikan sistem sentiasa aktif](https://github.com/jaqsparow/keep-system-active).

Setelah anda mempunyai data suhu, anda boleh menggunakan Jupyter Notebook dalam repositori ini untuk memvisualisasikannya dan mengira GDD. Jupyter Notebook menggabungkan kod dan arahan dalam blok yang dipanggil *sel*, yang selalunya mengandungi kod Python. Anda boleh membaca arahan, kemudian menjalankan setiap blok kod satu demi satu. Anda juga boleh mengedit kod tersebut. Contohnya, dalam notebook ini, anda boleh mengedit suhu asas yang digunakan untuk mengira GDD bagi tumbuhan anda.

1. Cipta folder bernama `gdd-calculation`

1. Muat turun fail [gdd.ipynb](./code-notebook/gdd.ipynb) dan salin fail itu ke dalam folder `gdd-calculation` .

1. Salin fail `temperature.csv` yang dicipta oleh pelayan MQTT

1. Cipta persekitaran maya Python baharu dalam folder `gdd-calculation` .

1. Pasang beberapa pakej pip untuk Jupyter Notebook, bersama-sama pustaka yang diperlukan untuk mengurus dan memplot data:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Jalankan notebook dalam Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter akan dimulakan dan membuka notebook dalam pelayar anda. Ikuti arahan dalam notebook untuk memvisualisasikan suhu yang diukur dan mengira hari darjah pertumbuhan.

    ![The jupyter notebook](../../../../../translated_images/ms/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Rubrik

| Kriteria | Cemerlang | Memadai | Perlu Penambahbaikan |
| -------- | --------- | -------- | ----------------- |
| Mengumpulkan data | Kumpulkan data sekurang-kurangnya 2 hari penuh | Kumpulkan data sekurang-kurangnya 1 hari penuh | Kumpulkan beberapa data |
| Mengira GDD | Berjaya menjalankan notebook dan mengira GDD | Berjaya menjalankan notebook | Tidak dapat menjalankan notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->