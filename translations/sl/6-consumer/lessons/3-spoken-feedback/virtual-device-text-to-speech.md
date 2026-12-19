# Pretvorba besedila v govor – navidezna naprava IoT

V tem delu lekcije boste napisali kodo za pretvorbo besedila v govor z uporabo govorne storitve.

## Pretvorba besedila v govor

SDK za govorne storitve, ki ste ga v prejšnji lekciji uporabili za pretvorbo govora v besedilo, lahko uporabite tudi za pretvorbo besedila nazaj v govor. Ko zahtevate govor, morate določiti glas, ki naj se uporabi, saj je govor mogoče ustvariti z različnimi glasovi.

Vsak jezik podpira več različnih glasov, seznam podprtih glasov za posamezen jezik pa lahko pridobite iz SDK-ja za govorne storitve.

### Naloga – pretvorba besedila v govor

1. Odprite `smart-timer` projekt v VS Code in se prepričajte, da je v terminalu naloženo virtualno okolje.

1. Uvozite `SpeechSynthesizer` iz paketa `azure.cognitiveservices.speech` tako, da ga dodate med obstoječe uvoze:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Nad `say` funkcijo ustvarite konfiguracijo govora za uporabo z govornim sintetizatorjem:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Pri tem se uporabijo isti ključ API-ja, lokacija in jezik kot pri prepoznavalniku.

1. Pod tem dodajte naslednjo kodo, da pridobite glas in ga nastavite v konfiguraciji govora:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Ta koda pridobi seznam vseh razpoložljivih glasov in nato poišče prvega, ki ustreza uporabljenemu jeziku.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Posodobite vsebino funkcije `say` tako, da bo ustvarila SSML za odgovor:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Pod tem ustavite prepoznavanje govora, predvajajte SSML in nato znova zaženite prepoznavanje:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Prepoznavanje se ustavi, medtem ko se besedilo izgovarja, da se prepreči zaznava obvestila o začetku časovnika, njegovo pošiljanje v LUIS in morebitna razlaga kot zahteva za nastavitev novega časovnika.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Zaženite aplikacijo in se prepričajte, da deluje tudi aplikacijska funkcija. Nastavite nekaj časovnikov in zaslišali boste govorni odziv, da je bil časovnik nastavljen, nato pa še en govorni odziv, ko se časovnik izteče.

> 💁 To kodo najdete v [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) mapi.

😀 Vaš program za časovnik je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->