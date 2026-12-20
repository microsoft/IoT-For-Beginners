# Szövegfelolvasás – virtuális IoT-eszköz

A lecke ezen részében kódot fog írni, amellyel a beszédszolgáltatás segítségével szöveget alakíthat beszéddé.

## Szöveg átalakítása beszéddé

A beszéd szöveggé alakítására az előző leckében használt beszédszolgáltatási SDK a szöveg beszéddé alakítására is használható. Beszéd kérésekor meg kell adnia a használni kívánt hangot, mivel a beszéd többféle hangon is előállítható.

Minden nyelvhez többféle hang érhető el. Az egyes nyelvekhez támogatott hangok listáját a beszédszolgáltatási SDK-ból kérheti le.

### Feladat – szöveg átalakítása beszéddé

1. Nyissa meg a `smart-timer` projektet a VS Code-ban, és győződjön meg arról, hogy a virtuális környezet be van töltve a terminálban.

1. Importálja a `SpeechSynthesizer` modult a `azure.cognitiveservices.speech` csomagból úgy, hogy hozzáadja a meglévő importokhoz:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. A `say` függvény fölött hozzon létre egy beszédkonfigurációt, amelyet a beszédszintetizátorral fog használni:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Ez ugyanazt az API-kulcsot, régiót és nyelvet használja, mint a felismerő.

1. Ez alatt adja hozzá a következő kódot a hang lekéréséhez és a beszédkonfigurációban történő beállításához:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Ez lekéri az összes elérhető hang listáját, majd megkeresi az első olyan hangot, amely megfelel a használt nyelvnek.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Frissítse a `say` függvény tartalmát úgy, hogy SSML-t hozzon létre a válaszhoz:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Ez alatt állítsa le a beszédfelismerést, mondassa el az SSML-t, majd indítsa újra a felismerést:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    A felismerés szünetel, amíg a szöveg elhangzik, így elkerülhető, hogy az időzítő elindulásáról szóló bejelentést a rendszer észlelje, elküldje a LUIS-nak, és esetleg új időzítő beállítására irányuló kérésként értelmezze.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Futtassa az alkalmazást, és győződjön meg arról, hogy a függvényalkalmazás is fut. Állítson be néhány időzítőt: egy hangüzenet fogja jelezni, hogy az időzítő be van állítva, majd egy másik, amikor lejár.

> Ezt a kódot a [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) mappában találja.

😀 Sikeresen elkészítette az időzítőprogramot!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->