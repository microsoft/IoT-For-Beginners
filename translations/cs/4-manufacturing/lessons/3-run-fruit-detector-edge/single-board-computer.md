# Klasifikace obrázku pomocí klasifikátoru obrázků založeného na IoT Edge – virtuální hardware IoT a Raspberry Pi

V této části lekce použijete klasifikátor obrázků spuštěný na zařízení IoT Edge.

## Použití klasifikátoru IoT Edge

Zařízení IoT lze přesměrovat tak, aby používalo klasifikátor obrázků IoT Edge. Adresa URL klasifikátoru obrázků je `http://<IP address or name>/image`, nahraďte `<IP address or name>` adresou IP nebo názvem hostitele počítače, na kterém běží IoT Edge.

Knihovna Pythonu pro Custom Vision funguje pouze s modely hostovanými v cloudu, nikoli s modely hostovanými na IoT Edge. To znamená, že ke klasifikátoru budete muset přistupovat pomocí rozhraní REST API.

### Úkol – použití klasifikátoru IoT Edge

1. Otevřete `fruit-quality-detector` projekt ve VS Code, pokud už není otevřený. Pokud používáte virtuální zařízení IoT, ujistěte se, že je aktivováno virtuální prostředí.

1. Otevřete `app.py` soubor a odstraňte příkazy import z `azure.cognitiveservices.vision.customvision.prediction` a `msrest.authentication`.

1. Přidejte následující příkaz import na začátek souboru:

    ```python
    import requests
    ```

1. Odstraňte veškerý kód za uložením obrázku do souboru, od `image_file.write(image.read())` až do konce souboru.

1. Přidejte na konec souboru následující kód:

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

    Nahraďte `<URL>` adresou URL vašeho klasifikátoru.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Spusťte kód a namiřte kameru na nějaké ovoce nebo odpovídající sadu obrázků, případně na ovoce viditelné na webové kameře, pokud používáte virtuální hardware IoT. Výstup se zobrazí v konzoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Tento kód najdete ve složce [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) nebo ve složce [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Program klasifikátoru kvality ovoce úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->