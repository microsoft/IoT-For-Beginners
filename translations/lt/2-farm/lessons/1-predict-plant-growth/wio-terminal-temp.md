# Temperatūros matavimas – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite temperatūros jutiklį ir nuskaitysite temperatūros reikšmes.

## Aparatinė įranga

Wio Terminal reikia temperatūros jutiklio.

Naudosite [DHT11 drėgmės ir temperatūros jutiklį](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), kuriame viename korpuse yra 2 jutikliai. Šis jutiklis gana populiarus; rinkoje galima rasti nemažai jutiklių, kurie matuoja temperatūrą, drėgmę ir kartais atmosferos slėgį. Temperatūros jutiklio dalis yra neigiamo temperatūrinio koeficiento (NTC) termistorius – termistorius, kurio varža mažėja kylant temperatūrai.

Tai skaitmeninis jutiklis, todėl jame yra ADC, kuris sukuria skaitmeninį signalą su temperatūros ir drėgmės duomenimis, kuriuos gali nuskaityti mikrovaldiklis.

### Prijunkite temperatūros jutiklį

Grove temperatūros jutiklį galima prijungti prie Wio Terminal skaitmeninio prievado.

#### Užduotis – prijunkite temperatūros jutiklį

Prijunkite temperatūros jutiklį.

![Grove temperatūros jutiklis](../../../../../translated_images/lt/grove-dht11.07f8eafceee17004.webp)

1. Vieną Grove kabelio galą įkiškite į drėgmės ir temperatūros jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Atjungę Wio Terminal nuo kompiuterio ar kito maitinimo šaltinio, kitą Grove kabelio galą prijunkite prie dešinėje pusėje esančio Wio Terminal Grove lizdo, žiūrint į ekraną. Tai lizdas, esantis toliausiai nuo maitinimo mygtuko.

![Grove temperatūros jutiklis, prijungtas prie dešiniojo lizdo](../../../../../translated_images/lt/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programuokite temperatūros jutiklį

Dabar galima užprogramuoti Wio Terminal naudoti prijungtą temperatūros jutiklį.

### Užduotis – užprogramuokite temperatūros jutiklį

Užprogramuokite įrenginį.

1. Sukurkite visiškai naują Wio Terminal projektą naudodami PlatformIO. Pavadinkite šį projektą `temperature-sensor`. Pridėkite kodą į `setup` funkciją, kad sukonfigūruotumėte nuoseklųjį prievadą.

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip sukurti PlatformIO projektą 1 projekto 1 pamokoje](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Pridėkite Seeed Grove drėgmės ir temperatūros jutiklio bibliotekos priklausomybę prie projekto `platformio.ini` failą:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip pridėti bibliotekas prie PlatformIO projekto 1 projekto 4 pamokoje](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Pridėkite šias `#include` direktyvas failo pradžioje, po jau esamomis `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Taip importuojami failai, reikalingi sąveikai su jutikliu. Antraštės `DHT.h` faile yra paties jutiklio kodas, o pridėjus `SPI.h` antraštės failą, kodas, reikalingas ryšiui su jutikliu, įtraukiamas kompiliuojant programą.

1. Prieš`setup` funkciją deklaruokite DHT jutiklį:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Taip deklaruojamas klasės `DHT` egzempliorius, kuris valdo **D**igital **H**umidity ir **T**emperature jutiklį. Jis prijungtas prie prievado `D0`, dešiniojo Wio Terminal Grove lizdo. Antrasis parametras nurodo kodui, kad naudojamas *DHT11* jutiklis – naudojama biblioteka palaiko ir kitus šio jutiklio variantus.

1. Funkcijoje `setup` pridėkite kodą nuosekliajam ryšiui nustatyti:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Funkcijos `setup` pabaigoje, po paskutinio `delay`, pridėkite DHT jutiklio paleidimo iškvietimą:

    ```cpp
    dht.begin();
    ```

1. Funkcijoje `loop` pridėkite kodą, kuris iškviečia jutiklį ir išveda temperatūrą į nuoseklųjį prievadą:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Šiuo kodu deklaruojamas tuščias 2 slankiojo kablelio skaičių masyvas ir jis perduodamas iškvietimui `readTempAndHumidity` egzemplioriuje `DHT` . Šis iškvietimas užpildo masyvą 2 reikšmėmis – drėgmė įrašoma į 0-ąjį masyvo elementą (atminkite, kad C++ masyvai indeksuojami nuo 0, todėl 0-asis elementas yra „pirmasis“ masyvo elementas), o temperatūra įrašoma į 1-ąjį elementą.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Sukompiliuokite kodą ir įkelkite jį į Wio Terminal.

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip sukurti PlatformIO projektą 1 projekto 1 pamokoje](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Įkėlę kodą, temperatūrą galite stebėti naudodami nuosekliojo prievado monitorių:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Šį kodą rasite aplanke [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Temperatūros jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->