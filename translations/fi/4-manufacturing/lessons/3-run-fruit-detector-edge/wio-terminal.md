# Luokittele kuva IoT Edge -pohjaisella kuvaluokittimella – Wio Terminal

Tässä oppitunnin osassa käytät IoT Edge -laitteessa toimivaa kuvaluokitinta.

## Käytä IoT Edge -luokitinta

IoT-laitteen voi määrittää käyttämään IoT Edge -kuvaluokitinta. Kuvaluokittimen URL-osoite on `http://<IP address or name>/image`, ja korvaa `<IP address or name>` IP-osoitteella tai IoT Edgeä käyttävän tietokoneen isäntänimellä.

### Tehtävä – IoT Edge -luokittimen käyttäminen

1. Avaa `fruit-quality-detector` -sovellusprojekti, jos se ei ole jo avoinna.

1. Kuvaluokitin toimii REST-rajapintana HTTP:tä käyttäen, ei HTTPS:ää, joten kutsussa on käytettävä WiFi-asiakasohjelmaa, joka tukee vain HTTP-kutsuja. Tämä tarkoittaa, ettei varmennetta tarvita. Poista `CERTIFICATE` tiedostosta `config.h` tiedosto.

1. Tiedostossa oleva ennustus-URL-osoite on päivitettävä uudeksi URL-osoitteeksi. Voit myös poistaa `config.h` tiedoston, sillä `PREDICTION_KEY` sitä ei tarvita.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Korvaa `<URL>` luokittimesi URL-osoitteella.

1. Muuta tiedostossa `main.cpp`, WiFi Client Secure -kirjaston include-määritystä niin, että se tuo käyttöön tavallisen HTTP-version:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Muuta kohteen `WiFiClient` määritys HTTP-versioksi:

    ```cpp
    WiFiClient client;
    ```

1. Valitse rivi, jolla varmenne asetetaan WiFi-asiakasohjelmaan. Poista rivi `client.setCACert(CERTIFICATE);` funktiosta `connectWiFi` .

1. Poista `classifyImage` funktiosta `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` -rivi, joka asettaa ennustusavaimen otsakkeeseen.

1. Lataa koodisi laitteeseen ja suorita se. Suuntaa kamera hedelmää kohti ja paina C-painiketta. Näet tulosteen sarjamonitorissa:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Löydät tämän koodin kansiosta [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) kansio.

😀 Hedelmän laadun luokitteluohjelmasi toimi onnistuneesti!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->