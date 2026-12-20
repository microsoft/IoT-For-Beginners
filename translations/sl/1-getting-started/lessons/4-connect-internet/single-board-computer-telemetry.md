# Upravljajte svojo nočno svetilko prek interneta – virtualna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste s svojega Raspberry Pi ali virtualne naprave IoT posredniku MQTT poslali telemetrijo z ravnmi svetlobe.

## Objavljanje telemetrije

Naslednji korak je, da ustvarite dokument JSON s telemetrijo in ga pošljete posredniku MQTT.

### Naloga

Objavite telemetrijo posredniku MQTT.

1. Odprite projekt nočne svetilke v VS Code.

1. Če uporabljate virtualno napravo IoT, poskrbite, da terminal izvaja virtualno okolje. Če uporabljate Raspberry Pi, virtualnega okolja ne boste uporabljali.

1. Dodajte naslednji uvoz v `app.py` datoteko:

    ```python
    import json
    ```

    Knjižnica `json` se uporablja za kodiranje telemetrije v dokument JSON.

1. Dodajte naslednje za `client_name` deklaracijo:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Vrednost `client_telemetry_topic` je tema MQTT, na katero bo naprava objavljala ravni svetlobe.

1. Zamenjajte vsebino zanke `while True:` na koncu datoteke z naslednjim:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Ta koda zapakira raven svetlobe v dokument JSON in ga objavi posredniku MQTT. Nato počaka, da zmanjša pogostost pošiljanja sporočil.

1. Kodo zaženite enako kot kodo iz prejšnjega dela naloge. Če uporabljate virtualno napravo IoT, poskrbite, da se izvaja aplikacija CounterFit ter da sta svetlobni senzor in LED-dioda ustvarjena na pravilnih nožicah.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 To kodo najdete v mapi [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ali v mapi [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) mapi.

😀 Uspešno ste poslali telemetrijo iz svoje naprave.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->