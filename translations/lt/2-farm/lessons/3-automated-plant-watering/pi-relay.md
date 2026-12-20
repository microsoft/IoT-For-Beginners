# Relės valdymas – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite relę, be dirvožemio drėgmės jutiklio, ir valdysite ją pagal dirvožemio drėgmės lygį.

## Aparatinė įranga

Raspberry Pi reikia relės.

Naudosite relę [Grove relė](https://www.seeedstudio.com/Grove-Relay.html), tai normaliai atviras kontaktas (tai reiškia, kad išėjimo grandinė yra atvira arba atjungta, kai į relę nesiunčiamas signalas) ir ji gali valdyti išėjimo grandines, kurių parametrai siekia iki 250 V ir 10 A.

Tai skaitmeninis vykdiklis, todėl jis jungiamas prie skaitmeninio Grove Base Hat kaiščio.

### Prijunkite relę

Grove relę galima prijungti prie Raspberry Pi.

#### Užduotis

Prijunkite relę.

![Grove relė](../../../../../translated_images/lt/grove-relay.d426958ca210fbd0.webp)

1. Vieną Grove kabelio galą įkiškite į relės lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi, kitą Grove kabelio galą prijunkite prie skaitmeninio lizdo, pažymėto **D5** prie Pi prijungtame Grove Base Hat. Tai antras lizdas nuo kairės, eilėje šalia GPIO kaiščių. Dirvožemio drėgmės jutiklį palikite prijungtą prie **A0** lizdo.

![Grove relė, prijungta prie D5 lizdo, ir dirvožemio drėgmės jutiklis, prijungtas prie A0 lizdo](../../../../../translated_images/lt/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Įkiškite dirvožemio drėgmės jutiklį į dirvožemį, jei to dar nepadarėte ankstesnėje pamokoje.

## Užprogramuokite relę

Dabar Raspberry Pi galima užprogramuoti, kad naudotų prijungtą relę.

### Užduotis

Užprogramuokite įrenginį.

1. Įjunkite Pi ir palaukite, kol jis pasileis

1. Atidarykite `soil-moisture-sensor` ankstesnės pamokos projektą programoje VS Code, jei jis dar neatidarytas. Šį projektą papildysite.

1. Pridėkite toliau pateiktą kodą į `app.py` failą, po esamų importavimo komandų:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Šis sakinys importuoja `GroveRelay` iš Grove Python bibliotekų, kad būtų galima valdyti Grove relę.

1. Po deklaracijos pridėkite toliau pateiktą kodą `ADC` klasės, kad sukurtumėte `GroveRelay` egzempliorių:

    ```python
    relay = GroveRelay(5)
    ```

    Taip sukuriama relė, naudojanti kaištį **D5**, – skaitmeninį kaištį, prie kurio prijungėte relę.

1. Norėdami patikrinti, ar relė veikia, pridėkite toliau pateiktą kodą prie `while True:` ciklo:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kodas įjungia relę, palaukia 0,5 sekundės, tada ją išjungia.

1. Paleiskite Python programą. Relė įsijungs ir išsijungs kas 10 sekundžių, tarp įjungimo ir išjungimo palaukdama pusę sekundės. Išgirsite, kaip relė spragtelėdama įsijungia, o tada išsijungia. Grove plokštės šviesos diodas švies, kai relė bus įjungta, ir užges, kai ji bus išjungta.

    ![Relė įsijungia ir išsijungia](../../../../../images/relay-turn-on-off.gif)

## Valdykite relę pagal dirvožemio drėgmę

Dabar, kai relė veikia, ją galima valdyti pagal dirvožemio drėgmės rodmenis.

### Užduotis

Valdykite relę.

1. Ištrinkite 3 kodo eilutes, kurias pridėjote relės veikimui patikrinti. Pakeiskite jas šiuo kodu:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Šis kodas nuskaito dirvožemio drėgmės lygį iš dirvožemio drėgmės jutiklio. Jei rodmuo didesnis nei 450, relė įjungiama, o kai jis tampa mažesnis nei 450, relė išjungiama.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Paleiskite Python programą. Relė įsijungs arba išsijungs, atsižvelgiant į dirvožemio drėgmės lygį. Išbandykite sausoje dirvoje, tada palaistykite.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Šį kodą rasite aplanke [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Jums pavyko sukurti programą, kurioje dirvožemio drėgmės jutiklis valdo relę!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->