# Publikovanie teploty – Wio Terminal

V tejto časti lekcie budete cez MQTT publikovať hodnoty teploty zaznamenané zariadením Wio Terminal, aby sa neskôr dali použiť na výpočet GDD.

## Publikovanie teploty

Po načítaní teploty ju možno publikovať cez MQTT do nejakého „serverového“ kódu, ktorý hodnoty načíta a uloží, aby sa dali použiť na výpočet GDD. Mikrokontroléry po vybalení nenačítavajú čas z internetu ani ho nesledujú pomocou hodín reálneho času. Zariadenie treba na to naprogramovať, ak má potrebný hardvér.

Aby sme túto lekciu zjednodušili, čas sa nebude odosielať spolu s údajmi zo snímača. Serverový kód ho môže pridať neskôr po prijatí správ.

### Úloha

Naprogramujte zariadenie tak, aby publikovalo údaje o teplote.

1. Otvorte projekt `temperature-sensor` Wio Terminal

1. Zopakujte kroky z lekcie 4 na pripojenie k MQTT a odosielanie telemetrie. Použijete rovnaký verejný broker Mosquitto.

    Postupujte takto:

    - Pridajte knižnice Seeed WiFi a MQTT do `.ini` súboru
    - Pridajte konfiguračný súbor a kód na pripojenie k Wi-Fi
    - Pridajte kód na pripojenie k brokeru MQTT
    - Pridajte kód na publikovanie telemetrie

    > ⚠️ V prípade potreby si pozrite [pokyny na pripojenie k MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) a [pokyny na odosielanie telemetrie](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) z lekcie 4.

1. Uistite sa, že `CLIENT_NAME` v `config.h` hlavičkovom súbore zodpovedá tomuto projektu:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. V telemetrii namiesto hodnoty svetla odošlite hodnotu teploty načítanú zo snímača DHT vo vlastnosti dokumentu JSON s názvom `temperature` zmenou `loop` funkcie v `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Hodnotu teploty netreba načítavať veľmi často – v krátkom čase sa veľmi nezmení, preto nastavte `delay` v `loop` funkcii na 10 minút:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funkcia `delay` prijíma čas v milisekundách, preto sa na uľahčenie čítania hodnota zadáva ako výsledok výpočtu. V sekunde je 1 000 ms, v minúte 60 s, takže 10 × (60 s v minúte) × (1 000 ms v sekunde) predstavuje oneskorenie 10 minút.

1. Nahrajte tento program do zariadenia Wio Terminal a pomocou sériového monitora sledujte odosielanie teploty brokeru MQTT.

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

> 💁 Tento kód nájdete v priečinku [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Úspešne ste publikovali teplotu zo svojho zariadenia ako telemetriu.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->