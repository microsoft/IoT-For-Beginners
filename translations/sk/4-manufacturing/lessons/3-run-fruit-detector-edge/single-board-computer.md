# Klasifikácia obrázka pomocou klasifikátora obrázkov založeného na IoT Edge – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie použijete klasifikátor obrázkov spustený na zariadení IoT Edge.

## Použitie klasifikátora IoT Edge

Zariadenie IoT možno presmerovať tak, aby používalo klasifikátor obrázkov IoT Edge. URL adresa klasifikátora obrázkov je `http://<IP address or name>/image`, pričom `<IP address or name>` nahraďte IP adresou alebo názvom hostiteľa počítača, na ktorom je spustený IoT Edge.

Knižnica Pythonu pre Custom Vision funguje iba s modelmi hostovanými v cloude, nie s modelmi hostovanými v IoT Edge. To znamená, že na volanie klasifikátora budete musieť použiť rozhranie REST API.

### Úloha – použitie klasifikátora IoT Edge

1. Otvorte `fruit-quality-detector` projekt vo VS Code, ak ešte nie je otvorený. Ak používate virtuálne zariadenie IoT, skontrolujte, či je aktivované virtuálne prostredie.

1. Otvorte `app.py` súbor a odstráňte príkazy import z `azure.cognitiveservices.vision.customvision.prediction` a `msrest.authentication`.

1. Na začiatok súboru pridajte nasledujúci príkaz import:

    ```python
    import requests
    ```

1. Odstráňte všetok kód po uložení obrázka do súboru, počnúc `image_file.write(image.read())` až po koniec súboru.

1. Na koniec súboru pridajte nasledujúci kód:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Nahraďte `<URL>` URL adresou svojho klasifikátora.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Spustite kód tak, aby kamera snímala nejaké ovocie alebo vhodnú súpravu obrázkov, prípadne aby bolo ovocie viditeľné na webovej kamere, ak používate virtuálny hardvér IoT. Výstup sa zobrazí v konzole:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Tento kód nájdete v priečinku [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) alebo [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) priečinku.

😀 Program na klasifikáciu kvality ovocia úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->