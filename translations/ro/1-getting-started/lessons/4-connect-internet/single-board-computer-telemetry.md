# Controlează-ți lumina de veghe prin Internet - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, vei trimite telemetrie cu nivelurile de lumină de la Raspberry Pi sau dispozitivul IoT virtual către un broker MQTT.

## Publicarea telemetriei

Următorul pas este să creezi un document JSON cu telemetria și să-l trimiți brokerului MQTT.

### Sarcină

Publică telemetria către brokerul MQTT.

1. Deschide proiectul pentru lumina de veghe în VS Code.

1. Dacă folosești un dispozitiv IoT virtual, asigură-te că terminalul rulează mediul virtual. Dacă folosești un Raspberry Pi, nu vei folosi un mediu virtual.

1. Adaugă următorul import în partea de sus a `app.py` fișierului:

    ```python
    import json
    ```

    Biblioteca `json` este folosită pentru a codifica telemetria ca document JSON.

1. Adaugă următoarele după declarația `client_name` :

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Subiectul `client_telemetry_topic` este subiectul MQTT pe care dispozitivul va publica nivelurile de lumină.

1. Înlocuiește conținutul `while True:` buclei de la sfârșitul fișierului cu următoarele:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Acest cod include nivelul de lumină într-un document JSON și îl publică brokerului MQTT. Apoi face o pauză pentru a reduce frecvența trimiterii mesajelor.

1. Rulează codul în același mod în care ai rulat codul din partea anterioară a temei. Dacă folosești un dispozitiv IoT virtual, asigură-te că aplicația CounterFit rulează și că senzorul de lumină și LED-ul au fost create pe pinii corecți.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Poți găsi acest cod în folderul [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) sau în folderul [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Ai trimis cu succes telemetrie de la dispozitivul tău.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->