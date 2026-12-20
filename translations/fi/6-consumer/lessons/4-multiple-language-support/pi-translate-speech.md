# Puheen kääntäminen – Raspberry Pi

Tässä oppitunnin osassa kirjoitat koodia, jolla käännetään tekstiä käännöspalvelun avulla.

## Muunna teksti puheeksi käännöspalvelun avulla

Puhepalvelun REST-rajapinta ei tue suoria käännöksiä. Sen sijaan voit kääntää puheesta tekstiksi -palvelun tuottaman tekstin ja puhutun vastauksen tekstin Translator-palvelun avulla. Palvelussa on REST-rajapinta, jonka avulla voit kääntää tekstiä.

### Tehtävä – käännä tekstiä Translator-resurssin avulla

1. Älyajastimessasi on kaksi määritettyä kieltä: palvelimen kieli, jota käytettiin LUISin kouluttamiseen (samaa kieltä käytetään myös käyttäjälle puhuttavien viestien muodostamiseen), ja käyttäjän puhuma kieli. Päivitä `language` muuttuja vastaamaan kieltä, jota käyttäjä puhuu, ja lisää uusi muuttuja nimeltä `server_language` LUISin kouluttamiseen käytettyä kieltä varten:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Korvaa `<user language>` kielellä, jolla aiot puhua. Esimerkiksi `fr-FR` ranskaksi tai `zn-HK` kantoninkiinaa varten.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fi/bing-translate.348aa796d6efe2a9.webp)

1. Lisää Translator-rajapinnan avain kohdan `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Korvaa `<key>` Translator-palveluresurssisi rajapinta-avaimella.

1. Määrittele kohdan `say` funktion yläpuolella `translate_text` funktio, joka kääntää tekstin palvelimen kielestä käyttäjän kielelle:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Kielet, joista ja joihin käännetään, välitetään tälle funktiolle. Sovelluksesi on muunnettava käyttäjän kieli palvelimen kieleksi puhetta tunnistettaessa ja palvelimen kieli käyttäjän kieleksi puhuttua palautetta annettaessa.

1. Määrittele tämän funktion sisällä REST-rajapintakutsun URL-osoite ja otsakkeet:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Tämän rajapinnan URL-osoite ei ole sijaintikohtainen, vaan sijainti välitetään otsakkeena. Rajapinta-avainta käytetään suoraan, joten puhepalvelun tapaan käyttöoikeustunnusta ei tarvitse hakea tunnuksen myöntävän rajapinnan kautta.

1. Määrittele tämän alle kutsun parametrit ja runko:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    -parametri `params` määrittää rajapintakutsulle välitettävät parametrit, eli kielet, joista ja joihin käännetään. Kutsu kääntää tekstiä kielestä `from` kieleen `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Tee REST-rajapintakutsu ja hae vastaus:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Palautuva vastaus on JSON-taulukko, jossa on yksi käännökset sisältävä alkio. Tässä alkiossa on taulukko kaikkien rungossa välitettyjen kohteiden käännöksistä.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Palauta `test` ominaisuus taulukon ensimmäisen alkion ensimmäisestä käännöksestä:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Päivitä `while True` silmukka kääntämään kutsun teksti `convert_speech_to_text` käyttäjän kielestä palvelimen kielelle:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Tämä koodi tulostaa alkuperäisen ja käännetyn tekstin myös konsoliin.

1. Päivitä `say` funktio kääntämään sanottava teksti palvelimen kielestä käyttäjän kielelle:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Tämä koodi tulostaa alkuperäisen ja käännetyn tekstin myös konsoliin.

1. Suorita koodisi. Varmista, että funktiosovelluksesi on käynnissä, ja pyydä ajastinta käyttäjän kielellä joko puhumalla kyseistä kieltä itse tai käyttämällä käännössovellusta.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Koska asioita ilmaistaan eri kielillä eri tavoin, käännökset voivat poiketa hieman esimerkeistä, jotka annoit LUISille. Jos näin käy, lisää LUISiin esimerkkejä, kouluta malli uudelleen ja julkaise se sitten uudelleen.

> Löydät tämän koodin kansiosta [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Monikielinen ajastinohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->