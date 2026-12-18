# Relės valdymas – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite ne tik dirvožemio drėgmės jutiklį, bet ir relę, kurią valdysite pagal dirvožemio drėgmės lygį.

## Aparatinė įranga

Wio Terminal reikia relės.

Naudojama relė yra [Grove relė](https://www.seeedstudio.com/Grove-Relay.html), paprastai atvira relė ((tai reiškia, kad išvesties grandinė yra atvira arba atjungta, kai į relę nesiunčiamas signalas)) ji gali valdyti išvesties grandines, kurių įtampa siekia iki 250 V, o srovė – iki 10 A.

Tai skaitmeninis vykdiklis, todėl jungiamas prie Wio Terminal skaitmeninių kontaktų. Kombinuotas analoginis/ir skaitmeninis prievadas jau naudojamas dirvožemio drėgmės jutikliui, todėl relę reikia jungti prie kito prievado – kombinuotojo I<sub>2</sub>²C ir skaitmeninio prievado.

### Prijunkite relę

Grove relę galima prijungti prie Wio Terminal skaitmeninio prievado.

#### Užduotis

Prijunkite relę.

![Grove relė](../../../../../translated_images/lt/grove-relay.d426958ca210fbd0.webp)

1. Vieną Grove kabelio galą įkiškite į relės lizdą. Jį galima įkišti tik viena puse.

1. Atjungę Wio Terminal nuo kompiuterio ar kito maitinimo šaltinio, kitą Grove kabelio galą prijunkite prie kairėje esančio Wio Terminal Grove lizdo, žiūrėdami į ekraną. Dirvožemio drėgmės jutiklį palikite prijungtą prie dešiniojo lizdo.

![Grove relė prijungta prie kairiojo lizdo, o dirvožemio drėgmės jutiklis – prie dešiniojo lizdo](../../../../../translated_images/lt/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Įkiškite dirvožemio drėgmės jutiklį į dirvožemį, jei to dar nepadarėte per ankstesnę pamoką.

## Užprogramuokite relę

Dabar galima užprogramuoti Wio Terminal, kad jis naudotų prijungtą relę.

### Užduotis

Užprogramuokite įrenginį.

1. Atidarykite `soil-moisture-sensor` ankstesnės pamokos projektą VS Code, jei jis dar neatidarytas. Pridėsite kodą prie šio projekto.

2. Šiam vykdikliui skirtos bibliotekos nėra – tai skaitmeninis vykdiklis, valdomas aukšto arba žemo lygio signalu. Norėdami jį įjungti, į kontaktą siųskite aukšto lygio signalą (3,3 V), o norėdami išjungti – žemo lygio signalą (0 V). Tai galite padaryti naudodami įtaisytąją Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funkciją. Pradėkite pridėdami toliau pateiktą kodą į `setup` funkciją, kad kombinuotąjį I<sub>2</sub>C/ir skaitmeninį prievadą nustatytumėte kaip išvesties kontaktą, kuriuo į relę siunčiama įtampa:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` yra kombinuotojo I<sub>2</sub>C/ir skaitmeninio prievado numeris.

1. Norėdami patikrinti, ar relė veikia, pridėkite toliau pateiktą kodą į `loop` funkciją, po paskutinės `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Šis kodas į kontaktą, prie kurio prijungta relė, siunčia aukšto lygio signalą ir ją įjungia, laukia 500 ms (pusę sekundės), tada siunčia žemo lygio signalą ir išjungia relę.

1. Sukompiliuokite kodą ir įkelkite jį į Wio Terminal.

1. Įkėlus kodą, relė įsijungs ir išsijungs kas 10 sekundžių, tarp įjungimo ir išjungimo bus pusės sekundės pauzė. Išgirsite, kaip relė spragteli įsijungdama ir išsijungdama. Grove plokštės šviesos diodas švies, kai relė įjungta, ir užges, kai ji išjungta.

    ![Įsijungianti ir išsijungianti relė](../../../../../images/relay-turn-on-off.gif)

## Valdykite relę pagal dirvožemio drėgmę

Dabar, kai relė veikia, ją galima valdyti pagal dirvožemio drėgmės rodmenis.

### Užduotis

Valdykite relę.

1. Ištrinkite 3 kodo eilutes, kurias pridėjote relės veikimui patikrinti. Pakeiskite jas šiuo kodu:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Šis kodas tikrina dirvožemio drėgmės jutiklio matuojamą drėgmės lygį. Jei jis viršija 450, relė įjungiama, o kai nukrenta žemiau 450 – išjungiama.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Sukompiliuokite kodą ir įkelkite jį į Wio Terminal.

1. Stebėkite įrenginį naudodami nuosekliojo prievado monitorių. Matysite, kaip relė įsijungia arba išsijungia, priklausomai nuo dirvožemio drėgmės lygio. Išbandykite sausame dirvožemyje, tada įpilkite vandens.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Šį kodą rasite aplanke [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Programa, kurioje dirvožemio drėgmės jutiklis valdo relę, veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->