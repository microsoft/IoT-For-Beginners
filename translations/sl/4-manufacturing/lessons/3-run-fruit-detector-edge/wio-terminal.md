# Razvrščanje slik s klasifikatorjem slik na osnovi IoT Edge – Wio Terminal

V tem delu lekcije boste uporabili klasifikator slik, ki se izvaja v napravi IoT Edge.

## Uporaba klasifikatorja IoT Edge

Napravo IoT je mogoče preusmeriti tako, da uporablja klasifikator slik IoT Edge. URL klasifikatorja slik je `http://<IP address or name>/image`, pri čemer `<IP address or name>` zamenjate z naslovom IP ali imenom gostitelja računalnika, v katerem se izvaja IoT Edge.

### Naloga – uporaba klasifikatorja IoT Edge

1. Odprite projekt aplikacije `fruit-quality-detector` če še ni odprt.

1. Klasifikator slik se izvaja kot REST API prek HTTP, ne HTTPS, zato mora klic uporabljati odjemalca WiFi, ki podpira samo klice HTTP. To pomeni, da potrdilo ni potrebno. Izbrišite `CERTIFICATE` iz `config.h` datoteke.

1. Napovedni URL v `config.h` datoteki je treba posodobiti na novi URL. Izbrišete lahko tudi `PREDICTION_KEY` saj to ni potrebno.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Zamenjajte `<URL>` z URL-jem svojega klasifikatorja.

1. V `main.cpp`spremenite direktivo include za WiFi Client Secure, da uvozite standardno različico HTTP:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Spremenite deklaracijo `WiFiClient` tako, da bo uporabljala različico HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Izberite vrstico, ki nastavi potrdilo v odjemalcu WiFi. Odstranite vrstico `client.setCACert(CERTIFICATE);` iz `connectWiFi` funkcije.

1. V `classifyImage` funkciji odstranite `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` vrstico, ki v glavi nastavi napovedni ključ.

1. Naložite in zaženite svojo kodo. Usmerite kamero proti sadju in pritisnite gumb C. Izhod boste videli na serijskem monitorju:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 To kodo najdete v mapi [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) mapi.

😀 Program za razvrščanje kakovosti sadja je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->