# Rakam audio - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menulis kod untuk merakam audio pada Raspberry Pi anda. Rakaman audio akan dikawal oleh butang.

## Perkakasan

Raspberry Pi memerlukan butang untuk mengawal rakaman audio.

Butang yang akan anda gunakan ialah butang Grove. Ini ialah penderia digital yang menghidupkan atau mematikan isyarat. Butang ini boleh dikonfigurasikan untuk menghantar isyarat tinggi apabila butang ditekan dan isyarat rendah apabila tidak ditekan, atau isyarat rendah apabila ditekan dan isyarat tinggi apabila tidak ditekan.

Jika anda menggunakan ReSpeaker 2-Mics Pi HAT sebagai mikrofon, anda tidak perlu menyambungkan butang kerana HAT ini sudah dilengkapi dengannya. Langkau ke bahagian seterusnya.

### Sambungkan butang

Butang boleh disambungkan pada Grove base hat.

#### Tugas - sambungkan butang

![Butang Grove](../../../../../translated_images/ms/grove-button.a70cfbb809a85636.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada modul butang. Kabel ini hanya boleh dimasukkan dalam satu arah.

1. Dengan Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi ke soket digital bertanda **D5** pada Grove Base hat yang dipasang pada Pi. Soket ini ialah soket kedua dari kiri, pada barisan soket di sebelah pin GPIO.

![Butang Grove disambungkan ke soket D5](../../../../../translated_images/ms/pi-button.c7a1a4f55943341c.webp)

## Rakam audio

Anda boleh merakam audio daripada mikrofon menggunakan kod Python.

### Tugas - rakam audio

1. Hidupkan Pi dan tunggu sehingga ia but.

1. Lancarkan VS Code sama ada terus pada Pi atau sambung melalui sambungan Remote SSH.

1. Pakej Pip PyAudio mempunyai fungsi untuk merakam dan memainkan audio. Pakej ini bergantung pada beberapa pustaka audio yang perlu dipasang terlebih dahulu. Jalankan arahan berikut dalam terminal untuk memasangnya:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Pasang pakej Pip PyAudio.

    ```sh
    pip3 install pyaudio
    ```

1. Cipta folder baharu bernama `smart-timer` dan tambahkan fail bernama `app.py` ke dalam folder ini.

1. Tambahkan import berikut di bahagian atas fail ini:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Ini mengimport modul `pyaudio` , beberapa modul Python standard untuk mengendalikan fail wave, dan modul `grove.factory` untuk mengimport `Factory` bagi mencipta kelas butang.

1. Di bawah ini, tambahkan kod untuk mencipta butang Grove.

    Jika anda menggunakan ReSpeaker 2-Mics Pi HAT, gunakan kod berikut:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Ini mencipta butang pada port **D17**, , iaitu port yang disambungkan kepada butang pada ReSpeaker 2-Mics Pi HAT. Butang ini ditetapkan untuk menghantar isyarat rendah apabila ditekan.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Ini mencipta butang pada port **D5** yang ditetapkan untuk menghantar isyarat tinggi apabila ditekan.

1. Di bawah ini, cipta tika kelas PyAudio untuk mengendalikan audio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Isytiharkan nombor kad perkakasan untuk mikrofon dan pembesar suara. Nombor ini ialah nombor kad yang anda temui dengan menjalankan `arecord -l` dan `aplay -l` terlebih dahulu dalam pelajaran ini.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Gantikan `<microphone card number>` dengan nombor kad mikrofon anda.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Di bawah ini, isytiharkan kadar sampel yang akan digunakan untuk rakaman dan main balik audio. Anda mungkin perlu mengubahnya bergantung pada perkakasan yang anda gunakan.

    ```python
    rate = 48000 #48KHz
    ```

    Jika anda mendapat ralat kadar sampel semasa menjalankan kod ini nanti, tukar nilai ini kepada `44100` atau `16000`. Semakin tinggi nilainya, semakin baik kualiti bunyi.

1. Di bawah ini, cipta fungsi baharu bernama `capture_audio`. Fungsi ini akan dipanggil untuk merakam audio daripada mikrofon:

    ```python
    def capture_audio():
    ```

1. Di dalam fungsi ini, tambahkan kod berikut untuk merakam audio:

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

    Kod ini membuka strim input audio menggunakan objek PyAudio. Strim ini akan merakam audio daripada mikrofon pada 16KHz, dengan rakaman dibuat dalam penimbal bersaiz 4096 bait.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Tambahkan kod berikut pada akhir fungsi ini:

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

    Kod ini mencipta penimbal binari dan menulis semua audio yang dirakam ke dalamnya sebagai fail [WAV](https://wikipedia.org/wiki/WAV). Ini ialah cara standard untuk menulis audio tidak termampat ke dalam fail. Penimbal ini kemudian dikembalikan.

1. Tambahkan fungsi berikut `play_audio` untuk memainkan semula penimbal audio:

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

    Fungsi ini membuka satu lagi strim audio, kali ini untuk output — memainkan audio. Fungsi ini menggunakan tetapan yang sama seperti strim input. Penimbal kemudian dibuka sebagai fail wave dan ditulis ke strim output dalam cebisan 4096 bait, sambil memainkan audio. Strim kemudian ditutup.

1. Tambahkan kod berikut di bawah fungsi `capture_audio` untuk membuat gelung sehingga butang ditekan. Setelah butang ditekan, audio dirakam, kemudian dimainkan.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Jalankan kod. Tekan butang dan bercakap ke dalam mikrofon. Lepaskan butang apabila anda selesai dan anda akan mendengar rakaman tersebut.

    Anda mungkin mendapat beberapa ralat ALSA apabila tika PyAudio dicipta. Ini disebabkan konfigurasi pada Pi untuk peranti audio yang tiada pada peranti anda. Anda boleh mengabaikan ralat ini.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Jika anda mendapat ralat berikut:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    tukar `rate` kepada sama ada 44100 atau 16000.

> 💁 Anda boleh menemui kod ini dalam folder [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Program rakaman audio anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->