# Panduan Penyelesaian Masalah Raspberry Pi

Panduan ini menyediakan penyelesaian kepada isu lazim yang dihadapi semasa menjalankan projek IoT pada peranti Raspberry Pi.  
Panduan ini direka untuk pemula yang mengikuti kurikulum IoT-For-Beginners, tetapi juga berguna untuk pembangunan Pi secara umum.

---

## 1. Ralat Pemasangan & Kebergantungan

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Ini berlaku apabila modul Python yang diperlukan belum dipasang.

**Penyelesaian:**
```bash
pip3 install <module_name>
```

### ❗ Kebenaran ditolak semasa menjalankan skrip
Selalunya disebabkan oleh akses kepada GPIO, I2C atau perkakasan sistem tanpa keistimewaan yang lebih tinggi.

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

❗ Peranti I2C / SPI tidak dikesan

1. Dayakan antara muka:
   ```bash
   sudo raspi-config
   ```
   → **Pilihan Antara Muka**
   
   → **Dayakan I2C** / **Dayakan SPI**
2. Periksa sama ada peranti I2C muncul:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Isu Video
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
3. Periksa sama ada kamera dapat dilihat:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Masalah Ketersambungan

| Masalah                          | Penyelesaian                                           |
| -------------------------------- | --------------------------------------------- |
| Sambungan SSH ditolak           | `sudo raspi-config → Interface Options → SSH` |
| Peranti tidak muncul pada rangkaian    | Semak IP menggunakan: `hostname -I`                 |
| Wi-Fi perlahan / sambungan tidak stabil | Utamakan jalur 2.4 GHz, kemas kini OS                |
| Tidak dapat mengakses Pi tanpa paparan     | Tambahkan `ssh` fail ke partition but              |

---

## 5. Isu Prestasi

### ❗ Raspberry Pi berjalan perlahan / lembap

Tutup aplikasi yang tidak digunakan

Kurangkan perkhidmatan latar belakang

Gunakan OS Lite jika desktop tidak diperlukan

Pastikan bekalan kuasa mencukupi (5V/3A atau lebih tinggi)

* **Periksa beban CPU / dan memori:** 
  ```bash
  top
  htop
  ```
* **Isu storan:**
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