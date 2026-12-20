# Panduan Penyelesaian Masalah Raspberry Pi

Panduan ini menyediakan penyelesaian kepada masalah lazim yang dihadapi semasa menjalankan projek IoT pada peranti Raspberry Pi.  
Panduan ini direka untuk pemula yang mengikuti kurikulum IoT-For-Beginners, tetapi juga berguna untuk pembangunan Pi secara umum.

---

## 1. Ralat Pemasangan & Kebergantungan

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Hal ini berlaku apabila modul Python yang diperlukan belum dipasang.

**Penyelesaian:**
```bash
pip3 install <module_name>
```

### ❗ Akses ditolak semasa menjalankan skrip
Selalunya berpunca daripada akses kepada GPIO, I2C atau perkakasan sistem tanpa keizinan yang lebih tinggi.

**Penyelesaian pantas:**
```bash
sudo python3 script.py
```

**Penyelesaian yang disyorkan (mengelakkan penggunaan `sudo` setiap kali):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI Tidak Berfungsi

### ❗ `RuntimeError: No access to GPIO`

Tambahkan pengguna ke kumpulan GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Peranti SPI tidak dikesan

1. Dayakan antara muka:
   ```bash
   sudo raspi-config
   ```
   → **Pilihan Antara Muka**
   
   → **Dayakan I2C** / **Dayakan SPI**
2. Semak sama ada peranti I2C muncul:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Masalah Video
❗ Kamera tidak dikesan atau gagal dimulakan

1. Dayakan antara muka kamera:
   ```bash
   sudo raspi-config
   ```
   → **Pilihan Antara Muka** → **Kamera** → **Dayakan**
2. But semula sistem:
   ```bash
   sudo reboot
   ```
3. Semak sama ada kamera kelihatan:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Masalah Ketersambungan

| Masalah                          | Penyelesaian                                           |
| -------------------------------- | --------------------------------------------- |
| Sambungan SSH ditolak           | `sudo raspi-config → Interface Options → SSH` |
| Peranti tidak muncul dalam rangkaian    | Semak IP menggunakan: `hostname -I`                 |
| Wi-Fi perlahan / sambungan tidak stabil | Utamakan jalur 2.4 GHz, kemas kini OS                |
| Tidak dapat mengakses Pi tanpa paparan     | Tambahkan `ssh` fail ke petak but sistem              |

---

## 5. Masalah Prestasi

### ❗ Raspberry Pi berjalan perlahan / lembap

Tutup aplikasi yang tidak digunakan

Kurangkan perkhidmatan latar belakang

Gunakan Lite OS jika desktop tidak diperlukan

Pastikan bekalan kuasa mencukupi (5V/3A atau lebih tinggi)

* **Semak penggunaan CPU / Memori:** 
  ```bash
  top
  htop
  ```
* **Masalah storan:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->