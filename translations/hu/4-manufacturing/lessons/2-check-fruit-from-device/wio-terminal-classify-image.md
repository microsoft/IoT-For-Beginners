# Kép osztályozása – Wio Terminal

A lecke ezen részében elküldöd a kamera által rögzített képet a Custom Vision szolgáltatásnak osztályozásra.

## Kép osztályozása

A Custom Vision szolgáltatásnak van egy REST API-ja, amelyet a Wio Terminalról hívhatsz meg képek osztályozására. Ez a REST API HTTPS-kapcsolaton keresztül érhető el – ez egy biztonságos HTTP-kapcsolat.

HTTPS-végpontok használatakor az ügyfélkódnak le kell kérnie az elérni kívánt szerver nyilvános kulcsú tanúsítványát, majd ezt kell használnia az általa küldött forgalom titkosításához. A webböngésződ ezt automatikusan elvégzi, a mikrokontrollerek azonban nem. Ezt a tanúsítványt manuálisan kell lekérned, majd biztonságos kapcsolatot kell létrehoznod vele a REST API-hoz. Ezek a tanúsítványok nem változnak, így ha már rendelkezel egy tanúsítvánnyal, azt keménykódolhatod az alkalmazásodban.

Ezek a tanúsítványok nyilvános kulcsokat tartalmaznak, és nem kell őket biztonságban tartani. Használhatod őket a forráskódodban, és nyilvánosan megoszthatod olyan helyeken, mint a GitHub.

### Feladat – SSL-ügyfél beállítása

1. Nyisd meg a `fruit-quality-detector` app projektet, ha még nincs megnyitva.

1. Nyisd meg a `config.h` fejlécfájlt, és add hozzá a következőt:

    ```cpp
    const char *CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQAueRcfuAIek/4tmDg0xQwDANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwNjCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBALVGARl56bx3KBUSGuPc4H5uoNFkFH4e7pvTCxRi4j/+z+Xb\r\n"
        "wjEz+5CipDOqjx9/jWjskL5dk7PaQkzItidsAAnDCW1leZBOIi68Lff1bjTeZgMY\r\n"
        "iwdRd3Y39b/lcGpiuP2d23W95YHkMMT8IlWosYIX0f4kYb62rphyfnAjYb/4Od99\r\n"
        "ThnhlAxGtfvSbXcBVIKCYfZgqRvV+5lReUnd1aNjRYVzPOoifgSx2fRyy1+pO1Uz\r\n"
        "aMMNnIOE71bVYW0A1hr19w7kOb0KkJXoALTDDj1ukUEDqQuBfBxReL5mXiu1O7WG\r\n"
        "0vltg0VZ/SZzctBsdBlx1BkmWYBW261KZgBivrql5ELTKKd8qgtHcLQA5fl6JB0Q\r\n"
        "gs5XDaWehN86Gps5JW8ArjGtjcWAIP+X8CQaWfaCnuRm6Bk/03PQWhgdi84qwA0s\r\n"
        "sRfFJwHUPTNSnE8EiGVk2frt0u8PG1pwSQsFuNJfcYIHEv1vOzP7uEOuDydsmCjh\r\n"
        "lxuoK2n5/2aVR3BMTu+p4+gl8alXoBycyLmj3J/PUgqD8SL5fTCUegGsdia/Sa60\r\n"
        "N2oV7vQ17wjMN+LXa2rjj/b4ZlZgXVojDmAjDwIRdDUujQu0RVsJqFLMzSIHpp2C\r\n"
        "Zp7mIoLrySay2YYBu7SiNwL95X6He2kS8eefBBHjzwW/9FxGqry57i71c2cDAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQU1cFnOsKjnfR3UltZEjgp5lVou6UwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQB2oWc93fB8esci/8esixj++N22meiGDjgF\r\n"
        "+rA2LUK5IOQOgcUSTGKSqF9lYfAxPjrqPjDCUPHCURv+26ad5P/BYtXtbmtxJWu+\r\n"
        "cS5BhMDPPeG3oPZwXRHBJFAkY4O4AF7RIAAUW6EzDflUoDHKv83zOiPfYGcpHc9s\r\n"
        "kxAInCedk7QSgXvMARjjOqdakor21DTmNIUotxo8kHv5hwRlGhBJwps6fEVi1Bt0\r\n"
        "trpM/3wYxlr473WSPUFZPgP1j519kLpWOJ8z09wxay+Br29irPcBYv0GMXlHqThy\r\n"
        "8y4m/HyTQeI2IMvMrQnwqPpY+rLIXyviI2vLoI+4xKE4Rn38ZZ8m\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

    Ez a *Microsoft Azure DigiCert Global Root G2 tanúsítvány* – ez egyike azoknak a tanúsítványoknak, amelyeket világszerte számos Azure-szolgáltatás használ.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > A kimenet felsorolja a DigiCert Global Root G2 tanúsítványt.

1. Nyisd meg a `main.cpp` fájlt, és add hozzá a következő include direktívát:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Az include direktívák alatt deklarálj egy példányt ebből: `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Ez az osztály HTTPS-en keresztül webes végpontokkal való kommunikációhoz tartalmaz kódot.

1. A `connectWiFi` metódusban állítsd be, hogy a WiFiClientSecure a DigiCert Global Root G2 tanúsítványt használja:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Feladat – kép osztályozása

1. Add hozzá a következőt új sorként a `lib_deps` listához a `platformio.ini` fájlban:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ez importálja a [ArduinoJson](https://arduinojson.org)könyvtárat, egy Arduino JSON-könyvtárat, amelyet a REST API JSON-válaszának dekódolására fogsz használni.

1. A `config.h`fájlban add meg a Custom Vision szolgáltatás előrejelzési URL-jét és kulcsát tartalmazó konstansokat:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Cseréld le ezt: `<PREDICTION_URL>` a Custom Vision előrejelzési URL-jére. Cseréld le ezt: `<PREDICTION_KEY>` az előrejelzési kulcsra.

1. A `main.cpp`fájlban adj hozzá egy include direktívát az ArduinoJson könyvtárhoz:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Add hozzá a következő függvényt a `main.cpp`fájlhoz, a `buttonPressed` függvény elé.

    ```cpp
    void classifyImage(byte *buffer, uint32_t length)
    {
        HTTPClient httpClient;
        httpClient.begin(client, PREDICTION_URL);
        httpClient.addHeader("Content-Type", "application/octet-stream");
        httpClient.addHeader("Prediction-Key", PREDICTION_KEY);
    
        int httpResponseCode = httpClient.POST(buffer, length);
    
        if (httpResponseCode == 200)
        {
            String result = httpClient.getString();
    
            DynamicJsonDocument doc(1024);
            deserializeJson(doc, result.c_str());
    
            JsonObject obj = doc.as<JsonObject>();
            JsonArray predictions = obj["predictions"].as<JsonArray>();
    
            for(JsonVariant prediction : predictions) 
            {
                String tag = prediction["tagName"].as<String>();
                float probability = prediction["probability"].as<float>();
    
                char buff[32];
                sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
                Serial.println(buff);
            }
        }
    
        httpClient.end();
    }
    ```

    Ez a kód először deklarál egy `HTTPClient` osztályt, amely a REST API-kkal való interakcióhoz szükséges metódusokat tartalmazza. Ezután az ügyfelet a `WiFiClientSecure` példány használatával csatlakoztatja az előrejelzési URL-hez; ezt az Azure nyilvános kulcsával állítottuk be.

    Once connected, it sends headers - information about the upcoming request that will be made against the REST API. The `Content-Type` header indicates the API call will send raw binary data, the `Prediction-Key` header passes the Custom Vision prediction key.

    Next a POST request is made to the HTTP client, uploading a byte array. This will contain the JPEG image captured from the camera when this function is called.

    > 💁 POST request are meant for sending data, and getting a response. There are other request types such as GET requests that retrieve data. GET requests are used by your web browser to load web pages.

    The POST request returns a response status code. These are well-defined values, with 200 meaning **OK** - the POST request was successful.

    > 💁 You can see all the response status codes in the [List of HTTP status codes page on Wikipedia](https://wikipedia.org/wiki/List_of_HTTP_status_codes)

    If a 200 is returned, the result is read from the HTTP client. This is a text response from the REST API with the results of the prediction as a JSON document. The JSON is in the following format:

    ```jSON
    {
        "id":"45d614d3-7d6f-47e9-8fa2-04f237366a16",
        "project":"135607e5-efac-4855-8afb-c93af3380531",
        "iteration":"04f1c1fa-11ec-4e59-bb23-4c7aca353665",
        "created":"2021-06-10T17:58:58.959Z",
        "predictions":[
            {
                "probability":0.5582016,
                "tagId":"05a432ea-9718-4098-b14f-5f0688149d64",
                "tagName":"ripe"
            },
            {
                "probability":0.44179836,
                "tagId":"bb091037-16e5-418e-a9ea-31c6a2920f17",
                "tagName":"unripe"
            }
        ]
    }
    ```

    Itt a legfontosabb rész a `predictions` tömb. Ez tartalmazza az előrejelzéseket: minden címkéhez egy bejegyzés tartozik, amely tartalmazza a címke nevét és valószínűségét. A visszaadott valószínűségek 0 és 1 közötti lebegőpontos számok; a 0 azt jelenti, hogy 0% az esélye a címkével való egyezésnek, az 1 pedig azt, hogy 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. A `buttonPressed` függvényben vagy cseréld le az SD-kártyára mentő kódot a `classifyImage`függvény meghívására, vagy add hozzá a kép mentése után, de **mielőtt** törlöd a puffert:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Ha lecseréled az SD-kártyára mentő kódot, egyszerűsítheted a kódot az alábbi függvények `setupSDCard` és `saveToSDCard` eltávolításával.

1. Töltsd fel és futtasd a kódot. Irányítsd a kamerát valamilyen gyümölcsre, és nyomd meg a C gombot. A kimenetet a soros monitoron láthatod:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Az elkészült képet, valamint ezeket az értékeket a Custom Vision **Predictions** lapján láthatod.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/hu/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> Ezt a kódot a [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) mappában találod.

😀 Sikeresen elkészítetted a gyümölcsminőséget osztályozó programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->