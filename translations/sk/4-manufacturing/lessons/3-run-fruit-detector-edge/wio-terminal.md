# Klasifikácia obrázka pomocou klasifikátora obrázkov založeného na IoT Edge – Wio Terminal

V tejto časti lekcie použijete klasifikátor obrázkov spustený na zariadení IoT Edge.

## Použitie klasifikátora IoT Edge

Zariadenie IoT možno presmerovať tak, aby používalo klasifikátor obrázkov IoT Edge. Adresa URL klasifikátora obrázkov je `http://<IP address or name>/image`, pričom nahraďte `<IP address or name>` IP adresou alebo názvom hostiteľa počítača, na ktorom je spustený IoT Edge.

### Úloha – použitie klasifikátora IoT Edge

1. Otvorte `fruit-quality-detector` projekt aplikácie, ak už nie je otvorený.

1. Klasifikátor obrázkov je spustený ako REST API s použitím HTTP, nie HTTPS, takže volanie musí používať klienta WiFi, ktorý podporuje iba volania HTTP. Certifikát preto nie je potrebný. Odstráňte `CERTIFICATE` z `config.h` súboru.

1. Adresa URL predikcie v súbore `config.h` sa musí aktualizovať na novú adresu URL. Môžete tiež odstrániť `PREDICTION_KEY` pretože to nie je potrebné.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL svojho klasifikátora.

1. V súbore `main.cpp`zmeňte direktívu include pre WiFi Client Secure tak, aby importovala štandardnú verziu HTTP:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Zmeňte deklaráciu `WiFiClient` na verziu HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Vyberte riadok, ktorý nastavuje certifikát v klientovi WiFi. Odstráňte riadok `client.setCACert(CERTIFICATE);` z funkcie `connectWiFi` .

1. Vo funkcii `classifyImage` odstráňte riadok `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` ktorý nastavuje kľúč predikcie v hlavičke.

1. Nahrajte a spustite kód. Namierte kameru na ovocie a stlačte tlačidlo C. Výstup sa zobrazí v sériovom monitore:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Tento kód nájdete v priečinku [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Program na klasifikáciu kvality ovocia úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->