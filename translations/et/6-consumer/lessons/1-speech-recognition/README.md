# Tuvasta kõnet IoT-seadme abil

![Selle tunni sketšmärkmete ülevaade](../../../../../translated_images/et/lesson-21.e34de51354d6606f.webp)

> Sketšmärkmed: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pildil.

See video annab ülevaate Azure’i kõneteenusest, mida selles tunnis käsitletakse:

[![Kuidas alustada Microsoft Azure’i YouTube’i kanali Cognitive Servicesi kõneressursi kasutamist](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Video vaatamiseks klõpsake ülaloleval pildil

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Sissejuhatus

'Alexa, seadista 12-minutiline taimer'

'Alexa, taimeri olek'

'Alexa, seadista 8-minutiline taimer nimega brokoli aurutamine'

Nutikad seadmed muutuvad üha levinumaks. Neid leidub lisaks nutikõlaritele, nagu HomePodid, Echod ja Google Home’id, ka meie telefonides, kellades ning isegi valgustites ja termostaatides.

> 💁 Minu kodus on vähemalt 19 häälabilisega seadet ja need on ainult need, millest ma tean!

Hääljuhtimine parandab juurdepääsetavust, võimaldades piiratud liikumisvõimega inimestel seadmetega suhelda. Olgu tegemist püsiva puudega, näiteks käte puudumisega sünnist saadik, ajutise puudega, näiteks murtud kätega, või sellega, et käed on täis poekotte või väikseid lapsi – võimalus juhtida kodu käte asemel häälega avab juurdepääsule täiesti uue maailma. „Hei Siri, sulge mu garaažiuks” hüüdmine, samal ajal beebit vahetades ja taltsutamatu väikelapsega tegeledes, võib olla väike, kuid tõhus elukvaliteedi parandaja.

Üks levinumaid häälabiliste kasutusviise on taimerite seadistamine, eriti köögitaimerite puhul. Võimalus seadistada häälega mitu taimerit on köögis suureks abiks – pole vaja taigna sõtkumist või supi segamist katkestada ega pelmeenitäidist kätelt maha pesta, et kasutada tavalist taimerit.

Selles tunnis õpid IoT-seadmetesse kõnetuvastust lisama. Saad teada, kuidas kasutada mikrofone anduritena, kuidas salvestada IoT-seadmega ühendatud mikrofoni heli ning kuidas kasutada tehisintellekti kuuldu tekstiks teisendamiseks. Ülejäänud projekti jooksul ehitad nutika köögitaimeri, mis võimaldab seadistada mitmekeelseid taimereid hääle abil.

Selles tunnis käsitleme järgmist:

* [Mikrofonid](#microphones)
* [Heli salvestamine IoT-seadmest](#capture-audio-from-your-iot-device)
* [Kõnest tekstiks](#speech-to-text)
* [Kõne teisendamine tekstiks](#convert-speech-to-text)

## Mikrofonid

Mikrofonid on analoogandurid, mis muudavad helilained elektrisignaalideks. Õhus levivad võnked panevad mikrofoni osad väga vähe liikuma ning see põhjustab elektrisignaalides väikseid muutusi. Seejärel neid muutusi võimendatakse, et tekitada elektriline väljundsignaal.

### Mikrofonide tüübid

Mikrofone on mitut tüüpi:

* Dünaamilised mikrofonid – dünaamilises mikrofonis on liikuva membraani külge kinnitatud magnet, mis liigub traadipoolis ja tekitab elektrivoolu. See toimib vastupidi enamikule valjuhäälditele, kus elektrivool liigutab traadipoolis olevat magnetit, mis omakorda liigutab membraani ja tekitab heli. Seetõttu saab kõlareid kasutada dünaamiliste mikrofonidena ja dünaamilisi mikrofone kõlaritena. Näiteks sisetelefonides, kus kasutaja kas kuulab või räägib, kuid mitte mõlemat korraga, võib üks seade toimida nii kõlari kui ka mikrofonina.

    Dünaamilised mikrofonid ei vaja töötamiseks toidet – elektrisignaal tekib täielikult mikrofoni enda toimel.

    ![Patti Smith laulab Shure SM58 mikrofonisse (dünaamiline kardioid-tüüpi) mikrofon](../../../../../translated_images/et/dynamic-mic.8babac890a2d80df.webp)

* Lintmikrofonid – lintmikrofonid sarnanevad dünaamiliste mikrofonidega, kuid membraani asemel on neis metalllint. See lint liigub magnetväljas ja tekitab elektrivoolu. Nagu dünaamilised mikrofonid, ei vaja ka lintmikrofonid töötamiseks toidet.

    ![Ameerika näitleja Edmund Lowe seisab raadiomikrofoni juures (märgisega (NBC) Blue Network), hoiab käes käsikirja, 1942](../../../../../translated_images/et/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensaatormikrofonid – kondensaatormikrofonides on õhuke metallmembraan ja fikseeritud metallist tagaplaat. Mõlemale rakendatakse elektrilaeng ning membraani võnkudes muutub plaatidevaheline staatiline laeng, tekitades signaali. Kondensaatormikrofonid vajavad töötamiseks toidet, mida nimetatakse *fantoomtoiteks*.

    ![AKG Acousticsi väikese membraaniga kondensaatormikrofon C451B](../../../../../translated_images/et/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS-mikrofonid – mikroelektromehaaniliste süsteemide mikrofonid ehk MEMS-mikrofonid on kiibile paigutatud mikrofonid. Nende rõhutundlik membraan on söövitatud ränikiibile ning need töötavad kondensaatormikrofonidega sarnaselt. Need mikrofonid võivad olla imeväikesed ja integreeritud elektroonikalülitustesse.

    ![MEMS-mikrofon trükkplaadil](../../../../../translated_images/et/mems-microphone.80574019e1f5e4d9.webp)

    Ülaloleval pildil on kiip, millel on märge **LEFT** on MEMS-mikrofon, mille tilluke membraan on alla millimeetri lai.

✅ Uuri lähemalt: millised mikrofonid on sinu ümber – arvutis, telefonis, peakomplektis või muudes seadmetes? Mis tüüpi mikrofonid need on?

### Digitaalne heli

Heli on analoogsignaal, mis kannab väga üksikasjalikku teavet. Selle signaali digitaalseks teisendamiseks tuleb heli mõõta tuhandeid kordi sekundis.

> 🎓 Diskreetimine tähendab helisignaali teisendamist digitaalseks väärtuseks, mis esitab signaali antud ajahetkel.

![Joondiagramm, mis kujutab signaali ja kindlate vahedega diskreetseid punkte](../../../../../translated_images/et/sampling.6f4fadb3f2d9dfe7.webp)

Digitaalset heli diskreeditakse impulsskoodmodulatsiooni ehk PCM-i abil. PCM-i puhul mõõdetakse signaali pinget ja valitakse kindlaksmääratud bitisuuruse abil sellele pingele lähim diskreetne väärtus.

> 💁 PCM-i võib mõelda kui impulsi laiuse modulatsiooni ehk PWM-i anduripoolset vastet (PWM-i käsitleti varem [alustamisprojekti 3. tunnis](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM teisendab analoogsignaali digitaalseks, PWM aga digitaalsignaali analoogsignaaliks.

Näiteks pakub enamik voogedastusmuusika teenuseid 16- või 24-bitist heli. See tähendab, et pinge teisendatakse väärtuseks, mis mahub 16- või 24-bitisesse täisarvu. 16-bitise heli väärtus jääb vahemikku -32 768 kuni 32 767, 24-bitise heli väärtus aga vahemikku −8 388 608 kuni 8 388 607. Mida rohkem bitte, seda täpsemalt vastab diskreetne väärtus sellele, mida meie kõrvad tegelikult kuulevad.

> 💁 Võib-olla oled kuulnud 8-bitist heli, mida sageli nimetatakse LoFi-ks. See heli diskreeditakse vaid 8 biti abil, seega on väärtuste vahemik -128 kuni 127. Esimeste arvutite heli oli riistvarapiirangute tõttu piiratud 8 bitiga, mistõttu kohtab seda sageli retromängudes.

Neid proove võetakse tuhandeid kordi sekundis, kasutades täpselt määratletud diskreetimissagedusi, mida mõõdetakse kilohertsides (tuhandeid mõõtmisi sekundis). Voogedastusmuusika teenused kasutavad enamiku heli puhul sagedust 48 kHz, kuid osa kadudeta heli kasutab sagedust kuni 96 kHz või isegi 192 kHz. Mida suurem on diskreetimissagedus, seda lähemal on heli originaalile, kuni teatud piirini. Vaieldakse selle üle, kas inimesed suudavad eristada helisid, mille sagedus on üle 48 kHz.

✅ Uuri lähemalt: kui kasutad voogedastusmuusika teenust, siis millist diskreetimissagedust ja bitisügavust see kasutab? Kui kasutad CD-sid, siis milline on CD-heli diskreetimissagedus ja bitisügavus?

Heliandmete jaoks on palju erinevaid vorminguid. Tõenäoliselt oled kuulnud MP3-failidest – need on helifailid, mida tihendatakse väiksemaks, ilma et kvaliteet kaoks. Tihendamata heli salvestatakse sageli WAV-failina. See fail sisaldab 44 baiti päiseinfot, millele järgneb töötlemata heliandmestik. Päis sisaldab näiteks teavet diskreetimissageduse kohta (näiteks 16 kHz puhul 16000) ja diskreetimissuuruse kohta (16 16-bitise heli puhul)ning kanalite arvu. Pärast päist sisaldab WAV-fail töötlemata heliandmestikku.

> 🎓 Kanalite arv näitab, mitmest eraldi helivoo osast heli koosneb. Näiteks vasakut ja paremat kanalit sisaldaval stereohelil on 2 kanalit. Kodukino 7.1 ruumilise heli puhul oleks kanaleid 8.

### Heliandmete suurus

Heliandmed on suhteliselt mahukad. Näiteks tihendamata 16-bitise heli salvestamisel sagedusel 16 kHz (kõnest tekstiks teisendava mudeli jaoks piisavalt hea sagedus)kulub iga helisekundi kohta 32 KB andmeid:

* 16 bitti tähendab 2 baiti proovi kohta (1 bait on 8 bitti).
* 16 kHz tähendab 16 000 proovi sekundis.
* 16 000 × 2 baiti = 32 000 baiti sekundis.

See tundub väikese andmemahuna, kuid piiratud mäluga mikrokontrolleri jaoks võib seda olla palju. Näiteks Wio Terminalil on 192 KB mälu, kuhu tuleb salvestada ka programmikood ja muutujad. Isegi kui programmikood oleks imeväike, ei saaks salvestada rohkem kui 5 sekundit heli.

Mikrokontrollerid saavad kasutada lisasalvestusruumi, näiteks SD-kaarte või välkmälu. Heli salvestava IoT-seadme ehitamisel tuleb hoolitseda selle eest, et lisasalvestusruum oleks olemas ning kood kirjutaks mikrofoniga salvestatud heli otse sinna. Pilve saatmisel tuleb andmed veebipäringusse voogedastada salvestusruumist. Nii väldid mälu täitumist, mis tekiks siis, kui püüaksid kogu heliandmestikku korraga mälus hoida.

## Heli salvestamine IoT-seadmest

Sinu IoT-seadmega saab heli salvestamiseks ühendada mikrofoni, et see oleks tekstiks teisendamiseks valmis. Samuti saab ühendada kõlarid heli esitamiseks. Hilisemates tundides kasutatakse neid helitagasiside andmiseks, kuid mikrofoni testimiseks on kasulik kõlarid juba praegu seadistada.

### Ülesanne – mikrofoni ja kõlarite seadistamine

Järgi sobivat juhendit, et seadistada oma IoT-seadme mikrofon ja kõlarid:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-microphone.md)
* [Üheplaadiarvuti – virtuaalne seade](virtual-device-microphone.md)

### Ülesanne – heli salvestamine

Järgi sobivat juhendit, et salvestada heli oma IoT-seadmega:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-audio.md)
* [Üheplaadiarvuti – virtuaalne seade](virtual-device-audio.md)

## Kõnest tekstiks

Kõnest tekstiks teisendamine ehk kõnetuvastus kasutab tehisintellekti, et muuta helisignaalis olevad sõnad tekstiks.

### Kõnetuvastusmudelid

Kõne tekstiks teisendamiseks rühmitatakse helisignaali proovid ja edastatakse need rekurrentse närvivõrgu põhisele masinõppemudelile (RNN). See on masinõppemudeli tüüp, mis saab sissetulevate andmete kohta otsuse tegemiseks kasutada varasemaid andmeid. Näiteks võib RNN tuvastada ühes heliproovide plokis heli „Hel” ja järgmise ploki saabumisel pidada seda heliks „lo”. Seejärel saab mudel need eelmise heliga ühendada, tuvastada, et „Hello” on sobiv sõna, ja valida selle tulemuseks.

Masinõppemudelid võtavad alati vastu sama suurusega andmeid. Varasemas tunnis loodud pildiklassifikaator muudab piltide suuruse kindlaks ja töötleb neid. Sama kehtib kõnemudelite kohta: need peavad töötlema kindla suurusega helijuppe. Kõnemudelid peavad saama ühendada mitme ennustuse tulemused, et vastus leida ja eristada näiteks sõnu „Hi” ja „Highway” või „flock” ja „floccinaucinihilipilification”.

Kõnemudelid on piisavalt arenenud ka konteksti mõistmiseks ning suudavad tuvastatud sõnu parandada, kui kuulevad rohkem helisid. Näiteks lauses „I went to the shops to get two bananas and an apple too” kasutatakse kolme ühtemoodi kõlavat, kuid erinevalt kirjutatavat sõna: „to”, „two” ja „too”. Kõnemudelid suudavad konteksti mõista ja valida sõna sobiva kirjapildi.

> 💁 Mõned kõneteenused võimaldavad kohandamist, et need toimiksid paremini mürarikkas keskkonnas, näiteks tehastes, või tööstusharu spetsiifiliste sõnadega, näiteks kemikaalide nimetustega. Kohandamiseks kasutatakse näidisheli ja selle transkriptsiooni ning see toimib ülekandeõppe abil – samamoodi nagu treenisid varasemas tunnis pildiklassifikaatorit vaid mõne pildi põhjal.

### Privaatsus

Tarbijatele mõeldud IoT-seadmes kõnest tekstiks teisendamise puhul on privaatsus äärmiselt oluline. Need seadmed kuulavad heli pidevalt, mistõttu ei taha sa tarbijana, et kõik, mida ütled, saadetaks pilve ja teisendataks tekstiks. See ei kuluta mitte ainult palju internetiühenduse läbilaskevõimet, vaid tekitab ka tõsiseid privaatsusprobleeme, eriti kui mõned nutiseadmete tootjad valivad juhuslikult helisalvestisi, et lasta inimestel [mudeli täiustamiseks kontrollida nende vastavust loodud tekstile](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Soovid, et nutiseade saadaks heli pilve töötlemiseks ainult siis, kui seda kasutad, mitte alati, kui see kodus heli kuuleb – see heli võib sisaldada privaatseid koosolekuid või intiimseid hetki. Enamik nutiseadmeid töötab nii, et kasutab *äratussõna*, ehk võtmefraasi, näiteks „Alexa”, „Hei Siri” või „OK Google”, mis paneb seadme „ärkama” ja kuulama, mida sa räägid, kuni see tuvastab kõnes pausi, mis näitab, et oled seadmega rääkimise lõpetanud.

> Äratussõna tuvastamist nimetatakse ka *märksõna tuvastamiseks* või *märksõna äratundmiseks*.

Neid äratussõnu tuvastatakse seadmes, mitte pilves. Nendes nutiseadmetes töötavad väikesed tehisintellekti mudelid, mis kuulavad äratussõna ning hakkavad selle tuvastamisel heli pilve voogedastama, et see ära tuntaks. Need mudelid on väga spetsiifilised ja kuulavad ainult äratussõna.

> 💁 Mõned tehnoloogiaettevõtted lisavad oma seadmetele privaatsuskaitset ja teevad osa kõne tekstiks teisendamisest seadmes. Apple on teatanud, et 2021. aasta iOS-i ja macOS-i värskenduste osana toetavad nad kõne tekstiks teisendamist seadmes ning suudavad käsitleda paljusid päringuid pilve kasutamata. See on võimalik tänu seadmete võimsatele protsessoritele, mis suudavad käitada masinõppemudeleid.

✅ Millised on teie arvates pilve saadetud heli talletamisega seotud privaatsus- ja eetilised tagajärjed? Kas seda heli tuleks talletada ja kui jah, siis kuidas? Kas teie arvates kaalub salvestiste kasutamine õiguskaitses üles privaatsuse kaotuse?

Äratussõna tuvastamisel kasutatakse tavaliselt TinyML-i ehk masinõppemudelite teisendamist nii, et need töötaksid mikrokontrolleritel. Need mudelid on väikesed ja vajavad töötamiseks väga vähe energiat.

Äratussõnamudeli treenimise ja kasutamise keerukuse vältimiseks kasutatakse selles õppetunnis loodavas nutikas taimeris kõnetuvastuse sisselülitamiseks nuppu.

> 💁 Kui soovite proovida luua äratussõna tuvastamise mudelit, mis töötaks Wio Terminalis või Raspberry Pi-s, vaadake seda [Edge Impulse’i õpetust, kuidas panna seade teie häälele reageerima](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Kui soovite seda teha oma arvutis, proovige [Microsofti dokumentatsiooni juhendit „Alustamine kohandatud märksõnaga“](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Kõne teisendamine tekstiks

![Kõneteenuste logo](../../../../../translated_images/et/azure-speech-logo.a1f08c4befb0159f.webp)

Nagu varasemas projektis piltide klassifitseerimise puhul, on olemas eelehitatud tehisintellektiteenused, mis saavad helifailina esitatud kõne tekstiks teisendada. Üks selline teenus on Cognitive Servicesi kõneteenus – eelehitatud tehisintellektiteenus, mida saate oma rakendustes kasutada.

### Ülesanne – kõne tehisintellekti ressursi konfigureerimine

1. Looge selle projekti jaoks ressursirühm nimega `smart-timer`

1. Tasuta kõneressursi loomiseks kasutage järgmist käsku:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Asendage `<location>` asukohaga, mida kasutasite ressursirühma loomisel.

1. Kõneressursile koodist juurdepääsemiseks vajate API-võtit. Võtme hankimiseks käivitage järgmine käsk:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopeerige üks võtmetest.

### Ülesanne – kõne teisendamine tekstiks

Järgige sobivat juhendit, et teisendada kõne oma asjade interneti seadmes tekstiks:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-speech-to-text.md)
* [Üheplaadiarvuti – virtuaalne seade](virtual-device-speech-to-text.md)

---

## 🚀 Väljakutse

Kõnetuvastust on kasutatud juba pikka aega ja see areneb pidevalt. Uurige selle praeguseid võimalusi ja võrrelge, kuidas need on aja jooksul muutunud. Vaadake ka, kui täpsed on masintranskriptsioonid võrreldes inimese tehtud transkriptsioonidega.

Mida teie arvates kõnetuvastuse tulevik toob?

## Loengujärgne test

[Loengujärgne test](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Kordamine ja iseseisev õppimine

* Lugege eri tüüpi mikrofonide ja nende tööpõhimõtete kohta sellest artiklist: [„Mis vahe on dünaamilistel ja kondensaatormikrofonidel?“ veebisaidil Musician’s HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Lugege Cognitive Servicesi kõneteenuse kohta lisaks siit: [kõneteenuse dokumentatsioon Microsoft Docsis](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Lugege märksõna tuvastamise kohta siit: [märksõna tuvastamise dokumentatsioon Microsoft Docsis](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Kodutöö

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->