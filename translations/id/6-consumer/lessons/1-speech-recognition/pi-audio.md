# Rekam audio - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menulis kode untuk merekam audio di Raspberry Pi. Perekaman audio akan dikendalikan oleh tombol.

## Perangkat keras

Raspberry Pi memerlukan tombol untuk mengendalikan perekaman audio.

Tombol yang akan Anda gunakan adalah tombol Grove. Ini adalah sensor digital yang mengaktifkan atau menonaktifkan sinyal. Tombol ini dapat dikonfigurasi untuk mengirim sinyal tinggi saat ditekan dan rendah saat tidak ditekan, atau rendah saat ditekan dan tinggi saat tidak ditekan.

Jika Anda menggunakan ReSpeaker 2-Mics Pi HAT sebagai mikrofon, Anda tidak perlu menyambungkan tombol karena HAT ini sudah dilengkapi tombol. Lewati ke bagian berikutnya.

### Sambungkan tombol

Tombol dapat disambungkan ke Grove Base Hat.

#### Tugas - sambungkan tombol

![Tombol Grove](../../../../../translated_images/id/grove-button.a70cfbb809a85636.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada modul tombol. Kabel hanya dapat dimasukkan dengan satu arah.

1. Saat Raspberry Pi dimatikan, sambungkan ujung kabel Grove yang lain ke soket digital bertanda **D5** pada Grove Base Hat yang terpasang ke Pi. Soket ini adalah soket kedua dari kiri, pada baris soket di sebelah pin GPIO.

![Tombol Grove yang tersambung ke soket D5](../../../../../translated_images/id/pi-button.c7a1a4f55943341c.webp)

## Rekam audio

Anda dapat merekam audio dari mikrofon menggunakan kode Python.

### Tugas - rekam audio

1. Nyalakan Pi dan tunggu hingga proses boot selesai

1. Jalankan VS Code langsung di Pi, atau sambungkan melalui ekstensi Remote SSH.

1. Paket PyAudio Pip memiliki fungsi untuk merekam dan memutar audio. Paket ini bergantung pada beberapa pustaka audio yang perlu dipasang terlebih dahulu. Jalankan perintah berikut di terminal untuk memasangnya:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Pasang paket PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Buat folder baru bernama `smart-timer` dan tambahkan file bernama `app.py` ke folder ini.

1. Tambahkan impor berikut di bagian atas file ini:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Ini mengimpor modul `pyaudio` , beberapa modul Python standar untuk menangani file wave, dan modul `grove.factory` untuk mengimpor `Factory` guna membuat kelas tombol.

1. Di bawah ini, tambahkan kode untuk membuat tombol Grove.

    Jika Anda menggunakan ReSpeaker 2-Mics Pi HAT, gunakan kode berikut:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Kode ini membuat tombol pada port **D17**, , yaitu port tempat tombol pada ReSpeaker 2-Mics Pi HAT tersambung. Tombol ini diatur untuk mengirim sinyal rendah saat ditekan.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Kode ini membuat tombol pada port **D5** yang diatur untuk mengirim sinyal tinggi saat ditekan.

1. Di bawah ini, buat instance kelas PyAudio untuk menangani audio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Nyatakan nomor kartu perangkat keras untuk mikrofon dan speaker. Ini adalah nomor kartu yang Anda temukan dengan menjalankan `arecord -l` dan `aplay -l` sebelumnya dalam pelajaran ini.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Ganti `<microphone card number>` dengan nomor kartu mikrofon Anda.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Di bawah ini, nyatakan laju sampel yang akan digunakan untuk perekaman dan pemutaran audio. Anda mungkin perlu mengubahnya, bergantung pada perangkat keras yang digunakan.

    ```python
    rate = 48000 #48KHz
    ```

    Jika terjadi kesalahan laju sampel saat menjalankan kode ini nanti, ubah nilai ini menjadi `44100` atau `16000`. Semakin tinggi nilainya, semakin baik kualitas suaranya.

1. Di bawah ini, buat fungsi baru bernama `capture_audio`. Fungsi ini akan dipanggil untuk merekam audio dari mikrofon:

    ```python
    def capture_audio():
    ```

1. Di dalam fungsi ini, tambahkan kode berikut untuk merekam audio:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    Kode ini membuka aliran input audio menggunakan objek PyAudio. Aliran ini akan merekam audio dari mikrofon pada 16KHz, dengan membaginya menjadi buffer berukuran 4096 byte.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Tambahkan kode berikut di akhir fungsi ini:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    Kode ini membuat buffer biner dan menuliskan semua audio yang direkam ke dalamnya sebagai file [WAV](https://wikipedia.org/wiki/WAV). Ini adalah cara standar untuk menulis audio tanpa kompresi ke file. Buffer ini kemudian dikembalikan.

1. Tambahkan fungsi `play_audio` berikut untuk memutar buffer audio:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    Fungsi ini membuka aliran audio lain, kali ini untuk output—memutar audio. Fungsi ini menggunakan pengaturan yang sama dengan aliran input. Buffer kemudian dibuka sebagai file wave dan ditulis ke aliran output dalam potongan berukuran 4096 byte untuk memutar audio. Setelah itu, aliran ditutup.

1. Tambahkan kode berikut di bawah fungsi `capture_audio` untuk melakukan perulangan hingga tombol ditekan. Setelah tombol ditekan, audio direkam lalu diputar.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Jalankan kode. Tekan tombol dan berbicaralah ke mikrofon. Lepaskan tombol setelah selesai, lalu Anda akan mendengar rekamannya.

    Anda mungkin mendapatkan beberapa kesalahan ALSA saat instance PyAudio dibuat. Ini disebabkan oleh konfigurasi perangkat audio di Pi yang tidak Anda miliki. Anda dapat mengabaikan kesalahan ini.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Jika Anda mendapatkan kesalahan berikut:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    ubah `rate` menjadi 44100 atau 16000.

> 💁 Anda dapat menemukan kode ini di folder [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Program perekaman audio Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->