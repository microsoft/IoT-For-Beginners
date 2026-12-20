# Klasifikace obrázků pomocí klasifikátoru obrázků založeného na IoT Edge – Wio Terminal

V této části lekce použijete klasifikátor obrázků spuštěný na zařízení IoT Edge.

## Použití klasifikátoru IoT Edge

Zařízení IoT lze přesměrovat tak, aby používalo klasifikátor obrázků IoT Edge. Adresa URL klasifikátoru obrázků je `http://<IP address or name>/image`, přičemž nahraďte `<IP address or name>` adresou IP nebo názvem hostitele počítače, na kterém běží IoT Edge.

### Úkol – použití klasifikátoru IoT Edge

1. Otevřete `fruit-quality-detector` projekt aplikace, pokud už není otevřený.

1. Klasifikátor obrázků běží jako REST API přes HTTP, nikoli HTTPS, takže volání musí používat klienta Wi-Fi, který podporuje pouze volání HTTP. To znamená, že certifikát není potřeba. Odstraňte `CERTIFICATE` ze souboru `config.h` .

1. Predikční URL v `config.h` je třeba aktualizovat na novou URL. Můžete také odstranit `PREDICTION_KEY` , protože není potřeba.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL svého klasifikátoru.

1. V `main.cpp`změňte direktivu include pro WiFi Client Secure tak, aby importovala standardní verzi HTTP:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Změňte deklaraci `WiFiClient` na verzi HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Vyberte řádek, který nastavuje certifikát v klientovi Wi-Fi. Odstraňte řádek `client.setCACert(CERTIFICATE);` ze souboru `connectWiFi` funkce.

1. Ve `classifyImage` funkci odstraňte `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` řádek, který nastavuje predikční klíč v hlavičce.

1. Nahrajte a spusťte kód. Namiřte kameru na nějaké ovoce a stiskněte tlačítko C. Výstup uvidíte v sériovém monitoru:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Tento kód najdete ve složce [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Program klasifikátoru kvality ovoce úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->