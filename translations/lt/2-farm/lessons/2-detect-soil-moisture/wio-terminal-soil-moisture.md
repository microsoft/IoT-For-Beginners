# Dirvožemio drėgmės matavimas – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite talpinį dirvožemio drėgmės jutiklį ir nuskaitysite jo reikšmes.

## Aparatinė įranga

Wio Terminal reikalingas talpinis dirvožemio drėgmės jutiklis.

Naudosite jutiklį, vadinamą [Talpiniu dirvožemio drėgmės jutikliu](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), kuris matuoja dirvožemio drėgmę nustatydamas dirvožemio talpą – savybę, kuri kinta keičiantis dirvožemio drėgmei. Didėjant dirvožemio drėgmei, įtampa mažėja.

Tai analoginis jutiklis, todėl jis jungiamas prie Wio Terminal analoginių kontaktų, o integruotas ADC paverčia signalą reikšme nuo 0 iki 1 023.

### Prijunkite dirvožemio drėgmės jutiklį

Grove dirvožemio drėgmės jutiklį galima prijungti prie Wio Terminal konfigūruojamo analoginio// skaitmeninio prievado.

#### Užduotis – prijunkite dirvožemio drėgmės jutiklį

Prijunkite dirvožemio drėgmės jutiklį.

![Grove dirvožemio drėgmės jutiklis](../../../../../translated_images/lt/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Vieną Grove kabelio galą įkiškite į dirvožemio drėgmės jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Atjungę Wio Terminal nuo kompiuterio ar kito maitinimo šaltinio, kitą Grove kabelio galą prijunkite prie dešinėje Wio Terminal pusėje esančio Grove lizdo, žiūrėdami į ekraną. Tai lizdas, esantis toliausiai nuo maitinimo mygtuko.

![Grove dirvožemio drėgmės jutiklis, prijungtas prie dešiniojo lizdo](../../../../../translated_images/lt/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Įkiškite dirvožemio drėgmės jutiklį į dirvožemį. Ant jutiklio yra „aukščiausios padėties linija“ – balta linija skersai jutiklio. Įkiškite jutiklį iki šios linijos, bet ne už jos.

![Grove dirvožemio drėgmės jutiklis dirvožemyje](../../../../../translated_images/lt/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Dabar galite prijungti Wio Terminal prie kompiuterio.

## Užprogramuokite dirvožemio drėgmės jutiklį

Dabar galima užprogramuoti Wio Terminal naudoti prijungtą dirvožemio drėgmės jutiklį.

### Užduotis – užprogramuokite dirvožemio drėgmės jutiklį

Užprogramuokite įrenginį.

1. Sukurkite visiškai naują Wio Terminal projektą naudodami PlatformIO. Pavadinkite šį projektą `soil-moisture-sensor`. Pridėkite kodą į `setup` funkciją, kad sukonfigūruotumėte nuoseklųjį prievadą.

    > ⚠️ Jei reikia, galite peržiūrėti [projekto „1“ 1 pamokos instrukcijas, kaip sukurti PlatformIO projektą](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Šiam jutikliui nėra bibliotekos, todėl galite nuskaityti analoginio kontakto reikšmę naudodami integruotą Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funkciją. Pirmiausia sukonfigūruokite analoginį kontaktą kaip įvestį, kad iš jo būtų galima nuskaityti reikšmes. Tam pridėkite šį kodą į `setup` funkciją.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Taip nustatomas `A0` kontaktas, kombinuotas analoginis/ir skaitmeninis kontaktas, kaip įvesties kontaktas, iš kurio galima nuskaityti įtampą.

1. Pridėkite šį kodą į `loop` funkciją, kad nuskaitytumėte įtampą iš šio kontakto:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Po šiuo kodu pridėkite toliau pateiktą kodą, kad išspausdintumėte reikšmę nuosekliajame prievade:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Galiausiai pridėkite 10 sekundžių delsą:

    ```cpp
    delay(10000);
    ```

1. Sukurkite kodą ir įkelkite jį į Wio Terminal.

    > ⚠️ Jei reikia, galite peržiūrėti [projekto „1“ 1 pamokos instrukcijas, kaip sukurti PlatformIO projektą](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Įkėlę kodą, dirvožemio drėgmę galite stebėti nuosekliojo prievado monitoriuje. Įpilkite į dirvožemį vandens arba ištraukite iš jo jutiklį ir stebėkite, kaip keičiasi reikšmė.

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

    Pateiktoje išvestyje matyti, kaip pilant vandenį įtampa mažėja.

> 💁 Šį kodą rasite aplanke [kodas/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Jūsų dirvožemio drėgmės jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->