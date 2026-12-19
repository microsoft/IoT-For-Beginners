# Lämpötilan mittaaminen – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliin lämpötila-anturin ja luet sen mittaamia lämpötila-arvoja.

## Laitteisto

Wio Terminal tarvitsee lämpötila-anturin.

Käyttämäsi anturi on [DHT11-kosteus- ja lämpötila-anturi](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), jossa kaksi anturia on yhdistetty samaan koteloon. Se on varsin yleinen, ja useat kaupallisesti saatavilla olevat anturit yhdistävät lämpötilan, kosteuden ja joskus ilmanpaineen mittauksen. Lämpötila-anturin osa on negatiivisen lämpötilakertoimen (NTC) termistori eli termistori, jonka resistanssi pienenee lämpötilan noustessa.

Tämä on digitaalinen anturi, joten siinä on sisäinen ADC, joka muodostaa digitaalisen signaalin, joka sisältää lämpötila- ja kosteustiedot mikrokontrollerin luettavaksi.

### Lämpötila-anturin liittäminen

Grove-lämpötila-anturin voi liittää Wio Terminalin digitaaliseen porttiin.

#### Tehtävä – lämpötila-anturin liittäminen

Liitä lämpötila-anturi.

![Grove-lämpötila-anturi](../../../../../translated_images/fi/grove-dht11.07f8eafceee17004.webp)

1. Liitä Grove-kaapelin toinen pää kosteus- ja lämpötila-anturin liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Wio Terminal ei ole kytkettynä tietokoneeseen tai muuhun virtalähteeseen, liitä Grove-kaapelin toinen pää Wio Terminalin oikeanpuoleiseen Grove-liitäntään, kun katsot näyttöä. Tämä on virtapainikkeesta kauimpana oleva liitäntä.

![Oikeanpuoleiseen liitäntään kytketty Grove-lämpötila-anturi](../../../../../translated_images/fi/wio-temperature-sensor.2934928f38c7f79a.webp)

## Lämpötila-anturin ohjelmointi

Nyt Wio Terminal voidaan ohjelmoida käyttämään siihen liitettyä lämpötila-anturia.

### Tehtävä: lämpötila-anturin ohjelmointi

Ohjelmoi laite.

1. Luo PlatformIOlla aivan uusi Wio Terminal -projekti. Anna projektin nimeksi `temperature-sensor`. Lisää koodia `setup` -funktioon sarjaportin määritystä varten.

    > ⚠️ Voit tarvittaessa tutustua [projektin 1 oppitunnin 1 ohjeisiin PlatformIO-projektin luomisesta](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Lisää projektiin riippuvuudeksi Seeed Grove Humidity and Temperature -anturikirjasto `platformio.ini` tiedostoon:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Voit tarvittaessa tutustua [projektin 1 oppitunnin 4 ohjeisiin kirjastojen lisäämisestä PlatformIO-projektiin](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Lisää seuraavat `#include` direktiivit tiedoston alkuun nykyisten `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Tämä tuo käyttöön tiedostot, joita tarvitaan anturin kanssa toimimiseen. Otsikkotiedosto `DHT.h` sisältää itse anturin koodin, ja tämän lisääminen `SPI.h` otsikkotiedosto varmistaa, että anturin kanssa keskusteluun tarvittava koodi linkitetään mukaan sovelluksen käännöksen yhteydessä.

1. Ennen`setup` -funktiota määritä DHT-anturi:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Tämä määrittää luokan ilmentymän, joka hallitsee `DHT` anturia **D**igitaalista **H**ygrometria ja **T**ermometriä. Anturi on liitetty porttiin `D0`, eli Wio Terminalin oikeanpuoleiseen Grove-liitäntään. Toinen parametri kertoo koodille, että käytössä oleva anturi on *DHT11* -anturi – käyttämäsi kirjasto tukee myös tämän anturin muita versioita.

1. -funktiossa lisää koodi sarjayhteyden määrittämiseksi: `setup` -funktioon lisää koodi lämpötila-anturin kutsumiseksi ja lämpötilan tulostamiseksi sarjaporttiin:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. -funktion loppuun, viimeisen `setup` -kohdan jälkeen, lisää kutsu DHT-anturin käynnistämiseksi: `delay`-funktiossa lisää koodi, joka kutsuu anturia ja tulostaa lämpötilan sarjaporttiin:

    ```cpp
    dht.begin();
    ```

1. Tämä koodi määrittää tyhjän, kahdesta liukuluvusta koostuvan taulukon ja välittää sen kutsulle `loop` -ilmentymässä. Kutsu täyttää taulukon kahdella arvolla: kosteus sijoitetaan taulukon alkioon 0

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

    Muista, että C++:ssa taulukot alkavat indeksistä 0, joten alkio 0 on taulukon ”ensimmäinen” alkio `readTempAndHumidity` , ja lämpötila sijoitetaan alkioon 1. `DHT` Kokoa koodi ja lataa se Wio Terminaliin. (⚠️ Voit tarvittaessa tutustua)projektin 1 oppitunnin 1 ohjeisiin PlatformIO-projektin luomisesta

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Kun koodi on ladattu, voit seurata lämpötilaa sarjamonitorin avulla:

    > 💁 Löydät tämän koodin kansiosta [code-temperature](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. wio-terminal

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

> -kansiosta. [😀 Lämpötila-anturiohjelmasi toimi onnistuneesti/-](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) 😀 Lämpötila-anturiohjelmasi toimi onnistuneesti

😀 Lämpötila-anturiohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->