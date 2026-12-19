# Kuljetus maatilalta tehtaalle – IoT:n avulla seurataan elintarviketoimituksia

Monet maanviljelijät kasvattavat ruokaa myytäväksi – jotkut ovat kaupallisia viljelijöitä, jotka myyvät kaiken kasvattamansa, kun taas toiset ovat omavaraisviljelijöitä, jotka myyvät ylimääräisen satonsa hankkiakseen välttämättömyystarvikkeita. Jotenkin ruoan on päästävä maatilalta kuluttajalle, ja tämä edellyttää yleensä suurten tavaraerien kuljettamista maatiloilta jakelukeskuksiin tai jalostuslaitoksiin ja sieltä kauppoihin. Esimerkiksi tomaatinviljelijä poimii tomaatit, pakkaa ne laatikoihin, lastaa laatikot kuorma-autoon ja toimittaa ne sitten jalostuslaitokseen. Tomaatit lajitellaan siellä, minkä jälkeen ne toimitetaan kuluttajille jalostettuina elintarvikkeina tai vähittäismyynnin kautta, tai niitä käytetään ravintoloissa.

IoT voi auttaa tässä toimitusketjussa seuraamalla elintarvikkeita kuljetuksen aikana – varmistamalla, että kuljettajat kulkevat oikeisiin paikkoihin, seuraamalla ajoneuvojen sijainteja ja ilmoittamalla ajoneuvojen saapumisesta, jotta elintarvikkeet voidaan purkaa ja valmistella jalostusta varten mahdollisimman pian.

> 🎓 *toimitusketju* on toimintojen sarja, jonka avulla jokin valmistetaan ja toimitetaan. Esimerkiksi tomaatinviljelyssä siihen kuuluvat siemenet, maaperä, lannoitteet ja veden saanti, tomaattien kasvattaminen, tomaattien toimittaminen keskusjakelukeskukseen, niiden kuljettaminen supermarketin paikalliseen jakelukeskukseen, kuljettaminen yksittäiseen supermarketiin, esillepano, myynti kuluttajalle ja kotiin vieminen syötäväksi. Jokainen vaihe on kuin ketjun lenkki.

> 🎓 Toimitusketjun kuljetusosaa kutsutaan *logistiikaksi*.

Näissä neljässä oppitunnissa opit, miten esineiden internetiä voidaan hyödyntää toimitusketjun parantamiseen seuraamalla elintarvikkeita, kun niitä lastataan (virtuaaliseen) kuorma-autoon, jota seurataan sen liikkuessa määränpäähänsä. Opit GPS-seurannasta, GPS-tietojen tallentamisesta ja visualisoinnista sekä siitä, miten saat ilmoituksen kuorma-auton saapuessa määränpäähänsä.

> 💁 Näissä oppitunneissa käytetään joitakin pilvipalveluresursseja. Jos et suorita kaikkia tämän projektin oppitunteja, muista [siivota projektisi](../clean-up.md).

## Aiheet

1. [Sijainnin seuranta](lessons/1-location-tracking/README.md)
1. [Sijaintitietojen tallentaminen](lessons/2-store-location-data/README.md)
1. [Sijaintitietojen visualisointi](lessons/3-visualize-location-data/README.md)
1. [Geoaidat](lessons/4-geofences/README.md)

## Tekijät

Kaikki oppitunnit on kirjoittanut ♥️ [Jen Looper](https://github.com/jlooper) ja [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->