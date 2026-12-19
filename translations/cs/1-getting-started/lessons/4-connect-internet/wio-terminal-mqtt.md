# Ovládejte své noční světlo přes internet – Wio Terminal

Zařízení IoT je třeba naprogramovat tak, aby komunikovalo se *test.mosquitto.org* a pomocí MQTT odesílalo telemetrické údaje s hodnotou naměřenou světelným senzorem a přijímalo příkazy k ovládání LED.

V této části lekce připojíte svůj Wio Terminal k brokeru MQTT.

## Nainstalujte knihovny Arduino pro Wi-Fi a MQTT

Ke komunikaci s brokerem MQTT je třeba nainstalovat některé knihovny Arduino, které umožní používat čip Wi-Fi ve Wio Terminalu a komunikovat přes MQTT. Při vývoji pro zařízení Arduino můžete využít širokou škálu knihoven obsahujících open-source kód, které nabízejí nespočet funkcí. Společnost Seeed vydává knihovny pro Wio Terminal, které mu umožňují komunikovat přes Wi-Fi. Jiní vývojáři vytvořili knihovny pro komunikaci s brokery MQTT; tyto knihovny budete používat ve svém zařízení.

Tyto knihovny jsou poskytovány jako zdrojový kód, který lze automaticky importovat do PlatformIO a zkompilovat pro vaše zařízení. Knihovny Arduino tak budou fungovat na všech zařízeních podporujících framework Arduino, pokud mají potřebný specifický hardware. Některé knihovny, například knihovny Seeed WiFi, jsou určené pro konkrétní hardware.

Knihovny lze nainstalovat globálně a v případě potřeby zkompilovat, nebo je nainstalovat do konkrétního projektu. V tomto úkolu budou knihovny nainstalovány do projektu.

✅ Více o správě knihoven a o tom, jak knihovny vyhledávat a instalovat, se dozvíte v [dokumentaci knihoven PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Úkol – instalace knihoven Arduino pro Wi-Fi a MQTT

Nainstalujte knihovny Arduino.

1. Otevřete ve VS Code projekt nočního světla.

1. Na konec souboru `platformio.ini` přidejte následující:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Tím se importují knihovny Seeed WiFi. Syntaxe `@ <number>` odkazuje na konkrétní číslo verze knihovny.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Přidejte následující do `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Tím se importuje [PubSubClient](https://github.com/knolleary/pubsubclient), klient MQTT pro Arduino

## Připojení k Wi-Fi

Nyní lze Wio Terminal připojit k Wi-Fi.

### Úkol – připojení k Wi-Fi

Připojte Wio Terminal k Wi-Fi.

1. Vytvořte nový soubor ve složce `src` s názvem `config.h`. Můžete to udělat tak, že vyberete `src` nebo `main.cpp` a v průzkumníku vyberete tlačítko **Nový soubor** . Toto tlačítko se zobrazí pouze tehdy, když najedete kurzorem na průzkumníka.

    ![Tlačítko pro vytvoření nového souboru](../../../../../translated_images/cs/vscode-new-file-button.182702340fe6723c.webp)

1. Do tohoto souboru přidejte následující kód a definujte konstanty s přihlašovacími údaji k vaší Wi-Fi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Nahraďte `<SSID>` názvem SSID vaší sítě Wi-Fi. Nahraďte `<PASSWORD>` heslem k vaší síti Wi-Fi.

1. Otevřete `main.cpp` soubor

1. Na začátek souboru přidejte následující `#include` direktivy:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Tím se zahrnou hlavičkové soubory knihoven, které jste přidali dříve, a také hlavičkový soubor s konfigurací. Tyto hlavičkové soubory jsou nutné, aby PlatformIO vědělo, že má zahrnout kód z knihoven. Pokud tyto hlavičkové soubory výslovně nezahrnete, část kódu se nezkompiluje a dojde k chybám kompilátoru.

1. Nad `setup` funkci přidejte následující kód:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Tento kód opakuje smyčku, dokud zařízení není připojeno k Wi-Fi, a pokouší se o připojení pomocí SSID a hesla z hlavičkového konfiguračního souboru.

1. Přidejte volání této funkce na konec `setup` funkce, poté co nakonfigurujete piny.

    ```cpp
    connectWiFi();
    ```

1. Nahrajte tento kód do zařízení a ověřte, zda připojení k Wi-Fi funguje. V sériovém monitoru byste měli vidět následující.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Připojení k MQTT

Jakmile je Wio Terminal připojen k Wi-Fi, může se připojit k brokeru MQTT.

### Úkol – připojení k MQTT

Připojte se k brokeru MQTT.

1. Na konec souboru `config.h` přidejte následující kód, který definuje údaje pro připojení k brokeru MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Nahraďte `<ID>` jedinečným ID, které bude sloužit jako název tohoto klientského zařízení a později také pro témata, do kterých zařízení publikuje a která odebírá. Broker *test.mosquitto.org* je veřejný a používá ho mnoho lidí, včetně dalších studentů, kteří pracují na tomto úkolu. Jedinečný název klienta MQTT a názvy témat zajistí, že váš kód nebude kolidovat s kódem někoho jiného. Toto ID budete potřebovat také při pozdější tvorbě kódu serveru v rámci tohoto úkolu.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Otevřete soubor `main.cpp` a přidejte následující kód pod `connectWiFi` funkci a nad `setup` funkci:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Tento kód vytvoří klienta Wi-Fi pomocí knihoven Wio Terminal WiFI a použije ho k vytvoření klienta MQTT.

1. Pod tento kód přidejte následující:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Tato funkce otestuje připojení k brokeru MQTT a v případě odpojení se znovu připojí. Dokud není zařízení připojeno, funkce běží ve smyčce a pokouší se o připojení pomocí jedinečného názvu klienta definovaného v hlavičkovém konfiguračním souboru.

    If the connection fails, it retries after 5 seconds.

1. Níže uvedený kód přidejte pod `reconnectMQTTClient` funkci:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Tento kód nastaví broker MQTT pro klienta a také připraví funkci zpětného volání, která se spustí při přijetí zprávy. Poté se pokusí připojit k brokeru.

1. Zavolejte `createMQTTClient` funkci ve `setup` funkci poté, co se připojíte k Wi-Fi.

1. Nahraďte celou `loop` funkci následujícím kódem:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Tento kód nejprve obnoví připojení k brokeru MQTT. Tato připojení se mohou snadno přerušit, proto je vhodné je pravidelně kontrolovat a v případě potřeby obnovit. Poté zavolá `loop` metodu klienta MQTT, která zpracuje všechny příchozí zprávy z odebíraného tématu. Tato aplikace je jednovláknová, takže zprávy nelze přijímat na pozadí. Hlavnímu vláknu je proto potřeba vyhradit čas na zpracování zpráv čekajících na síťovém připojení.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Nahrajte kód do Wio Terminalu a v sériovém monitoru sledujte, jak se zařízení připojuje k Wi-Fi a MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Tento kód najdete ve složce [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Úspěšně jste připojili zařízení k brokeru MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->