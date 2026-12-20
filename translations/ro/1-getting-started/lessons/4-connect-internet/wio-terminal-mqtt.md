# Controlează-ți lampa de veghe prin Internet - Wio Terminal

Dispozitivul IoT trebuie programat pentru a comunica cu *test.mosquitto.org* folosind MQTT pentru a trimite valori de telemetrie cu măsurătoarea senzorului de lumină și pentru a primi comenzi de control al LED-ului.

În această parte a lecției, îți vei conecta Wio Terminal la un broker MQTT.

## Instalează bibliotecile Arduino pentru WiFi și MQTT

Pentru a comunica cu brokerul MQTT, trebuie să instalezi câteva biblioteci Arduino care să folosească cipul WiFi din Wio Terminal și să permită comunicarea prin MQTT. Când dezvolți aplicații pentru dispozitive Arduino, poți folosi o gamă largă de biblioteci care conțin cod open-source și oferă numeroase funcționalități. Seeed publică biblioteci pentru Wio Terminal care îi permit să comunice prin WiFi. Alți dezvoltatori au publicat biblioteci pentru comunicarea cu brokerii MQTT, pe care le vei folosi cu dispozitivul tău.

Aceste biblioteci sunt furnizate ca și cod sursă care poate fi importat automat în PlatformIO și compilat pentru dispozitivul tău. Astfel, bibliotecile Arduino vor funcționa pe orice dispozitiv care acceptă framework-ul Arduino, cu condiția ca dispozitivul să aibă componentele hardware necesare bibliotecii respective. Unele biblioteci, precum cele WiFi de la Seeed, sunt concepute pentru anumite componente hardware.

Bibliotecile pot fi instalate global și compilate atunci când este nevoie sau pot fi instalate într-un anumit proiect. Pentru această temă, bibliotecile vor fi instalate în proiect.

✅ Poți afla mai multe despre gestionarea bibliotecilor și despre cum să găsești și să instalezi biblioteci în [documentația bibliotecilor PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Sarcină - instalează bibliotecile Arduino pentru WiFi și MQTT

Instalează bibliotecile Arduino.

1. Deschide proiectul nightlight în VS Code.

1. Adaugă următoarele la sfârșitul fișierului `platformio.ini` fișier:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Acest lucru importă bibliotecile WiFi de la Seeed. Sintaxa `@ <number>` face referire la un anumit număr de versiune al bibliotecii.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Adaugă următoarele în `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Acest lucru importă [PubSubClient](https://github.com/knolleary/pubsubclient), un client MQTT pentru Arduino

## Conectarea la WiFi

Acum poți conecta Wio Terminal la WiFi.

### Sarcină - conectarea la WiFi

Conectează Wio Terminal la WiFi.

1. Creează un fișier nou în folderul `src` numit `config.h`. Poți face acest lucru selectând folderul `src` sau fișierul `main.cpp` din interiorul acestuia și selectând butonul **Fișier nou** din explorator. Acest buton apare doar când cursorul se află deasupra exploratorului.

    ![Butonul pentru fișier nou](../../../../../translated_images/ro/vscode-new-file-button.182702340fe6723c.webp)

1. Adaugă următorul cod în acest fișier pentru a defini constantele cu datele de autentificare WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Înlocuiește `<SSID>` cu SSID-ul rețelei tale WiFi. Înlocuiește `<PASSWORD>` cu parola rețelei tale WiFi.

1. Deschide fișierul `main.cpp` fișierul

1. Adaugă următoarele directive `#include` la începutul fișierului:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Acestea includ fișierele antet pentru bibliotecile adăugate anterior, precum și fișierul antet de configurare. Aceste fișiere antet sunt necesare pentru ca PlatformIO să includă codul din biblioteci. Fără includerea explicită a acestor fișiere antet, unele porțiuni de cod nu vor fi compilate și vei primi erori de compilare.

1. Adaugă următorul cod deasupra funcției `setup` funcția:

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

    Acest cod rulează în buclă cât timp dispozitivul nu este conectat la WiFi și încearcă să se conecteze folosind SSID-ul și parola din fișierul antet de configurare.

1. Adaugă un apel la această funcție la sfârșitul funcției `setup` funcției, după configurarea pinilor.

    ```cpp
    connectWiFi();
    ```

1. Încarcă acest cod pe dispozitiv pentru a verifica dacă conexiunea WiFi funcționează. Ar trebui să vezi acest lucru în monitorul serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Conectarea la MQTT

După conectarea Wio Terminal la WiFi, acesta se poate conecta la brokerul MQTT.

### Sarcină - conectarea la MQTT

Conectează-te la brokerul MQTT.

1. Adaugă următorul cod la sfârșitul fișierului `config.h` pentru a defini detaliile de conectare la brokerul MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Înlocuiește `<ID>` cu un ID unic care va fi folosit drept numele clientului acestui dispozitiv, iar mai târziu și pentru subiectele la care dispozitivul publică și la care se abonează. Brokerul *test.mosquitto.org* este public și este folosit de multe persoane, inclusiv de alți elevi care parcurg această temă. Un nume unic de client MQTT și nume unice pentru subiecte te asigură că acel cod nu va intra în conflict cu al altcuiva. Vei avea nevoie de acest ID și când vei crea codul serverului, mai târziu în această temă.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Deschide fișierul `main.cpp` și adaugă următorul cod sub funcția `connectWiFi` și deasupra funcției `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Acest cod creează un client WiFi folosind bibliotecile WiFi pentru Wio Terminal și îl folosește pentru a crea un client MQTT.

1. Sub acest cod, adaugă următoarele:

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

    Această funcție verifică dacă există o conexiune la brokerul MQTT și se reconectează dacă nu există. Rulează în buclă cât timp nu există conexiune și încearcă să se conecteze folosind numele unic al clientului definit în fișierul antet de configurare.

    If the connection fails, it retries after 5 seconds.

1. Adaugă următorul cod sub funcția `reconnectMQTTClient` funcția:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Acest cod setează brokerul MQTT pentru client și configurează funcția de callback care este apelată la primirea unui mesaj. Apoi încearcă să se conecteze la broker.

1. Apelează funcția `createMQTTClient` în funcția `setup` după conectarea la WiFi.

1. Înlocuiește întreaga funcție `loop` cu următoarea:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Acest cod începe prin a se reconecta la brokerul MQTT. Aceste conexiuni se pot întrerupe ușor, așa că merită să verifici în mod regulat și să te reconectezi dacă este necesar. Apoi apelează metoda `loop` a clientului MQTT pentru a procesa mesajele primite pe subiectul la care s-a abonat. Această aplicație folosește un singur fir de execuție, deci mesajele nu pot fi primite într-un fir de execuție de fundal; prin urmare, trebuie alocat timp în firul principal pentru procesarea mesajelor care așteaptă în conexiunea de rețea.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Încarcă acest cod pe Wio Terminal și folosește Serial Monitor pentru a vedea dispozitivul conectându-se la WiFi și MQTT.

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

> 💁 Poți găsi acest cod în folderul [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Ai conectat cu succes dispozitivul la un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->