# Išmatuokite temperatūrą – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite temperatūros jutiklį.

## Aparatinė įranga

Naudosite [DHT11 drėgmės ir temperatūros jutiklį](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), kuriame yra du jutikliai. Šis jutiklis gana populiarus; galima įsigyti įvairių jutiklių, matuojančių temperatūrą, drėgmę ir kartais atmosferos slėgį. Temperatūros jutiklio komponentas yra neigiamo temperatūrinio koeficiento (NTC) termistorius – termistorius, kurio varža mažėja kylant temperatūrai.

Tai skaitmeninis jutiklis, todėl jame yra integruotas ADC, kuris sukuria skaitmeninį signalą su temperatūros ir drėgmės duomenimis, kuriuos gali nuskaityti mikrovaldiklis.

### Prijunkite temperatūros jutiklį

„Grove“ temperatūros jutiklį galima prijungti prie Raspberry Pi.

#### Užduotis

Prijunkite temperatūros jutiklį

![„Grove“ temperatūros jutiklis](../../../../../translated_images/lt/grove-dht11.07f8eafceee17004.webp)

1. Vieną „Grove“ kabelio galą įkiškite į drėgmės ir temperatūros jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi, kitą „Grove“ kabelio galą prijunkite prie skaitmeninio lizdo, pažymėto **D5** , esančio prie Pi prijungtoje „Grove Base“ plokštėje. Šis lizdas yra antras iš kairės, lizdų eilėje šalia GPIO kontaktų.

![„Grove“ temperatūros jutiklis, prijungtas prie A0 lizdo](../../../../../translated_images/lt/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Užprogramuokite temperatūros jutiklį

Dabar galima užprogramuoti įrenginį naudoti prijungtą temperatūros jutiklį.

### Užduotis

Užprogramuokite įrenginį.

1. Įjunkite Pi ir palaukite, kol jis bus paleistas

1. Paleiskite VS Code tiesiogiai Pi įrenginyje arba prisijunkite naudodami „Remote SSH“ plėtinį.

    > ⚠️ Jei reikia, žr. [1-oje pamokoje pateiktas instrukcijas, kaip įdiegti ir paleisti VS Code](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Terminale sukurkite naują aplanką `pi` naudotojo namų kataloge, pavadintą `temperature-sensor`. Šiame aplanke sukurkite failą, pavadintą `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Atidarykite šį aplanką VS Code

1. Norint naudoti temperatūros ir drėgmės jutiklį, reikia įdiegti papildomą „Pip“ paketą. VS Code terminale vykdykite šią komandą, kad įdiegtumėte šį „Pip“ paketą Pi įrenginyje:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Į failą įtraukite šį kodą, `app.py` kad importuotumėte reikiamas bibliotekas:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Šis `from seeed_dht import DHT` importavimo sakinys importuoja `DHT` jutiklio klasę, skirtą sąveikai su „Grove“ temperatūros jutikliu iš `seeed_dht` modulio.

1. Toliau pateiktą kodą įterpkite po aukščiau esančio kodo, kad sukurtumėte temperatūros jutiklį valdančios klasės egzempliorių:

    ```python
    sensor = DHT("11", 5)
    ```

    Taip deklaruojamas `DHT` klasės egzempliorius, kuris valdo **D**igital **H**umidity and **T**emperature jutiklį. Pirmasis parametras nurodo kodui, kad naudojamas *DHT11* jutiklis – naudojama biblioteka palaiko ir kitus šio jutiklio variantus. Antrasis parametras nurodo kodui, kad jutiklis prijungtas prie skaitmeninio prievado `D5` „Grove Base“ plokštėje.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Po aukščiau pateikto kodo pridėkite begalinį ciklą, kuris nuskaitytų temperatūros jutiklio reikšmę ir ją išvestų į konsolę:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Iškvietus `sensor.read()` grąžinamas drėgmės ir temperatūros reikšmių kortežas. Jums reikia tik temperatūros reikšmės, todėl drėgmės reikšmė ignoruojama. Tada temperatūros reikšmė išvedama į konsolę.

1. Pridėkite trumpą, dešimties sekundžių laukimo pauzę `loop` pabaigoje, nes temperatūros nereikia tikrinti nuolat. Laukimo pauzė sumažina įrenginio energijos sąnaudas.

    ```python
    time.sleep(10)
    ```

1. VS Code terminale vykdykite šią komandą, kad paleistumėte Python programą:

    ```sh
    python3 app.py
    ```

    Konsolėje turėtumėte matyti išvedamas temperatūros reikšmes. Pabandykite jutiklį sušildyti, pavyzdžiui, prispauskite prie jo nykštį arba panaudokite ventiliatorių, ir stebėkite, kaip keičiasi reikšmės:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Šį kodą rasite aplanke [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Jūsų temperatūros jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->