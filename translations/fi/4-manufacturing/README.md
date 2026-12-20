# Valmistus ja käsittely – IoT:n avulla elintarvikkeiden käsittelyä voidaan parantaa

Kun elintarvikkeet saapuvat keskitettyyn jakelukeskukseen tai käsittelylaitokseen, niitä ei aina vain lähetetä suoraan supermarketteihin. Usein elintarvikkeet käyvät läpi useita käsittelyvaiheita, kuten laadun mukaan lajittelun. Ennen tämä työ tehtiin käsin: pellolla poimijat poimivat vain kypsiä hedelmiä, ja tehtaalla hedelmät kulkivat liukuhihnaa pitkin, jolta työntekijät poistivat käsin kaikki kolhiintuneet tai mädät hedelmät. Olen itse poiminut ja lajitellut mansikoita kesätöissä kouluaikoina, joten voin vakuuttaa, ettei se ole mukavaa työtä.

Joissakin varhaisimmista laitteista, kuten [Weco](https://wecotek.com) -lajittelijoissa, käytetään optisia antureita tuotteiden laadun tunnistamiseen ja esimerkiksi vihreiden tomaattien hylkäämiseen. Niitä voidaan käyttää itse maatilan sadonkorjuukoneissa tai käsittelylaitoksissa.

Tekoälyn (AI) ja koneoppimisen (ML)kehittyessä näistä koneista voi tulla kehittyneempiä: niissä voidaan käyttää koneoppimismalleja, jotka on koulutettu erottamaan hedelmät vieraista esineistä, kuten kivistä, liasta tai hyönteisistä. Mallit voidaan myös kouluttaa tunnistamaan hedelmien laatu – ei pelkästään kolhiintuneita hedelmiä vaan myös havaitsemaan varhaisessa vaiheessa taudit ja muut viljelykasvien ongelmat.

> 🎓 Termillä *ML-malli* tarkoitetaan koneoppimisohjelmiston tietojoukolla kouluttamisen tulosta. Voit esimerkiksi kouluttaa ML-mallin erottamaan kypsät tomaatit raaoista ja käyttää mallia sitten uusien kuvien kanssa tarkistaaksesi, ovatko tomaatit kypsiä.

Näissä neljässä oppitunnissa opit kouluttamaan kuvapohjaisia tekoälymalleja tunnistamaan hedelmien laatua, käyttämään niitä IoT-laitteesta ja suorittamaan niitä reunalla eli IoT-laitteessa pilven sijaan.

> 💁 Näissä oppitunneissa käytetään joitakin pilvipalveluita. Jos et käy läpi kaikkia tämän projektin oppitunteja, muista [siivota projektisi](../clean-up.md).

## Aiheet

1. [Kouluta hedelmien laadun tunnistin](./lessons/1-train-fruit-detector/README.md)
1. [Tarkista hedelmien laatu IoT-laitteesta](./lessons/2-check-fruit-from-device/README.md)
1. [Suorita hedelmätunnistinta reunalla](./lessons/3-run-fruit-detector-edge/README.md)
1. [Käynnistä hedelmien laadun tunnistus anturista](./lessons/4-trigger-fruit-detector/README.md)

## Kiitokset

Kaikki oppitunnit on kirjoitettu ♥️:llä, ja kirjoittajat ovat [Jen Fox](https://github.com/jenfoxbot) ja [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->