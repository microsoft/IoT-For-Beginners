# Gunakan sertifikat X.509 dalam kode perangkat Anda - Perangkat Keras IoT Virtual dan Raspberry Pi

Di bagian pelajaran ini, Anda akan menghubungkan perangkat IoT virtual atau Raspberry Pi ke IoT Hub menggunakan sertifikat X.509.

## Hubungkan perangkat Anda ke IoT Hub

Langkah selanjutnya adalah menghubungkan perangkat Anda ke IoT Hub menggunakan sertifikat X.509.

### Tugas - hubungkan ke IoT Hub

1. Salin file kunci dan sertifikat ke folder yang berisi kode perangkat IoT Anda. Jika Anda menggunakan Raspberry Pi melalui VS Code Remote SSH dan membuat kunci di PC atau Mac, Anda dapat menarik dan melepas file ke penjelajah di VS Code untuk menyalinnya.

1. Buka `app.py` file

1. Untuk terhubung menggunakan sertifikat X.509, Anda memerlukan nama host IoT Hub dan sertifikat X.509. Mulailah dengan membuat variabel yang berisi nama host dengan menambahkan kode berikut sebelum klien perangkat dibuat:

    ```python
    host_name = "<host_name>"
    ```

    Ganti `<host_name>` dengan nama host IoT Hub Anda. Anda bisa mendapatkannya dari `HostName` bagian di `connection_string`. Nama tersebut adalah nama IoT Hub Anda, diakhiri dengan `.azure-devices.net`

1. Di bawah ini, deklarasikan variabel dengan ID perangkat:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Anda memerlukan instans `X509` kelas yang berisi file X.509. Tambahkan `X509` ke daftar kelas yang diimpor dari `azure.iot.device` modul:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Buat instans kelas `X509` menggunakan file sertifikat dan kunci Anda dengan menambahkan kode ini di bawah deklarasi `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Ini akan membuat kelas `X509` menggunakan file `soil-moisture-sensor-x509-cert.pem` dan `soil-moisture-sensor-x509-key.pem` yang dibuat sebelumnya.

1. Ganti baris kode yang membuat `device_client` dari string koneksi, dengan yang berikut ini:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Ini akan terhubung menggunakan sertifikat X.509, bukan string koneksi.
    
1. Hapus baris yang berisi `connection_string` variabel.

1. Jalankan kode Anda. Pantau pesan yang dikirim ke IoT Hub, dan kirim permintaan metode langsung seperti sebelumnya. Anda akan melihat perangkat terhubung dan mengirim pembacaan kelembapan tanah, serta menerima permintaan metode langsung.

> 💁 Anda dapat menemukan kode ini di folder [kode/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) atau di folder [kode/perangkat-virtual](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Program sensor kelembapan tanah Anda telah terhubung ke IoT Hub menggunakan sertifikat X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->