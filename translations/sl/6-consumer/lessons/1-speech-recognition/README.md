# Prepoznavanje govora z napravo IoT

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-21.e34de51354d6606f.webp)

> Sketchnot avtorice [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta videoposnetek ponuja pregled storitve Azure Speech, ki jo bomo obravnavali v tej lekciji:

[![Kako začeti uporabljati vir Speech v storitvi Cognitive Services iz kanala Microsoft Azure na YouTubu](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

## Kviz pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Uvod

'Alexa, nastavi časovnik na 12 minut'

'Alexa, kakšno je stanje časovnika'

'Alexa, nastavi 8-minutni časovnik z imenom popari brokoli'

Pametne naprave so vse bolj razširjene. Ne le kot pametni zvočniki, kot so HomePod, Echo in Google Home, temveč tudi v naših telefonih, urah in celo svetilih ter termostatih.

> 💁 Doma imam vsaj 19 naprav z glasovnimi pomočniki, pa še to samo tistih, za katere vem!

Glasovno upravljanje povečuje dostopnost, saj ljudem z omejeno gibljivostjo omogoča uporabo naprav. Ne glede na to, ali gre za trajno invalidnost, na primer prirojeno odsotnost rok, začasno invalidnost, kot so zlomljene roke, ali pa imate polne roke nakupovalnih vrečk oziroma majhnih otrok, vam upravljanje doma z glasom namesto z rokami odpira nove možnosti. Ko skrbite za dojenčka in razposajenega malčka, je lahko vzklik »Hej, Siri, zapri garažna vrata« majhna, a učinkovita izboljšava življenja.

Ena od priljubljenih uporab glasovnih pomočnikov je nastavljanje časovnikov, zlasti kuhinjskih. Možnost nastavljanja več časovnikov samo z glasom je v kuhinji zelo koristna – ni vam treba nehati mesiti testa, mešati juhe ali si čistiti rok, umazanih z nadevom za cmoke, da bi uporabili fizični časovnik.

V tej lekciji boste spoznali, kako v naprave IoT vgraditi prepoznavanje govora. Naučili se boste o mikrofonih kot senzorjih, zajemanju zvoka z mikrofonom, priključenim na napravo IoT, in uporabi umetne inteligence za pretvorbo slišanega v besedilo. V nadaljevanju tega projekta boste izdelali pametni kuhinjski časovnik, ki omogoča nastavljanje časovnikov z glasom v več jezikih.

V tej lekciji bomo obravnavali:

* [Mikrofoni](#microphones)
* [Zajem zvoka iz naprave IoT](#capture-audio-from-your-iot-device)
* [Govor v besedilo](#speech-to-text)
* [Pretvorba govora v besedilo](#convert-speech-to-text)

## Mikrofoni

Mikrofoni so analogni senzorji, ki zvočne valove pretvarjajo v električne signale. Zaradi tresljajev v zraku se deli mikrofona premikajo za zelo majhne razdalje, kar povzroča drobne spremembe električnih signalov. Te spremembe se nato ojačijo in ustvarijo električni izhodni signal.

### Vrste mikrofonov

Mikrofoni so različnih vrst:

* Dinamični – Dinamični mikrofoni imajo magnet, pritrjen na premično membrano, ki se premika v tuljavi žice in ustvarja električni tok. To je nasprotno od delovanja večine zvočnikov, pri katerih električni tok premika magnet v tuljavi žice, ta pa premika membrano in ustvarja zvok. Zato lahko zvočnike uporabljamo kot dinamične mikrofone, dinamične mikrofone pa kot zvočnike. V napravah, kot so domofoni, kjer uporabnik bodisi posluša bodisi govori, ne pa obojega hkrati, lahko ena naprava deluje kot zvočnik in mikrofon.

    Dinamični mikrofoni za delovanje ne potrebujejo napajanja, saj električni signal nastane izključno v mikrofonu.

    ![Patti Smith poje v mikrofon Shure SM58 (dinamični kardioidni tip) mikrofon](../../../../../translated_images/sl/dynamic-mic.8babac890a2d80df.webp)

* Tračni – Tračni mikrofoni so podobni dinamičnim mikrofonom, le da imajo namesto membrane kovinski trak. Ta trak se premika v magnetnem polju in ustvarja električni tok. Tako kot dinamični mikrofoni tudi tračni mikrofoni za delovanje ne potrebujejo napajanja.

    ![Ameriški igralec Edmund Lowe stoji pred radijskim mikrofonom (z oznako za (NBC) Modro omrežje), s scenarijem v roki, 1942](../../../../../translated_images/sl/ribbon-mic.eacc8e092c7441ca.webp)

* Kondenzatorski – Kondenzatorski mikrofoni imajo tanko kovinsko membrano in fiksno kovinsko zadnjo ploščo. Na oba dela se priključi elektrika, in ko membrana vibrira, se spremeni statični naboj med ploščama, kar ustvari signal. Kondenzatorski mikrofoni za delovanje potrebujejo napajanje, imenovano *Fantomsko napajanje*.

    ![Kondenzatorski mikrofon AKG Acoustics C451B z majhno membrano](../../../../../translated_images/sl/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofoni z mikroelektromehanskimi sistemi oziroma MEMS so mikrofoni na čipu. Na silicijevem čipu imajo vgravirano na pritisk občutljivo membrano in delujejo podobno kot kondenzatorski mikrofon. Ti mikrofoni so lahko zelo majhni in vgrajeni v elektronska vezja.

    ![Mikrofon MEMS na vezju](../../../../../translated_images/sl/mems-microphone.80574019e1f5e4d9.webp)

    Na zgornji sliki je čip z oznako **LEFT** mikrofon MEMS z drobno membrano, široko manj kot milimeter.

✅ Malo raziščite: Katere mikrofone imate v svoji bližini – v računalniku, telefonu, slušalkah z mikrofonom ali drugih napravah? Katere vrste so?

### Digitalni zvok

Zvok je analogni signal, ki vsebuje zelo podrobne informacije. Za pretvorbo tega signala v digitalno obliko je treba zvok vzorčiti več tisočkrat na sekundo.

> 🎓 Vzorčenje je pretvorba zvočnega signala v digitalno vrednost, ki predstavlja signal v določenem trenutku.

![Črtni graf signala z diskretnimi točkami v enakomernih intervalih](../../../../../translated_images/sl/sampling.6f4fadb3f2d9dfe7.webp)

Digitalni zvok se vzorči z uporabo impulzno-kodulacijske modulacije oziroma PCM. Pri PCM odčitamo napetost signala in izberemo najbližjo diskretno vrednost glede na to napetost, pri čemer uporabimo določeno velikost koraka.

> 💁 PCM si lahko predstavljate kot različico impulznoširinske modulacije oziroma PWM za senzorje (PWM smo obravnavali že v [3. lekciji projekta za začetek](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM pretvarja analogni signal v digitalnega, PWM pa digitalnega v analognega.

Večina storitev za pretočno predvajanje glasbe na primer ponuja 16-bitni ali 24-bitni zvok. To pomeni, da napetost pretvorijo v vrednost, ki se prilega 16-bitnemu ali 24-bitnemu celemu številu. Pri 16-bitnem zvoku je vrednost v razponu od -32.768 do 32.767, pri 24-bitnem pa v razponu od −8.388.608 do 8.388.607. Več bitov pomeni, da je vzorec bližje temu, kar dejansko slišijo naša ušesa.

> 💁 Morda ste že slišali za 8-bitni zvok, ki ga pogosto imenujemo LoFi. Gre za zvok, vzorčen z uporabo samo 8 bitov, torej v razponu od -128 do 127. Prvi računalniški zvok je bil zaradi omejitev strojne opreme omejen na 8 bitov, zato ga pogosto srečamo v retroigrah.

Ti vzorci se zajamejo več tisočkrat na sekundo z dobro določenimi frekvencami vzorčenja, merjenimi v kHz (tisoč odčitkov na sekundo). Storitve za pretočno predvajanje glasbe za večino zvoka uporabljajo 48 kHz, pri nekaterih »brezizgubnih« zvočnih zapisih pa se uporablja do 96 kHz ali celo 192 kHz. Višja ko je frekvenca vzorčenja, bolj je zvok podoben izvirniku, vendar le do določene meje. Razpravlja se o tem, ali ljudje sploh zaznajo razliko nad 48 kHz.

✅ Malo raziščite: Če uporabljate storitev za pretočno predvajanje glasbe, katero frekvenco vzorčenja in velikost vzorca uporablja? Če uporabljate zgoščenke CD, kakšni sta frekvenca vzorčenja in velikost vzorca zvoka na CD-ju?

Obstaja več različnih formatov zvočnih podatkov. Verjetno ste že slišali za datoteke MP3 – zvočne podatke, ki so stisnjeni, da zavzamejo manj prostora, ne da bi pri tem izgubili kakovost. Nestisnjen zvok je pogosto shranjen v datoteki WAV – ta vsebuje 44 bajtov informacij v glavi, ki jim sledijo surovi zvočni podatki. Glava vsebuje informacije, kot je frekvenca vzorčenja (na primer 16000 za 16 kHz) in velikost vzorca (16 za 16-bitni zapis), pa tudi število kanalov. Za glavo datoteka WAV vsebuje surove zvočne podatke.

> 🎓 Kanali označujejo število različnih zvočnih tokov, ki sestavljajo zvok. Pri stereo zvoku z levim in desnim kanalom sta na primer 2 kanala. Pri prostorskem zvoku 7.1 za domači kino pa je kanalov 8.

### Velikost zvočnih podatkov

Zvočni podatki so razmeroma obsežni. Zajemanje nestisnjenega 16-bitnega zvoka pri frekvenci 16 kHz (kar je dovolj dobra frekvenca za uporabo z modelom za pretvorbo govora v besedilo), zahteva 32 kB podatkov za vsako sekundo zvoka:

* 16 bitov pomeni 2 bajta na vzorec (1 bajt je 8 bitov).
* 16 kHz pomeni 16.000 vzorcev na sekundo.
* 16.000 x 2 bajta = 32.000 bajtov na sekundo.

To se zdi malo podatkov, vendar jih je lahko veliko, če uporabljate mikrokontroler z omejenim pomnilnikom. Naprava Wio Terminal ima na primer 192 kB pomnilnika, v katerem morajo biti shranjeni programska koda in spremenljivke. Tudi če bi bila vaša programska koda zelo majhna, ne bi mogli zajeti več kot 5 sekund zvoka.

Mikrokontrolerji lahko dostopajo do dodatnega pomnilnika, na primer kartic SD ali bliskovnega pomnilnika. Pri izdelavi naprave IoT, ki zajema zvok, morate zagotoviti ne le dodaten pomnilnik, temveč tudi, da vaša koda zvok, zajet z mikrofonom, zapisuje neposredno vanj, pri pošiljanju v oblak pa podatke pretaka iz pomnilnika v spletno zahtevo. Tako preprečite, da bi vam zmanjkalo pomnilnika, ker bi poskušali ves blok zvočnih podatkov hkrati hraniti v njem.

## Zajem zvoka iz naprave IoT

Na napravo IoT lahko priključite mikrofon za zajem zvoka, ki ga boste nato pretvorili v besedilo. Priključite lahko tudi zvočnike za predvajanje zvoka. V poznejših lekcijah jih boste uporabili za zvočne povratne informacije, vendar je koristno, da zvočnike priključite že zdaj in preizkusite mikrofon.

### Naloga – konfigurirajte mikrofon in zvočnike

Sledite ustreznim navodilom za konfiguracijo mikrofona in zvočnikov za napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Enoploščni računalnik – Raspberry Pi](pi-microphone.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-microphone.md)

### Naloga – zajem zvoka

Sledite ustreznim navodilom za zajem zvoka v napravi IoT:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Enoploščni računalnik – Raspberry Pi](pi-audio.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-audio.md)

## Govor v besedilo

Pretvorba govora v besedilo oziroma prepoznavanje govora uporablja umetno inteligenco za pretvorbo besed v zvočnem signalu v besedilo.

### Modeli za prepoznavanje govora

Za pretvorbo govora v besedilo se vzorci zvočnega signala združijo in vnesejo v model strojnega učenja, zasnovan na ponavljajoči se nevronski mreži (RNN). To je vrsta modela strojnega učenja, ki lahko na podlagi prejšnjih podatkov sprejema odločitve o vhodnih podatkih. RNN lahko na primer en blok zvočnih vzorcev prepozna kot zvok »Hel«, nato pa ob prejemu naslednjega bloka, za katerega meni, da je zvok »lo«, tega združi s prejšnjim zvokom, ugotovi, da je »Hello« veljavna beseda, in jo izbere kot rezultat.

Modeli strojnega učenja vsakič sprejmejo podatke enake velikosti. Klasifikator slik, ki ste ga izdelali v eni od prejšnjih lekcij, spremeni velikost slik na določeno velikost in jih obdela. Enako velja za govorne modele: obdelovati morajo zvočne odseke določene velikosti. Govorni modeli morajo znati združevati rezultate več napovedi, da lahko razlikujejo med »Hi« in »Highway« ali med »flock« in »floccinaucinihilipilification«.

Govorni modeli so dovolj napredni tudi za razumevanje konteksta in lahko popravljajo prepoznane besede, ko obdelajo več zvokov. Če na primer rečete »I went to the shops to get two bananas and an apple too«, uporabite tri besede, ki zvenijo enako, vendar se pišejo različno – to, two in too. Govorni modeli lahko razumejo kontekst in uporabijo ustrezen zapis besede.

> 💁 Nekatere govorne storitve omogočajo prilagajanje, da bolje delujejo v hrupnih okoljih, kot so tovarne, ali z besedami, značilnimi za določeno panogo, kot so imena kemikalij. Te prilagoditve se učijo na podlagi vzorčnih zvočnih posnetkov in njihovih prepisov ter uporabljajo prenosno učenje, enako kot ste v eni od prejšnjih lekcij naučili klasifikator slik z uporabo le nekaj slik.

### Zasebnost

Pri uporabi pretvorbe govora v besedilo v potrošniški napravi IoT je zasebnost izjemno pomembna. Te naprave neprekinjeno poslušajo zvok, zato si kot uporabnik ne želite, da bi se vse, kar poveste, pošiljalo v oblak in pretvarjalo v besedilo. To ne porablja le veliko internetne pasovne širine, temveč ima tudi velike posledice za zasebnost, zlasti kadar nekateri proizvajalci pametnih naprav naključno izberejo zvočne posnetke, da bi jih [ljudje preverili glede na ustvarjeno besedilo in tako pomagali izboljšati njihov model](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Želite, da pametna naprava pošlje zvok v oblak v obdelavo samo takrat, ko jo uporabljate, ne pa tudi takrat, ko zazna zvok v vašem domu, ki lahko vključuje zasebne sestanke ali intimne pogovore. Večina pametnih naprav deluje tako, da uporablja *budilno besedo*, ključno besedno zvezo, kot so »Alexa«, »Hej, Siri« ali »OK Google«, zaradi katere se naprava »zbudi« in začne poslušati, kaj govorite, dokler ne zazna premora v vašem govoru, kar pomeni, da ste nehali govoriti z napravo.

> Zaznavanje aktivacijske besede se imenuje tudi *zaznavanje ključnih besed* ali *prepoznavanje ključnih besed*.

Te aktivacijske besede se zaznavajo v napravi, ne v oblaku. Te pametne naprave imajo majhne modele umetne inteligence, ki se izvajajo v napravi in poslušajo aktivacijsko besedo. Ko jo zaznajo, začnejo pretakati zvok v oblak za prepoznavanje. Ti modeli so zelo specializirani in poslušajo samo aktivacijsko besedo.

> 💁 Nekatera tehnološka podjetja svojim napravam dodajajo več zasebnosti in pretvorbo govora v besedilo izvajajo v napravi. Apple je napovedal, da bo v okviru posodobitev za iOS in macOS iz leta 2021 podpiral pretvorbo govora v besedilo v napravi in da bo lahko obdelal številne zahteve brez uporabe oblaka. To omogočajo zmogljivi procesorji v njihovih napravah, ki lahko izvajajo modele strojnega učenja.

✅ Kakšne so po vašem mnenju posledice shranjevanja zvoka, poslanega v oblak, za zasebnost in etiko? Ali bi bilo treba ta zvok shranjevati, in če da, kako? Se vam zdi uporaba posnetkov za potrebe organov pregona primeren kompromis za izgubo zasebnosti?

Pri zaznavanju aktivacijske besede se običajno uporablja tehnika, znana kot TinyML, ki omogoča pretvorbo modelov strojnega učenja, da se lahko izvajajo na mikrokrmilnikih. Ti modeli so majhni in za delovanje porabijo zelo malo energije.

Da bi se izognili zahtevnosti učenja in uporabe modela za aktivacijsko besedo, bo pametni časovnik, ki ga izdelujete v tej lekciji, za vklop prepoznavanja govora uporabljal gumb.

> 💁 Če želite poskusiti ustvariti model za zaznavanje aktivacijske besede, ki se bo izvajal v napravi Wio Terminal ali Raspberry Pi, si oglejte to vadnico [Vadnica Edge Impulse za odzivanje na vaš glas](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Če želite to narediti z računalnikom, lahko preizkusite [hitri uvod v začetek uporabe funkcije Custom Keyword v Microsoftovi dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Pretvorba govora v besedilo

![Logotip storitev za govor](../../../../../translated_images/sl/azure-speech-logo.a1f08c4befb0159f.webp)

Tako kot pri razvrščanju slik v prejšnjem projektu tudi za govor obstajajo vnaprej pripravljene storitve umetne inteligence, ki lahko zvočno datoteko pretvorijo v besedilo. Ena takšnih storitev je storitev Speech, del storitve Cognitive Services. Gre za vnaprej pripravljene storitve umetne inteligence, ki jih lahko uporabljate v svojih aplikacijah.

### Naloga – konfigurirajte vir umetne inteligence za govor

1. Ustvarite skupino virov za ta projekt z imenom `smart-timer`

1. Za ustvarjanje brezplačnega vira za govor uporabite naslednji ukaz:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju skupine virov.

1. Za dostop do vira za govor iz svoje kode boste potrebovali ključ API. Za pridobitev ključa zaženite naslednji ukaz:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopirajte enega od ključev.

### Naloga – pretvorite govor v besedilo

Sledite ustreznim navodilom za pretvorbo govora v besedilo v svoji napravi IoT:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Enoploščni računalnik – Raspberry Pi](pi-speech-to-text.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-speech-to-text.md)

---

## 🚀 Izziv

Prepoznavanje govora je prisotno že dolgo in se nenehno izboljšuje. Raziščite njegove trenutne zmogljivosti in primerjajte njihov razvoj skozi čas, vključno s tem, kako natančni so samodejni prepisi v primerjavi s človeškimi.

Kakšna je po vašem mnenju prihodnost prepoznavanja govora?

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Ponovitev in samostojno učenje

* Preberite o različnih vrstah mikrofonov in njihovem delovanju v članku [Kakšna je razlika med dinamičnimi in kondenzatorskimi mikrofoni? na spletnem mestu Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Več o storitvi Cognitive Services Speech preberite v [dokumentaciji za storitev Speech v Microsoftovi dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Preberite o zaznavanju ključnih besed v [dokumentaciji za prepoznavanje ključnih besed v Microsoftovi dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Naloga

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->