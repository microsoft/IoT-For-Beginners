# Aseta ajastin – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa kutsut palvelimetonta koodiasi puheen ymmärtämiseksi ja asetat tulosten perusteella ajastimen virtuaaliseen IoT-laitteeseesi tai Raspberry Pi -laitteeseesi.

## Aseta ajastin

Puheesta tekstiksi -kutsun palauttama teksti on lähetettävä palvelimettomaan koodiisi, jotta LUIS voi käsitellä sen ja palauttaa ajastimen sekuntimäärän. Tätä sekuntimäärää voidaan käyttää ajastimen asettamiseen.

Ajastimia voidaan asettaa Pythonin `threading.Timer` luokan avulla. Tämä luokka ottaa viiveajan ja funktion, ja viiveajan kuluttua funktio suoritetaan.

### Tehtävä – lähetä teksti palvelimettomalle funktiolle

1. Avaa `smart-timer` projekti VS Codessa ja varmista, että virtuaaliympäristö on ladattu päätteeseen, jos käytät virtuaalista IoT-laitetta.

1. Lisää `process_text` -funktion yläpuolelle funktio nimeltä `get_timer_time` kutsumaan luomaasi REST-päätepistettä:

    ```python
    def get_timer_time(text):
    ```

1. Lisää tähän funktioon seuraava koodi kutsuttavan URL-osoitteen määrittämiseksi:

    ```python
    url = '<URL>'
    ```

    Korvaa `<URL>` edellisessä oppitunnissa luomasi REST-päätepisteen URL-osoitteella joko tietokoneessasi tai pilvessä.

1. Lisää seuraava koodi, jotta teksti välitetään kutsulle JSON-ominaisuutena:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Hae tämän jälkeen `seconds` vastauskuormasta ja palauta 0, jos kutsu epäonnistui:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Onnistuneet HTTP-kutsut palauttavat 200-alueeseen kuuluvan tilakoodin, ja palvelimeton koodisi palauttaa arvon 200, jos teksti käsiteltiin ja tunnistettiin ajastimen asettamisen tarkoitteeksi.

### Tehtävä – aseta ajastin taustasäikeessä

1. Lisää tiedoston alkuun seuraava import-lause, jolla tuot Pythonin threading-kirjaston:

    ```python
    import threading
    ```

1. Lisää `process_text` -funktion yläpuolelle funktio, joka puhuu vastauksen. Toistaiseksi se kirjoittaa vain konsoliin, mutta myöhemmin tässä oppitunnissa se puhuu tekstin.

    ```python
    def say(text):
        print(text)
    ```

1. Lisää tämän alle funktio, jota ajastin kutsuu ilmoittamaan, että ajastin on valmis:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Tämä funktio ottaa ajastimen minuutti- ja sekuntimäärät ja muodostaa lauseen, joka ilmoittaa ajastimen olevan valmis. Se tarkistaa minuuttien ja sekuntien määrän ja sisällyttää viestiin vain ne aikayksiköt, joilla on arvo. Jos esimerkiksi minuuttien määrä on 0, viesti sisältää vain sekunnit. Lause lähetetään sitten `say` funktiolle.

1. Lisää tämän alle seuraava `create_timer` funktio ajastimen luomiseen:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Tämä funktio ottaa komennossa välitettävän ajastimen kokonaissekuntimäärän ja muuntaa sen minuuteiksi ja sekunneiksi. Sen jälkeen se luo ja käynnistää ajastinobjektin käyttäen kokonaissekuntimäärää ja välittää sille `announce_timer` funktion sekä minuuttien ja sekuntien luettelon. Kun ajastin umpeutuu, se kutsuu `announce_timer` funktiota ja välittää tämän luettelon sisällön parametreina – luettelon ensimmäinen alkio välitetään `minutes` parametrina ja toinen alkio `seconds` parametrina.

1. Lisää `create_timer` funktion loppuun koodia, joka muodostaa käyttäjälle puhuttavan viestin ilmoittamaan ajastimen käynnistymisestä:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Tähän sisällytetään jälleen vain arvoa sisältävä aikayksikkö. Lause lähetetään sitten `say` funktiolle.

1. Lisää seuraava `process_text` funktion loppuun, jotta saat tekstistä ajastimen ajan ja luot sitten ajastimen:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Ajastin luodaan vain, jos sekuntimäärä on suurempi kuin 0.

1. Suorita sovellus ja varmista, että myös funktiosovellus on käynnissä. Aseta muutama ajastin. Tulosteessa näkyy ajastimen asettaminen ja myöhemmin sen umpeutuminen:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Löydät tämän koodin kansiosta [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) tai [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) kansiosta.

Ajastinohjelmasi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->