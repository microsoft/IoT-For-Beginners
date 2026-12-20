# Připojení zařízení IoT ke cloudu – Wio Terminal

V této části lekce připojíte zařízení Wio Terminal ke službě IoT Hub, abyste mohli odesílat telemetrii a přijímat příkazy.

## Připojení zařízení ke službě IoT Hub

Dalším krokem je připojit zařízení ke službě IoT Hub.

### Úkol – připojení ke službě IoT Hub

1. Otevřete `soil-moisture-sensor` projekt ve VS Code

1. Otevřete `platformio.ini` soubor. Odeberte `knolleary/PubSubClient` závislost na knihovně. Ta sloužila k připojení k veřejnému zprostředkovateli MQTT a pro připojení ke službě IoT Hub není potřeba.

1. Přidejte následující závislosti na knihovny:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Knihovna `Seeed Arduino RTC` poskytuje kód pro práci s hodinami reálného času v zařízení Wio Terminal, které slouží ke sledování času. Zbývající knihovny umožňují zařízení IoT připojit se ke službě IoT Hub.

1. Na konec souboru `platformio.ini` přidejte následující:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Tím se nastaví příznak kompilátoru, který je potřeba při kompilaci kódu Arduino IoT Hub.

1. Otevřete `config.h` soubor záhlaví. Odeberte všechna nastavení MQTT a přidejte následující konstantu pro připojovací řetězec zařízení:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Nahraďte `<connection string>` připojovacím řetězcem zařízení, který jste předtím zkopírovali.

1. Připojení ke službě IoT Hub používá token založený na čase. Zařízení IoT proto potřebuje znát aktuální čas. Na rozdíl od operačních systémů, jako jsou Windows, macOS nebo Linux, mikrokontroléry aktuální čas přes internet automaticky nesynchronizují. Budete tedy muset přidat kód, který získá aktuální čas ze serveru [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Po získání času jej lze uložit do hodin reálného času v zařízení Wio Terminal, což umožní později zjistit správný čas, pokud zařízení mezitím neztratí napájení. Přidejte nový soubor s názvem `ntp.h` s následujícím kódem:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Podrobnosti tohoto kódu přesahují rámec této lekce. Definuje funkci s názvem `initTime` , která získá aktuální čas ze serveru NTP a použije jej k nastavení hodin v zařízení Wio Terminal.

1. Otevřete `main.cpp` soubor a odeberte veškerý kód MQTT, včetně `PubSubClient.h` souboru záhlaví, deklarace proměnné `PubSubClient` , `reconnectMQTTClient` a `createMQTTClient` metod a všech volání těchto proměnných a metod. Tento soubor by měl obsahovat pouze kód pro připojení k Wi-Fi, získání vlhkosti půdy a vytvoření dokumentu JSON, který ji obsahuje.

1. Přidejte následující `#include` direktivy na začátek souboru `main.cpp` a zahrňte tak soubory záhlaví pro knihovny IoT Hub a pro nastavení času:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Na konec funkce `setup` přidejte následující volání, které nastaví aktuální čas:

    ```cpp
    initTime();
    ```

1. Na začátek souboru, hned za direktivy include, přidejte následující deklaraci proměnné:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Tím se deklaruje `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, což je popisovač připojení ke službě IoT Hub.

1. Pod tuto část přidejte následující kód:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Tím se deklaruje funkce zpětného volání, která se zavolá při změně stavu připojení ke službě IoT Hub, například při připojení nebo odpojení. Stav se odešle na sériový port.

1. Pod tuto část přidejte funkci pro připojení ke službě IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Tento kód inicializuje knihovnu IoT Hub a poté vytvoří připojení pomocí připojovacího řetězce v souboru záhlaví `config.h` . Toto připojení je založeno na MQTT. Pokud se připojení nezdaří, zobrazí se tato informace na sériovém portu – pokud ji uvidíte ve výstupu, zkontrolujte připojovací řetězec. Nakonec se nastaví zpětné volání stavu připojení.

1. Tuto funkci zavolejte ve funkci `setup` pod voláním `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Stejně jako u klienta MQTT běží tento kód v jediném vlákně, takže potřebuje čas na zpracování zpráv odesílaných ze služby Hub i jí samotné. Přidejte následující kód na začátek funkce `loop` , aby se o to postaral:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Sestavte a nahrajte tento kód. Připojení uvidíte v sériovém monitoru:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Ve výstupu uvidíte načtení času NTP a poté připojení klienta zařízení. Připojení může trvat několik sekund, takže během připojování zařízení se může ve výstupu zobrazovat vlhkost půdy.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Odesílání telemetrie

Nyní, když je zařízení připojeno, můžete místo zprostředkovatele MQTT odesílat telemetrii do služby IoT Hub.

### Úkol – odesílání telemetrie

1. Nad funkci `setup` přidejte následující funkci:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Tento kód vytvoří zprávu IoT Hub z řetězce předaného jako parametr, odešle ji do služby Hub a poté uvolní objekt zprávy.

1. Tento kód zavolejte ve funkci `loop` , hned za řádkem, který odesílá telemetrii na sériový port:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Zpracování příkazů

Zařízení musí zpracovat příkaz z kódu serveru, který ovládá relé. Ten se odesílá jako požadavek na přímou metodu.

## Úkol – zpracování požadavku na přímou metodu

1. Před funkci `connectIoTHub` přidejte následující kód:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Tento kód definuje metodu zpětného volání, kterou může knihovna IoT Hub zavolat při přijetí požadavku na přímou metodu. Požadovaná metoda se předává v parametru `method_name` . Tato funkce vypíše volanou metodu na sériový port a poté relé zapne nebo vypne podle názvu metody.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Na konec funkce `directMethodCallback` přidejte následující kód:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Požadavky na přímou metodu vyžadují odpověď, která má dvě části – textovou odpověď a návratový kód. Tento kód vytvoří výsledek v podobě následujícího dokumentu JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Ten se pak zkopíruje do parametru `response` a velikost této odpovědi se nastaví v parametru `response_size` . Tento kód pak vrátí hodnotu `IOTHUB_CLIENT_OK` , která značí, že metoda byla úspěšně zpracována.

1. Propojte zpětné volání přidáním následujícího kódu na konec funkce `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funkce `loop` zavolá funkci `IoTHubDeviceClient_LL_DoWork` ke zpracování událostí odeslaných službou IoT Hub. Kvůli `delay`se tato funkce volá pouze každých 10 sekund, což znamená, že přímé metody se zpracovávají pouze každých 10 sekund. Aby bylo zpracování efektivnější, lze desetisekundovou prodlevu rozdělit na mnoho kratších prodlev a pokaždé zavolat `IoTHubDeviceClient_LL_DoWork` . Přidejte za tímto účelem následující kód nad funkci `loop` :

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Tento kód bude opakovaně volat `IoTHubDeviceClient_LL_DoWork` a pokaždé čekat 100 ms. Opakování bude pokračovat tak dlouho, jak je potřeba k dosažení prodlevy určené v parametru  `delay_time` . Zařízení tak při zpracování požadavků na přímé metody čeká nejvýše 100 ms.

1. Ve funkci `loop` odeberte volání funkce `IoTHubDeviceClient_LL_DoWork`a nahraďte volání funkce `delay(10000)` následujícím kódem, který zavolá tuto novou funkci:

    ```cpp
    work_delay(10000);
    ```

> 💁 Tento kód najdete ve složce [kódu/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Program snímače vlhkosti půdy je připojen ke službě IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->