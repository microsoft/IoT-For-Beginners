# Nastavite časovnik in zagotovite glasovno povratno informacijo

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-23.f38483e1d4df4828.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Kviz pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Uvod

Pametni pomočniki niso naprave za enosmerno komunikacijo. Govorite z njimi in oni vam odgovorijo:

»Alexa, nastavi časovnik na 3 minute«

»V redu, časovnik je nastavljen na 3 minute«

V zadnjih dveh lekcijah ste se naučili pretvoriti govor v besedilo, nato pa iz tega besedila izluščiti zahtevo za nastavitev časovnika. V tej lekciji se boste naučili nastaviti časovnik v napravi IoT, se uporabniku ustno zahvaliti s potrditvijo nastavitve časovnika in ga opozoriti, ko se čas izteče.

V tej lekciji bomo obravnavali:

* [Pretvorbo besedila v govor](#text-to-speech)
* [Nastavitev časovnika](#set-the-timer)
* [Pretvorbo besedila v govor](#convert-text-to-speech)

## Pretvorba besedila v govor

Pretvorba besedila v govor je, kot pove že ime, postopek pretvarjanja besedila v zvok, ki vsebuje besedilo v obliki govorjenih besed. Osnovno načelo je, da besede v besedilu razčlenimo na posamezne glasove (znane kot fonemi), nato pa sestavimo zvok teh glasov, bodisi z uporabo vnaprej posnetega zvoka bodisi z zvokom, ki ga ustvarijo modeli umetne inteligence.

![Tri faze značilnih sistemov za pretvorbo besedila v govor](../../../../../translated_images/sl/tts-overview.193843cf3f5ee09f.webp)

Sistemi za pretvorbo besedila v govor imajo običajno tri faze:

* Analiza besedila
* Jezikovna analiza
* Ustvarjanje zvočnega valovanja

### Analiza besedila

Analiza besedila vključuje sprejem podanega besedila in njegovo pretvorbo v besede, ki jih je mogoče uporabiti za ustvarjanje govora. Če na primer pretvorite »Hello world«, analiza besedila ni potrebna, saj je obe besedi mogoče pretvoriti v govor. Če pa imate »1234«, ga bo morda treba pretvoriti v besede »One thousand, two hundred thirty four« ali »One, two, three, four«, odvisno od konteksta. V stavku »I have 1234 apples« bi se pretvorilo v »One thousand, two hundred thirty four«, v stavku »The child counted 1234« pa v »One, two, three, four«.

Ustvarjene besede se razlikujejo ne le glede na jezik, temveč tudi glede na njegovo krajevno različico. V ameriški angleščini je na primer 120 »One hundred twenty«, v britanski angleščini pa »One hundred and twenty«, saj se za stoticami uporablja beseda »and«.

✅ Med drugimi primeri, pri katerih je potrebna analiza besedila, sta »in« kot okrajšava za inch ter »st« kot okrajšava za saint in street. Se lahko spomnite še kakšnih besed v svojem jeziku, ki so brez konteksta dvoumne?

Ko so besede določene, se pošljejo v jezikovno analizo.

### Jezikovna analiza

Jezikovna analiza razčleni besede na foneme. Fonemi niso odvisni le od uporabljenih črk, temveč tudi od drugih črk v besedi. V angleščini se na primer glas »a« v besedah »car« in »care« razlikuje. Angleščina ima za 26 črk abecede 44 različnih fonemov; nekatere črke si delijo isti fonem, na primer na začetku besed »circle« in »serpent«.

✅ Malo raziščite: kateri fonemi se uporabljajo v vašem jeziku?

Ko so besede pretvorjene v foneme, je treba tem fonemom dodati podatke, ki omogočajo ustrezno intonacijo, torej prilagajanje tona ali trajanja glede na kontekst. V angleščini lahko na primer zvišanje višine glasu spremeni poved v vprašanje; višji ton pri zadnji besedi nakazuje vprašanje.

Na primer, poved »You have an apple« je trditev, da imate jabolko. Če se ton na koncu zviša, posebej pri besedi »apple«, postane vprašanje »You have an apple?«, s katerim sprašujemo, ali imate jabolko. Jezikovna analiza mora uporabiti vprašaj na koncu povedi, da se odloči za zvišanje tona.

Ko so fonemi ustvarjeni, jih je mogoče poslati v postopek ustvarjanja zvočnega valovanja, ki ustvari zvočni izhod.

### Ustvarjanje zvočnega valovanja

Prvi elektronski sistemi za pretvorbo besedila v govor so uporabljali posamezne zvočne posnetke za vsak fonem, zato so bili glasovi zelo monotoni in robotski. Jezikovna analiza je ustvarila foneme, ki so se nato naložili iz zbirke zvokov in združili v zvok.

✅ Malo raziščite: poiščite nekaj zvočnih posnetkov zgodnjih sistemov za sintezo govora. Primerjajte jih s sodobno sintezo govora, kakršna se uporablja v pametnih pomočnikih.

Sodobnejše ustvarjanje zvočnega valovanja uporablja modele strojnega učenja, zgrajene z globokim učenjem (zelo velike nevronske mreže, ki delujejo podobno kot nevroni v možganih) za ustvarjanje bolj naravnih glasov, ki jih ni mogoče ločiti od človeških.

> 💁 Nekatere od teh modelov strojnega učenja je mogoče s prenosnim učenjem ponovno učiti, da zvenijo kot resnični ljudje. Zato uporaba glasu kot varnostnega sistema, za kar si banke vse bolj prizadevajo, ni več dobra zamisel: vsakdo, ki ima nekajminutni posnetek vašega glasu, se lahko izdaja za vas.

Te velike modele strojnega učenja učijo združiti vse tri korake v celovite sisteme za sintezo govora.

## Nastavitev časovnika

Za nastavitev časovnika mora naprava IoT poklicati končno točko REST, ki ste jo ustvarili z brezstrežniško kodo, nato pa dobljeno število sekund uporabiti za nastavitev časovnika.

### Naloga – pokličite brezstrežniško funkcijo, da pridobite časovnik

Upoštevajte ustrezna navodila za klic končne točke REST iz naprave IoT in nastavitev časovnika na zahtevani čas:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Enoploščni računalnik – Raspberry Pi/navidezna naprava IoT](single-board-computer-set-timer.md)

## Pretvorba besedila v govor

Isto govorno storitev, ki ste jo uporabili za pretvorbo govora v besedilo, lahko uporabite za pretvorbo besedila nazaj v govor, ki ga lahko predvajate prek zvočnika naprave IoT. Besedilo, ki ga želite pretvoriti, se pošlje govorni storitvi skupaj z zahtevanimi zvočnimi nastavitvami (na primer frekvenco vzorčenja), storitev pa vrne binarne podatke z zvokom.

Ko pošljete to zahtevo, jo pošljete v jeziku *Markup Language za sintezo govora* (SSML), označevalnem jeziku na osnovi XML za aplikacije za sintezo govora. Določa ne le besedilo, ki ga je treba pretvoriti, temveč tudi njegov jezik in glas, ki naj ga uporabi; za nekatere ali vse besede v besedilu lahko določa celo hitrost, glasnost in višino tona.

Ta SSML na primer določa zahtevo za pretvorbo besedila »Your 3 minute 5 second time has been set« v govor z uporabo britanskega angleškega glasu z imenom `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Večina sistemov za pretvorbo besedila v govor ponuja več glasov za različne jezike in ustrezne naglase, na primer glas britanske angleščine z angleškim naglasom in glas novozelandske angleščine z novozelandskim naglasom.

### Naloga – pretvorite besedilo v govor

Upoštevajte ustrezna navodila za pretvorbo besedila v govor z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Enoploščni računalnik – Raspberry Pi](pi-text-to-speech.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-text-to-speech.md)

---

## 🚀 Izziv

SSML omogoča spreminjanje načina izgovarjave besed, na primer poudarjanje določenih besed, dodajanje premorov ali spreminjanje višine tona. Preizkusite nekaj teh možnosti tako, da iz naprave IoT pošljete različne SSML in primerjate rezultate. Več o SSML, tudi o tem, kako spreminjati način izgovarjave besed, lahko preberete v specifikaciji [Markup Language za sintezo govora (SSML) različice 1.1 konzorcija World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Ponovitev in samostojno učenje

* Več o sintezi govora preberite na [strani o sintezi govora na Wikipediji](https://wikipedia.org/wiki/Speech_synthesis)
* Več o tem, kako kriminalci uporabljajo sintezo govora za krajo, preberite v [članku BBC News o lažnih glasovih, ki kibernetskim kriminalcem »pomagajo krasti denar«](https://www.bbc.com/news/technology-48908736)
* Več o tveganjih, ki jih sintetizirane različice njihovih glasov predstavljajo za glasovne igralce, izveste v [članku Vice o tem, kako ta tožba proti TikToku razkriva, da umetna inteligenca škoduje glasovnim igralcem](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Naloga

[Prekličite časovnik](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->