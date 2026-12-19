# Mõõda mulla niiskust – Wio Terminal

Selles õppetunni osas lisad Wio Terminalile mahtuvusliku mulla niiskuse anduri ja loed sellelt väärtusi.

## Riistvara

Wio Terminal vajab mahtuvuslikku mulla niiskuse andurit.

Kasutad andurit, mida nimetatakse [mahtuvuslikuks mulla niiskuse anduriks](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), mis mõõdab mulla niiskust mulla mahtuvuse järgi. See omadus muutub koos mulla niiskusega. Mulla niiskuse suurenedes pinge väheneb.

See on analoogandur, nii et see ühendatakse Wio Terminali analoogviikudega, kasutades seadmesse ehitatud ADC-d väärtuse loomiseks vahemikus 0–1023.

### Ühenda mulla niiskuse andur

Grove'i mulla niiskuse anduri saab ühendada Wio Terminali konfigureeritava analoog-/digitaalpordiga.

#### Ülesanne – ühenda mulla niiskuse andur

Ühenda mulla niiskuse andur.

![Grove'i mulla niiskuse andur](../../../../../translated_images/et/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Ühenda Grove'i kaabli üks ots mulla niiskuse anduri pesaga. Kaabli saab sisestada ainult ühes suunas.

1. Kui Wio Terminal pole arvuti ega muu toiteallikaga ühendatud, ühenda Grove'i kaabli teine ots Wio Terminali parempoolse Grove'i pesaga, kui vaatad ekraani. See on toitenupust kõige kaugemal asuv pesa.

![Parempoolsesse pessa ühendatud Grove'i mulla niiskuse andur](../../../../../translated_images/et/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Torka mulla niiskuse andur mulda. Sellel on „maksimaalse asendi joon” – anduril kulgev valge joon. Torka andur mulda kuni selle jooneni, kuid mitte sellest kaugemale.

![Mullas olev Grove'i mulla niiskuse andur](../../../../../translated_images/et/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Nüüd saad ühendada Wio Terminali arvutiga.

## Programmi mulla niiskuse andur

Nüüd saab Wio Terminali programmeerida nii, et see kasutaks ühendatud mulla niiskuse andurit.

### Ülesanne – programmeeri mulla niiskuse andur

Programmi seade.

1. Loo PlatformIO abil täiesti uus Wio Terminali projekt. Pane projektile nimeks `soil-moisture-sensor`. Lisa kood `setup` funktsiooni, et seadistada jadaport.

    > ⚠️ Vajaduse korral vaata [juhiseid PlatformIO projekti loomiseks 1. projekti 1. õppetunnis](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Selle anduri jaoks pole teeki, kuid analoogviigult saab väärtusi lugeda sisseehitatud Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funktsiooni abil. Alustuseks seadista analoogviik sisendiks, et sellelt saaks väärtusi lugeda, lisades järgmise koodi `setup` funktsiooni.

    ```cpp
    pinMode(A0, INPUT);
    ```

    See seadistab `A0` viigu, kombineeritud analoog-/digitaalviigu, sisendiks, et sellelt saaks pinget lugeda.

1. Lisa järgmine kood `loop` funktsiooni, et lugeda selle viigu pinget:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Lisa selle koodi alla järgmine kood, et väljastada väärtus jadaporti:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Lisa viimaks lõppu 10-sekundiline viivitus:

    ```cpp
    delay(10000);
    ```

1. Ehita kood ja laadi see Wio Terminalisse üles.

    > ⚠️ Vajaduse korral vaata [juhiseid PlatformIO projekti loomiseks 1. projekti 1. õppetunnis](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Pärast üleslaadimist saad mulla niiskust jälgida jadapordi monitori abil. Lisa mullale vett või eemalda andur mullast ning vaata, kuidas väärtus muutub.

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

    Ülaltoodud väljundinäites on näha, kuidas pinge vee lisamisel langeb.

> 💁 Selle koodi leiad [koodi/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) kaustast.

😀 Mulla niiskuse anduri programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->