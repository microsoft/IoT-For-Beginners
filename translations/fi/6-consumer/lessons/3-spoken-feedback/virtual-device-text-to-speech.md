# Tekstistä puheeksi – virtuaalinen IoT-laite

Tässä oppitunnin osassa kirjoitat koodia, joka muuntaa tekstin puheeksi puhepalvelun avulla.

## Tekstin muuntaminen puheeksi

Edellisellä oppitunnilla käyttämääsi puhepalveluiden SDK:ta, jolla muunnettiin puhetta tekstiksi, voidaan käyttää myös tekstin muuntamiseen takaisin puheeksi. Puhetta pyydettäessä on määritettävä käytettävä ääni, sillä puhetta voidaan tuottaa monilla eri äänillä.

Kukin kieli tukee useita eri ääniä, ja kunkin kielen tuettujen äänien luettelon saa puhepalveluiden SDK:sta.

### Tehtävä – tekstin muuntaminen puheeksi

1. Avaa `smart-timer` -projekti VS Codessa ja varmista, että virtuaaliympäristö on aktivoitu terminaalissa.

1. Tuo `SpeechSynthesizer` -paketista `azure.cognitiveservices.speech` lisäämällä se olemassa oleviin tuonteihin:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Luo `say` -funktion yläpuolelle puhekonfiguraatio puhesyntetisaattorin käyttöä varten:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Tässä käytetään samaa API-avainta, sijaintia ja kieltä kuin tunnistimessa.

1. Lisää tämän alle seuraava koodi, jolla haetaan ääni ja asetetaan se puhekonfiguraatioon:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Tämä hakee luettelon kaikista käytettävissä olevista äänistä ja etsii sitten ensimmäisen käytettävän kielen kanssa yhteensopivan äänen.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Päivitä `say` -funktion sisältö niin, että se luo vastaukselle SSML:n:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Pysäytä tämän jälkeen puheentunnistus, puhu SSML ja käynnistä tunnistus sitten uudelleen:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Tunnistus pysäytetään puheen ajaksi, jotta ajastimen käynnistymisestä annettua ilmoitusta ei havaittaisi, lähetettäisi LUIS-palveluun ja mahdollisesti tulkittaisi uuden ajastimen asettamista koskevaksi pyynnöksi.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Suorita sovellus ja varmista, että myös funktiosovellus on käynnissä. Aseta muutama ajastin. Kuulet puhevastauksen, jossa kerrotaan ajastimen asetuksesta, ja toisen puhevastauksen ajastimen päättyessä.

> 💁 Löydät tämän koodin [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) -kansiosta.

😀 Ajastinohjelmasi toimi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->