# X.509-varmenteen käyttö laitekoodissa – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa yhdistät virtuaalisen IoT-laitteesi tai Raspberry Pi -laitteesi IoT Hubiin X.509-varmenteen avulla.

## Laitteen yhdistäminen IoT Hubiin

Seuraavaksi laite yhdistetään IoT Hubiin X.509-varmenteiden avulla.

### Tehtävä – yhdistä IoT Hubiin

1. Kopioi avain- ja varmennetiedostot kansioon, jossa IoT-laitteesi koodi sijaitsee. Jos käytät Raspberry Pi -laitetta VS Code Remote SSH:n kautta ja loit avaimet PC- tai Mac-tietokoneellasi, voit kopioida tiedostot vetämällä ja pudottamalla ne VS Coden Resurssienhallintaan.

1. Avaa `app.py` tiedosto

1. X.509-varmenteen avulla yhdistämiseen tarvitset IoT Hubin isäntänimen ja X.509-varmenteen. Luo ensin isäntänimen sisältävä muuttuja lisäämällä seuraava koodi ennen laiteasiakasohjelman luomista:

    ```python
    host_name = "<host_name>"
    ```

    Korvaa `<host_name>` IoT Hubisi isäntänimellä. Löydät sen `HostName` osiosta `connection_string`. Se on IoT Hubisi nimi, jonka lopussa on `.azure-devices.net`

1. Määritä tämän alle laitetunnuksen sisältävä muuttuja:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Tarvitset luokan `X509` -luokan ilmentymän, joka sisältää X.509-tiedostot. Lisää `X509` moduulista `azure.iot.device` tuotujen luokkien luetteloon:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Luo `X509` -luokan ilmentymä käyttämällä varmenne- ja avaintiedostojasi lisäämällä tämä koodi `host_name` määrityksen alapuolelle:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Tämä luo `X509` -luokan käyttäen `soil-moisture-sensor-x509-cert.pem` ja `soil-moisture-sensor-x509-key.pem` tiedostoja, jotka loit aiemmin.

1. Korvaa koodirivi, joka luo `device_client` -olion yhteysmerkkijonon avulla, seuraavalla:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Tämä yhdistää laitteen X.509-varmenteen avulla yhteysmerkkijonon sijaan.
    
1. Poista rivi, jolla on `connection_string` muuttuja.

1. Suorita koodi. Tarkkaile IoT Hubiin lähetettyjä viestejä ja lähetä suoria menetelmäpyyntöjä kuten aiemmin. Näet laitteen yhdistyvän ja lähettävän maan kosteuslukemia sekä vastaanottavan suoria menetelmäpyyntöjä.

> Löydät tämän koodin [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) tai [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) kansiosta.

😀 Maan kosteusanturiohjelmasi on yhdistetty IoT Hubiin X.509-varmenteen avulla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->