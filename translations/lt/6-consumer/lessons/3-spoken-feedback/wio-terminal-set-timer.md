# Nustatykite laikmatį – Wio Terminal

Šioje pamokos dalyje iškviesite savo serverio neturintį kodą, kad jis apdorotų kalbą, ir pagal gautus rezultatus nustatysite laikmatį savo Wio Terminal įrenginyje.

## Nustatykite laikmatį

Tekstą, gautą iš kalbos vertimo į tekstą funkcijos, reikia nusiųsti jūsų serverio neturinčiam kodui, kad jį apdorotų LUIS ir grąžintų laikmačiui skirtų sekundžių skaičių. Šį sekundžių skaičių galima naudoti laikmačiui nustatyti.

Arduino mikrovaldikliai iš esmės nepalaiko kelių gijų, todėl nėra standartinių laikmačio klasių, kokias galėtumėte rasti programuodami Python ar kitomis aukštesnio lygio kalbomis. Vietoj to galite naudoti laikmačio bibliotekas, kurios veikia matuodamos praėjusį laiką funkcijoje `loop` ir iškviesdamos funkcijas, kai laikas baigiasi.

### Užduotis – siųsti tekstą serverio neturinčiai funkcijai

1. Atidarykite `smart-timer` projektą VS Code, jei jis dar neatidarytas.

1. Atidarykite `config.h` antraštės failą ir įrašykite savo Function App URL:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Pakeiskite `<URL>` savo Function App URL, kurį gavote ankstesnės pamokos paskutiniame žingsnyje. Jis turi nurodyti jūsų vietinio kompiuterio, kuriame veikia Function App, IP adresą.

1. Sukurkite naują failą aplanke `src` pavadinimu `language_understanding.h`. Jis bus naudojamas klasei, kuri siunčia atpažintą kalbą į jūsų Function App, kad LUIS ją paverstų sekundžių skaičiumi, apibrėžti.

1. Šio failo pradžioje pridėkite:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Taip įtraukiami keli reikalingi antraštės failai.

1. Apibrėžkite klasę, pavadintą `LanguageUnderstanding`, ir deklaruokite šios klasės egzempliorių:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Norėdami iškviesti savo Functions App, turite deklaruoti WiFi klientą. Į klasės `private` sekciją įtraukite:

    ```cpp
    WiFiClient _client;
    ```

1. sekcijoje `public` deklaruokite metodą, pavadintą `GetTimerDuration` , kuriuo bus iškviesta Functions App:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. metode `GetTimerDuration` įtraukite šį kodą, kad sukurtumėte JSON, kuris bus siunčiamas Functions App:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Taip tekstas, perduotas `GetTimerDuration` metodui, paverčiamas į šį JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    kur `<text>` yra funkcijai perduotas tekstas.

1. Po šiuo kodu pridėkite kodą, kuris iškvies Functions App:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Taip pateikiama POST užklausa Functions App, perduodant JSON turinį ir gaunant atsakymo kodą.

1. Po šiuo kodu pridėkite:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Šis kodas patikrina atsakymo kodą. Jei jis yra 200 (sėkmė), tada iš atsakymo turinio gaunamas laikmačiui skirtų sekundžių skaičius. Kitu atveju į nuoseklųjį monitorių siunčiama klaida, o sekundžių skaičius nustatomas į 0.

1. Šio metodo pabaigoje pridėkite šį kodą, kad uždarytumėte HTTP ryšį ir grąžintumėte sekundžių skaičių:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. faile `main.cpp` įtraukite šį naują antraštės failą:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Funkcijos `processAudio` pabaigoje iškvieskite metodą `GetTimerDuration` , kad gautumėte laikmačio trukmę:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Taip tekstas, gautas iškvietus `SpeechToText` klasę, paverčiamas laikmačiui skirtų sekundžių skaičiumi.

### Užduotis – nustatyti laikmatį

Sekundžių skaičių galima naudoti laikmačiui nustatyti.

1. Įtraukite šią bibliotekos priklausomybę į `platformio.ini` failą, kad pridėtumėte laikmačio nustatymo biblioteką:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Įtraukite šios bibliotekos include direktyvą į `main.cpp` failą:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Prieš `processAudio` funkciją pridėkite šį kodą:

    ```cpp
    auto timer = timer_create_default();
    ```

    Šiuo kodu deklaruojamas laikmatis, pavadintas `timer`.

1. Po šiuo kodu pridėkite:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Ši `say` funkcija galiausiai pavers tekstą kalba, tačiau kol kas ji tik išves perduotą tekstą į nuoseklųjį monitorių.

1. Po `say` funkcija pridėkite šį kodą:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Tai atgalinio iškvietimo funkcija, kuri bus iškviesta pasibaigus laikmačiui. Jai perduodamas pranešimas, kurį reikia pasakyti laikmačiui pasibaigus. Laikmačius galima kartoti, o tai valdoma šios atgalinio iškvietimo funkcijos grąžinama reikšme – ši funkcija grąžina `false`, kad laikmatis daugiau nebūtų paleistas.

1. Funkcijos `processAudio` pabaigoje pridėkite šį kodą:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Šis kodas patikrina bendrą sekundžių skaičių ir, jei jis yra 0, grįžta iš funkcijos, kad nebūtų nustatytas joks laikmatis. Tada bendras sekundžių skaičius paverčiamas minutėmis ir sekundėmis.

1. Po šiuo kodu pridėkite toliau pateiktą kodą, kad sukurtumėte pranešimą apie laikmačio paleidimą:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Po šiuo kodu panašiu būdu sukurkite pranešimą apie laikmačio pabaigą:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Po to ištarkite pranešimą apie laikmačio paleidimą:

    ```cpp
    say(begin_message);
    ```

1. Šios funkcijos pabaigoje paleiskite laikmatį:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Taip įjungiamas laikmatis. Laikas nustatomas milisekundėmis, todėl bendras sekundžių skaičius dauginamas iš 1 000 ir paverčiamas milisekundėmis. Funkcija `timerExpired` perduodama kaip atgalinio iškvietimo funkcija, o `end_message` perduodamas kaip argumentas, kurį reikia perduoti atgalinio iškvietimo funkcijai. Ši atgalinio iškvietimo funkcija priima tik `void *` argumentus, todėl eilutė atitinkamai konvertuojama.

1. Galiausiai laikmatis turi *veikti*, ir tai daroma `loop` funkcijoje. Pridėkite šį kodą `loop` funkcijos pabaigoje:

    ```cpp
    timer.tick();
    ```

1. Sukompiliuokite šį kodą, įkelkite jį į savo Wio Terminal ir išbandykite naudodami nuoseklųjį monitorių. Kai nuosekliajame monitoriuje pamatysite `Ready` , paspauskite mygtuką C (kairėje esantį mygtuką, arčiausiai maitinimo jungiklio), ir kalbėkite. Bus įrašytas 4 sekundžių garso įrašas, jis bus paverstas tekstu, tada nusiųstas į jūsų Function App ir nustatytas laikmatis. Įsitikinkite, kad jūsų Functions App veikia vietiniame kompiuteryje.

    Pamatysite, kada laikmatis paleidžiamas ir kada baigiasi.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Šį kodą rasite aplanke [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) kataloge.

😀 Laikmačio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->