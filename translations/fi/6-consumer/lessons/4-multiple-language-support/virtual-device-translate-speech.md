# Puheen kääntäminen – virtuaalinen IoT-laite

Tässä oppitunnin osassa kirjoitat koodia, jolla puhe käännetään tekstiksi puhepalvelun avulla ja teksti käännetään sitten Translator-palvelulla ennen puhutun vastauksen muodostamista.

## Puheen kääntäminen puhepalvelulla

Puhepalvelu voi käsitellä puhetta ja paitsi muuntaa sen tekstiksi samalla kielellä, myös kääntää tuloksen muille kielille.

### Tehtävä – käännä puhe puhepalvelulla

1. Avaa `smart-timer` projekti VS Codessa ja varmista, että virtuaaliympäristö on ladattu päätteessä.

1. Lisää seuraavat import-lauseet aiempien import-lauseiden alle:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Tämä tuo käyttöön puheen kääntämiseen käytettäviä luokkia sekä `requests` kirjaston, jota käytetään myöhemmin tässä oppitunnissa Translator-palvelun kutsumiseen.

1. Älyajastimessasi on kaksi määritettyä kieltä – LUISin koulutuksessa käytetyn palvelimen kieli (samaa kieltä käytetään myös käyttäjälle puhuttavien viestien muodostamiseen), sekä käyttäjän puhuma kieli. Päivitä `language` muuttuja niin, että se vastaa käyttäjän puhumaa kieltä, ja lisää uusi muuttuja nimeltä `server_language` LUISin koulutuksessa käytettävää kieltä varten:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Korvaa `<user language>` sen kielen alueasetuksen nimellä, jolla puhut, esimerkiksi `fr-FR` ranskalle tai `zn-HK` kantoninkiinalle.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fi/bing-translate.348aa796d6efe2a9.webp)

1. Korvaa `recognizer_config` ja `recognizer` määritykset seuraavilla:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Tämä luo käännösmäärityksen, jonka avulla puhe tunnistetaan käyttäjän kielellä ja käännökset luodaan käyttäjän ja palvelimen kielillä. Sen jälkeen tämän määrityksen avulla luodaan käännöstunnistin – puheentunnistin, joka voi kääntää puheentunnistuksen tuloksen useille kielille.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Päivitä `recognized` funktio korvaamalla sen koko sisältö seuraavalla:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Tämä koodi tarkistaa, käynnistyikö tunnistettu tapahtuma siksi, että puhe käännettiin (tämä tapahtuma voi käynnistyä muulloinkin, esimerkiksi silloin, kun puhe tunnistetaan mutta sitä ei käännetä). Jos puhe käännettiin, koodi etsii käännöksen `args.result.translations` sanakirjasta palvelimen kieltä vastaavan kohdan.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Testaa käännöksiä suorittamalla tämä koodi. Varmista, että funktiosovelluksesi on käynnissä, ja pyydä ajastinta käyttäjän kielellä joko puhumalla itse kyseistä kieltä tai käyttämällä käännössovellusta.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Tekstin kääntäminen käännöspalvelulla

Puhepalvelu ei tue tekstin kääntämistä takaisin puheeksi. Voit sen sijaan käyttää Translator-palvelua tekstin kääntämiseen. Palvelussa on REST-rajapinta, jonka avulla voit kääntää tekstin.

### Tehtävä – käännä teksti Translator-resurssilla

1. Lisää Translator-API-avain kohdan alle `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Korvaa `<key>` Translator-palveluresurssisi API-avaimella.

1. Määritä `say` funktion yläpuolella `translate_text` funktio, joka kääntää tekstin palvelimen kielestä käyttäjän kielelle:

    ```python
    def translate_text(text):
    ```

1. Määritä tämän funktion sisällä REST-rajapintakutsun URL-osoite ja otsakkeet:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Tämän API:n URL-osoite ei ole sijaintikohtainen, vaan sijainti välitetään otsakkeessa. API-avainta käytetään suoraan, joten toisin kuin puhepalvelua käytettäessä, tunnisteen myöntävän API:n käyttöoikeustunnusta ei tarvitse hakea.

1. Määritä tämän alle kutsun parametrit ja runko:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Parametri `params` määrittää API-kutsulle välitettävät parametrit eli lähde- ja kohdekielet. Tämä kutsu kääntää tekstin `from` kielestä `to` kielelle.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Tee REST-API-kutsu ja hae vastaus:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Vastaus on JSON-taulukko, jossa on yksi alkio, joka sisältää käännökset. Tässä alkiossa on taulukko kaikista rungossa välitetyistä alkioista tehdyille käännöksille.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Palauta ensimmäisen taulukon alkion ensimmäisen käännöksen `test` ominaisuus:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Päivitä `say` funktio kääntämään sanottava teksti ennen SSML:n luomista:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Tämä koodi tulostaa konsoliin myös tekstin alkuperäisen ja käännetyn version.

1. Suorita koodi. Varmista, että funktiosovelluksesi on käynnissä, ja pyydä ajastinta käyttäjän kielellä joko puhumalla itse kyseistä kieltä tai käyttämällä käännössovellusta.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Eri kielissä asioita ilmaistaan eri tavoin, joten käännökset voivat poiketa hieman LUISille antamistasi esimerkeistä. Jos näin käy, lisää LUISiin esimerkkejä, kouluta malli uudelleen ja julkaise se sitten uudelleen.

> Löydät tämän koodin kansiosta [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) -kansio.

😀 Monikielinen ajastinohjelmasi toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->