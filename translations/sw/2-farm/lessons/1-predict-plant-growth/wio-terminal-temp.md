# Pima halijoto - Wio Terminal

Katika sehemu hii ya somo, utaongeza kihisi cha halijoto kwenye Wio Terminal yako, na kusoma thamani za halijoto kutoka humo.

## Vifaa

Wio Terminal inahitaji kihisi cha halijoto.

Kihisi utakachotumia ni [kihisi cha unyevu na halijoto cha DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), kinachounganisha vihisi 2 katika kifurushi kimoja. Hiki kinatumika sana, huku vihisi kadhaa vinavyopatikana kibiashara vikiunganisha halijoto, unyevu na wakati mwingine shinikizo la angahewa. Sehemu ya kihisi cha halijoto ni kipingamizi chenye mgawo hasi wa halijoto (NTC) thermistor, yaani thermistor ambayo upinzani wake hupungua halijoto inapoongezeka.

Hiki ni kihisi cha dijitali, kwa hiyo kina ADC iliyojengewa ndani ili kutoa mawimbi ya dijitali yenye data ya halijoto na unyevu ambayo kidhibiti kidogo kinaweza kusoma.

### Unganisha kihisi cha halijoto

Kihisi cha halijoto cha Grove kinaweza kuunganishwa kwenye lango la dijitali la Wio Terminal.

#### Kazi - unganisha kihisi cha halijoto

Unganisha kihisi cha halijoto.

![Kihisi cha halijoto cha Grove](../../../../../translated_images/sw/grove-dht11.07f8eafceee17004.webp)

1. Chomeka mwisho mmoja wa kebo ya Grove kwenye tundu la kihisi cha unyevu na halijoto. Inaweza kuchomekwa upande mmoja tu.

1. Wio Terminal ikiwa haijaunganishwa kwenye kompyuta yako au chanzo kingine cha umeme, unganisha mwisho mwingine wa kebo ya Grove kwenye tundu la Grove lililo upande wa kulia wa Wio Terminal unapoitazama skrini. Hili ndilo tundu lililo mbali zaidi na kitufe cha kuwasha.

![Kihisi cha halijoto cha Grove kimeunganishwa kwenye tundu la kulia](../../../../../translated_images/sw/wio-temperature-sensor.2934928f38c7f79a.webp)

## Panga kihisi cha halijoto

Sasa Wio Terminal inaweza kupangwa ili kutumia kihisi cha halijoto kilichounganishwa.

### Kazi: panga kihisi cha halijoto

Panga kifaa.

1. Unda mradi mpya kabisa wa Wio Terminal ukitumia PlatformIO. Uite mradi huu `temperature-sensor`. Ongeza msimbo katika `setup` kazi ya kusanidi lango la seriali.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda mradi wa PlatformIO katika mradi wa 1, somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Ongeza utegemezi wa maktaba ya kihisi cha unyevu na halijoto cha Seeed Grove kwenye faili ya mradi `platformio.ini` faili:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Unaweza kurejelea [maelekezo ya kuongeza maktaba kwenye mradi wa PlatformIO katika mradi wa 1, somo la 4 ikihitajika](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Ongeza `#include` maelekezo yafuatayo juu ya faili, chini ya yaliyopo `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Hii huingiza faili zinazohitajika ili kuwasiliana na kihisi. Faili ya `DHT.h` kichwa ina msimbo wa kihisi chenyewe, na kuongeza faili ya `SPI.h` kichwa huhakikisha kuwa msimbo unaohitajika kuwasiliana na kihisi unaunganishwa wakati programu inakusanywa.

1. Kabla ya`setup` kazi, tangaza kihisi cha DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Hii hutangaza mfano wa `DHT` darasa linalosimamia kihisi cha **Dij**itali **U**nyevu na **H**alijoto `D0`, tundu la Grove lililo upande wa kulia wa Wio Terminal. Kigezo cha pili huiambia msimbo aina ya kihisi kinachotumika, ambacho ni *DHT11* sensor - maktaba unayotumia inasaidia aina nyingine za kihisi hiki.

1. Katika kazi ya `setup` ongeza msimbo wa kusanidi muunganisho wa seriali:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Mwishoni mwa kazi ya `setup` , baada ya ya mwisho `delay`, ongeza mwito wa kuanzisha kihisi cha DHT:

    ```cpp
    dht.begin();
    ```

1. Katika kazi ya `loop` ongeza msimbo wa kuita kihisi na kuchapisha halijoto kwenye lango la seriali:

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

    Msimbo huu hutangaza safu tupu yenye thamani 2 za aina ya float, na kuipitisha kwenye mwito wa `readTempAndHumidity` kwenye mfano wa `DHT` . Mwito huu hujaza safu kwa thamani 2 - unyevu huwekwa kwenye kipengee cha 0 cha safu (kumbuka kuwa katika C++, faharasa ya safu huanzia 0, kwa hiyo kipengee cha 0 ndicho kipengee cha 'kwanza' kwenye safu), na halijoto huwekwa kwenye kipengee cha 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Jenga msimbo na upakie kwenye Wio Terminal.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda mradi wa PlatformIO katika mradi wa 1, somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Baada ya kupakia, unaweza kufuatilia halijoto ukitumia kifuatiliaji cha seriali:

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

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Programu yako ya kihisi cha halijoto imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->