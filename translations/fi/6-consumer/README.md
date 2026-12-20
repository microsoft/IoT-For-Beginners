# Kuluttajien IoT – rakenna älykäs ääniavustaja

Ruoka on kasvatettu, kuljetettu jalostuslaitokseen, lajiteltu laadun mukaan ja myyty kaupassa – nyt on aika laittaa ruokaa! Yksi keittiön keskeisistä välineistä on ajastin. Aluksi käytössä olivat tiimalasit – ruoka oli valmista, kun kaikki hiekka oli valunut alaosaan. Sitten tulivat kellokoneistot ja sen jälkeen sähköajastimet.

Uusimmat versiot ovat nykyään osa älylaitteitamme. Kodeissa ympäri maailmaa kuulee kokkien huutavan: ”Hei Siri – aseta 10 minuutin ajastin” tai ”Alexa – peru leipäajastimeni”. Enää ei tarvitse kävellä keittiöön tarkistamaan ajastinta, vaan sen voi tehdä puhelimella tai huikkaamalla huoneen toiselta puolelta.

Näillä neljällä oppitunnilla opit rakentamaan älykkään ajastimen, joka tunnistaa puheesi tekoälyn avulla, ymmärtää mitä pyydät ja vastaa kertomalla ajastimesi tiedot. Opit myös lisäämään tuen useille kielille.

> ⚠️ Puheen ja mikrofonin tietojen käsittely kuluttaa paljon muistia, joten mikrokontrollerien rajat tulevat helposti vastaan. Tämä projekti kiertää nämä ongelmat, mutta huomaa, että Wio Terminal -laboratoriotehtävät ovat monimutkaisia ja niiden tekemiseen voi kulua enemmän aikaa kuin opetussuunnitelman muihin tehtäviin.

> 💁 Näillä oppitunneilla käytetään joitakin pilvipalveluita. Jos et suorita kaikkia tämän projektin oppitunteja, muista [siivota projektisi](../clean-up.md).

## Aiheet

1. [Tunnista puhetta IoT-laitteella](./lessons/1-speech-recognition/README.md)
1. [Ymmärrä kieltä](./lessons/2-language-understanding/README.md)
1. [Aseta ajastin ja anna puhuttua palautetta](./lessons/3-spoken-feedback/README.md)
1. [Tue useita kieliä](./lessons/4-multiple-language-support/README.md)

## Tekijät

Kaikki oppitunnit on kirjoittanut ♥️:llä [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->