# Kawal geganti - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan geganti pada Wio Terminal selain sensor kelembapan tanah, kemudian mengawalnya berdasarkan tahap kelembapan tanah.

## Perkakasan

Wio Terminal memerlukan geganti.

Geganti yang akan anda gunakan ialah [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), geganti yang biasanya terbuka (yang bermaksud litar output terbuka, atau terputus apabila tiada isyarat dihantar kepada geganti) yang boleh mengendalikan litar output sehingga 250V dan 10A.

Ini ialah penggerak digital, jadi ia disambungkan kepada pin digital pada Wio Terminal. Port analog/digital gabungan sudah digunakan oleh sensor kelembapan tanah, jadi geganti ini disambungkan ke port yang satu lagi, iaitu port gabungan I<sub>2</sub>C dan digital.

### Sambungkan geganti

Grove relay boleh disambungkan ke port digital Wio Terminal.

#### Tugasan

Sambungkan geganti.

![Geganti Grove](../../../../../translated_images/ms/grove-relay.d426958ca210fbd0.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada geganti. Kabel hanya boleh dimasukkan dalam satu arah.

1. Dengan Wio Terminal tidak disambungkan kepada komputer atau sumber kuasa lain, sambungkan hujung kabel Grove yang satu lagi ke soket Grove sebelah kiri pada Wio Terminal apabila anda melihat skrinnya. Biarkan sensor kelembapan tanah disambungkan ke soket sebelah kanan.

![Grove relay disambungkan ke soket sebelah kiri, dan sensor kelembapan tanah disambungkan ke soket sebelah kanan](../../../../../translated_images/ms/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Masukkan sensor kelembapan tanah ke dalam tanah, jika belum berbuat demikian dalam pelajaran yang lalu.

## Programkan geganti

Wio Terminal kini boleh diprogramkan untuk menggunakan geganti yang disambungkan.

### Tugasan

Programkan peranti.

1. Buka `soil-moisture-sensor` projek daripada pelajaran yang lalu dalam VS Code jika belum dibuka. Anda akan menambah kod pada projek ini.

2. Tiada pustaka untuk penggerak ini — ia ialah penggerak digital yang dikawal dengan isyarat tinggi atau rendah. Untuk menghidupkannya, hantar isyarat tinggi ke pin (3.3V), dan untuk mematikannya, hantar isyarat rendah (0V). Anda boleh melakukannya menggunakan fungsi Arduino terbina dalam [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Mulakan dengan menambahkan kod berikut pada bahagian bawah fungsi `setup` untuk mengkonfigurasi port gabungan I<sub>2</sub>C/digital sebagai pin output untuk menghantar voltan kepada geganti:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` ialah nombor port untuk port gabungan I<sub>2</sub>C/digital.

1. Untuk menguji sama ada geganti berfungsi, tambahkan kod berikut pada fungsi `loop` , di bawah kod terakhir `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kod ini menulis isyarat tinggi kepada pin yang disambungkan kepada geganti untuk menghidupkannya, menunggu selama 500ms (setengah saat), kemudian menulis isyarat rendah untuk mematikan geganti.

1. Bina dan muat naik kod ke Wio Terminal.

1. Selepas dimuat naik, geganti akan dihidupkan dan dimatikan setiap 10 saat, dengan kelewatan setengah saat antara menghidupkan dan mematikannya. Anda akan mendengar geganti berbunyi klik apabila dihidupkan, kemudian berbunyi klik sekali lagi apabila dimatikan. LED pada papan Grove akan menyala apabila geganti dihidupkan, kemudian padam apabila geganti dimatikan.

    ![Geganti dihidupkan dan dimatikan](../../../../../images/relay-turn-on-off.gif)

## Kawal geganti berdasarkan kelembapan tanah

Kini geganti berfungsi dan boleh dikawal sebagai tindak balas kepada bacaan kelembapan tanah.

### Tugasan

Kawal geganti.

1. Padamkan 3 baris kod yang anda tambahkan untuk menguji geganti. Gantikannya dengan kod berikut:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Kod ini memeriksa tahap kelembapan tanah daripada sensor kelembapan tanah. Jika nilainya melebihi 450, geganti akan dihidupkan, dan akan dimatikan apabila nilainya turun di bawah 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Bina dan muat naik kod ke Wio Terminal.

1. Pantau peranti melalui monitor bersiri. Anda akan melihat geganti dihidupkan atau dimatikan bergantung pada tahap kelembapan tanah. Cuba pada tanah kering, kemudian tambahkan air.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Program sensor kelembapan tanah anda yang mengawal geganti berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->