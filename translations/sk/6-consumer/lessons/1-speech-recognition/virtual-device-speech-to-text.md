# Prevod reči na text – virtuálne IoT zariadenie

V tejto časti lekcie napíšete kód, ktorý pomocou služby rozpoznávania reči prevedie reč zaznamenanú mikrofónom na text.

## Prevod reči na text

V systémoch Windows, Linux a macOS možno pomocou súpravy Python SDK služieb rozpoznávania reči počúvať mikrofón a prevádzať na text všetku zaznamenanú reč. Súprava bude nepretržite počúvať, zisťovať úroveň zvuku a odosielať reč na prevod na text, keď úroveň zvuku klesne, napríklad na konci úseku reči.

### Úloha – prevod reči na text

1. Vytvorte v počítači novú aplikáciu v jazyku Python v priečinku s názvom `smart-timer` s jedným súborom s názvom `app.py` a virtuálnym prostredím Pythonu.

1. Nainštalujte balík Pip pre služby rozpoznávania reči. Uistite sa, že ho inštalujete v termináli, v ktorom je aktivované virtuálne prostredie.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Ak sa zobrazí nasledujúca chyba:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Musíte aktualizovať Pip. Urobte to pomocou nasledujúceho príkazu a potom skúste balík nainštalovať znova
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Do súboru `app.py` pridajte nasledujúce importy:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Týmto sa importujú niektoré triedy používané na rozpoznávanie reči.

1. Pridajte nasledujúci kód na deklarovanie konfigurácie:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Nahraďte `<key>` kľúčom API vašej služby rozpoznávania reči. Nahraďte `<location>` umiestnením, ktoré ste vybrali pri vytváraní prostriedku služby rozpoznávania reči.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Pridajte nasledujúci kód na vytvorenie rozpoznávača reči:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Rozpoznávač reči beží na vlákne na pozadí, počúva zvuk a prevádza reč v ňom na text. Text môžete získať pomocou funkcie spätného volania – funkcie, ktorú definujete a odovzdáte rozpoznávaču. Zakaždým, keď sa zaznamená reč, zavolá sa funkcia spätného volania. Pridajte nasledujúci kód na definovanie funkcie spätného volania a jej odovzdanie rozpoznávaču. Zároveň definujte funkciu na spracovanie textu a jeho vypísanie do konzoly:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Rozpoznávač začne počúvať až vtedy, keď ho výslovne spustíte. Pridajte nasledujúci kód na spustenie rozpoznávania. Beží na pozadí, takže aplikácia bude potrebovať aj nekonečnú slučku, ktorá ju udrží spustenú.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Spustite túto aplikáciu. Hovorte do mikrofónu a zvuk prevedený na text sa zobrazí v konzole.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Vyskúšajte rôzne typy viet vrátane viet, v ktorých slová znejú rovnako, ale majú odlišný význam. Ak napríklad hovoríte po anglicky, povedzte „I want to buy two bananas and an apple too“ a všimnite si, ako sa podľa kontextu, a nie iba podľa zvuku, správne použijú slová to, two a too.

> 💁 Tento kód nájdete v priečinku [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Váš program na prevod reči na text úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->