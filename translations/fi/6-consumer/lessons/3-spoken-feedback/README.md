# Aseta ajastin ja anna puhuttua palautetta

![Tämän oppitunnin yleiskatsaus sketchnote-muodossa](../../../../../translated_images/fi/lesson-23.f38483e1d4df4828.webp)

> Sketchnote-kuvan teki [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

## Ennakkokysely

[Ennakkokysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Johdanto

Älyavustajat eivät ole yksisuuntaisia viestintälaitteita. Puhut niille, ja ne vastaavat:

”Alexa, aseta 3 minuutin ajastin”

”Selvä, ajastin on asetettu 3 minuutiksi”

Kahdessa edellisessä oppitunnissa opit muuttamaan puheen tekstiksi ja poimimaan tekstistä ajastimen asetuspyynnön. Tässä oppitunnissa opit asettamaan ajastimen IoT-laitteessa, vastaamaan käyttäjälle puheella ja vahvistamaan ajastimen asettamisen sekä ilmoittamaan, kun aika on kulunut.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Tekstistä puheeksi -muunnos](#text-to-speech)
* [Ajastimen asettaminen](#set-the-timer)
* [Tekstin muuntaminen puheeksi](#convert-text-to-speech)

## Tekstistä puheeksi -muunnos

Tekstistä puheeksi -muunnos tarkoittaa nimensä mukaisesti tekstin muuttamista ääneksi, jossa teksti kuuluu puhuttuina sanoina. Perusperiaatteena on jakaa tekstin sanat niitä vastaaviin äänteisiin (joita kutsutaan foneemeiksi), ja yhdistää näiden äänteiden ääni, joko valmiiksi tallennetusta äänestä tai tekoälymallien tuottamasta äänestä.

![Tekstistä puheeksi -järjestelmän kolme tavallista vaihetta](../../../../../translated_images/fi/tts-overview.193843cf3f5ee09f.webp)

Tekstistä puheeksi -järjestelmissä on tavallisesti kolme vaihetta:

* Tekstin analysointi
* Kielellinen analyysi
* Aaltomuodon tuottaminen

### Tekstin analysointi

Tekstin analysoinnissa annettu teksti muunnetaan sanoiksi, joita voidaan käyttää puheen tuottamiseen. Esimerkiksi ”Hello world” ei vaadi tekstin analysointia, sillä nämä kaksi sanaa voidaan muuntaa puheeksi sellaisinaan. Jos tekstinä on kuitenkin ”1234”, se on ehkä muunnettava joko sanoiksi ”tuhat kaksisataakolmekymmentäneljä” tai ”yksi, kaksi, kolme, neljä” asiayhteyden mukaan. Ilmauksessa ”Minulla on 1234 omenaa” se olisi ”tuhat kaksisataakolmekymmentäneljä”, mutta ilmauksessa ”Lapsi laski 1234” se olisi ”yksi, kaksi, kolme, neljä”.

Muodostettavat sanat vaihtelevat paitsi kielen myös kyseisen kielen alueellisen muodon mukaan. Esimerkiksi amerikanenglannissa 120 on ”one hundred twenty”, kun taas brittienglannissa se on ”one hundred and twenty”, sillä sadojen jälkeen käytetään sanaa ”and”.

✅ Muita tekstin analysointia vaativia esimerkkejä ovat ”in”, joka on lyhenne sanasta inch (tuuma), sekä ”st”, joka voi olla lyhenne sanoista saint tai street. Keksitkö omasta kielestäsi muita sanoja, jotka ovat monitulkintaisia ilman asiayhteyttä?

Kun sanat on määritetty, ne lähetetään kielelliseen analyysiin.

### Kielellinen analyysi

Kielellisessä analyysissä sanat jaetaan foneemeiksi. Foneemit eivät määräydy pelkästään käytettyjen kirjainten perusteella, vaan myös sanan muiden kirjainten mukaan. Esimerkiksi englannissa sanan ”car” a-äänne on erilainen kuin sanan ”care” a-äänne. Englannin kielessä on 26 aakkoskirjainta mutta 44 eri foneemia; osa foneemeista vastaa useita eri kirjaimia, kuten sama foneemi sanojen ”circle” ja ”serpent” alussa.

✅ Ota selvää: Mitä foneemeja kielessäsi on?

Kun sanat on muunnettu foneemeiksi, niihin tarvitaan lisätietoja intonaatiosta eli sävyn tai keston muuttamisesta asiayhteyden mukaan. Esimerkiksi englannissa sävelkorkeuden nostaminen voi muuttaa lauseen kysymykseksi: viimeisen sanan korkeampi sävelkorkeus ilmaisee kysymystä.

Esimerkiksi lause ”You have an apple” on väite, jonka mukaan sinulla on omena. Jos sävelkorkeus nousee lopussa ja erityisesti sanassa ”apple”, siitä tulee kysymys ”You have an apple?”, jolla kysytään, onko sinulla omena. Kielellisen analyysin on käytettävä lopussa olevaa kysymysmerkkiä päättääkseen, että sävelkorkeutta nostetaan.

Kun foneemit on muodostettu, ne voidaan lähettää aaltomuodon tuottamiseen äänen tuottamista varten.

### Aaltomuodon tuottaminen

Ensimmäiset elektroniset tekstistä puheeksi -järjestelmät käyttivät jokaiselle foneemille yksittäistä äänitallennetta, mikä johti hyvin yksitoikkoisiin ja robottimaisiin ääniin. Kielellinen analyysi tuotti foneemit, jotka haettiin äänitietokannasta ja yhdistettiin ääneksi.

✅ Ota selvää: Etsi varhaisten puhesynteesijärjestelmien äänitallenteita. Vertaa niitä nykyaikaiseen puhesynteesiin, kuten älyavustajissa käytettyyn.

Nykyaikaisempi aaltomuodon tuottaminen hyödyntää syväoppimisella rakennettuja ML-malleja (erittäin suuria neuroverkkoja, jotka toimivat samankaltaisesti kuin aivojen neuronit) ja tuottavat luonnollisemmalta kuulostavia ääniä, joita ei voi erottaa ihmisen äänestä.

> 💁 Joitakin näistä ML-malleista voidaan kouluttaa uudelleen siirto-oppimisen avulla niin, että ne kuulostavat oikeilta ihmisiltä. Siksi äänen käyttäminen turvajärjestelmänä ei ole enää hyvä ajatus, vaikka pankit kokeilevat sitä yhä useammin: kuka tahansa, jolla on muutaman minuutin tallenne äänestäsi, voi jäljitellä sinua.

Näitä suuria ML-malleja koulutetaan yhdistämään kaikki kolme vaihetta päästä päähän toimiviksi puhesyntetisaattoreiksi.

## Ajastimen asettaminen

Ajastimen asettamista varten IoT-laitteesi on kutsuttava palvelimettomalla koodilla luomaasi REST-päätepistettä ja asetettava ajastin vastauksena saadun sekuntimäärän perusteella.

### Tehtävä – kutsu palvelimetonta funktiota ajastimen kestoa varten

Noudata sopivaa ohjetta kutsuaksesi REST-päätepistettä IoT-laitteestasi ja asettaaksesi ajastimen halutuksi ajaksi:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Yksikorttitietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-set-timer.md)

## Tekstin muuntaminen puheeksi

Samaa puhepalvelua, jota käytit puheen muuntamiseen tekstiksi, voidaan käyttää tekstin muuntamiseen takaisin puheeksi, ja ääni voidaan toistaa IoT-laitteesi kaiuttimesta. Muunnettava teksti lähetetään puhepalveluun yhdessä halutun äänen ominaisuuksien kanssa (kuten näytteenottotaajuuden)ja palvelu palauttaa äänen sisältävät binääritiedot.

Kun lähetät tämän pyynnön, käytät *Speech Synthesis Markup Language -kieltä* (SSML), joka on puhesynteesisovelluksissa käytettävä XML-pohjainen merkintäkieli. Siinä määritetään muunnettavan tekstin lisäksi tekstin kieli ja käytettävä ääni. Sen avulla voidaan myös määrittää joidenkin tai kaikkien sanojen nopeus, voimakkuus ja sävelkorkeus.

Esimerkiksi tässä SSML:ssä määritetään pyyntö muuntaa teksti ”Your 3 minute 5 second time has been set” puheeksi käyttämällä brittienglannin ääntä nimeltä `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Useimmissa tekstistä puheeksi -järjestelmissä on useita ääniä eri kielille ja niille sopivia aksentteja, kuten brittienglannin aksentilla puhuva ääni ja uusiseelantilaisella aksentilla puhuva englanninkielinen ääni.

### Tehtävä – tekstin muuntaminen puheeksi

Käy läpi sopiva ohje ja muunna teksti puheeksi IoT-laitteellasi:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Yksikorttitietokone – Raspberry Pi](pi-text-to-speech.md)
* [Yksikorttitietokone – virtuaalilaite](virtual-device-text-to-speech.md)

---

## 🚀 Haaste

SSML:n avulla voidaan vaikuttaa siihen, miten sanat lausutaan: esimerkiksi korostaa tiettyjä sanoja, lisätä taukoja tai muuttaa sävelkorkeutta. Kokeile näitä toimintoja lähettämällä IoT-laitteestasi erilaisia SSML-viestejä ja vertailemalla tuloksia. Voit lukea lisää SSML:stä ja siitä, miten sanojen lausumistapaa voi muuttaa, [Speech Synthesis Markup Language (SSML) World Wide Web Consortiumin versio 1.1 -määrityksestä](https://www.w3.org/TR/speech-synthesis11/).

## Loppukysely

[Loppukysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Kertaus ja itsenäinen opiskelu

* Lue lisää puhesynteesistä [Wikipedian puhesynteesiä käsittelevältä sivulta](https://wikipedia.org/wiki/Speech_synthesis)
* Lue lisää siitä, miten rikolliset käyttävät puhesynteesiä varastaakseen, [BBC Newsin jutusta ”Fake voices help cyber crooks steal cash”](https://www.bbc.com/news/technology-48908736)
* Lue lisää siitä, millaisia riskejä äänten synteettiset versiot aiheuttavat ääninäyttelijöille, [Vice-lehden artikkelista, jossa kerrotaan, miten tämä TikTok-oikeusjuttu tuo esiin tekoälyn aiheuttamat ongelmat ääninäyttelijöille](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Tehtävä

[Ajastimen peruuttaminen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->