# Relee juhtimine – Wio Terminal

Selles õppetunni osas lisad Wio Terminalile lisaks mulla niiskusandurile ka relee ja juhid seda mulla niiskustaseme põhjal.

## Riistvara

Wio Terminali jaoks on vaja releed.

Kasutatav relee on [Grove'i relee](https://www.seeedstudio.com/Grove-Relay.html), tavaliselt avatud relee (ehk väljundahel on avatud või ühendamata, kui releele signaali ei saadeta) ja see saab hakkama väljundahelatega kuni 250 V ja 10 A.

See on digitaalne täitur, seega ühendatakse see Wio Terminali digitaalviikude külge. Kombineeritud analoog-/digitaalport on juba mulla niiskusanduri kasutuses, seega ühendatakse see teise porti, mis on kombineeritud I<sub>2</sub>C- ja digitaalport.

### Relee ühendamine

Grove'i relee saab ühendada Wio Terminali digitaalporti.

#### Ülesanne

Ühenda relee.

![Grove'i relee](../../../../../translated_images/et/grove-relay.d426958ca210fbd0.webp)

1. Sisesta Grove'i kaabli üks ots relee pessa. Seda saab sisestada ainult ühtpidi.

1. Kui Wio Terminal pole arvuti ega muu toiteallikaga ühendatud, ühenda Grove'i kaabli teine ots Wio Terminali vasakpoolsesse Grove'i pessa, kui vaatad ekraani. Jäta mulla niiskusandur parempoolsesse pessa ühendatuks.

![Grove'i relee ühendatuna vasakpoolsesse pessa ja mulla niiskusandur parempoolsesse pessa](../../../../../translated_images/et/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Torka mulla niiskusandur mulda, kui see pole juba eelmisest õppetunnist alates mullas.

## Relee programmeerimine

Nüüd saab Wio Terminali programmeerida ühendatud releed kasutama.

### Ülesanne

Programmi seade.

1. Ava `soil-moisture-sensor` eelmise õppetunni projekt VS Code'is, kui see pole juba avatud. Lisad sellele projektile täiendusi.

2. Selle täituri jaoks pole teeki – see on digitaalne täitur, mida juhitakse kõrge või madala signaaliga. Selle sisselülitamiseks saada viigule kõrge signaal (3,3 V), väljalülitamiseks saada madal signaal (0 V). Seda saad teha sisseehitatud Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funktsiooni abil. Alusta sellega, et lisad järgmise koodi `setup` funktsiooni lõppu, et seadistada kombineeritud I<sub>2</sub>C/digitaalport väljundviiguks, mis saadab releele pinge:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` on kombineeritud I<sub>2</sub>C/digitaalpordi pordinumber.

1. Relee töö kontrollimiseks lisa järgmine kood `loop` funktsiooni, viimase `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kood kirjutab relee sisselülitamiseks viigule, millega relee on ühendatud, kõrge signaali ja ootab 500 ms (pool sekundit), seejärel kirjutab relee väljalülitamiseks madala signaali.

1. Koosta kood ja laadi see Wio Terminali üles.

1. Pärast üleslaadimist lülitub relee iga 10 sekundi järel sisse ja välja, sisse- ja väljalülitamise vahel on poole sekundi pikkune viivitus. Kuulete relee klõpsatust, kui see sisse ja seejärel välja lülitub. Grove'i plaadil süttib LED, kui relee on sisse lülitatud, ja kustub, kui relee on välja lülitatud.

    ![Relee sisse- ja väljalülitumine](../../../../../images/relay-turn-on-off.gif)

## Relee juhtimine mulla niiskuse põhjal

Nüüd, kui relee töötab, saab seda juhtida mulla niiskuse näitude põhjal.

### Ülesanne

Juhi releed.

1. Kustuta relee testimiseks lisatud 3 koodirida. Asenda need järgmise koodiga:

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

    See kood kontrollib mulla niiskusandurilt mulla niiskustaset. Kui näit on üle 450, lülitab see relee sisse; kui näit langeb alla 450, lülitab see relee välja.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Koosta kood ja laadi see Wio Terminali üles.

1. Jälgi seadet jadamonitori kaudu. Näed, kuidas relee mulla niiskustasemest sõltuvalt sisse või välja lülitub. Proovi kuivas mullas ja lisa seejärel vett.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Selle koodi leiad kaustast [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Sinu programm, mis juhib releed mulla niiskusanduriga, töötab edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->