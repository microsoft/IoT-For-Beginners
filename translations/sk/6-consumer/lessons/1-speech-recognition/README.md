# Rozpoznávanie reči pomocou zariadenia IoT

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-21.e34de51354d6606f.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Toto video poskytuje prehľad služby Azure Speech, ktorej sa budeme venovať v tejto lekcii:

[![Ako začať používať zdroj Speech v službe Cognitive Services z kanála Microsoft Azure na YouTube](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Úvod

„Alexa, nastav časovač na 12 minút“

„Alexa, stav časovača“

„Alexa, nastav časovač na 8 minút s názvom dusenie brokolice“

Inteligentné zariadenia sú čoraz rozšírenejšie. Nenájdeme ich len v podobe inteligentných reproduktorov, ako sú HomePods, Echos a Google Homes, ale aj v našich telefónoch, hodinkách, ba dokonca vo svietidlách a termostatoch.

> 💁 Doma mám aspoň 19 zariadení s hlasovými asistentmi, a to sú len tie, o ktorých viem!

Ovládanie hlasom zlepšuje prístupnosť tým, že ľuďom s obmedzenou pohyblivosťou umožňuje komunikovať so zariadeniami. Či už ide o trvalé postihnutie, napríklad vrodenú absenciu rúk, alebo o dočasné obmedzenie, napríklad zlomené ruky či plné ruky nákupov alebo malých detí, možnosť ovládať domácnosť hlasom namiesto rúk otvára nové možnosti. Zakričať „Hej Siri, zatvor garážovú bránu“ pri prebaľovaní bábätka a krotení neposlušného batoľaťa môže byť malým, ale účinným zlepšením každodenného života.

Jedným z najobľúbenejších spôsobov používania hlasových asistentov je nastavovanie časovačov, najmä kuchynských. Možnosť nastaviť viacero časovačov iba hlasom je v kuchyni veľmi užitočná – nemusíte prestať miesiť cesto, miešať polievku ani si umývať ruky od plnky do knedlí, aby ste mohli použiť klasický časovač.

V tejto lekcii sa naučíte, ako do zariadení IoT pridať rozpoznávanie hlasu. Dozviete sa o mikrofónoch ako senzoroch, o tom, ako zachytávať zvuk pomocou mikrofónu pripojeného k zariadeniu IoT, a ako pomocou AI previesť počuté slová na text. Počas zvyšku tohto projektu vytvoríte inteligentný kuchynský časovač, ktorý dokáže nastavovať časovače hlasom vo viacerých jazykoch.

V tejto lekcii sa budeme venovať týmto témam:

* [Mikrofóny](#microphones)
* [Zachytávanie zvuku zo zariadenia IoT](#capture-audio-from-your-iot-device)
* [Prevod reči na text](#speech-to-text)
* [Prevod reči na text](#convert-speech-to-text)

## Mikrofóny

Mikrofóny sú analógové senzory, ktoré premieňajú zvukové vlny na elektrické signály. Vibrácie vo vzduchu spôsobujú nepatrný pohyb súčastí mikrofónu, čo vedie k drobným zmenám elektrických signálov. Tieto zmeny sa potom zosilnia, čím vznikne elektrický výstup.

### Typy mikrofónov

Existuje viacero typov mikrofónov:

* Dynamické – Dynamické mikrofóny majú magnet pripevnený k pohyblivej membráne, ktorá sa pohybuje v cievke a vytvára elektrický prúd. Je to opak fungovania väčšiny reproduktorov, ktoré pomocou elektrického prúdu pohybujú magnetom v cievke, čím sa pohybuje membrána a vzniká zvuk. To znamená, že reproduktory možno používať ako dynamické mikrofóny a dynamické mikrofóny ako reproduktory. V zariadeniach, ako sú interkomy, kde používateľ buď počúva, alebo hovorí, ale nerobí oboje naraz, môže jedno zariadenie fungovať ako reproduktor aj mikrofón.

    Dynamické mikrofóny nepotrebujú na fungovanie napájanie, pretože elektrický signál vzniká priamo v mikrofóne.

    ![Patti Smith spieva do mikrofónu Shure SM58 (dynamický kardioidný typ) mikrofón](../../../../../translated_images/sk/dynamic-mic.8babac890a2d80df.webp)

* Páskové – Páskové mikrofóny sú podobné dynamickým mikrofónom, majú však namiesto membrány kovovú pásku. Táto páska sa pohybuje v magnetickom poli a vytvára elektrický prúd. Rovnako ako dynamické mikrofóny nepotrebujú páskové mikrofóny na fungovanie napájanie.

    ![Americký herec Edmund Lowe stojí pri rádiovom mikrofóne (označený ako (NBC) Blue Network), s textom v ruke, 1942](../../../../../translated_images/sk/ribbon-mic.eacc8e092c7441ca.webp)

* Kondenzátorové – Kondenzátorové mikrofóny majú tenkú kovovú membránu a pevnú kovovú zadnú dosku. Na obe sa privádza elektrina a pri vibráciách membrány sa mení statický náboj medzi doskami, čím vzniká signál. Kondenzátorové mikrofóny potrebujú na fungovanie napájanie, ktoré sa nazýva *fantómové napájanie*.

    ![Kondenzátorový mikrofón AKG Acoustics C451B s malou membránou](../../../../../translated_images/sk/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofóny založené na mikroelektromechanických systémoch, čiže MEMS, sú mikrofóny na čipe. Na kremíkovom čipe majú vyleptanú membránu citlivú na tlak a fungujú podobne ako kondenzátorový mikrofón. Môžu byť veľmi malé a integrované do obvodov.

    ![Mikrofón MEMS na doske plošných spojov](../../../../../translated_images/sk/mems-microphone.80574019e1f5e4d9.webp)

    Na obrázku vyššie je čip označený ako **LEFT** mikrofón MEMS s nepatrnou membránou širokou menej ako jeden milimeter.

✅ Zistite viac: Aké mikrofóny máte vo svojom okolí – v počítači, telefóne, náhlavnej súprave alebo iných zariadeniach? O aké typy mikrofónov ide?

### Digitálny zvuk

Zvuk je analógový signál obsahujúci veľmi jemné detaily. Aby sa tento signál previedol na digitálny, treba ho vzorkovať mnoho tisíckrát za sekundu.

> 🎓 Vzorkovanie je prevod zvukového signálu na digitálnu hodnotu, ktorá vyjadruje signál v danom okamihu.

![Čiarový graf zobrazujúci signál s diskrétnymi bodmi v pevných intervaloch](../../../../../translated_images/sk/sampling.6f4fadb3f2d9dfe7.webp)

Digitálny zvuk sa vzorkuje pomocou pulznej kódovej modulácie (PCM). Pri PCM sa odčíta napätie signálu a podľa určenej veľkosti sa vyberie diskrétna hodnota, ktorá sa mu najviac približuje.

> 💁 PCM si môžete predstaviť ako verziu pulznej šírkovej modulácie (PWM) pre senzory (O PWM sme hovorili v [3. lekcii projektu Začíname](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). Pri PCM sa analógový signál prevádza na digitálny, kým pri PWM sa digitálny signál prevádza na analógový.

Väčšina streamovacích hudobných služieb napríklad ponúka 16-bitový alebo 24-bitový zvuk. To znamená, že napätie prevádzajú na hodnotu, ktorá sa zmestí do 16-bitového alebo 24-bitového celého čísla. Pri 16-bitovom zvuku sa hodnota pohybuje od −32 768 do 32 767, pri 24-bitovom od −8 388 608 do 8 388 607. Čím viac bitov, tým viac sa vzorka približuje tomu, čo skutočne počujeme.

> 💁 Možno ste už počuli o 8-bitovom zvuku, ktorý sa často označuje ako LoFi. Ide o zvuk vzorkovaný iba pomocou 8 bitov, takže jeho hodnoty sú od −128 do 127. Prvý počítačový zvuk bol pre obmedzenia hardvéru obmedzený na 8 bitov, preto sa často objavuje v retro hrách.

Tieto vzorky sa získavajú mnoho tisíckrát za sekundu pomocou presne určených vzorkovacích frekvencií meraných v kHz (tisíce odčítaní za sekundu). Streamovacie hudobné služby používajú pri väčšine zvuku frekvenciu 48 kHz, no niektoré „bezstratové“ zvukové formáty dosahujú až 96 kHz alebo dokonca 192 kHz. Čím vyššia je vzorkovacia frekvencia, tým viac sa zvuk približuje originálu, až po určitú hranicu. Vedú sa diskusie o tom, či ľudia dokážu rozoznať rozdiel pri frekvenciách vyšších než 48 kHz.

✅ Zistite viac: Ak používate streamovaciu hudobnú službu, akú vzorkovaciu frekvenciu a veľkosť vzorky používa? Ak počúvate CD, aká je vzorkovacia frekvencia a veľkosť vzorky zvuku na CD?

Existuje viacero rôznych formátov zvukových dát. Pravdepodobne ste už počuli o súboroch mp3 – zvukových dátach komprimovaných tak, aby zaberali menej miesta bez straty kvality. Nekomprimovaný zvuk sa často ukladá do súboru WAV. Ten obsahuje 44 bajtov hlavičkových informácií, po ktorých nasledujú nespracované zvukové dáta. Hlavička obsahuje informácie, ako napríklad vzorkovaciu frekvenciu (napríklad 16000 pre 16 kHz) a veľkosť vzorky (16 pre 16-bitový zvuk), ako aj počet kanálov. Za hlavičkou obsahuje súbor WAV nespracované zvukové dáta.

> 🎓 Počet kanálov označuje počet rôznych zvukových prúdov, z ktorých sa zvuk skladá. Napríklad stereo zvuk s ľavým a pravým kanálom má 2 kanály. Pri priestorovom zvuku 7.1 pre domáce kino je ich 8.

### Veľkosť zvukových dát

Zvukové dáta sú pomerne objemné. Napríklad pri zachytávaní nekomprimovaného 16-bitového zvuku s frekvenciou 16 kHz (čo je dostatočne dobrá frekvencia na použitie s modelom na prevod reči na text), zaberie každá sekunda zvuku 32 kB dát:

* 16 bitov znamená 2 bajty na vzorku (1 bajt má 8 bitov).
* 16 kHz znamená 16 000 vzoriek za sekundu.
* 16 000 × 2 bajty = 32 000 bajtov za sekundu.

Nezdá sa to ako veľa dát, ale pri používaní mikrokontroléra s obmedzenou pamäťou ich môže byť priveľa. Napríklad Wio Terminal má 192 kB pamäte, v ktorej musí byť uložený aj programový kód a premenné. Aj keby bol váš programový kód veľmi malý, nedokázali by ste zachytiť viac než 5 sekúnd zvuku.

Mikrokontroléry môžu využívať ďalšie úložisko, napríklad karty SD alebo flash pamäť. Pri vytváraní zariadenia IoT, ktoré zachytáva zvuk, musíte zabezpečiť nielen dodatočné úložisko, ale aj to, aby váš kód ukladal zvuk zachytený mikrofónom priamo do tohto úložiska. Pri odosielaní zvuku do cloudu ho potom môžete streamovať z úložiska do webovej požiadavky. Tak sa vyhnete nedostatku pamäte, ku ktorému by došlo pri pokuse držať celý blok zvukových dát naraz v pamäti.

## Zachytávanie zvuku zo zariadenia IoT

K zariadeniu IoT môžete pripojiť mikrofón a zachytávať zvuk, ktorý sa potom prevedie na text. Môžete k nemu pripojiť aj reproduktory na prehrávanie zvuku. V neskorších lekciách ich použijeme na zvukovú spätnú väzbu, no je užitočné zapojiť ich už teraz, aby ste mohli otestovať mikrofón.

### Úloha – nastavenie mikrofónu a reproduktorov

Podľa príslušného návodu nastavte mikrofón a reproduktory pre svoje zariadenie IoT:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Jednodoskový počítač – Raspberry Pi](pi-microphone.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-microphone.md)

### Úloha – zachytávanie zvuku

Podľa príslušného návodu zachytávajte zvuk na svojom zariadení IoT:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Jednodoskový počítač – Raspberry Pi](pi-audio.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-audio.md)

## Prevod reči na text

Prevod reči na text, čiže rozpoznávanie reči, využíva AI na prevod slov v zvukovom signáli na text.

### Modely na rozpoznávanie reči

Pri prevode reči na text sa vzorky zvukového signálu zoskupia a odošlú do modelu strojového učenia založeného na rekurentnej neurónovej sieti (RNN). Ide o typ modelu strojového učenia, ktorý dokáže na základe predchádzajúcich údajov rozhodovať o prichádzajúcich údajoch. Napríklad RNN môže rozpoznať jeden blok zvukových vzoriek ako zvuk „Hel“ a po prijatí ďalšieho bloku, ktorý vyhodnotí ako zvuk „lo“, ho spojiť s predchádzajúcim zvukom, zistiť, že „Hello“ je platné slovo, a vybrať ho ako výsledok.

Modely strojového učenia vždy prijímajú údaje rovnakej veľkosti. Klasifikátor obrázkov, ktorý ste vytvorili v skoršej lekcii, mení veľkosť obrázkov na pevnú veľkosť a spracúva ich. Rovnako aj modely reči musia spracúvať zvukové úseky pevnej veľkosti. Musia vedieť skombinovať výsledky viacerých predikcií, aby určili správnu odpoveď a rozlíšili napríklad medzi slovami „Hi“ a „Highway“ alebo „flock“ a „floccinaucinihilipilification“.

Modely reči sú dostatočne pokročilé aj na to, aby rozumeli kontextu a opravovali rozpoznané slová pri spracovaní ďalších zvukov. Ak napríklad poviete „I went to the shops to get two bananas and an apple too“, použijete tri slová, ktoré znejú rovnako, ale píšu sa odlišne – to, two a too. Modely reči dokážu pochopiť kontext a použiť správny pravopis slova.

> 💁 Niektoré služby na rozpoznávanie reči umožňujú prispôsobenie, vďaka ktorému fungujú lepšie v hlučnom prostredí, napríklad v továrňach, alebo rozpoznávajú slová špecifické pre dané odvetvie, napríklad názvy chemikálií. Takéto prispôsobenia sa trénujú pomocou ukážkového zvuku a jeho prepisu a využívajú transferové učenie, rovnako ako pri trénovaní klasifikátora obrázkov pomocou niekoľkých obrázkov v skoršej lekcii.

### Ochrana súkromia

Pri používaní prevodu reči na text v spotrebiteľskom zariadení IoT je ochrana súkromia mimoriadne dôležitá. Tieto zariadenia neustále počúvajú zvuk, takže ako používateľ nechcete, aby sa všetko, čo poviete, odosielalo do cloudu a prevádzalo na text. Nielenže by sa tým spotrebovalo veľa internetových dát, ale malo by to aj vážne dôsledky pre ochranu súkromia, najmä keď niektorí výrobcovia inteligentných zariadení náhodne vyberajú zvukové záznamy, aby ich [ľudia overili voči vygenerovanému textu a pomohli tak zlepšiť model](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Chcete, aby vaše inteligentné zariadenie odosielalo zvuk do cloudu na spracovanie iba vtedy, keď ho používate, nie keď zachytí zvuk vo vašej domácnosti, ktorý môže obsahovať súkromné stretnutia alebo intímne rozhovory. Väčšina inteligentných zariadení funguje tak, že používa *aktivačné slovo*, kľúčovú frázu, napríklad „Alexa“, „Hej Siri“ alebo „OK Google“, ktorá zariadenie „prebudí“ a spustí počúvanie toho, čo hovoríte, až kým nezaznamená prestávku v reči signalizujúcu, že ste so zariadením dohovorili.

> Detekcia aktivačného slova sa označuje aj ako *detekcia kľúčových slov* alebo *rozpoznávanie kľúčových slov*.

Tieto aktivačné slová sa detegujú priamo v zariadení, nie v cloude. Tieto inteligentné zariadenia obsahujú malé modely AI, ktoré v nich bežia a počúvajú aktivačné slovo. Keď ho rozpoznajú, začnú streamovať zvuk do cloudu na rozpoznanie. Tieto modely sú veľmi špecializované a počúvajú iba aktivačné slovo.

> 💁 Niektoré technologické spoločnosti zvyšujú ochranu súkromia vo svojich zariadeniach tým, že časť prevodu reči na text vykonávajú priamo v zariadení. Spoločnosť Apple oznámila, že v rámci aktualizácií systémov iOS a macOS z roku 2021 bude podporovať prevod reči na text priamo v zariadení a dokáže spracovať mnohé požiadavky bez toho, aby musela používať cloud. Umožňujú to výkonné procesory v ich zariadeniach, na ktorých môžu bežať modely ML.

✅ Aké dôsledky má podľa vás ukladanie zvuku odoslaného do cloudu z hľadiska ochrany súkromia a etiky? Mal by sa tento zvuk ukladať, a ak áno, ako? Myslíte si, že využívanie nahrávok na účely presadzovania práva je primeranou výmenou za stratu súkromia?

Pri detekcii aktivačného slova sa zvyčajne používa technika známa ako TinyML, ktorá umožňuje upraviť modely ML tak, aby mohli bežať na mikrokontroléroch. Tieto modely sú malé a na svoju činnosť spotrebujú veľmi málo energie.

Aby ste sa vyhli zložitosti trénovania a používania modelu aktivačného slova, inteligentný časovač, ktorý v tejto lekcii vytvárate, bude na spustenie rozpoznávania reči používať tlačidlo.

> 💁 Ak si chcete vyskúšať vytvoriť model na detekciu aktivačného slova, ktorý bude bežať na zariadení Wio Terminal alebo Raspberry Pi, pozrite si tento návod [Ako reagovať na váš hlas od Edge Impulse](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Ak to chcete vykonať pomocou počítača, môžete vyskúšať [rýchly úvod do používania vlastných kľúčových slov v dokumentácii Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Prevod reči na text

![Logo služby Speech](../../../../../translated_images/sk/azure-speech-logo.a1f08c4befb0159f.webp)

Podobne ako pri klasifikácii obrázkov v predchádzajúcom projekte existujú vopred vytvorené služby AI, ktoré dokážu spracovať zvukový súbor s rečou a previesť ho na text. Jednou z takýchto služieb je Speech Service, ktorá je súčasťou Cognitive Services. Ide o vopred vytvorené služby AI, ktoré môžete používať vo svojich aplikáciách.

### Úloha – nakonfigurujte zdroj AI na rozpoznávanie reči

1. Vytvorte skupinu prostriedkov pre tento projekt s názvom `smart-timer`

1. Na vytvorenie bezplatného zdroja služby Speech použite nasledujúci príkaz:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` názvom umiestnenia, ktoré ste použili pri vytváraní skupiny prostriedkov.

1. Na prístup k zdroju služby Speech z kódu budete potrebovať kľúč API. Spustite nasledujúci príkaz a získajte kľúč:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Skopírujte si jeden z kľúčov.

### Úloha – prevod reči na text

Podľa príslušného návodu nastavte prevod reči na text vo svojom zariadení IoT:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Jednodoskový počítač – Raspberry Pi](pi-speech-to-text.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-speech-to-text.md)

---

## 🚀 Výzva

Rozpoznávanie reči sa používa už dlho a neustále sa zdokonaľuje. Preskúmajte jeho súčasné možnosti a porovnajte, ako sa vyvíjali v priebehu času, vrátane porovnania presnosti strojových prepisov s ľudskými.

Čo podľa vás prinesie budúcnosť rozpoznávania reči?

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Opakovanie a samoštúdium

* Prečítajte si o rôznych typoch mikrofónov a o tom, ako fungujú, v článku [Aký je rozdiel medzi dynamickými a kondenzátorovými mikrofónmi na stránke Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Viac informácií o službe Speech v rámci Cognitive Services nájdete v [dokumentácii služby Speech v Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Prečítajte si o detekcii kľúčových slov v [dokumentácii o rozpoznávaní kľúčových slov v Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Zadanie

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->