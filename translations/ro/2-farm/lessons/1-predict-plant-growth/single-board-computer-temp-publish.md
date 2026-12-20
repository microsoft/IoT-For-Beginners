# Publicarea temperaturii - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, vei publica prin MQTT valorile temperaturii detectate de Raspberry Pi sau de dispozitivul IoT virtual, astfel încât acestea să poată fi folosite ulterior pentru a calcula GDD.

## Publicarea temperaturii

După ce temperatura a fost citită, aceasta poate fi publicată prin MQTT către un anumit cod de „server”, care va citi valorile și le va stoca pentru a fi folosite la calcularea GDD.

### Sarcină - publicarea temperaturii

Programează dispozitivul să publice datele despre temperatură.

1. Deschide `temperature-sensor` proiectul aplicației dacă nu este deja deschis

1. Repetă pașii pe care i-ai urmat în lecția 4 pentru a te conecta la MQTT și a trimite telemetrie. Vei folosi același broker public Mosquitto.

    Pașii sunt următorii:

    - Adaugă pachetul pip MQTT
    - Adaugă codul pentru conectarea la brokerul MQTT
    - Adaugă codul pentru publicarea telemetriei

    > ⚠️ Consultă [instrucțiunile pentru conectarea la MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) și [instrucțiunile pentru trimiterea telemetriei](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) din lecția 4, dacă este nevoie.

1. Asigură-te că `client_name` reflectă numele acestui proiect:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Pentru telemetrie, în loc să trimiți o valoare a luminii, trimite valoarea temperaturii citită de la senzorul DHT într-o proprietate a documentului JSON numită `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Valoarea temperaturii nu trebuie citită foarte des — nu se va schimba prea mult într-un interval scurt, așa că setează `time.sleep` la 10 minute:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funcția `sleep` primește timpul în secunde, așa că, pentru a facilita citirea valorii, aceasta este transmisă ca rezultat al unui calcul. Într-un minut sunt 60 s, deci 10 × (60 s într-un minut) reprezintă o întârziere de 10 minute.

1. Rulează codul la fel cum ai rulat codul din partea anterioară a temei. Dacă folosești un dispozitiv IoT virtual, asigură-te că aplicația CounterFit rulează și că senzorii de umiditate și de temperatură au fost creați pe pinii corecți.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Poți găsi acest cod în folderul [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) sau în folderul [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Ai publicat cu succes temperatura ca telemetrie de pe dispozitivul tău.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->