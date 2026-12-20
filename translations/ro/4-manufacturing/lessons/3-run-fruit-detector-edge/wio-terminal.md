# Clasificarea unei imagini folosind un clasificator de imagini bazat pe IoT Edge - Wio Terminal

În această parte a lecției, veți folosi clasificatorul de imagini care rulează pe dispozitivul IoT Edge.

## Folosiți clasificatorul IoT Edge

Dispozitivul IoT poate fi redirecționat pentru a utiliza clasificatorul de imagini IoT Edge. URL-ul clasificatorului de imagini este `http://<IP address or name>/image`, înlocuind `<IP address or name>` cu adresa IP sau numele gazdei computerului pe care rulează IoT Edge.

### Sarcină - folosiți clasificatorul IoT Edge

1. Deschideți `fruit-quality-detector` proiectul aplicației, dacă nu este deja deschis.

1. Clasificatorul de imagini rulează ca API REST folosind HTTP, nu HTTPS, așa că apelul trebuie să utilizeze un client WiFi care funcționează doar cu apeluri HTTP. Aceasta înseamnă că certificatul nu este necesar. Ștergeți `CERTIFICATE` din fișierul `config.h` .

1. URL-ul de predicție din fișierul `config.h` trebuie actualizat la noul URL. De asemenea, puteți șterge `PREDICTION_KEY` deoarece nu este necesar.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Înlocuiți `<URL>` cu URL-ul clasificatorului.

1. În `main.cpp`, schimbați directiva include pentru WiFi Client Secure, astfel încât să importe versiunea HTTP standard:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Schimbați declarația pentru `WiFiClient` astfel încât să fie versiunea HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Selectați linia care setează certificatul pentru clientul WiFi. Eliminați linia `client.setCACert(CERTIFICATE);` din funcția `connectWiFi` .

1. În funcția `classifyImage` , eliminați linia `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` care setează cheia de predicție în antet.

1. Încărcați și rulați codul. Îndreptați camera spre niște fructe și apăsați butonul C. Veți vedea rezultatul în monitorul serial:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Puteți găsi acest cod în dosarul [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Programul de clasificare a calității fructelor a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->