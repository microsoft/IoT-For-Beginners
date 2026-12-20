# Panduan Pemecahan Masalah Raspberry Pi

Panduan ini memberikan solusi untuk masalah umum yang ditemui saat menjalankan proyek IoT pada perangkat Raspberry Pi.  
Panduan ini dirancang untuk pemula yang mengikuti kurikulum IoT-For-Beginners, tetapi juga berguna untuk pengembangan Pi secara umum.

---

## 1. Kesalahan Instalasi & Dependensi

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Hal ini terjadi ketika modul Python yang diperlukan belum terpasang.

**Perbaikan:**
```bash
pip3 install <module_name>
```

### ❗ Izin ditolak saat menjalankan skrip
Sering kali disebabkan oleh akses ke GPIO, I2C, atau perangkat keras sistem tanpa hak istimewa yang lebih tinggi.

**Perbaikan cepat:**
```bash
sudo python3 script.py
```

**Perbaikan yang disarankan (menghindari penggunaan `sudo` setiap kali):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI Tidak Berfungsi

### ❗ `RuntimeError: No access to GPIO`

Tambahkan pengguna ke grup GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Perangkat / I2C dan SPI tidak terdeteksi

1. Aktifkan antarmuka:
   ```bash
   sudo raspi-config
   ```
   → **Opsi Antarmuka**
   
   → **Aktifkan I2C** / **Aktifkan SPI**
2. Periksa apakah perangkat I2C muncul:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Masalah Video
❗ Kamera tidak terdeteksi atau gagal dinyalakan

1. Aktifkan antarmuka kamera:
   ```bash
   sudo raspi-config
   ```
   → **Opsi Antarmuka** → **Kamera** → **Aktifkan**
2. Mulai ulang sistem:
   ```bash
   sudo reboot
   ```
3. Periksa apakah kamera terlihat:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Masalah Konektivitas

| Masalah                          | Perbaikan                                           |
| -------------------------------- | --------------------------------------------- |
| Koneksi SSH ditolak           | `sudo raspi-config → Interface Options → SSH` |
| Perangkat tidak muncul di jaringan    | Periksa IP menggunakan: `hostname -I`                 |
| Wi-Fi lambat / koneksi tidak stabil | Utamakan pita 2,4 GHz, perbarui OS                |
| Tidak dapat mengakses Pi tanpa monitor dan periferal     | Tambahkan `ssh` file ke partisi boot              |

---

## 5. Masalah Performa

### ❗ Raspberry Pi berjalan lambat / tersendat-sendat

Tutup aplikasi yang tidak digunakan

Kurangi layanan latar belakang

Gunakan OS Lite jika desktop tidak diperlukan

Pastikan catu daya mencukupi (5V/3A atau lebih)

* **Periksa penggunaan CPU / dan memori:** 
  ```bash
  top
  htop
  ```
* **masalah penyimpanan:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->