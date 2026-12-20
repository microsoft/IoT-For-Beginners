# Mjerenje temperature – Wio Terminal

U ovom dijelu lekcije dodat ćete temperaturni senzor na svoj Wio Terminal i očitati vrijednosti temperature.

## Hardver

Wio Terminalu potreban je temperaturni senzor.

Senzor koji ćete upotrijebiti je [DHT11 senzor vlage i temperature](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), koji objedinjuje 2 senzora u jednom kućištu. To je prilično popularno rješenje, a brojni komercijalno dostupni senzori objedinjuju temperaturu, vlagu, a ponekad i atmosferski tlak. Komponenta temperaturnog senzora je negativni temperaturni koeficijent (NTC) termistor, termistor čiji se otpor smanjuje s porastom temperature.

Digitalni je to senzor pa ima ugrađeni ADC za stvaranje digitalnog signala koji sadrži podatke o temperaturi i vlazi, a koje mikrokontroler može očitati.

### Povežite temperaturni senzor

Grove temperaturni senzor može se povezati s digitalnim priključkom uređaja Wio Terminal.

#### Zadatak – povezivanje temperaturnog senzora

Povežite temperaturni senzor.

![Grove temperaturni senzor](../../../../../translated_images/hr/grove-dht11.07f8eafceee17004.webp)

1. Umetnite jedan kraj kabela Grove u utičnicu na senzoru vlage i temperature. Može se umetnuti samo u jednom smjeru.

1. Dok Wio Terminal nije povezan s računalom ili drugim izvorom napajanja, spojite drugi kraj kabela Grove u desnu utičnicu Grove na uređaju Wio Terminal, gledajući zaslon. To je utičnica najudaljenija od gumba za uključivanje.

![Grove temperaturni senzor spojen na desnu utičnicu](../../../../../translated_images/hr/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programiranje temperaturnog senzora

Sada se Wio Terminal može programirati za upotrebu priključenog temperaturnog senzora.

### Zadatak – programiranje temperaturnog senzora

Programirajte uređaj.

1. Stvorite potpuno novi projekt za Wio Terminal koristeći PlatformIO. Nazovite ovaj projekt `temperature-sensor`. Dodajte kod u `setup` funkciju za konfiguriranje serijskog priključka.

    > ⚠️ Možete pogledati [upute za izradu projekta PlatformIO u projektu 1, lekciji 1 ako je potrebno](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Dodajte ovisnost o biblioteci Seeed Grove Humidity and Temperature sensor library u projektovu `platformio.ini` datoteku:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Možete pogledati [upute za dodavanje biblioteka projektu PlatformIO u projektu 1, lekciji 4 ako je potrebno](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Dodajte sljedeće `#include` direktive na vrh datoteke, ispod postojećeg `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Time se uvoze datoteke potrebne za interakciju sa senzorom. Datoteka `DHT.h` zaglavlja sadrži sam kod senzora, a dodavanjem datoteke `SPI.h` zaglavlja osigurava se povezivanje koda potrebnog za komunikaciju sa senzorom prilikom kompiliranja aplikacije.

1. Prije`setup` funkcije deklarirajte DHT senzor:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Time se deklarira instanca `DHT` klase koja upravlja **D**igitalnog **H**igrometra i **T**ermometra. `D0`, desnom utičnicom Grove na uređaju Wio Terminal. Drugi parametar govori kodu da je senzor koji se upotrebljava *DHT11* senzor – biblioteka koju koristite podržava i druge varijante tog senzora.

1. U `setup` funkciju dodajte kod za postavljanje serijske veze:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Na kraju `setup` funkcije, nakon posljednjeg `delay`, dodajte poziv za pokretanje DHT senzora:

    ```cpp
    dht.begin();
    ```

1. U `loop` funkciju dodajte kod koji poziva senzor i ispisuje temperaturu na serijski priključak:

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

    Ovaj kod deklarira prazan niz od 2 vrijednosti tipa float i prosljeđuje ga pozivu `readTempAndHumidity` na instanci `DHT` . Taj poziv popunjava niz s 2 vrijednosti – vlaga se pohranjuje u stavku s indeksom 0 u nizu (imajte na umu da su nizovi u C++ indeksirani od 0, pa je stavka s indeksom 0 „prva” stavka u nizu), a temperatura se pohranjuje u stavku s indeksom 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Izgradite i prenesite kod na Wio Terminal.

    > ⚠️ Možete pogledati [upute za izradu projekta PlatformIO u projektu 1, lekciji 1 ako je potrebno](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Nakon prijenosa možete pratiti temperaturu pomoću serijskog monitora:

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

> 💁 Ovaj kod možete pronaći u mapi [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) mapi.

😀 Program za temperaturni senzor uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->