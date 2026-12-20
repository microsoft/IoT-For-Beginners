# Klasificiranje slike pomoću klasifikatora slika temeljenog na IoT Edgeu - Wio Terminal

U ovom ćete dijelu lekcije upotrijebiti klasifikator slika koji se izvršava na uređaju IoT Edge.

## Upotreba klasifikatora IoT Edge

IoT uređaj može se preusmjeriti tako da upotrebljava klasifikator slika IoT Edge. URL klasifikatora slika je `http://<IP address or name>/image`, zamjenjujući `<IP address or name>` IP adresom ili nazivom računala na kojem se izvršava IoT Edge.

### Zadatak – upotreba klasifikatora IoT Edge

1. Otvorite projekt `fruit-quality-detector` ako već nije otvoren.

1. Klasifikator slika se izvršava kao REST API koji upotrebljava HTTP, a ne HTTPS, pa se poziv mora obaviti putem Wi-Fi klijenta koji podržava samo HTTP pozive. To znači da certifikat nije potreban. Izbrišite `CERTIFICATE` iz datoteke `config.h` .

1. URL za predviđanje u datoteci `config.h` treba ažurirati na novi URL. Možete izbrisati i `PREDICTION_KEY` jer nije potreban.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Zamijenite `<URL>` URL-om svojeg klasifikatora.

1. U datoteci `main.cpp`promijenite direktivu include za WiFi Client Secure tako da uvezete standardnu HTTP verziju:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Promijenite deklaraciju za `WiFiClient` tako da upotrebljava HTTP verziju:

    ```cpp
    WiFiClient client;
    ```

1. Odaberite redak koji postavlja certifikat za Wi-Fi klijent. Uklonite redak `client.setCACert(CERTIFICATE);` iz funkcije `connectWiFi` .

1. U funkciji `classifyImage` uklonite redak `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` koji postavlja ključ za predviđanje u zaglavlju.

1. Prenesite i pokrenite svoj kod. Usmjerite kameru prema voću i pritisnite gumb C. Rezultat će se prikazati u serijskom monitoru:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Ovaj kod možete pronaći u mapi [kod za klasifikaciju/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Program za klasifikaciju kvalitete voća uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->