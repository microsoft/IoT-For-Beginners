# Taimeri seadistamine ja kõnega tagasiside andmine

![Selle õppetunni sketšmärkmepõhine ülevaade](../../../../../translated_images/et/lesson-23.f38483e1d4df4828.webp)

> Sketšmärkmiku autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pildil.

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Sissejuhatus

Nutikad assistendid ei ole ühesuunalised suhtlusseadmed. Räägite nendega ja nad vastavad:

„Alexa, seadista 3-minutiline taimer”

„Olgu, taimer on seadistatud 3 minutiks”

Viimase kahe õppetunni jooksul õppisite kõnest teksti looma ning seejärel sellest tekstist taimeri seadistamise päringut eraldama. Selles õppetunnis saate teada, kuidas IoT-seadmes taimer seadistada, kasutajale kõnega kinnitada, et taimer on seadistatud, ning anda märku, kui taimeri aeg saab täis.

Selles õppetunnis käsitleme järgmist:

* [Teksti kõneks teisendamine](#text-to-speech)
* [Taimeri seadistamine](#set-the-timer)
* [Teksti kõneks teisendamine](#convert-text-to-speech)

## Teksti kõneks teisendamine

Teksti kõneks teisendamine on, nagu nimigi ütleb, teksti muutmine heliks, milles tekst kõneldud sõnadena esitatakse. Põhimõte seisneb teksti sõnade jagamises nende koostisosadeks olevateks häälikuteks, mida nimetatakse (foneemideks), ja nende häälikute põhjal heli kokkupanemises, kasutades kas eelsalvestatud heli või tehisintellekti mudelite loodud heli.

![Tüüpilise teksti kõneks teisendamise süsteemi kolm etappi](../../../../../translated_images/et/tts-overview.193843cf3f5ee09f.webp)

Teksti kõneks teisendamise süsteemides on tavaliselt kolm etappi:

* Teksti analüüs
* Keeleline analüüs
* Lainekuju genereerimine

### Teksti analüüs

Teksti analüüsimisel võetakse sisestatud tekst ja teisendatakse see sõnadeks, mida saab kasutada kõne genereerimiseks. Näiteks lause „Hello world” teisendamisel pole teksti analüüsi vaja, sest need kaks sõna saab kõneks teisendada. Kui aga sisend on „1234”, võib selle olenevalt kontekstist teisendada kas sõnadeks „üks tuhat kakssada kolmkümmend neli” või „üks, kaks, kolm, neli”. Lauses „Mul on 1234 õuna” oleks sobiv „üks tuhat kakssada kolmkümmend neli”, kuid lauses „Laps luges 1234” oleks sobiv „üks, kaks, kolm, neli”.

Tekitatud sõnad sõltuvad nii keelest kui ka selle keele piirkondlikust variandist. Näiteks öeldakse Ameerika inglise keeles 120 kohta „One hundred twenty”, Briti inglise keeles aga „One hundred and twenty”, kus sadade järel kasutatakse sõna „and”.

✅ Veel näiteid, mis vajavad teksti analüüsi: „in” kui sõna „inch” lühend ning „st” kui sõnade „saint” ja „street” lühend. Kas oskate oma keeles tuua näiteid sõnadest, mille tähendus on ilma kontekstita mitmetimõistetav?

Kui sõnad on kindlaks määratud, saadetakse need keelelisele analüüsile.

### Keeleline analüüs

Keeleline analüüs jagab sõnad foneemideks. Foneemid ei sõltu ainult kasutatud tähtedest, vaid ka sõna teistest tähtedest. Näiteks inglise keeles kõlab täht „a” sõnades „car” ja „care” erinevalt. Inglise keeles on tähestiku 26 tähe jaoks 44 erinevat foneemi; osa neist on ühised mitmele tähele, näiteks sama foneem, millega algavad sõnad „circle” ja „serpent”.

✅ Uurige järele: millised on teie keele foneemid?

Kui sõnad on foneemideks teisendatud, tuleb neile lisada andmeid intonatsiooni kohta ning kohandada tooni või kestust vastavalt kontekstile. Näiteks saab inglise keeles lause küsimuseks muuta helikõrguse tõstmisega; viimase sõna kõrgem toon viitab küsimusele.

Näiteks lause „You have an apple” on väide, et teil on õun. Kui lause lõpus helikõrgus tõuseb ja sõna „apple” öeldakse kõrgema tooniga, muutub see küsimuseks „You have an apple?”, millega küsitakse, kas teil on õun. Keeleline analüüs peab helikõrguse tõstmise otsustamiseks arvestama lause lõpus oleva küsimärgiga.

Kui foneemid on loodud, saab need heli väljundiks muutmiseks saata lainekuju genereerimise etappi.

### Lainekuju genereerimine

Esimestes elektroonilistes teksti kõneks teisendamise süsteemides kasutati iga foneemi jaoks eraldi helisalvestist, mistõttu kõlasid hääled väga monotoonselt ja robotlikult. Keeleline analüüs tekitas foneemid, mis laaditi helide andmebaasist ja ühendati heli moodustamiseks kokku.

✅ Uurige järele: leidke varaste kõnesünteesi süsteemide helisalvestisi. Võrrelge neid tänapäevase kõnesünteesiga, näiteks nutikates assistentides kasutatavaga.

Tänapäevasem lainekuju genereerimine kasutab süvaõppe abil loodud ML-mudeleid (väga suuri närvivõrke, mis toimivad sarnaselt aju neuronitega) et luua loomulikumalt kõlavaid hääli, mida ei pruugi inimhäälest eristada.

> 💁 Mõnda neist ML-mudelitest saab ülekandeõppe abil ümber treenida nii, et need kõlaksid nagu päris inimesed. Seetõttu pole hääle kasutamine turvasüsteemina enam hea mõte, kuigi pangad püüavad seda üha sagedamini teha: igaüks, kellel on mõne minuti pikkune salvestis teie häälest, võib teid jäljendada.

Neid suuri ML-mudeleid treenitakse ühendama kõik kolm sammu terviklikeks kõnesünteesijateks.

## Taimeri seadistamine

Taimeri seadistamiseks peab teie IoT-seade kutsuma serverita koodi abil loodud REST-lõpp-punkti ning seadistama saadud sekundite arvu põhjal taimeri.

### Ülesanne – kutsuge serverita funktsioon taimeri kestuse saamiseks

Järgige sobivat juhendit, et kutsuda IoT-seadmest REST-lõpp-punkti ja seadistada vajalikuks ajaks taimer:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-set-timer.md)

## Teksti kõneks teisendamine

Sama kõneteenust, mida kasutasite kõne tekstiks teisendamiseks, saab kasutada ka teksti kõneks teisendamiseks ning heli saab esitada IoT-seadme kõlarist. Teisendatav tekst saadetakse kõneteenusele koos soovitud helitüübiga (näiteks diskreetimissagedusega)ning tagastatakse heli sisaldavad binaarandmed.

Selle päringu saatmisel kasutatakse *kõnesünteesi märgistuskeelt* (SSML-i), mis on XML-põhine märgistuskeel kõnesünteesirakenduste jaoks. Sellega määratakse lisaks teisendatavale tekstile ka teksti keel ja kasutatav hääl ning mõne või kõigi sõnade kiirus, helitugevus ja helikõrgus.

Näiteks määratleb see SSML-i päringu, millega teisendatakse tekst „Your 3 minute 5 second time has been set” kõneks, kasutades Briti inglise keele häält nimega `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Enamikul teksti kõneks teisendamise süsteemidel on eri keelte jaoks mitu häält ja sobivad aktsendid, näiteks inglise aktsendiga Briti inglise keele hääl ning Uus-Meremaa aktsendiga Uus-Meremaa inglise keele hääl.

### Ülesanne – teisendage tekst kõneks

Järgige sobivat juhendit, et teisendada IoT-seadme abil tekst kõneks:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-text-to-speech.md)
* [Üheplaadiarvuti – virtuaalseade](virtual-device-text-to-speech.md)

---

## 🚀 Väljakutse

SSML-i abil saab muuta sõnade kõlamist, näiteks rõhutada teatud sõnu, lisada pause või muuta helikõrgust. Proovige neid võimalusi, saates IoT-seadmest erinevaid SSML-sõnumeid ja võrreldes väljundit. SSML-i kohta, sealhulgas sõnade kõlamise muutmise kohta, saate rohkem lugeda [kõnesünteesi märgistuskeele (SSML-i) World Wide Web Consortiumi spetsifikatsiooni versioonist 1.1](https://www.w3.org/TR/speech-synthesis11/).

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Kordamine ja iseseisev õpe

* Lugege kõnesünteesi kohta lisaks [Vikipeedia kõnesünteesi lehelt](https://wikipedia.org/wiki/Speech_synthesis)
* Lugege lisaks selle kohta, kuidas kurjategijad kasutavad kõnesünteesi varastamiseks [BBC Newsi loost „Fake voices 'help cyber crooks steal cash'”](https://www.bbc.com/news/technology-48908736)
* Lugege lisaks sünteesitud häältega kaasnevate ohtude kohta häälnäitlejatele [Vice’i artiklist „This TikTok lawsuit is highlighting how AI is screwing over voice actors”](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Kodutöö

[Taimeri tühistamine](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->