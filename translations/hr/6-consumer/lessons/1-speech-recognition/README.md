# Prepoznajte govor pomoću IoT uređaja

![Sketchnote pregled ove lekcije](../../../../../translated_images/hr/lesson-21.e34de51354d6606f.webp)

> Sketchnote izradila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veću verziju.

Ovaj video daje pregled usluge Azure Speech, teme koja će biti obrađena u ovoj lekciji:

[![Kako početi upotrebljavati resurs Speech u Cognitive Servicesu s YouTube kanala Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Kliknite gornju sliku za gledanje videozapisa

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Uvod

'Alexa, postavi mjerač vremena na 12 minuta'

'Alexa, status mjerača vremena'

'Alexa, postavi mjerač vremena na 8 minuta pod nazivom brokula na pari'

Pametni uređaji postaju sve rašireniji. Ne samo kao pametni zvučnici poput HomePodova, Echosa i Google Homea, već i kao uređaji ugrađeni u naše telefone, satove, pa čak i rasvjetna tijela i termostate.

> 💁 U svom domu imam najmanje 19 uređaja s glasovnim pomoćnicima, a to su samo oni za koje znam!

Upravljanje glasom povećava pristupačnost jer osobama ograničene pokretljivosti omogućuje interakciju s uređajima. Bilo da je riječ o trajnom invaliditetu, primjerice o osobi rođenoj bez ruku, privremenom invaliditetu, kao što su slomljene ruke, ili o tome da su vam ruke pune vrećica iz trgovine ili male djece, mogućnost upravljanja kućom glasom umjesto rukama otvara čitav svijet novih mogućnosti. Dovikivanje 'Hej Siri, zatvori garažna vrata' dok presvlačite bebu i pokušavate obuzdati nestašno dijete može biti malo, ali učinkovito poboljšanje svakodnevice.

Jedna od najpopularnijih namjena glasovnih pomoćnika jest postavljanje mjerača vremena, osobito kuhinjskih. Mogućnost postavljanja više mjerača vremena samo glasom od velike je pomoći u kuhinji – ne morate prestati mijesiti tijesto, miješati juhu ni čistiti nadjev za okruglice s ruku da biste upotrijebili fizički mjerač vremena.

U ovoj ćete lekciji naučiti kako ugraditi prepoznavanje glasa u IoT uređaje. Naučit ćete o mikrofonima kao senzorima, kako snimiti zvuk mikrofonom povezanim s IoT uređajem i kako pomoću umjetne inteligencije pretvoriti ono što čujete u tekst. Tijekom ostatka ovog projekta izradit ćete pametni kuhinjski mjerač vremena koji može postavljati mjerače vremena glasom na više jezika.

U ovoj ćemo lekciji obraditi:

* [Mikrofoni](#microphones)
* [Snimanje zvuka s IoT uređaja](#capture-audio-from-your-iot-device)
* [Govor u tekst](#speech-to-text)
* [Pretvaranje govora u tekst](#convert-speech-to-text)

## Mikrofoni

Mikrofoni su analogni senzori koji zvučne valove pretvaraju u električne signale. Vibracije u zraku uzrokuju vrlo mala pomicanja dijelova mikrofona, što dovodi do sitnih promjena električnih signala. Te se promjene zatim pojačavaju kako bi se dobio električni izlazni signal.

### Vrste mikrofona

Postoje različite vrste mikrofona:

* Dinamički – Dinamički mikrofoni imaju magnet pričvršćen na pomičnu membranu koja se kreće u zavojnici žice i tako stvara električnu struju. To je suprotno načelu rada većine zvučnika, koji električnom strujom pomiču magnet u zavojnici žice, čime se pomiče membrana i stvara zvuk. To znači da se zvučnici mogu upotrebljavati kao dinamički mikrofoni, a dinamički mikrofoni kao zvučnici. U uređajima kao što su portafoni, u kojima korisnik ili sluša ili govori, ali ne oboje istodobno, jedan uređaj može služiti i kao zvučnik i kao mikrofon.

    Dinamičkim mikrofonima za rad nije potrebno napajanje jer se električni signal stvara isključivo u mikrofonu.

    ![Patti Smith pjeva u mikrofon Shure SM58 (dinamički kardioidni tip) mikrofon](../../../../../translated_images/hr/dynamic-mic.8babac890a2d80df.webp)

* Vrpčasti – Vrpčasti mikrofoni slični su dinamičkim mikrofonima, osim što umjesto membrane imaju metalnu vrpcu. Ta se vrpca pomiče u magnetskom polju i stvara električnu struju. Kao ni dinamičkim mikrofonima, ni vrpčastim mikrofonima nije potrebno napajanje za rad.

    ![Edmund Lowe, američki glumac, stoji pred radijskim mikrofonom (označen za (NBC) Blue Network), drži scenarij, 1942.](../../../../../translated_images/hr/ribbon-mic.eacc8e092c7441ca.webp)

* Kondenzatorski – Kondenzatorski mikrofoni imaju tanku metalnu membranu i fiksnu metalnu stražnju ploču. Na obje se dovodi električna energija, a dok membrana vibrira, mijenja se statički naboj između ploča i stvara signal. Kondenzatorskim je mikrofonima za rad potrebno napajanje koje se naziva *Fantomsko napajanje*.

    ![Kondenzatorski mikrofon s malom membranom C451B tvrtke AKG Acoustics](../../../../../translated_images/hr/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofoni s mikroelektromehaničkim sustavima, odnosno MEMS, mikrofoni su na čipu. Imaju membranu osjetljivu na tlak, urezanu u silicijski čip, i rade slično kao kondenzatorski mikrofon. Ti mikrofoni mogu biti vrlo mali i integrirani u sklopove.

    ![MEMS mikrofon na tiskanoj pločici](../../../../../translated_images/hr/mems-microphone.80574019e1f5e4d9.webp)

    Na gornjoj slici čip označen kao **LIJEVO** jest MEMS mikrofon s vrlo malom membranom, širokom manje od jednog milimetra.

✅ Istražite: Koje mikrofone imate u svojoj blizini – u računalu, telefonu, slušalicama ili drugim uređajima? O kojoj je vrsti mikrofona riječ?

### Digitalni zvuk

Zvuk je analogni signal koji sadrži vrlo detaljne informacije. Da bi se taj signal pretvorio u digitalni, zvuk treba uzorkovati mnogo tisuća puta u sekundi.

> 🎓 Uzorkovanje je pretvaranje zvučnog signala u digitalnu vrijednost koja predstavlja signal u određenom trenutku.

![Linijski grafikon koji prikazuje signal s diskretnim točkama u pravilnim razmacima](../../../../../translated_images/hr/sampling.6f4fadb3f2d9dfe7.webp)

Digitalni zvuk uzorkuje se impulsnom kodnom modulacijom, odnosno PCM-om. PCM uključuje očitavanje napona signala i odabir najbliže diskretne vrijednosti tom naponu, prema zadanoj veličini koraka.

> 💁 O PCM-u možete razmišljati kao o inačici senzora za modulaciju širine impulsa, odnosno PWM (PWM je obrađen u [3. lekciji projekta Početak rada](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM pretvara analogni signal u digitalni, a PWM digitalni signal u analogni.

Primjerice, većina servisa za strujanje glazbe nudi 16-bitni ili 24-bitni zvuk. To znači da pretvaraju napon u vrijednost koja stane u 16-bitni ili 24-bitni cijeli broj. Vrijednosti 16-bitnog zvuka kreću se od -32,768 do 32,767, a 24-bitnog od −8,388,608 do 8,388,607. Što je više bitova, uzorak je bliži onome što naše uši doista čuju.

> 💁 Možda ste čuli za 8-bitni zvuk, koji se često naziva LoFi. Riječ je o zvuku uzorkovanom pomoću samo 8 bitova, pa se vrijednosti kreću od -128 do 127. Zbog hardverskih ograničenja prvi računalni zvuk bio je ograničen na 8 bitova, pa se takav zvuk često može čuti u retroigrama.

Ti se uzorci uzimaju mnogo tisuća puta u sekundi, uz jasno definirane brzine uzorkovanja mjerene u KHz (tisuće očitanja u sekundi). Servisi za strujanje glazbe za većinu zvuka upotrebljavaju 48KHz, no za neki zvuk 'bez gubitaka' upotrebljava se i do 96KHz, pa čak i 192KHz. Što je brzina uzorkovanja veća, to je zvuk vjerniji izvorniku, do određene mjere. Vodi se rasprava o tome mogu li ljudi čuti razliku iznad 48KHz.

✅ Istražite: Ako upotrebljavate servis za strujanje glazbe, koju brzinu uzorkovanja i veličinu uzorka koristi? Ako slušate CD-ove, koja je brzina uzorkovanja i veličina uzorka zvuka na CD-u?

Postoji nekoliko različitih formata za zvučne podatke. Vjerojatno ste čuli za datoteke mp3 – zvučne podatke komprimirane kako bi zauzimali manje prostora bez gubitka kvalitete. Nekomprimirani zvuk često se pohranjuje kao WAV datoteka – to je datoteka s 44 bajta zaglavlja, nakon kojih slijede neobrađeni zvučni podaci. Zaglavlje sadrži informacije kao što je brzina uzorkovanja (primjerice 16000 za 16KHz) i veličina uzorka (16 za 16-bitni zvuk), kao i broj kanala. Nakon zaglavlja WAV datoteka sadrži neobrađene zvučne podatke.

> 🎓 Kanali označavaju broj različitih zvučnih tokova koji čine zvuk. Primjerice, stereo zvuk s lijevim i desnim kanalom ima 2 kanala. Kućno kino sa zvukom 7.1 imalo bi 8 kanala.

### Veličina zvučnih podataka

Zvučni su podaci razmjerno veliki. Primjerice, snimanje nekomprimiranog 16-bitnog zvuka pri 16KHz (dovoljnoj brzini za upotrebu s modelom za pretvorbu govora u tekst), zauzima 32KB podataka za svaku sekundu zvuka:

* 16-bitni zvuk znači 2 bajta po uzorku (1 bajt ima 8 bitova).
* 16KHz znači 16 000 uzoraka u sekundi.
* 16 000 x 2 bajta = 32 000 bajtova u sekundi.

To se čini kao mala količina podataka, no ako upotrebljavate mikrokontroler s ograničenom memorijom, to može biti mnogo. Primjerice, Wio Terminal ima 192KB memorije, koja mora pohraniti programski kod i varijable. Čak i kad bi vaš programski kod bio sićušan, ne biste mogli snimiti više od 5 sekundi zvuka.

Mikrokontroleri mogu pristupati dodatnoj pohrani, primjerice SD karticama ili flash memoriji. Pri izradi IoT uređaja koji snima zvuk morate osigurati ne samo dodatnu pohranu već i to da vaš kod zvuk snimljen mikrofonom zapisuje izravno u tu pohranu te da ga, prilikom slanja u oblak, iz pohrane učitava u mrežni zahtjev. Tako ćete izbjeći ponestanak memorije koji bi nastao pokušajem da se cijeli blok zvučnih podataka odjednom zadrži u memoriji.

## Snimanje zvuka s IoT uređaja

Na IoT uređaj možete povezati mikrofon kako biste snimili zvuk spreman za pretvorbu u tekst. Možete povezati i zvučnike za reprodukciju zvuka. U kasnijim lekcijama oni će se upotrebljavati za zvučne povratne informacije, no korisno je zvučnike postaviti već sada kako biste ispitali mikrofon.

### Zadatak – konfigurirajte mikrofon i zvučnike

Slijedite odgovarajući vodič za konfiguriranje mikrofona i zvučnika na IoT uređaju:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Računalo s jednom pločom – Raspberry Pi](pi-microphone.md)
* [Računalo s jednom pločom – virtualni uređaj](virtual-device-microphone.md)

### Zadatak – snimanje zvuka

Slijedite odgovarajući vodič za snimanje zvuka na IoT uređaju:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Računalo s jednom pločom – Raspberry Pi](pi-audio.md)
* [Računalo s jednom pločom – virtualni uređaj](virtual-device-audio.md)

## Govor u tekst

Pretvorba govora u tekst, odnosno prepoznavanje govora, podrazumijeva upotrebu umjetne inteligencije za pretvaranje riječi u zvučnom signalu u tekst.

### Modeli za prepoznavanje govora

Za pretvorbu govora u tekst uzorci zvučnog signala grupiraju se i prosljeđuju modelu strojnog učenja utemeljenom na rekurentnoj neuronskoj mreži (RNN). To je vrsta modela strojnog učenja koja može upotrijebiti prethodne podatke za donošenje odluke o dolaznim podacima. Primjerice, RNN može prepoznati blok zvučnih uzoraka kao zvuk 'Hel', a kada primi drugi blok za koji smatra da je zvuk 'lo', može ga povezati s prethodnim zvukom, prepoznati da je 'Hello' valjana riječ i odabrati je kao rezultat.

Modeli strojnog učenja svaki put prihvaćaju podatke iste veličine. Klasifikator slika koji ste izradili u ranijoj lekciji mijenja veličinu slika na fiksnu veličinu i obrađuje ih. Isto vrijedi za modele govora: oni moraju obrađivati zvučne dijelove fiksne veličine. Modeli govora moraju moći kombinirati rezultate više predviđanja kako bi došli do odgovora te razlikovali, primjerice, 'Hi' od 'Highway' ili 'flock' od 'floccinaucinihilipilification'.

Modeli govora dovoljno su napredni i da razumiju kontekst te ispravljaju prepoznate riječi kako obrađuju sve više zvukova. Primjerice, ako kažete „I went to the shops to get two bananas and an apple too”, upotrijebili ste tri riječi koje zvuče isto, ali se različito pišu – to, two i too. Modeli govora mogu razumjeti kontekst i upotrijebiti odgovarajući zapis riječi.

> 💁 Neke govorne usluge omogućuju prilagodbu kako bi bolje radile u bučnim okruženjima poput tvornica ili s riječima specifičnima za određenu industriju, primjerice nazivima kemikalija. Te se prilagodbe treniraju pomoću uzoraka zvuka i transkripata, a koriste prijenosno učenje, baš kao što ste u ranijoj lekciji trenirali klasifikator slika pomoću samo nekoliko slika.

### Privatnost

Pri upotrebi pretvorbe govora u tekst na potrošačkom IoT uređaju privatnost je iznimno važna. Ti uređaji neprestano slušaju zvuk, pa kao korisnik ne želite da se sve što kažete šalje u oblak i pretvara u tekst. To ne samo da bi trošilo mnogo internetskog prometa nego bi imalo i ozbiljne posljedice za privatnost, osobito kada neki proizvođači pametnih uređaja nasumično odabiru zvučne zapise kako bi ih [ljudi usporedili s generiranim tekstom i tako pomogli poboljšati model](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Želite da vaš pametni uređaj šalje zvuk u oblak na obradu samo dok ga upotrebljavate, a ne svaki put kad čuje zvuk u vašem domu, koji može uključivati privatne sastanke ili intimne trenutke. Većina pametnih uređaja radi pomoću *riječi za aktivaciju*, ključne fraze poput »Alexa«, »Hey Siri« ili »OK Google« zbog koje se uređaj 'budi' i sluša što govorite sve dok ne prepozna stanku u vašem govoru, što znači da ste prestali govoriti uređaju.

> Prepoznavanje riječi za buđenje naziva se i *detekcija ključnih riječi* ili *prepoznavanje ključnih riječi*.

Te se riječi za buđenje prepoznaju na uređaju, a ne u oblaku. Ti pametni uređaji imaju male AI modele koji se izvršavaju na uređaju, slušaju riječ za buđenje i, kad je prepoznaju, počinju strujati zvuk u oblak radi prepoznavanja. Ti su modeli vrlo specijalizirani i slušaju samo riječ za buđenje.

> 💁 Neke tehnološke tvrtke dodaju više zaštite privatnosti svojim uređajima i dio pretvorbe govora u tekst obavljaju na uređaju. Apple je najavio da će u sklopu ažuriranja za iOS i macOS iz 2021. podržati pretvorbu govora u tekst na uređaju te moći obraditi mnoge zahtjeve bez potrebe za korištenjem oblaka. To je moguće zahvaljujući snažnim procesorima u njihovim uređajima koji mogu pokretati ML modele.

✅ Kakve su, po vašem mišljenju, implikacije po privatnost i etiku pohrane zvuka poslanog u oblak? Treba li pohranjivati taj zvuk i, ako treba, na koji način? Smatrate li da je korištenje snimki za potrebe provedbe zakona dobra zamjena za gubitak privatnosti?

Za prepoznavanje riječi za buđenje obično se koristi tehnika poznata kao TinyML, kojom se ML modeli pretvaraju tako da se mogu izvršavati na mikrokontrolerima. Ti su modeli maleni i za rad troše vrlo malo energije.

Kako bi se izbjegla složenost treniranja i korištenja modela za prepoznavanje riječi za buđenje, pametni mjerač vremena koji izrađujete u ovoj lekciji koristit će gumb za uključivanje prepoznavanja govora.

> 💁 Ako želite isprobati izradu modela za prepoznavanje riječi za buđenje koji će se izvršavati na uređaju Wio Terminal ili Raspberry Pi, pogledajte ovaj [vodič Edge Impulsea o reagiranju na vaš glas](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Ako to želite učiniti na računalu, možete isprobati [brzi vodič za početak rada s prilagođenom ključnom riječi u Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Pretvorite govor u tekst

![Logotip usluga za govor](../../../../../translated_images/hr/azure-speech-logo.a1f08c4befb0159f.webp)

Kao i kod klasifikacije slika u ranijem projektu, postoje unaprijed izrađene AI usluge koje mogu uzeti govor kao audiodatoteku i pretvoriti ga u tekst. Jedna je takva usluga Speech Service, dio usluge Cognitive Services, odnosno unaprijed izrađenih AI usluga koje možete koristiti u svojim aplikacijama.

### Zadatak – konfigurirajte AI resurs za govor

1. Izradite grupu resursa za ovaj projekt pod nazivom `smart-timer`

1. Upotrijebite sljedeću naredbu za izradu besplatnog resursa za govor:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamijenite `<location>` lokacijom koju ste upotrijebili pri izradi grupe resursa.

1. Trebat će vam API ključ za pristup resursu za govor iz svojeg koda. Pokrenite sljedeću naredbu da biste dohvatili ključ:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopirajte jedan od ključeva.

### Zadatak – pretvorite govor u tekst

Slijedite odgovarajući vodič za pretvorbu govora u tekst na svojem IoT uređaju:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Jednoplčano računalo – Raspberry Pi](pi-speech-to-text.md)
* [Jednoplčano računalo – virtualni uređaj](virtual-device-speech-to-text.md)

---

## 🚀 Izazov

Prepoznavanje govora postoji već dugo i neprestano se poboljšava. Istražite njegove trenutačne mogućnosti i usporedite kako su se one mijenjale tijekom vremena, uključujući točnost strojnih transkripcija u usporedbi s ljudskima.

Što mislite, kakva je budućnost prepoznavanja govora?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Pregled i samostalno učenje

* Pročitajte o različitim vrstama mikrofona i njihovu načinu rada u članku [Koja je razlika između dinamičkih i kondenzatorskih mikrofona na web-mjestu Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Pročitajte više o usluzi govora Cognitive Services u [dokumentaciji za uslugu govora na Microsoftovim dokumentima](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Pročitajte o detekciji ključnih riječi u [dokumentaciji za prepoznavanje ključnih riječi na Microsoftovim dokumentima](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Zadatak

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->