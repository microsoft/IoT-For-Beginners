# Pretvaranje teksta u govor – virtualni IoT uređaj

U ovom ćete dijelu lekcije napisati kod za pretvaranje teksta u govor pomoću govorne usluge.

## Pretvaranje teksta u govor

SDK za govorne usluge koji ste upotrijebili u prethodnoj lekciji za pretvaranje govora u tekst može se upotrijebiti i za pretvaranje teksta natrag u govor. Prilikom zahtjeva za govor trebate navesti glas koji želite upotrijebiti jer se govor može generirati različitim glasovima.

Svaki jezik podržava niz različitih glasova, a popis podržanih glasova za svaki jezik možete dobiti putem SDK-a za govorne usluge.

### Zadatak – pretvaranje teksta u govor

1. Otvorite `smart-timer` projekt u VS Codeu i provjerite je li virtualno okruženje učitano u terminalu.

1. Uvezite `SpeechSynthesizer` iz paketa `azure.cognitiveservices.speech` tako da ga dodate postojećim naredbama za uvoz:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Iznad funkcije `say` izradite konfiguraciju govora koju ćete upotrijebiti s sintetizatorom govora:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Time se upotrebljavaju isti API ključ, lokacija i jezik kao i za prepoznavanje govora.

1. Ispod toga dodajte sljedeći kod da biste dohvatili glas i postavili ga u konfiguraciji govora:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Time se dohvaća popis svih dostupnih glasova, a zatim se pronalazi prvi glas koji odgovara jeziku koji se upotrebljava.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Ažurirajte sadržaj funkcije `say` da biste generirali SSML za odgovor:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Ispod toga zaustavite prepoznavanje govora, izgovorite SSML, a zatim ponovno pokrenite prepoznavanje:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Prepoznavanje se zaustavlja dok se tekst izgovara kako bi se izbjeglo da se najava pokretanja mjerača vremena detektira, pošalje u LUIS i eventualno protumači kao zahtjev za postavljanje novog mjerača vremena.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Pokrenite aplikaciju i provjerite radi li i aplikacija funkcije. Postavite nekoliko mjerača vremena i čut ćete govorni odgovor s potvrdom da je mjerač vremena postavljen, a zatim još jedan govorni odgovor kada mjerač vremena istekne.

> 💁 Ovaj kod možete pronaći u mapi [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) mapi.

😀 Vaš je program za mjerač vremena uspješno dovršen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->