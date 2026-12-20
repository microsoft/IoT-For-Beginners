# Prevod textu na reč – virtuálne zariadenie IoT

V tejto časti lekcie napíšete kód na prevod textu na reč pomocou služby rozpoznávania reči.

## Prevod textu na reč

Súpravu SDK služieb rozpoznávania reči, ktorú ste v predchádzajúcej lekcii použili na prevod reči na text, možno použiť aj na prevod textu späť na reč. Pri požiadavke na vytvorenie reči musíte zadať hlas, ktorý sa má použiť, pretože reč možno generovať rôznymi hlasmi.

Každý jazyk podporuje rôzne hlasy a zoznam hlasov dostupných pre jednotlivé jazyky môžete získať zo súpravy SDK služieb rozpoznávania reči.

### Úloha – prevod textu na reč

1. Otvorte `smart-timer` projekt vo VS Code a uistite sa, že je v termináli aktivované virtuálne prostredie.

1. Importujte `SpeechSynthesizer` z balíka `azure.cognitiveservices.speech` tak, že ho pridáte k existujúcim importom:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Nad funkciou `say` vytvorte konfiguráciu reči, ktorú použije syntetizátor reči:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Používa sa tu rovnaký kľúč API, oblasť a jazyk ako pri rozpoznávači.

1. Pod tento kód pridajte nasledujúci kód na získanie hlasu a jeho nastavenie v konfigurácii reči:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Tým sa načíta zoznam všetkých dostupných hlasov a potom sa nájde prvý hlas, ktorý zodpovedá používanému jazyku.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Aktualizujte obsah funkcie `say` tak, aby generovala SSML pre odpoveď:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Pod tento kód pridajte pokyny na zastavenie rozpoznávania reči, vyslovenie SSML a opätovné spustenie rozpoznávania:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Rozpoznávanie sa počas hovorenia textu zastaví, aby sa predišlo zachyteniu oznámenia o spustení časovača, jeho odoslaniu do LUIS a prípadnému vyhodnoteniu ako požiadavky na nastavenie nového časovača.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Spustite aplikáciu a uistite sa, že je spustená aj funkčná aplikácia. Nastavte niekoľko časovačov. Ozve sa hovorená odpoveď s potvrdením nastavenia časovača a ďalšia hovorená odpoveď po jeho uplynutí.

> 💁 Tento kód nájdete v [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) priečinku.

😀 Váš program časovača funguje správne!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->