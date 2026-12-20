# Publicarea temperaturii - Wio Terminal

În această parte a lecției, vei publica prin MQTT valorile temperaturii detectate de Wio Terminal, pentru a putea fi folosite ulterior la calcularea GDD.

## Publicarea temperaturii

După ce temperatura a fost citită, aceasta poate fi publicată prin MQTT către un cod de „server” care va citi valorile și le va stoca, pregătite pentru a fi folosite la calcularea GDD. Microcontrolerele nu citesc ora de pe internet și nu țin evidența timpului cu un ceas în timp real din fabrică; dispozitivul trebuie programat să facă acest lucru, presupunând că are componentele hardware necesare.

Pentru a simplifica lucrurile în această lecție, ora nu va fi trimisă împreună cu datele senzorului; în schimb, codul de server o poate adăuga ulterior, când primește mesajele.

### Sarcină

Programează dispozitivul să publice datele despre temperatură.

1. Deschide `temperature-sensor` proiectul Wio Terminal

1. Repetă pașii din lecția 4 pentru a te conecta la MQTT și a trimite date de telemetrie. Vei folosi același broker public Mosquitto.

    Pașii sunt următorii:

    - Adaugă bibliotecile Seeed WiFi și MQTT în `.ini` fișier
    - Adaugă fișierul de configurare și codul pentru conectarea la WiFi
    - Adaugă codul pentru conectarea la brokerul MQTT
    - Adaugă codul pentru publicarea datelor de telemetrie

    > ⚠️ Dacă este necesar, consultă [instrucțiunile pentru conectarea la MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) și [instrucțiunile pentru trimiterea datelor de telemetrie](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) din lecția 4.

1. Asigură-te că `CLIENT_NAME` din `config.h` fișierul antet corespunde acestui proiect:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Pentru datele de telemetrie, în loc să trimiți o valoare a luminii, trimite valoarea temperaturii citite de senzorul DHT într-o proprietate a documentului JSON numită `temperature` schimbând funcția `loop` din `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Valoarea temperaturii nu trebuie citită foarte des — nu se va schimba mult într-un interval scurt, așa că setează `delay` în `loop` funcția la 10 minute:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funcția `delay` primește timpul în milisecunde, așa că, pentru a facilita citirea valorii, aceasta este transmisă ca rezultat al unui calcul. Sunt 1.000 ms într-o secundă și 60 s într-un minut, deci 10 x (60 s într-un minut) x (1.000 ms într-o secundă) rezultă o întârziere de 10 minute.

1. Încarcă acest cod pe Wio Terminal și folosește monitorul serial pentru a vedea temperatura trimisă către brokerul MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Poți găsi acest cod în dosarul [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Ai publicat cu succes temperatura ca date de telemetrie de pe dispozitivul tău.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->