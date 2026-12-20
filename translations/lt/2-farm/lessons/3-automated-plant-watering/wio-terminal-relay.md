# Relės valdymas – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite relę ir dirvožemio drėgmės jutiklį, o relę valdysite pagal dirvožemio drėgmės lygį.

## Aparatinė įranga

Wio Terminal reikia relės.

Naudosite [Grove relę](https://www.seeedstudio.com/Grove-Relay.html), įprastai atvirą relę (tai reiškia, kad nesant relės siunčiamo signalo išvesties grandinė yra atvira arba atjungta) , galinčią valdyti išvesties grandines iki 250 V ir 10 A.

Tai skaitmeninė vykdymo priemonė, todėl jungiama prie Wio Terminal skaitmeninių kontaktų. Kombinuotas analoginis/skaitmeninis prievadas jau naudojamas dirvožemio drėgmės jutikliui, todėl ši relė jungiama prie kito prievado – kombinuotojo I<sub>2</sub>C ir skaitmeninio prievado.

### Prijunkite relę

Grove relę galima prijungti prie Wio Terminal skaitmeninio prievado.

#### Užduotis

Prijunkite relę.

![Grove relė](../../../../../translated_images/lt/grove-relay.d426958ca210fbd0.webp)

1. Vieną Grove kabelio galą įkiškite į relės lizdą. Jį galima įkišti tik viena kryptimi.

1. Atjungę Wio Terminal nuo kompiuterio ar kito maitinimo šaltinio, kitą Grove kabelio galą prijunkite prie kairėje esančio Wio Terminal Grove lizdo, žiūrint į ekraną. Dirvožemio drėgmės jutiklį palikite prijungtą prie dešiniojo lizdo.

![Grove relė prijungta prie kairiojo lizdo, o dirvožemio drėgmės jutiklis – prie dešiniojo lizdo](../../../../../translated_images/lt/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Įkiškite dirvožemio drėgmės jutiklį į dirvožemį, jei to dar nepadarėte ankstesnėje pamokoje.

## Užprogramuokite relę

Dabar galima užprogramuoti Wio Terminal prijungtai relei valdyti.

### Užduotis

Užprogramuokite įrenginį.

1. Atidarykite `soil-moisture-sensor` ankstesnės pamokos projektą programoje VS Code, jei jis dar neatidarytas. Jį papildysite.

2. Šiai vykdymo priemonei nėra bibliotekos – tai skaitmeninė vykdymo priemonė, valdoma aukšto arba žemo lygio signalu. Norėdami ją įjungti, kontaktui nusiųskite aukšto lygio signalą (3,3 V), o norėdami išjungti, nusiųskite žemo lygio signalą (0 V). Tai galite atlikti naudodami įtaisytąją Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funkciją. Pradėkite įtraukdami toliau pateiktą kodą į pabaigą `setup` funkcijos, skirtos kombinuotajam I<sub>2</sub>C/ir skaitmeniniam prievadui nustatyti kaip išvesties kontaktui, kuris siunčia įtampą į relę:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` yra kombinuotojo I prievado numeris<sub>2</sub>C/ir skaitmeninio prievado.

1. Norėdami patikrinti, ar relė veikia, įtraukite toliau pateiktą kodą į `loop` funkciją, po paskutinio `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kodas siunčia aukšto lygio signalą į kontaktą, prie kurio prijungta relė, kad ją įjungtų, palaukia 500 ms (pusę sekundės), tada siunčia žemo lygio signalą ir išjungia relę.

1. Sukompiliuokite ir įkelkite kodą į Wio Terminal.

1. Įkėlus kodą relė įsijungs ir išsijungs kas 10 sekundžių, tarp įsijungimo ir išsijungimo palaukdama pusę sekundės. Išgirsite, kaip relė spragtelėdama įsijungia, o paskui išsijungia. Kai relė įjungta, Grove plokštės šviesos diodas šviečia, o kai relė išjungta – užgęsta.

    ![Relė įsijungia ir išsijungia](../../../../../images/relay-turn-on-off.gif)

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

    Šis kodas nuskaito dirvožemio drėgmės lygį dirvožemio drėgmės jutikliu. Jei rodmuo didesnis nei 450, relė įjungiama, o kai jis nukrenta žemiau 450 – išjungiama.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Sukompiliuokite ir įkelkite kodą į Wio Terminal.

1. Stebėkite įrenginį per nuoseklųjį monitorių. Matysite, kaip relė įsijungia arba išsijungia, priklausomai nuo dirvožemio drėgmės lygio. Išbandykite sausame dirvožemyje, tada įpilkite vandens.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Šį kodą rasite aplanke [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Jums pavyko sukurti programą, kurioje dirvožemio drėgmės jutiklis valdo relę!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->