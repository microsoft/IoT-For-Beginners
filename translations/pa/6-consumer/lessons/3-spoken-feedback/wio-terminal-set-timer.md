# ਟਾਈਮਰ ਸੈੱਟ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਬੋਲੀ ਨੂੰ ਸਮਝਣ ਲਈ ਆਪਣੇ ਸਰਵਰਲੈੱਸ ਕੋਡ ਨੂੰ ਕਾਲ ਕਰੋਗੇ ਅਤੇ ਨਤੀਜਿਆਂ ਦੇ ਆਧਾਰ 'ਤੇ ਆਪਣੇ Wio Terminal 'ਤੇ ਟਾਈਮਰ ਸੈੱਟ ਕਰੋਗੇ।

## ਟਾਈਮਰ ਸੈੱਟ ਕਰੋ

ਬੋਲੀ-ਤੋਂ-ਟੈਕਸਟ ਕਾਲ ਤੋਂ ਵਾਪਸ ਮਿਲੇ ਟੈਕਸਟ ਨੂੰ LUIS ਵੱਲੋਂ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਤੁਹਾਡੇ ਸਰਵਰਲੈੱਸ ਕੋਡ ਨੂੰ ਭੇਜਣ ਦੀ ਲੋੜ ਹੈ, ਜਿਸ ਤੋਂ ਟਾਈਮਰ ਲਈ ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ ਵਾਪਸ ਮਿਲੇਗੀ। ਸਕਿੰਟਾਂ ਦੀ ਇਸ ਗਿਣਤੀ ਨੂੰ ਟਾਈਮਰ ਸੈੱਟ ਕਰਨ ਲਈ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ।

Arduino ਵਿੱਚ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰਾਂ ਨੂੰ ਕਈ ਥ੍ਰੈੱਡਾਂ ਲਈ ਮੂਲ ਰੂਪ ਵਿੱਚ ਸਹਾਇਤਾ ਨਹੀਂ ਹੁੰਦੀ, ਇਸ ਲਈ ਇੱਥੇ ਮਿਆਰੀ ਟਾਈਮਰ ਕਲਾਸਾਂ ਨਹੀਂ ਹਨ, ਜਿਵੇਂ ਕਿ Python ਜਾਂ ਹੋਰ ਉੱਚ-ਪੱਧਰੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਕੋਡ ਲਿਖਦੇ ਸਮੇਂ ਮਿਲ ਸਕਦੀਆਂ ਹਨ। ਇਸ ਦੀ ਬਜਾਏ ਤੁਸੀਂ ਅਜਿਹੀਆਂ ਟਾਈਮਰ ਲਾਇਬ੍ਰੇਰੀਆਂ ਵਰਤ ਸਕਦੇ ਹੋ ਜੋ ਬੀਤੇ ਸਮੇਂ ਨੂੰ ਮਾਪਣ ਲਈ `loop` ਫੰਕਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਦੀਆਂ ਹਨ ਅਤੇ ਸਮਾਂ ਪੂਰਾ ਹੋਣ 'ਤੇ ਫੰਕਸ਼ਨਾਂ ਨੂੰ ਕਾਲ ਕਰਦੀਆਂ ਹਨ।

### ਕੰਮ - ਟੈਕਸਟ ਨੂੰ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਨੂੰ ਭੇਜੋ

1. ਜੇ ਇਹ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ, ਤਾਂ VS Code ਵਿੱਚ `smart-timer` ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਖੋਲ੍ਹੋ `config.h` ਹੈਡਰ ਫਾਈਲ ਅਤੇ ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਦਾ URL ਜੋੜੋ:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    ਬਦਲੋ `<URL>` ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਦੇ ਉਸ URL ਨਾਲ ਜੋ ਤੁਹਾਨੂੰ ਪਿਛਲੇ ਪਾਠ ਦੇ ਆਖਰੀ ਪੜਾਅ ਵਿੱਚ ਮਿਲਿਆ ਸੀ। ਇਹ ਤੁਹਾਡੀ ਸਥਾਨਕ ਮਸ਼ੀਨ ਦੇ IP ਪਤੇ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੇ, ਜਿਸ 'ਤੇ ਫੰਕਸ਼ਨ ਐਪ ਚੱਲ ਰਹੀ ਹੈ।

1. ਵਿੱਚ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ ਵਿੱਚ ਇਸਨੂੰ ਨਾਮ ਦਿਓ `language_understanding.h`। ਇਸਦੀ ਵਰਤੋਂ ਇੱਕ ਕਲਾਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾਵੇਗੀ, ਜੋ ਪਛਾਣੀ ਗਈ ਬੋਲੀ ਨੂੰ ਤੁਹਾਡੀ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਭੇਜੇਗੀ ਤਾਂ ਜੋ LUIS ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਸਨੂੰ ਸਕਿੰਟਾਂ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕੇ।

1. ਇਸ ਫਾਈਲ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    ਇਹ ਕੁਝ ਲੋੜੀਂਦੀਆਂ ਹੈਡਰ ਫਾਈਲਾਂ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ।

1. ਇੱਕ ਕਲਾਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ ਜਿਸਦਾ ਨਾਮ `LanguageUnderstanding`ਹੈ, ਅਤੇ ਇਸ ਕਲਾਸ ਦਾ ਇੱਕ ਇੰਸਟੈਂਸ ਘੋਸ਼ਿਤ ਕਰੋ:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ ਇੱਕ WiFi ਕਲਾਇੰਟ ਘੋਸ਼ਿਤ ਕਰਨ ਦੀ ਲੋੜ ਹੈ। ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `private` ਕਲਾਸ ਦੇ ਭਾਗ ਵਿੱਚ ਜੋੜੋ:

    ```cpp
    WiFiClient _client;
    ```

1. ਦੇ `public` ਭਾਗ ਵਿੱਚ, ਇੱਕ ਵਿਧੀ ਘੋਸ਼ਿਤ ਕਰੋ ਜਿਸਦਾ ਨਾਮ `GetTimerDuration` ਹੋਵੇ ਅਤੇ ਜੋ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਕਾਲ ਕਰੇ:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. ਦੇ `GetTimerDuration` ਵਿਧੀ ਵਿੱਚ, ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਭੇਜੇ ਜਾਣ ਵਾਲੇ JSON ਨੂੰ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ਇਹ `GetTimerDuration` ਵਿਧੀ ਨੂੰ ਦਿੱਤੇ ਟੈਕਸਟ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ JSON ਵਿੱਚ ਬਦਲਦਾ ਹੈ:

    ```json
    {
        "text" : "<text>"
    }
    ```

    ਜਿੱਥੇ `<text>` ਫੰਕਸ਼ਨ ਨੂੰ ਦਿੱਤਾ ਗਿਆ ਟੈਕਸਟ ਹੈ।

1. ਇਸਦੇ ਹੇਠਾਂ, ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ਇਹ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ POST ਬੇਨਤੀ ਕਰਦਾ ਹੈ, JSON ਬਾਡੀ ਭੇਜਦਾ ਹੈ ਅਤੇ ਜਵਾਬ ਕੋਡ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ।

1. ਇਸਦੇ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਕੋਡ ਜਵਾਬ ਕੋਡ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ। ਜੇ ਇਹ 200 (ਸਫਲਤਾ)ਹੈ, ਤਾਂ ਜਵਾਬ ਦੀ ਬਾਡੀ ਵਿੱਚੋਂ ਟਾਈਮਰ ਲਈ ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ ਪ੍ਰਾਪਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਨਹੀਂ ਤਾਂ ਸੀਰੀਅਲ ਮਾਨੀਟਰ 'ਤੇ ਇੱਕ ਗਲਤੀ ਭੇਜੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ 0 ਸੈੱਟ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।

1. HTTP ਕਨੈਕਸ਼ਨ ਬੰਦ ਕਰਨ ਅਤੇ ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ ਵਾਪਸ ਕਰਨ ਲਈ ਇਸ ਵਿਧੀ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. ਦੀ `main.cpp` ਫਾਈਲ ਵਿੱਚ, ਇਹ ਨਵਾਂ ਹੈਡਰ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ਦੇ ਅੰਤ ਵਿੱਚ `processAudio` ਫੰਕਸ਼ਨ, ਟਾਈਮਰ ਦੀ ਮਿਆਦ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ `GetTimerDuration` ਵਿਧੀ ਨੂੰ ਕਾਲ ਕਰੋ:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    ਇਹ ਕਾਲ ਤੋਂ ਮਿਲੇ ਟੈਕਸਟ ਨੂੰ `SpeechToText` ਕਲਾਸ ਰਾਹੀਂ ਟਾਈਮਰ ਲਈ ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਬਦਲਦਾ ਹੈ।

### ਕੰਮ - ਟਾਈਮਰ ਸੈੱਟ ਕਰੋ

ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਟਾਈਮਰ ਸੈੱਟ ਕਰਨ ਲਈ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ।

1. ਲਾਇਬ੍ਰੇਰੀ ਜੋੜਨ ਲਈ `platformio.ini` ਫਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਇਬ੍ਰੇਰੀ ਨਿਰਭਰਤਾ ਜੋੜੋ, ਤਾਂ ਜੋ ਟਾਈਮਰ ਸੈੱਟ ਕਰਨ ਵਾਲੀ ਲਾਇਬ੍ਰੇਰੀ ਸ਼ਾਮਲ ਹੋ ਸਕੇ:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. ਇਸ ਲਾਇਬ੍ਰੇਰੀ ਲਈ include ਨਿਰਦੇਸ਼ `main.cpp` ਫਾਈਲ ਵਿੱਚ ਜੋੜੋ:

    ```cpp
    #include <arduino-timer.h>
    ```

1. ਫੰਕਸ਼ਨ ਤੋਂ ਉੱਪਰ `processAudio` ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    auto timer = timer_create_default();
    ```

    ਇਹ ਕੋਡ ਇੱਕ ਟਾਈਮਰ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ ਜਿਸਦਾ ਨਾਮ `timer`.

1. ਹੈ। ਇਸਦੇ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    ਇਹ `say` ਫੰਕਸ਼ਨ ਆਖ਼ਿਰਕਾਰ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੇਗਾ, ਪਰ ਫਿਲਹਾਲ ਇਹ ਸਿਰਫ਼ ਦਿੱਤਾ ਗਿਆ ਟੈਕਸਟ ਸੀਰੀਅਲ ਮਾਨੀਟਰ 'ਤੇ ਲਿਖੇਗਾ।

1. ਦੇ `say` ਫੰਕਸ਼ਨ ਦੇ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    ਇਹ ਇੱਕ ਕਾਲਬੈਕ ਫੰਕਸ਼ਨ ਹੈ, ਜਿਸਨੂੰ ਟਾਈਮਰ ਦੀ ਮਿਆਦ ਪੂਰੀ ਹੋਣ 'ਤੇ ਕਾਲ ਕੀਤਾ ਜਾਵੇਗਾ। ਇਸਨੂੰ ਇੱਕ ਸੁਨੇਹਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਜੋ ਟਾਈਮਰ ਦੀ ਮਿਆਦ ਪੂਰੀ ਹੋਣ 'ਤੇ ਬੋਲਿਆ ਜਾਂਦਾ ਹੈ। ਟਾਈਮਰ ਦੁਹਰਾਏ ਜਾ ਸਕਦੇ ਹਨ, ਅਤੇ ਇਸਨੂੰ ਇਸ ਕਾਲਬੈਕ ਦੇ ਵਾਪਸੀ ਮੁੱਲ ਰਾਹੀਂ ਨਿਯੰਤਰਿਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ - ਇਹ ਵਾਪਸ ਕਰਦਾ ਹੈ `false`ਤਾਂ ਜੋ ਟਾਈਮਰ ਨੂੰ ਦੁਬਾਰਾ ਨਾ ਚਲਾਉਣ ਲਈ ਕਿਹਾ ਜਾ ਸਕੇ।

1. ਦੇ ਅੰਤ ਵਿੱਚ `processAudio` ਫੰਕਸ਼ਨ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    ਇਹ ਕੋਡ ਕੁੱਲ ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ ਅਤੇ ਜੇ ਇਹ 0 ਹੈ, ਤਾਂ ਫੰਕਸ਼ਨ ਕਾਲ ਤੋਂ ਵਾਪਸ ਆ ਜਾਂਦਾ ਹੈ ਤਾਂ ਜੋ ਕੋਈ ਟਾਈਮਰ ਸੈੱਟ ਨਾ ਹੋਣ। ਫਿਰ ਇਹ ਕੁੱਲ ਸਕਿੰਟਾਂ ਨੂੰ ਮਿੰਟਾਂ ਅਤੇ ਸਕਿੰਟਾਂ ਵਿੱਚ ਬਦਲਦਾ ਹੈ।

1. ਇਸ ਕੋਡ ਦੇ ਹੇਠਾਂ, ਟਾਈਮਰ ਸ਼ੁਰੂ ਹੋਣ 'ਤੇ ਬੋਲਣ ਲਈ ਸੁਨੇਹਾ ਬਣਾਉਣ ਵਾਸਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

1. ਇਸਦੇ ਹੇਠਾਂ, ਟਾਈਮਰ ਦੀ ਮਿਆਦ ਪੂਰੀ ਹੋਣ 'ਤੇ ਬੋਲਣ ਲਈ ਸੁਨੇਹਾ ਬਣਾਉਣ ਵਾਸਤੇ ਇਸੇ ਤਰ੍ਹਾਂ ਦਾ ਕੋਡ ਜੋੜੋ:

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

1. ਇਸ ਤੋਂ ਬਾਅਦ, ਟਾਈਮਰ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲਾ ਸੁਨੇਹਾ ਬੋਲੋ:

    ```cpp
    say(begin_message);
    ```

1. ਇਸ ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ 'ਤੇ, ਟਾਈਮਰ ਸ਼ੁਰੂ ਕਰੋ:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    ਇਹ ਟਾਈਮਰ ਨੂੰ ਚਾਲੂ ਕਰਦਾ ਹੈ। ਟਾਈਮਰ ਮਿਲੀਸਕਿੰਟਾਂ ਵਿੱਚ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਮਿਲੀਸਕਿੰਟਾਂ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੁੱਲ ਸਕਿੰਟਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ 1,000 ਨਾਲ ਗੁਣਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। `timerExpired` ਫੰਕਸ਼ਨ ਨੂੰ ਕਾਲਬੈਕ ਵਜੋਂ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ `end_message` ਨੂੰ ਕਾਲਬੈਕ ਨੂੰ ਦਿੱਤੇ ਜਾਣ ਵਾਲੇ ਆਰਗੂਮੈਂਟ ਵਜੋਂ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਕਾਲਬੈਕ ਸਿਰਫ਼ `void *` ਆਰਗੂਮੈਂਟ ਲੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਸਤਰ ਨੂੰ ਢੁਕਵੇਂ ਰੂਪ ਵਿੱਚ ਬਦਲਿਆ ਜਾਂਦਾ ਹੈ।

1. ਅੰਤ ਵਿੱਚ, ਟਾਈਮਰ ਨੂੰ *ਟਿਕ*, ਕਰਨਾ ਲੋੜੀਂਦਾ ਹੈ ਅਤੇ ਇਹ `loop` ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। `loop` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    timer.tick();
    ```

1. ਇਸ ਕੋਡ ਨੂੰ ਬਿਲਡ ਕਰੋ, ਇਸਨੂੰ ਆਪਣੇ Wio Terminal 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਰਾਹੀਂ ਜਾਂਚੋ। ਜਦੋਂ ਤੁਹਾਨੂੰ `Ready` ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਦਿਖਾਈ ਦੇਵੇ, ਤਾਂ C ਬਟਨ ਦਬਾਓ (ਇਹ ਖੱਬੇ ਪਾਸੇ ਵਾਲਾ, ਪਾਵਰ ਸਵਿੱਚ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਬਟਨ ਹੈ)ਅਤੇ ਬੋਲੋ। 4 ਸਕਿੰਟ ਦੀ ਆਡੀਓ ਰਿਕਾਰਡ ਕੀਤੀ ਜਾਵੇਗੀ, ਟੈਕਸਟ ਵਿੱਚ ਬਦਲੀ ਜਾਵੇਗੀ ਅਤੇ ਫਿਰ ਤੁਹਾਡੀ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਭੇਜੀ ਜਾਵੇਗੀ, ਅਤੇ ਇੱਕ ਟਾਈਮਰ ਸੈੱਟ ਹੋਵੇਗਾ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੀ ਫੰਕਸ਼ਨ ਐਪ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚੱਲ ਰਹੀ ਹੋਵੇ।

    ਤੁਸੀਂ ਦੇਖੋਗੇ ਕਿ ਟਾਈਮਰ ਕਦੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ਕਦੋਂ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ।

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

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ ਟਾਈਮਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->