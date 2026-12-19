# Převod textu na řeč – virtuální zařízení IoT

V této části lekce napíšete kód pro převod textu na řeč pomocí služby Speech.

## Převod textu na řeč

Sada SDK služeb Speech, kterou jste v minulé lekci použili k převodu řeči na text, lze použít i k převodu textu zpět na řeč. Při požadavku na řeč je třeba zadat hlas, který se má použít, protože řeč lze generovat pomocí různých hlasů.

Každý jazyk podporuje řadu různých hlasů a seznam podporovaných hlasů pro jednotlivé jazyky můžete získat ze sady SDK služeb Speech.

### Úkol – převod textu na řeč

1. Otevřete `smart-timer` projekt ve VS Code a ujistěte se, že je v terminálu aktivní virtuální prostředí.

1. Importujte `SpeechSynthesizer` z balíčku `azure.cognitiveservices.speech` tak, že ji přidáte ke stávajícím importům:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Nad `say` funkcí vytvořte konfiguraci řeči, kterou použijete se syntetizátorem řeči:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Používá se zde stejný klíč API, umístění a jazyk jako u rozpoznávače.

1. Níže přidejte následující kód, který získá hlas a nastaví ho v konfiguraci řeči:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Tím se načte seznam všech dostupných hlasů a pak se najde první hlas odpovídající používanému jazyku.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Upravte obsah funkce `say` tak, aby generovala SSML pro odpověď:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Níže zastavte rozpoznávání řeči, přečtěte SSML a pak rozpoznávání znovu spusťte:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Rozpoznávání se během předčítání textu zastaví, aby se oznámení o spuštění časovače nezachytilo, neposlalo do LUIS a případně nebylo vyhodnoceno jako požadavek na nastavení nového časovače.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Spusťte aplikaci a ujistěte se, že běží také aplikace Function. Nastavte několik časovačů. Uslyšíte hlasovou odpověď, že časovač byl nastaven, a další hlasovou odpověď, až časovač doběhne.

> 💁 Tento kód najdete ve složce [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Váš program s časovačem funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->