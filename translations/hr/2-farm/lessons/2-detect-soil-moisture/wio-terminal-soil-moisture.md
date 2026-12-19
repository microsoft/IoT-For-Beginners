# Mjerenje vlažnosti tla – Wio Terminal

U ovom ćete dijelu lekcije povezati kapacitivni senzor vlažnosti tla s uređajem Wio Terminal i očitati njegove vrijednosti.

## Hardver

Za uređaj Wio Terminal potreban je kapacitivni senzor vlažnosti tla.

Senzor koji ćete upotrijebiti je [kapacitivni senzor vlažnosti tla](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), koji mjeri vlažnost tla detektirajući kapacitivnost tla, svojstvo koje se mijenja s promjenom vlažnosti tla. Kako se vlažnost tla povećava, napon se smanjuje.

Ovo je analogni senzor pa se povezuje s analognim pinovima uređaja Wio Terminal, koji pomoću ugrađenog ADC-a stvara vrijednost od 0 do 1.023.

### Povezivanje senzora vlažnosti tla

Grove senzor vlažnosti tla može se povezati s konfigurabilnim analognim/digitalnim priključkom uređaja Wio Terminal.

#### Zadatak – povezivanje senzora vlažnosti tla

Povežite senzor vlažnosti tla.

![Grove senzor vlažnosti tla](../../../../../translated_images/hr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Umetnite jedan kraj Grove kabela u utičnicu na senzoru vlažnosti tla. Može se umetnuti samo na jedan način.

1. Dok Wio Terminal nije povezan s računalom ili drugim izvorom napajanja, spojite drugi kraj Grove kabela u desnu Grove utičnicu uređaja Wio Terminal, gledajući zaslon. To je utičnica koja je najudaljenija od gumba za uključivanje.

![Grove senzor vlažnosti tla povezan s desnom utičnicom](../../../../../translated_images/hr/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Umetnite senzor vlažnosti tla u zemlju. Na njemu se nalazi „crta najviše razine” – bijela crta preko senzora. Umetnite senzor do te crte, ali ne preko nje.

![Grove senzor vlažnosti tla u zemlji](../../../../../translated_images/hr/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Sada možete povezati Wio Terminal s računalom.

## Programiranje senzora vlažnosti tla

Sada možete programirati Wio Terminal da upotrebljava povezani senzor vlažnosti tla.

### Zadatak – programiranje senzora vlažnosti tla

Programirajte uređaj.

1. Izradite potpuno novi projekt za Wio Terminal pomoću PlatformIO-a. Nazovite taj projekt `soil-moisture-sensor`. Dodajte kod u `setup` funkciju za konfiguriranje serijskog priključka.

    > ⚠️ Po potrebi pogledajte [upute za izradu projekta PlatformIO u projektu 1, lekciji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Za ovaj senzor ne postoji biblioteka, već možete očitavati vrijednosti s analognog pina pomoću ugrađene Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funkcije. Najprije konfigurirajte analogni pin kao ulaz kako bi se s njega mogle očitavati vrijednosti, dodavanjem sljedećeg koda u `setup` funkciju.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Time se postavlja `A0` pin, kombinirani analogni/digitalni pin, kao ulazni pin s kojeg se može očitavati napon.

1. Dodajte sljedeće u `loop` funkciju za očitavanje napona s ovog pina:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Ispod ovog koda dodajte sljedeći kod za ispis vrijednosti na serijski priključak:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Naposljetku dodajte odgodu od 10 sekundi:

    ```cpp
    delay(10000);
    ```

1. Izgradite i prenesite kod na Wio Terminal.

    > ⚠️ Po potrebi pogledajte [upute za izradu projekta PlatformIO u projektu 1, lekciji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Nakon prijenosa možete pratiti vlažnost tla pomoću serijskog monitora. Dodajte malo vode u zemlju ili izvadite senzor iz zemlje i pratite promjenu vrijednosti.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    U gornjem primjeru izlaza možete vidjeti kako napon pada dok se dodaje voda.

> 💁 Ovaj kod možete pronaći u mapi [koda/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Uspješno ste izradili program za senzor vlažnosti tla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->