# Siivoa projektisi

Kun olet saanut kunkin projektin valmiiksi, pilviresurssit kannattaa poistaa.

Kunkin projektin oppitunneilla olet saattanut luoda seuraavia resursseja:

* Resurssiryhmän
* IoT Hubin
* IoT-laitteiden rekisteröintejä
* Tallennustilin
* Functions-sovelluksen
* Azure Maps -tilin
* Custom Vision -projektin
* Azure Container Registryn
* Cognitive Services -resurssin

Useimmat näistä resursseista eivät maksa mitään – joko ne ovat täysin maksuttomia tai käytät maksutonta tasoa. Maksullista tasoa edellyttävissä palveluissa olet käyttänyt palvelua maksuttomaan kiintiöön sisältyvällä tasolla tai kustannukset ovat vain muutamia senttejä.

Vaikka kustannukset ovat suhteellisen pienet, resurssit kannattaa poistaa, kun et enää tarvitse niitä. Voit esimerkiksi käyttää maksutonta tasoa vain yhdessä IoT Hubissa, joten jos haluat luoda toisen, sinun on käytettävä maksullista tasoa.

Kaikki palvelusi luotiin resurssiryhmien sisälle, mikä helpottaa niiden hallintaa. Voit poistaa resurssiryhmän, jolloin kaikki siihen kuuluvat palvelut poistetaan samalla.

Voit poistaa resurssiryhmän suorittamalla seuraavan komennon päätteessä tai komentokehotteessa:

```sh
az group delete --name <resource-group-name>
```

Korvaa `<resource-group-name>` sen resurssiryhmän nimellä, jonka haluat poistaa.

Näkyviin tulee vahvistuskehotus:

```output
Are you sure you want to perform this operation? (y/n): 
```

Kirjoita `y` vahvistaaksesi resurssiryhmän poistamisen.

Kaikkien palveluiden poistaminen kestää hetken.

> 💁 Voit lukea lisää resurssiryhmien poistamisesta [Azure Resource Managerin resurssiryhmien ja resurssien poistamista käsittelevästä dokumentaatiosta Microsoft Docsissa](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->