# Temperatuuri mõõtmine – Wio Terminal

Selles tunni osas lisad Wio Terminalile temperatuurianduri ja loed sellelt temperatuurinäite.

## Riistvara

Wio Terminal vajab temperatuuriandurit.

Kasutatav andur on [DHT11 niiskus- ja temperatuuriandur](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), milles on ühendatud kaks andurit. See on üsna populaarne lahendus: paljud müügil olevad andurid mõõdavad temperatuuri, niiskust ja mõnikord ka õhurõhku. Temperatuurianduri osa on negatiivse temperatuuriteguriga (NTC) termistor ehk termistor, mille takistus temperatuuri tõustes väheneb.

See on digitaalne andur, millel on temperatuuri- ja niiskusandmeid sisaldava digitaalsignaali loomiseks sisseehitatud ADC. Mikrokontroller saab neid andmeid lugeda.

### Ühenda temperatuuriandur

Grove'i temperatuurianduri saab ühendada Wio Terminali digitaalsisendiga.

#### Ülesanne – ühenda temperatuuriandur

Ühenda temperatuuriandur.

![Grove'i temperatuuriandur](../../../../../translated_images/et/grove-dht11.07f8eafceee17004.webp)

1. Ühenda Grove'i kaabli üks ots niiskus- ja temperatuurianduri pesaga. Kaabli saab ühendada ainult ühtpidi.

1. Kui Wio Terminal pole arvuti ega muu toiteallikaga ühendatud, ühenda Grove'i kaabli teine ots ekraani vaadates Wio Terminali parempoolse Grove'i pesaga. See on toitenupust kõige kaugemal asuv pesa.

![Grove'i temperatuuriandur on ühendatud parempoolse pesaga](../../../../../translated_images/et/wio-temperature-sensor.2934928f38c7f79a.webp)

## Temperatuurianduri programmeerimine

Nüüd saab Wio Terminali programmeerida ühendatud temperatuuriandurit kasutama.

### Ülesanne – programmeeri temperatuuriandur

Programmeerige seade.

1. Loo PlatformIO abil täiesti uus Wio Terminali projekt. Pane projektile nimeks `temperature-sensor`. Lisa kood `setup` funktsiooni, et seadistada jadaport.

    > ⚠️ Vajaduse korral vaata [projekti 1, tunni 1 juhiseid PlatformIO projekti loomise kohta](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Lisa projektile Seeedi Grove'i niiskus- ja temperatuurianduri teegi sõltuvus `platformio.ini` faili:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Vajaduse korral vaata [projekti 1, tunni 4 juhiseid teekide lisamise kohta PlatformIO projekti](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Lisa järgmised `#include` direktiivid faili algusesse, olemasolevate alla `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    See impordib andurid kasutamiseks vajalikud failid. Päisefail `DHT.h` sisaldab anduri enda koodi ning `SPI.h` päisefaili lisamine tagab, et rakenduse kompileerimisel lingitakse juurde anduriga suhtlemiseks vajalik kood.

1. Enne`setup` funktsiooni deklareeri DHT-andur:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    See deklareerib `DHT` klassi eksemplari, mis haldab **D**igitaalse **H**iiskus- ja **T**emperatuuriandurit. See on ühendatud pordiga `D0`, Wio Terminali parempoolse Grove'i pesaga. Teine parameeter ütleb koodile, et kasutatav andur on *DHT11* andur – kasutatav teek toetab ka teisi selle anduri variante.

1. Funktsioonis `setup` lisa kood jadaühenduse seadistamiseks:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Funktsiooni `setup` lõppu, pärast viimast `delay`lisa DHT-anduri käivitamise kutse:

    ```cpp
    dht.begin();
    ```

1. Funktsioonis `loop` lisa kood andurilt lugemiseks ja temperatuuri jadaporti väljastamiseks:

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

    See kood deklareerib kahest ujukarvust koosneva tühja massiivi ja edastab selle funktsiooni kutsele `readTempAndHumidity` eksemplaril `DHT` . See kutse täidab massiivi kahe väärtusega – niiskus salvestatakse massiivi 0. elemendisse (pea meeles, et C++-is algavad massiivid nullist, seega on 0. element massiivi „esimene” element)ja temperatuur salvestatakse 1. elementi.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Ehita kood ja laadi see Wio Terminali üles.

    > ⚠️ Vajaduse korral vaata [projekti 1, tunni 1 juhiseid PlatformIO projekti loomise kohta](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Pärast üleslaadimist saad temperatuuri jälgida jadamonitoriga:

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

> 💁 Selle koodi leiad kaustast [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Temperatuurianduri programm töötab edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->