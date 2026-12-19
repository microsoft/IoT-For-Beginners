# Puheentunnistus IoT-laitteella

![Tämän oppitunnin kuvallinen yhteenveto](../../../../../translated_images/fi/lesson-21.e34de51354d6606f.webp)

> Kuvitus: [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

Tällä videolla esitellään Azure Speech -palvelu, jota käsitellään tällä oppitunnilla:

[![Näin pääset alkuun Cognitive Services Speech -resurssisi käytössä Microsoft Azuren YouTube-kanavalla](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Katso video napsauttamalla yllä olevaa kuvaa

## Ennakkokysely

[Ennakkokysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Johdanto

'Alexa, aseta ajastin 12 minuutiksi'

'Alexa, ajastimen tila'

'Alexa, aseta 8 minuutin ajastin, jonka nimi on parsakaalin höyrytys'

Älylaitteet yleistyvät jatkuvasti. Niitä ei ole vain älykaiuttimina, kuten HomePodit, Echot ja Google Home -laitteet, vaan myös puhelimissa, kelloissa ja jopa valaisimissa ja termostaateissa.

> 💁 Kodissani on ainakin 19 laitetta, joissa on ääniavustaja, ja nämä ovat vain ne, joista tiedän!

Ääniohjaus parantaa esteettömyyttä, sillä sen avulla liikuntarajoitteiset voivat käyttää laitteita. Rajoite voi olla pysyvä, kuten ilman käsiä syntyminen, tai tilapäinen, kuten käsien murtuminen tai se, että kädet ovat täynnä ostoksia tai pieniä lapsia. Mahdollisuus ohjata kotia äänellä käsien sijaan avaa aivan uudenlaisia käyttömahdollisuuksia. ”Hei Siri, sulje autotallin ovi” -huudahdus vauvaa vaihtaessa ja vilkasta taaperoa paimentaessa voi olla pieni mutta tehokas helpotus arjessa.

Yksi ääniavustajien suosituimmista käyttötavoista on ajastimien asettaminen, erityisesti keittiössä. Useiden ajastimien asettaminen pelkällä äänellä on suureksi avuksi keittiössä – taikinan vaivaamista tai keiton sekoittamista ei tarvitse keskeyttää eikä nyyttien täytettä tarvitse pestä käsistä fyysisen ajastimen käyttämistä varten.

Tällä oppitunnilla opit lisäämään puheentunnistuksen IoT-laitteisiin. Opit mikrofoneista antureina, mikrofonin tallentaman äänen sieppaamisesta IoT-laitteella ja tekoälyn käyttämisestä kuullun muuntamiseen tekstiksi. Projektin loppuosassa rakennat älykkään keittiöajastimen, johon voi asettaa ajastimia äänellä useilla kielillä.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Mikrofonit](#microphones)
* [Äänen tallentaminen IoT-laitteella](#capture-audio-from-your-iot-device)
* [Puhe tekstiksi](#speech-to-text)
* [Puheen muuntaminen tekstiksi](#convert-speech-to-text)

## Mikrofonit

Mikrofonit ovat analogisia antureita, jotka muuntavat ääniaallot sähköisiksi signaaleiksi. Ilman värähtely saa mikrofonin osat liikkumaan hieman, mikä aiheuttaa pieniä muutoksia sähköisissä signaaleissa. Näitä muutoksia vahvistetaan sähköisen lähtösignaalin tuottamiseksi.

### Mikrofonityypit

Mikrofoneja on monenlaisia:

* Dynaaminen – Dynaamisissa mikrofoneissa liikkuvaan kalvoon on kiinnitetty magneetti, joka liikkuu lankakelan sisällä ja synnyttää sähkövirran. Tämä on päinvastainen toimintaperiaate kuin useimmissa kaiuttimissa: niissä sähkövirta liikuttaa magneettia lankakelan sisällä, jolloin kalvo liikkuu ja tuottaa ääntä. Siksi kaiuttimia voidaan käyttää dynaamisina mikrofoneina ja dynaamisia mikrofoneja kaiuttimina. Esimerkiksi sisäpuhelimissa, joissa käyttäjä joko kuuntelee tai puhuu mutta ei tee molempia samanaikaisesti, sama laite voi toimia sekä kaiuttimena että mikrofonina.

    Dynaamiset mikrofonit eivät tarvitse toimiakseen virtaa, sillä sähköinen signaali syntyy kokonaan mikrofonissa.

    ![Patti Smith laulaa Shure SM58 -mikrofoniin (dynaaminen kardioidityyppinen) mikrofoni](../../../../../translated_images/fi/dynamic-mic.8babac890a2d80df.webp)

* Nauhamikrofoni – Nauhamikrofonit muistuttavat dynaamisia mikrofoneja, mutta niissä kalvon sijaan on metallinauha. Nauha liikkuu magneettikentässä ja synnyttää sähkövirran. Dynaamisten mikrofonien tavoin nauhamikrofonit eivät tarvitse toimiakseen virtaa.

    ![Yhdysvaltalainen näyttelijä Edmund Lowe seisoo radiomikrofonin ääressä (merkitty (NBC) Blue Network), käsikirjoitus kädessään, 1942](../../../../../translated_images/fi/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensaattorimikrofoni – Kondensaattorimikrofoneissa on ohut metallikalvo ja kiinteä metallinen taustalevy. Molempiin johdetaan sähköä, ja kalvon värähdellessä levyjen välinen sähkövaraus muuttuu, mikä synnyttää signaalin. Kondensaattorimikrofonit tarvitsevat toimiakseen virtaa – tätä kutsutaan nimellä *haamuvirta*.

    ![AKG Acousticsin C451B-pienikalvoinen kondensaattorimikrofoni](../../../../../translated_images/fi/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrosähkömekaaniset mikrofonit eli MEMS-mikrofonit ovat sirulle rakennettuja mikrofoneja. Niissä on paineherkkä kalvo, joka on syövytetty piisirulle ja toimii kondensaattorimikrofonin tavoin. Nämä mikrofonit voivat olla hyvin pieniä, ja ne voidaan integroida piireihin.

    ![MEMS-mikrofoni piirilevyllä](../../../../../translated_images/fi/mems-microphone.80574019e1f5e4d9.webp)

    Yllä olevassa kuvassa siru, jossa lukee **LEFT** on MEMS-mikrofoni, jonka pieni kalvo on alle millimetrin levyinen.

✅ Ota selvää: Millaisia mikrofoneja ympärilläsi on – tietokoneessasi, puhelimessasi, kuulokemikrofonissasi tai muissa laitteissasi? Minkä tyyppisiä ne ovat?

### Digitaalinen ääni

Ääni on analoginen signaali, joka sisältää hyvin tarkkaa tietoa. Signaalin muuntaminen digitaaliseksi edellyttää äänen näytteistämistä tuhansia kertoja sekunnissa.

> 🎓 Näytteistämisessä äänisignaali muunnetaan digitaaliseksi arvoksi, joka kuvaa signaalia kyseisellä hetkellä.

![Viivakaavio, jossa näkyy signaali ja erillisiä pisteitä tasaisin välein](../../../../../translated_images/fi/sampling.6f4fadb3f2d9dfe7.webp)

Digitaalinen ääni näytteistetään pulssikoodimodulaatiolla eli PCM:llä. PCM:ssä luetaan signaalin jännite ja valitaan sitä lähinnä oleva erillinen arvo määritellyn koon perusteella.

> 💁 PCM:ää voi ajatella pulssinleveysmodulaation eli PWM:n anturiversiona (PWM:ää käsiteltiin aiemmin [Aloitusprojektin oppitunnilla 3](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM muuntaa analogisen signaalin digitaaliseksi, kun taas PWM muuntaa digitaalisen signaalin analogiseksi.

Useimmat musiikin suoratoistopalvelut tarjoavat esimerkiksi 16- tai 24-bittistä ääntä. Tämä tarkoittaa, että ne muuntavat jännitteen arvoksi, joka mahtuu 16- tai 24-bittiseen kokonaislukuun. 16-bittisen äänen arvot ovat välillä -32 768–32 767 ja 24-bittisen välillä −8 388 608–8 388 607. Mitä enemmän bittejä, sitä tarkemmin näyte vastaa sitä, mitä todella kuulemme.

> 💁 Olet ehkä kuullut 8-bittisestä äänestä, jota kutsutaan usein LoFiksi. Se on ääntä, joka on näytteistetty vain 8 bitillä eli arvoilla −128–127. Ensimmäisten tietokoneiden ääni rajoittui laitteistorajoitusten vuoksi 8 bittiin, joten sitä kuulee usein retropelien yhteydessä.

Näytteitä otetaan tuhansia kertoja sekunnissa tarkasti määritellyillä näytteenottotaajuuksilla, jotka ilmoitetaan kilohertseinä (tuhansia mittauksia sekunnissa). Musiikin suoratoistopalvelut käyttävät useimmissa äänissä 48 KHz:n taajuutta, mutta joissakin häviöttömissä äänissä käytetään jopa 96 KHz:n tai 192 KHz:n taajuutta. Mitä suurempi näytteenottotaajuus, sitä tarkemmin ääni vastaa alkuperäistä – tiettyyn rajaan asti. Siitä kiistellään, pystyvätkö ihmiset havaitsemaan eron yli 48 KHz:n taajuuksilla.

✅ Ota selvää: Jos käytät musiikin suoratoistopalvelua, mitä näytteenottotaajuutta ja näytekokoa se käyttää? Jos käytät CD-levyjä, mikä on CD-äänen näytteenottotaajuus ja näytekoko?

Äänidatalle on useita eri tiedostomuotoja. Olet luultavasti kuullut mp3-tiedostoista – äänidatasta, joka pakataan pienemmäksi laadun kärsimättä. Pakkaamaton ääni tallennetaan usein WAV-tiedostona – se sisältää 44 tavun otsaketiedot, joita seuraa raakamuotoinen äänidata. Otsake sisältää tietoja, kuten näytteenottotaajuuden (esimerkiksi 16000 taajuudella 16 KHz) ja näyteko'on (16 16-bittiselle), sekä kanavien määrän. Otsakkeen jälkeen WAV-tiedosto sisältää raakamuotoisen äänidatan.

> 🎓 Kanavilla tarkoitetaan sitä, kuinka monta erillistä äänivirtaa ääneen sisältyy. Esimerkiksi stereossa, jossa on vasen ja oikea kanava, on 2 kanavaa. Kotiteatterin 7.1-surround-äänessä kanavia on 8.

### Äänidatan koko

Äänidata vie melko paljon tilaa. Esimerkiksi pakkaamattoman 16-bittisen äänen tallentaminen 16 KHz:n taajuudella (puheentunnistusmallille riittävän hyvällä taajuudella)vie 32 KB sekunnissa:

* 16 bittiä tarkoittaa 2 tavua näytettä kohden (1 tavu on 8 bittiä).
* 16 KHz tarkoittaa 16 000 näytettä sekunnissa.
* 16 000 × 2 tavua = 32 000 tavua sekunnissa.

Tämä vaikuttaa vähäiseltä datamäärältä, mutta rajallisen muistin mikro-ohjaimessa se voi olla paljon. Esimerkiksi Wio Terminalissa on 192 KB muistia, johon on mahduttava myös ohjelmakoodi ja muuttujat. Vaikka ohjelmakoodisi olisi hyvin pieni, et voisi tallentaa ääntä yli 5 sekunnin ajalta.

Mikro-ohjaimet voivat käyttää lisätallennustilaa, kuten SD-kortteja tai flash-muistia. Kun rakennat ääntä tallentavaa IoT-laitetta, sinun on varmistettava, että lisätallennustilaa on käytettävissä ja että koodisi kirjoittaa mikrofonista tallennetun äänen suoraan sinne. Kun lähetät ääntä pilveen, suoratoista se tallennustilasta verkkopyyntöön. Näin muisti ei lopu kesken, kun yrität pitää koko äänidatalohkon muistissa samanaikaisesti.

## Äänen tallentaminen IoT-laitteella

IoT-laitteeseen voi liittää mikrofonin, jolla ääni tallennetaan tekstiksi muuntamista varten. Siihen voi liittää myös kaiuttimet äänen toistamista varten. Myöhemmillä oppitunneilla niitä käytetään äänipalautteen antamiseen, mutta kaiuttimet kannattaa ottaa käyttöön jo nyt mikrofonin testaamista varten.

### Tehtävä – mikrofonin ja kaiuttimien määrittäminen

Määritä IoT-laitteesi mikrofoni ja kaiuttimet sopivan oppaan ohjeiden mukaisesti:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Yksilevytietokone – Raspberry Pi](pi-microphone.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-microphone.md)

### Tehtävä – äänen tallentaminen

Tallenna ääntä IoT-laitteellasi sopivan oppaan ohjeiden mukaisesti:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Yksilevytietokone – Raspberry Pi](pi-audio.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-audio.md)

## Puhe tekstiksi

Puheen muuntamisessa tekstiksi eli puheentunnistuksessa käytetään tekoälyä äänisignaalissa kuuluvien sanojen muuntamiseen tekstiksi.

### Puheentunnistusmallit

Puheen muuntamiseksi tekstiksi äänisignaalin näytteet ryhmitellään ja syötetään toistuvaan neuroverkkoon perustuvaan koneoppimismalliin (RNN). Tällainen koneoppimismalli voi hyödyntää aiempaa dataa tehdessään päätelmiä saapuvasta datasta. RNN voi esimerkiksi tunnistaa yhden ääninäytelohkon sisältävän äänteen ”Hel” ja seuraavan lohkon äänteen ”lo”. Se voi yhdistää ne aiempaan äänteeseen, todeta ”Hello”-sanan kelvolliseksi ja valita sen tulokseksi.

Koneoppimismallit hyväksyvät joka kerta vain samankokoista dataa. Aiemmalla oppitunnilla rakentamasi kuvantunnistin muuttaa kuvat vakiokokoisiksi ja käsittelee ne. Sama pätee puhemalleihin: niiden on käsiteltävä kiinteän kokoisia äänipaloja. Puhemallien on voitava yhdistää useiden ennusteiden tulokset, jotta ne pystyvät erottamaan esimerkiksi sanat ”Hi” ja ”Highway” tai ”flock” ja ”floccinaucinihilipilification”.

Puhemallit ovat myös tarpeeksi kehittyneitä ymmärtämään asiayhteyttä ja korjaamaan tunnistamiaan sanoja, kun lisää ääniä käsitellään. Jos esimerkiksi sanot ”I went to the shops to get two bananas and an apple too”, käytät kolmea samalta kuulostavaa mutta eri tavoin kirjoitettavaa sanaa: ”to”, ”two” ja ”too”. Puhemallit pystyvät ymmärtämään asiayhteyden ja valitsemaan sanalle oikean kirjoitusasun.

> 💁 Joitakin puhepalveluja voi mukauttaa toimimaan paremmin meluisissa ympäristöissä, kuten tehtaissa, tai tunnistamaan alakohtaisia sanoja, kuten kemikaalien nimiä. Mukautukset koulutetaan esimerkkiaudioilla ja niiden transkriptioilla, ja niissä käytetään siirto-oppimista aivan kuten aiemmalla oppitunnilla koulutit kuvantunnistimen vain muutamilla kuvilla.

### Tietosuoja

Kun puhe tekstiksi -toimintoa käytetään kuluttajille tarkoitetussa IoT-laitteessa, tietosuoja on erittäin tärkeää. Nämä laitteet kuuntelevat ääntä jatkuvasti, joten et kuluttajana halua kaiken sanomasi päätyvän pilveen muunnettavaksi tekstiksi. Tämä kuluttaa paljon internetkaistanleveyttä ja aiheuttaa myös merkittäviä tietosuojariskejä, etenkin kun jotkin älylaitteiden valmistajat valitsevat satunnaisesti ääninäytteitä, jotta [ihmiset voivat verrata niitä luotuun tekstiin ja auttaa parantamaan mallia](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Haluat, että älylaitteesi lähettää ääntä pilveen käsiteltäväksi vain silloin, kun käytät sitä, ei silloin, kun se kuulee kotonasi ääniä, joihin voi sisältyä yksityisiä kokouksia tai intiimejä hetkiä. Useimmat älylaitteet toimivat niin, että niissä on *herätyssana*, avainsana tai -lause, kuten ”Alexa”, ”Hei Siri” tai ”OK Google”, joka saa laitteen aktivoitumaan ja kuuntelemaan puhettasi siihen asti, kunnes se havaitsee puheessasi tauon ja päättelee sinun lopettaneen puhumisen laitteelle.

> Herätesanan tunnistuksesta käytetään myös nimitystä *avainsanojen tunnistus* tai *avainsanojen tunnistaminen*.

Nämä herätesanat tunnistetaan laitteessa, ei pilvessä. Näissä älylaitteissa on pieniä tekoälymalleja, jotka toimivat laitteessa ja kuuntelevat herätesanaa. Kun sana tunnistetaan, ääntä aletaan suoratoistaa pilveen tunnistamista varten. Nämä mallit ovat hyvin erikoistuneita, ja ne kuuntelevat vain herätesanaa.

> 💁 Jotkin teknologiayritykset parantavat laitteidensa yksityisyyden suojaa käsittelemällä osan puheesta tekstiksi muuntamisesta laitteessa. Apple on ilmoittanut, että vuoden 2021 iOS- ja macOS-päivitysten myötä puhe voidaan muuntaa tekstiksi laitteessa ja monet pyynnöt voidaan käsitellä ilman pilvipalvelua. Tämä on mahdollista laitteiden tehokkaiden suorittimien ansiosta: ne pystyvät suorittamaan koneoppimismalleja.

✅ Mitä yksityisyyteen ja etiikkaan liittyviä vaikutuksia mielestäsi on sillä, että pilveen lähetettyä ääntä tallennetaan? Pitäisikö ääntä tallentaa, ja jos pitäisi, miten? Onko tallenteiden käyttäminen lainvalvontaan mielestäsi hyvä kompromissi yksityisyyden menettämisestä?

Herätesanan tunnistuksessa käytetään yleensä TinyML-nimistä tekniikkaa, jossa koneoppimismalleja muunnetaan niin, että niitä voidaan suorittaa mikrokontrollereilla. Nämä mallit ovat pienikokoisia ja kuluttavat hyvin vähän virtaa.

Jotta vältyttäisiin herätesanamallin kouluttamisen ja käytön monimutkaisuudelta, tässä oppitunnissa rakennettavassa älyajastimessa puheentunnistus käynnistetään painikkeella.

> 💁 Jos haluat kokeilla Wio Terminal- tai Raspberry Pi -laitteessa suoritettavan herätesanan tunnistusmallin luomista, tutustu tähän [Edge Impulsen ääneen reagoimisen opetusohjelmaan](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Jos haluat tehdä tämän tietokoneellasi, voit kokeilla [Microsoftin dokumentaation Custom Keyword -pika-aloitusohjetta](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Puheen muuntaminen tekstiksi

![Puhepalveluiden logo](../../../../../translated_images/fi/azure-speech-logo.a1f08c4befb0159f.webp)

Aiemmassa projektissa käsitellyn kuvien luokittelun tapaan saatavilla on valmiita tekoälypalveluita, jotka voivat käsitellä äänitiedostona olevaa puhetta ja muuntaa sen tekstiksi. Yksi tällainen palvelu on Speech Service, joka kuuluu Cognitive Services -palveluihin. Nämä valmiit tekoälypalvelut voit ottaa käyttöön sovelluksissasi.

### Tehtävä – puheen tekoälyresurssin määrittäminen

1. Luo tätä projektia varten resurssiryhmä nimeltä `smart-timer`

1. Luo maksuton puheresurssi seuraavalla komennolla:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Korvaa `<location>` sijainnilla, jota käytit resurssiryhmää luodessasi.

1. Tarvitset API-avaimen, jotta voit käyttää puheresurssia koodistasi. Hae avain suorittamalla seuraava komento:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopioi toinen avaimista.

### Tehtävä – puheen muuntaminen tekstiksi

Seuraa sopivaa opasta, jotta voit muuntaa puheen tekstiksi IoT-laitteessasi:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Yksilevytietokone – Raspberry Pi](pi-speech-to-text.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-speech-to-text.md)

---

## 🚀 Haaste

Puheentunnistusta on käytetty jo pitkään, ja se kehittyy jatkuvasti. Tutki sen nykyisiä ominaisuuksia ja vertaa, miten ne ovat kehittyneet ajan myötä. Selvitä myös, miten tarkkoja koneelliset litteroinnit ovat ihmisten tekemiin verrattuna.

Mitä puheentunnistuksen tulevaisuus mielestäsi tuo tullessaan?

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Kertaus ja itsenäinen opiskelu

* Lue erilaisista mikrofonityypeistä ja niiden toimintaperiaatteista tässä artikkelissa: [Musicin's HQ:n artikkelissa, jossa vertaillaan dynaamisia ja kondensaattorimikrofoneja](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Lue lisää Cognitive Services -palvelun puhepalvelusta: [Microsoft Docsin puhepalvelun dokumentaatio](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Lue lisää avainsanojen tunnistuksesta: [Microsoft Docsin avainsanojen tunnistuksen dokumentaatio](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Tehtävä

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->