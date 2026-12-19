# Ein Bild klassifizieren – Wio Terminal

In diesem Teil der Lektion sendest du das von der Kamera aufgenommene Bild an den Custom Vision-Dienst, um es klassifizieren zu lassen.

## Ein Bild klassifizieren

Der Custom Vision-Dienst verfügt über eine REST-API, die du vom Wio Terminal aus aufrufen kannst, um Bilder zu klassifizieren. Auf diese REST-API wird über eine HTTPS-Verbindung zugegriffen – eine sichere HTTP-Verbindung.

Bei der Kommunikation mit HTTPS-Endpunkten muss der Clientcode das öffentliche Schlüsselzertifikat vom angesprochenen Server anfordern und dieses verwenden, um den übertragenen Datenverkehr zu verschlüsseln. Dein Webbrowser erledigt das automatisch, Mikrocontroller jedoch nicht. Du musst dieses Zertifikat manuell anfordern und damit eine sichere Verbindung zur REST-API herstellen. Diese Zertifikate ändern sich nicht. Sobald du also ein Zertifikat hast, kannst du es fest in deiner Anwendung hinterlegen.

Diese Zertifikate enthalten öffentliche Schlüssel und müssen nicht geheim gehalten werden. Du kannst sie in deinem Quellcode verwenden und öffentlich teilen, zum Beispiel auf GitHub.

### Aufgabe – einen SSL-Client einrichten

1. Öffne das `fruit-quality-detector` app-Projekt, falls es nicht bereits geöffnet ist.

1. Öffne die `config.h` Header-Datei und füge Folgendes hinzu:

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

    Dies ist das *Microsoft Azure DigiCert Global Root G2-Zertifikat* – eines der Zertifikate, die von vielen Azure-Diensten weltweit verwendet werden.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Die Ausgabe führt das DigiCert Global Root G2-Zertifikat auf.

1. Öffne `main.cpp` und füge die folgende Include-Direktive hinzu:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Deklariere unter den Include-Direktiven eine Instanz von `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Diese Klasse enthält Code für die Kommunikation mit Webendpunkten über HTTPS.

1. Setze in der Methode `connectWiFi` den WiFiClientSecure so, dass er das DigiCert Global Root G2-Zertifikat verwendet:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Aufgabe – ein Bild klassifizieren

1. Füge die folgende Zeile als zusätzliche Zeile zur `lib_deps` Liste in der `platformio.ini` Datei hinzu:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Damit wird [ArduinoJson](https://arduinojson.org)importiert, eine Arduino-JSON-Bibliothek, mit der die JSON-Antwort der REST-API decodiert wird.

1. Füge in `config.h`Konstanten für die Vorhersage-URL und den Schlüssel des Custom Vision-Dienstes hinzu:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Ersetze `<PREDICTION_URL>` durch die Vorhersage-URL von Custom Vision. Ersetze `<PREDICTION_KEY>` durch den Vorhersageschlüssel.

1. Füge in `main.cpp`eine Include-Direktive für die ArduinoJson-Bibliothek hinzu:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Füge die folgende Funktion zu `main.cpp`hinzu, oberhalb der `buttonPressed` Funktion.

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

    Dieser Code beginnt mit der Deklaration eines `HTTPClient` – einer Klasse mit Methoden für die Interaktion mit REST-APIs. Anschließend verbindet er den Client mithilfe der `WiFiClientSecure` Instanz, die mit dem öffentlichen Azure-Schlüssel eingerichtet wurde, mit der Vorhersage-URL.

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

    Der wichtige Teil ist hier das `predictions` Array. Es enthält die Vorhersagen, wobei jeder Eintrag für ein Tag den Tagnamen und die Wahrscheinlichkeit enthält. Die zurückgegebenen Wahrscheinlichkeiten sind Fließkommazahlen zwischen 0 und 1. Dabei entspricht 0 einer Wahrscheinlichkeit von 0 %, dass das Tag zutrifft, und 1 einer Wahrscheinlichkeit von 100 %.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. Ersetze in der `buttonPressed` Funktion entweder den Code, der auf der SD-Karte speichert, durch einen Aufruf von `classifyImage`oder füge diesen nach dem Schreiben des Bildes hinzu, aber **bevor** der Puffer gelöscht wird:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Wenn du den Code zum Speichern auf der SD-Karte ersetzt, kannst du deinen Code bereinigen und die Funktionen `setupSDCard` und `saveToSDCard` entfernen.

1. Lade deinen Code hoch und führe ihn aus. Richte die Kamera auf etwas Obst und drücke die C-Taste. Die Ausgabe wird im seriellen Monitor angezeigt:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Das aufgenommene Bild und diese Werte kannst du im Tab **Vorhersagen** in Custom Vision sehen.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/de/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Diesen Code findest du im Ordner [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 Dein Programm zur Klassifizierung der Fruchtqualität war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->