# Tue useita kieliä

![Yleiskatsaus oppituntiin sketchnote-kuvana](../../../../../translated_images/fi/lesson-24.4246968ed058510a.webp)

> Sketchnoten tekijä: [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tässä videossa esitellään Azuren puhepalvelut. Niihin kuuluvat aiemmilla oppitunneilla käsitellyt puheen muuntaminen tekstiksi ja tekstin muuntaminen puheeksi sekä puheen kääntäminen, jota käsitellään tällä oppitunnilla:

[![Puheentunnistus muutamalla Python-rivillä, Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Katso video napsauttamalla yllä olevaa kuvaa

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Johdanto

Kolmen viime oppitunnin aikana opit muuntamaan puhetta tekstiksi, käyttämään kielen ymmärtämistä ja muuntamaan tekstiä puheeksi tekoälyn avulla. Tekoäly voi auttaa myös ihmisten viestinnän toisella osa-alueella: kielen kääntämisessä eli tekstin muuntamisessa kielestä toiseen, esimerkiksi englannista ranskaksi.

Tällä oppitunnilla opit käyttämään tekoälyä tekstin kääntämiseen, jotta älykäs ajastimesi voi olla vuorovaikutuksessa käyttäjien kanssa useilla kielillä.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Tekstin kääntäminen](#translate-text)
* [Käännöspalvelut](#translation-services)
* [Kääntäjäresurssin luominen](#create-a-translator-resource)
* [Useiden kielten tukeminen sovelluksissa käännösten avulla](#support-multiple-languages-in-applications-with-translations)
* [Tekstin kääntäminen tekoälypalvelun avulla](#translate-text-using-an-ai-service)

> 🗑 Tämä on projektin viimeinen oppitunti. Kun olet suorittanut oppitunnin ja tehtävän, muista poistaa pilvipalvelusi käytöstä. Tarvitset palveluita tehtävän tekemiseen, joten muista tehdä tehtävä ensin.
>
> Katso tarvittaessa [projektin siivousopas](../../../clean-up.md) ohjeet siihen, miten tämä tehdään.

## Tekstin kääntäminen

Tekstin kääntäminen on ollut tietojenkäsittelytieteen tutkimusongelma yli 70 vuoden ajan. Tekoälyn ja tietokoneiden laskentatehon kehitys on vasta nyt tuonut sen lähes ratkaistuun pisteeseen, jossa käännös on melkein yhtä hyvä kuin ihmisen tekemä.

> 💁 Kääntämisen juuret ulottuvat vielä kauemmas, aina [Al-Kindiin](https://wikipedia.org/wiki/Al-Kindi), 800-luvulla eläneeseen arabialaiseen salakirjoittajaan, joka kehitti kielenkäännöstekniikoita

### Konekääntäminen

Tekstin kääntäminen alkoi teknologiana, jota kutsutaan konekääntämiseksi (MT). Sen avulla voidaan kääntää eri kieliparien välillä. Konekääntäminen toimii korvaamalla yhden kielen sanat toisen kielen sanoilla ja käyttämällä menetelmiä, joilla valitaan oikeat tavat kääntää ilmauksia tai lauseiden osia silloin, kun yksinkertainen sanasana-käännös ei toimi.

> 🎓 Kun kääntäjät tukevat kääntämistä kielestä toiseen, kyseessä ovat *kieliparit*. Eri työkalut tukevat eri kielipareja, eivätkä tuetut kieliparit välttämättä kata kaikkia vaihtoehtoja. Kääntäjä voi esimerkiksi tukea englannin ja espanjan välistä sekä espanjan ja italian välistä kääntämistä, mutta ei englannin ja italian välistä kääntämistä.

Esimerkiksi englanninkielinen ilmaus "Hello world" voidaan kääntää ranskaksi korvaamalla "Hello" sanalla "Bonjour" ja "world" ilmauksella "le monde". Näin saadaan oikea käännös: "Bonjour le monde".

Korvaaminen ei toimi, kun eri kielet ilmaisevat saman asian eri tavoin. Esimerkiksi englanninkielinen lause "My name is Jim" käännetään ranskaksi muotoon "Je m'appelle Jim" – kirjaimellisesti "Kutsun itseäni Jimiksi". "Je" tarkoittaa ranskaksi "minä", "moi" tarkoittaa "minua", mutta se yhdistyy verbiin, koska verbi alkaa vokaalilla, ja muuttuu muotoon "m'". "Appelle" tarkoittaa kutsumista, eikä "Jim"-nimeä käännetä, koska se on nimi eikä käännettävä sana. Myös sanojen järjestys tuottaa ongelmia: "Je m'appelle Jim" muuttuisi yksinkertaisella korvaamisella muotoon "Minä itse kutsun Jimiä", jossa sanojen järjestys eroaa englannista.

> 💁 Joitakin sanoja ei koskaan käännetä – nimeni on Jim riippumatta siitä, millä kielellä minua esitellään. Kun käännetään kieliin, joissa käytetään eri aakkostoja tai eri kirjaimia eri äänteille, sanoja voidaan *translitteroida*, eli valita kirjaimia tai merkkejä, jotka tuottavat vastaavan ääntämyksen kuin alkuperäinen sana.

Myös idiomit ovat kääntämisessä ongelmallisia. Ne ovat ilmauksia, joiden merkitys ymmärretään eri tavalla kuin sanojen suora tulkinta. Esimerkiksi englanninkielinen idiomi "I've got ants in my pants" ei kirjaimellisesti tarkoita, että vaatteissani olisi muurahaisia, vaan että olen levoton. Jos kääntäisit tämän saksaksi, kuulija hämmentyisi, sillä saksankielinen versio tarkoittaa "Minulla on kimalaisia takapuolessani".

> 💁 Eri alueelliset kielimuodot lisäävät omat haasteensa. Idiomissa "ants in your pants" sana "pants" tarkoittaa amerikanenglannissa päällysvaatteita, mutta brittienglannissa alushousuja.

✅ Jos puhut useita kieliä, mieti ilmauksia, joita ei voi kääntää suoraan

Konekäännösjärjestelmät perustuvat suuriin sääntötietokantoihin, joissa kuvataan, miten tietyt ilmaukset ja idiomit käännetään. Lisäksi ne käyttävät tilastollisia menetelmiä sopivan käännöksen valitsemiseen vaihtoehtojen joukosta. Näissä menetelmissä hyödynnetään valtavia tietokantoja ihmisten useille kielille kääntämistä teksteistä, jotta löydettäisiin todennäköisin käännös. Tätä tekniikkaa kutsutaan *tilastolliseksi konekääntämiseksi*. Osa menetelmistä käyttää kielen väliesityksiä: yksi kieli käännetään ensin väliesitykseksi ja siitä edelleen toiselle kielelle. Näin kielten lisääminen edellyttää käännöksiä väliesitykseen ja siitä pois, eikä kaikkien muiden kielten välillä.

### Neuroverkkokääntäminen

Neuroverkkokääntämisessä hyödynnetään tekoälyn tehoa. Tavallisesti kokonaiset lauseet käännetään yhdellä mallilla. Mallit koulutetaan valtavilla ihmisten kääntämillä aineistoilla, kuten verkkosivuilla, kirjoilla ja Yhdistyneiden kansakuntien asiakirjoilla.

Neuroverkkokäännösmallit ovat yleensä konekäännösmalleja pienempiä, koska ne eivät tarvitse valtavia ilmausten ja idiomien tietokantoja. Nykyaikaiset käännöksiä tarjoavat tekoälypalvelut yhdistävät usein useita tekniikoita, kuten tilastollista konekääntämistä ja neuroverkkokääntämistä.

Mikään kielipari ei tarjoa täydellistä yksi yhteen -käännöstä. Eri käännösmallit tuottavat hieman erilaisia tuloksia mallin koulutuksessa käytetystä aineistosta riippuen. Käännökset eivät aina ole symmetrisiä: kun käännät lauseen kielestä toiseen ja sitten takaisin alkuperäiselle kielelle, tuloksena voi olla hieman erilainen lause.

✅ Kokeile erilaisia verkkokääntäjiä, kuten [Bing Translatea](https://www.bing.com/translator), [Google Translatea](https://translate.google.com)tai Applen Kääntäjä-appia. Vertaile muutaman lauseen käännöksiä. Kokeile myös kääntää teksti ensin yhdellä kääntäjällä ja sitten takaisin toisella.

## Käännöspalvelut

Sovelluksissa voidaan käyttää useita tekoälypalveluita puheen ja tekstin kääntämiseen.

### Cognitive Services -puhepalvelu

![Puhepalvelun logo](../../../../../translated_images/fi/azure-speech-logo.a1f08c4befb0159f.webp)

Viime oppitunneilla käyttämässäsi puhepalvelussa on puheentunnistuksen käännösominaisuuksia. Puhetta tunnistaessasi voit pyytää puheen tekstin paitsi samalla kielellä myös muilla kielillä.

> 💁 Tämä ominaisuus on käytettävissä vain Speech SDK:ssa; REST API:ssa ei ole sisäänrakennettuja käännöksiä.

### Cognitive Services Translator -palvelu

![Translator-palvelun logo](../../../../../translated_images/fi/azure-translator-logo.c6ed3a4a433edfd2.webp)

Translator-palvelu on erillinen käännöspalvelu, jolla voidaan kääntää teksti yhdelle tai useammalle kohdekielelle. Kääntämisen lisäksi se tukee monia lisäominaisuuksia, kuten kirosanojen peittämistä. Voit myös määrittää tietylle sanalle tai lauseelle oman käännöksen, merkitä termejä, joita ei haluta kääntää, tai käyttää tiettyä tunnettua käännöstä.

Jos esimerkiksi käännät lauseen "I have a Raspberry Pi" toiselle kielelle, kuten ranskaksi, ja sillä tarkoitetaan yhden piirilevyn tietokonetta, haluat säilyttää nimen "Raspberry Pi" sellaisenaan. Tällöin käännös olisi "J’ai un Raspberry Pi" eikä "J’ai une pi aux framboises".

## Kääntäjäresurssin luominen

Tätä oppituntia varten tarvitset Translator-resurssin. Käytät REST API:a tekstin kääntämiseen.

### Tehtävä – kääntäjäresurssin luominen

1. Luo kääntäjäresurssi suorittamalla seuraava komento päätteessäsi tai komentokehotteessa `smart-timer` resurssiryhmääsi.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Korvaa `<location>` sijainnilla, jota käytit resurssiryhmää luodessasi.

1. Hae kääntäjäpalvelun avain:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopioi toinen avaimista.

## Useiden kielten tukeminen sovelluksissa käännösten avulla

Ihanteellisessa tilanteessa sovelluksesi ymmärtäisi mahdollisimman monia eri kieliä kokonaisuudessaan: puheen kuuntelemisesta kielen ymmärtämiseen ja puheella vastaamiseen. Tämä vaatii paljon työtä, joten käännöspalvelut voivat nopeuttaa sovelluksesi toimittamista.

![Älykkään ajastimen arkkitehtuuri: japanin kielen kääntäminen englanniksi, käsittely englanniksi ja kääntäminen takaisin japaniksi](../../../../../translated_images/fi/translated-smart-timer.08ac20057fdc5c37.webp)

Kuvittele rakentavasi älykästä ajastinta, joka toimii alusta loppuun englanniksi: se ymmärtää puhuttua englantia ja muuntaa sen tekstiksi, käsittelee kielen ymmärtämisen englanniksi, muodostaa vastaukset englanniksi ja vastaa englanninkielisellä puheella. Jos haluaisit lisätä japanin kielen tuen, voisit ensin kääntää puhutun japanin englanninkieliseksi tekstiksi ja pitää sovelluksen ytimen ennallaan. Sen jälkeen voisit kääntää vastaustekstin japaniksi ennen vastauksen ääneen puhumista. Näin japanin kielen tuki olisi helppo lisätä nopeasti, ja myöhemmin voisit laajentaa tuen kattamaan japanin koko sovelluksen alusta loppuun.

> 💁 Konekäännökseen turvautumisen haittapuolena on, että eri kielet ja kulttuurit ilmaisevat saman asian eri tavoin. Käännös ei siis välttämättä vastaa sitä ilmausta, jota odotat.

Konekääntäminen avaa myös mahdollisuuksia sovelluksille ja laitteille, jotka voivat kääntää käyttäjien luomaa sisältöä sitä mukaa, kun sitä tuotetaan. Tieteisfiktiossa esiintyy usein "yleiskääntäjiä" eli laitteita, jotka voivat kääntää vieraita kieliä (yleensä) amerikanenglanniksi. Jos muukalaisolennot jätetään pois, nämä laitteet ovat nykyään enemmän tiedettä kuin fiktiota. Puheen ja käännöspalveluiden yhdistelmiä hyödyntävät reaaliaikaista puheen ja kirjoitetun tekstin kääntämistä tarjoavat sovellukset ja laitteet ovat jo olemassa.

Yksi esimerkki on [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) -mobiilisovellus, jota esitellään tässä videossa:

[![Microsoft Translatorin reaaliaikainen käännös käytössä](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Katso video napsauttamalla yllä olevaa kuvaa

Kuvittele, että sinulla olisi tällainen laite käytössäsi etenkin matkustaessasi tai asioidessasi ihmisten kanssa, joiden kieltä et osaa. Automaattiset käännöslaitteet lentokentillä tai sairaaloissa parantaisivat huomattavasti palveluiden saavutettavuutta.

✅ Selvitä asiaa: Onko kaupallisesti saatavilla käännöksiä tekeviä IoT-laitteita? Entä löytyykö käännösominaisuuksia älylaitteista?

> 👽 Vaikka meillä ei ole oikeita yleiskääntäjiä, joiden avulla voisimme puhua muukalaisille, [Microsoft Translator tukee kyllä klingonia](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Tekstin kääntäminen tekoälypalvelun avulla

Voit lisätä tämän käännösominaisuuden älykkääseen ajastimeesi tekoälypalvelun avulla.

### Tehtävä – tekstin kääntäminen tekoälypalvelun avulla

Tee soveltuva opas ja muunna sen avulla IoT-laitteesi teksti käännettäväksi:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Yhden piirilevyn tietokone – Raspberry Pi](pi-translate-speech.md)
* [Yhden piirilevyn tietokone – virtuaalilaite](virtual-device-translate-speech.md)

---

## 🚀 Haaste

Miten konekääntämisestä voi olla hyötyä muissa IoT-sovelluksissa älylaitteiden lisäksi? Mieti erilaisia tapoja, joilla kääntämisestä voi olla apua paitsi puhuttujen sanojen myös tekstin kanssa.

## Lopputietovisa

[Lopputietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Kertaus ja itsenäinen opiskelu

* Lue lisää konekääntämisestä [Wikipedian konekääntämistä käsittelevältä sivulta](https://wikipedia.org/wiki/Machine_translation)
* Lue lisää neuroverkkokääntämisestä [Wikipedian neuroverkkokääntämistä käsittelevältä sivulta](https://wikipedia.org/wiki/Neural_machine_translation)
* Tutustu Microsoftin puhepalveluiden tuettujen kielten luetteloon [Microsoft Docsin puhepalvelun kieli- ja äänitukidokumentaatiossa](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Tehtävä

[Rakenna yleiskääntäjä](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->