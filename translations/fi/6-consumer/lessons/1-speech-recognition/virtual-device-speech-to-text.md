# Puheesta tekstiksi – virtuaalinen IoT-laite

Tässä oppitunnin osassa kirjoitat koodia, jolla mikrofonistasi tallennettu puhe muunnetaan tekstiksi puhepalvelun avulla.

## Puheen muuntaminen tekstiksi

Windowsissa, Linuxissa ja macOS:ssä puhepalveluiden Python SDK:ta voidaan käyttää mikrofonin kuunteluun ja havaitun puheen muuntamiseen tekstiksi. Se kuuntelee jatkuvasti, tarkkailee äänenvoimakkuutta ja lähettää puheen muunnettavaksi tekstiksi, kun äänenvoimakkuus laskee, esimerkiksi puhejakson lopussa.

### Tehtävä – puheen muuntaminen tekstiksi

1. Luo tietokoneellesi uusi Python-sovellus kansioon nimeltä `smart-timer` ja lisää siihen yksi tiedosto nimeltä `app.py` sekä Python-virtuaaliympäristö.

1. Asenna puhepalveluiden Pip-paketti. Varmista, että asennat sen päätelaitteessa, jossa virtuaaliympäristö on aktivoitu.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Jos saat seuraavan virheen:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Pip on päivitettävä. Suorita seuraava komento ja yritä sitten asentaa paketti uudelleen
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lisää seuraavat tuonnit `app.py` tiedostoon:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Tämä tuo käyttöön joitakin puheen tunnistamiseen käytettäviä luokkia.

1. Lisää seuraava koodi määritysten tekemistä varten:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Korvaa `<key>` puhepalvelusi API-avaimella. Korvaa `<location>` sijainnilla, jota käytit luodessasi puhepalveluresurssin.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Lisää seuraava koodi puheentunnistimen luomista varten:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Puheentunnistin toimii taustasäikeessä, kuuntelee ääntä ja muuntaa siinä olevan puheen tekstiksi. Voit saada tekstin käyttämällä takaisinkutsufunktiota – itse määrittelemääsi funktiota, jonka välität tunnistimelle. Aina kun puhetta havaitaan, takaisinkutsufunktiota kutsutaan. Lisää seuraava koodi takaisinkutsufunktion määrittämiseksi ja sen välittämiseksi tunnistimelle. Määritä lisäksi funktio, joka käsittelee tekstin ja kirjoittaa sen konsoliin:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Tunnistin alkaa kuunnella vasta, kun käynnistät sen nimenomaisesti. Lisää seuraava koodi tunnistuksen käynnistämiseksi. Tämä toimii taustalla, joten sovelluksesi tarvitsee myös loputtoman silmukan, joka nukkuu pitääkseen sovelluksen käynnissä.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Suorita tämä sovellus. Puhu mikrofoniisi, niin tekstiksi muunnettu ääni tulostetaan konsoliin.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Kokeile erilaisia lauseita, myös sellaisia, joissa sanat kuulostavat samoilta mutta joilla on eri merkitykset. Jos esimerkiksi puhut englantia, sano ”I want to buy two bananas and an apple too” ja huomaa, kuinka asiayhteys saa sen valitsemaan oikein sanat to, two ja too pelkän ääntämyksen sijaan.

> 💁 Löydät tämän koodin kansiosta [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Puheen tekstiksi muuntava ohjelmasi toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->