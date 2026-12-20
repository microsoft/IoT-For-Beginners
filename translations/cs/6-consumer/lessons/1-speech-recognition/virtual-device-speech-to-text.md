# Převod řeči na text – virtuální zařízení IoT

V této části lekce napíšete kód, který pomocí služby pro rozpoznávání řeči převede řeč zachycenou mikrofonem na text.

## Převod řeči na text

V systémech Windows, Linux a macOS lze pomocí sady Python SDK pro služby řeči naslouchat mikrofonu a převádět rozpoznanou řeč na text. Služba bude nepřetržitě naslouchat, sledovat úroveň zvuku a odesílat řeč k převodu na text, když úroveň zvuku klesne, například na konci bloku řeči.

### Úkol – převod řeči na text

1. Vytvořte v počítači novou aplikaci Python v adresáři s názvem `smart-timer` s jediným souborem s názvem `app.py` a virtuálním prostředím Python.

1. Nainstalujte balíček Pip pro služby řeči. Ujistěte se, že jej instalujete z terminálu s aktivovaným virtuálním prostředím.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Pokud se zobrazí následující chyba:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Budete muset aktualizovat Pip. Proveďte to následujícím příkazem a potom zkuste balíček nainstalovat znovu
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Do souboru `app.py` přidejte následující importy:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Tím se importují některé třídy používané k rozpoznávání řeči.

1. Přidejte následující kód, kterým deklarujete konfiguraci:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Nahraďte `<key>` klíčem API služby pro rozpoznávání řeči. Nahraďte `<location>` umístěním, které jste použili při vytváření prostředku služby pro rozpoznávání řeči.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Přidejte následující kód, kterým vytvoříte rozpoznávač řeči:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Rozpoznávač řeči běží ve vlákně na pozadí, naslouchá zvuku a převádí v něm rozpoznanou řeč na text. Text můžete získat pomocí funkce zpětného volání – funkce, kterou definujete a předáte rozpoznávači. Pokaždé, když je rozpoznána řeč, funkce zpětného volání se zavolá. Přidejte následující kód, kterým definujete funkci zpětného volání a předáte ji rozpoznávači. Zároveň definujte funkci, která zpracuje text a vypíše jej do konzole:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Rozpoznávač začne naslouchat, až když jej výslovně spustíte. Přidejte následující kód, kterým spustíte rozpoznávání. Běží na pozadí, takže aplikace bude také potřebovat nekonečnou smyčku, která čeká, aby aplikace zůstala spuštěná.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Spusťte tuto aplikaci. Mluvte do mikrofonu a zvuk převedený na text se bude vypisovat do konzole.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Vyzkoušejte různé typy vět, včetně vět, ve kterých slova znějí stejně, ale mají různé významy. Pokud například mluvíte anglicky, řekněte „I want to buy two bananas and an apple too“ a všimněte si, že podle kontextu slova, nejen podle jeho zvuku, správně rozliší to, two a too.

> 💁 Tento kód najdete ve složce [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Váš program pro převod řeči na text funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->