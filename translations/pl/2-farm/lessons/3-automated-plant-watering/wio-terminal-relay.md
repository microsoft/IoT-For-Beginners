# Sterowanie przekaźnikiem — Wio Terminal

W tej części lekcji dodasz do Wio Terminala przekaźnik, oprócz czujnika wilgotności gleby, i będziesz nim sterować na podstawie poziomu wilgotności gleby.

## Sprzęt

Do Wio Terminala potrzebny jest przekaźnik.

Przekaźnik, którego użyjesz, to [przekaźnik Grove](https://www.seeedstudio.com/Grove-Relay.html), czyli przekaźnik normalnie otwarty (co oznacza, że obwód wyjściowy jest otwarty lub rozłączony, gdy do przekaźnika nie jest wysyłany żaden sygnał) który może obsługiwać obwody wyjściowe o napięciu do 250 V i natężeniu 10 A.

To cyfrowy element wykonawczy, więc podłącza się go do cyfrowych pinów Wio Terminala. Połączony port analogowy/cyfrowy jest już używany przez czujnik wilgotności gleby, więc podłącz przekaźnik do drugiego portu, będącego połączonym portem I<sub>2</sub>C i cyfrowym.

### Podłącz przekaźnik

Przekaźnik Grove można podłączyć do cyfrowego portu Wio Terminala.

#### Zadanie

Podłącz przekaźnik.

![Przekaźnik Grove](../../../../../translated_images/pl/grove-relay.d426958ca210fbd0.webp)

1. Włóż jeden koniec przewodu Grove do gniazda przekaźnika. Można go włożyć tylko w jeden sposób.

1. Gdy Wio Terminal jest odłączony od komputera i innych źródeł zasilania, podłącz drugi koniec przewodu Grove do lewego gniazda Grove w Wio Terminalu, patrząc na ekran. Pozostaw czujnik wilgotności gleby podłączony do prawego gniazda.

![Przekaźnik Grove podłączony do lewego gniazda, a czujnik wilgotności gleby do prawego](../../../../../translated_images/pl/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Włóż czujnik wilgotności gleby do ziemi, jeśli nie został tam jeszcze umieszczony podczas poprzedniej lekcji.

## Programowanie przekaźnika

Możesz teraz zaprogramować Wio Terminal tak, aby korzystał z podłączonego przekaźnika.

### Zadanie

Zaprogramuj urządzenie.

1. Otwórz `soil-moisture-sensor` projekt z poprzedniej lekcji w VS Code, jeśli nie jest już otwarty. Będziesz go rozbudowywać.

2. Dla tego elementu wykonawczego nie ma biblioteki — jest to cyfrowy element wykonawczy sterowany sygnałem wysokim lub niskim. Aby go włączyć, wysyła się do pinu sygnał wysoki (3,3 V), a aby go wyłączyć — sygnał niski (0 V). Możesz do tego użyć wbudowanej funkcji Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Zacznij od dodania poniższego kodu na końcu funkcji `setup` służącej do konfiguracji połączonego portu I<sub>2</sub>C/cyfrowego jako pinu wyjściowego, który będzie wysyłać napięcie do przekaźnika:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` to numer portu połączonego portu I<sub>2</sub>C/cyfrowego.

1. Aby sprawdzić, czy przekaźnik działa, dodaj poniższy kod do funkcji `loop` , poniżej ostatniego `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kod zapisuje sygnał wysoki na pinie, do którego podłączony jest przekaźnik, aby go włączyć, odczekuje 500 ms (pół sekundy), a następnie zapisuje sygnał niski, aby wyłączyć przekaźnik.

1. Skompiluj kod i wgraj go do Wio Terminala.

1. Po wgraniu kodu przekaźnik będzie włączać się i wyłączać co 10 sekund, z półsekundowym odstępem między włączeniem a wyłączeniem. Usłyszysz kliknięcie przy włączaniu i wyłączaniu przekaźnika. Dioda LED na płytce Grove zaświeci się, gdy przekaźnik będzie włączony, i zgaśnie po jego wyłączeniu.

    ![Włączanie i wyłączanie przekaźnika](../../../../../images/relay-turn-on-off.gif)

## Sterowanie przekaźnikiem na podstawie wilgotności gleby

Teraz, gdy przekaźnik działa, można sterować nim w odpowiedzi na odczyty wilgotności gleby.

### Zadanie

Steruj przekaźnikiem.

1. Usuń 3 wiersze kodu dodane do testowania przekaźnika. Zastąp je poniższym kodem:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Ten kod sprawdza poziom wilgotności gleby odczytany przez czujnik. Jeśli wartość przekracza 450, włącza przekaźnik, a wyłącza go, gdy spadnie poniżej 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Skompiluj kod i wgraj go do Wio Terminala.

1. Monitoruj urządzenie za pomocą monitora portu szeregowego. Zobaczysz, że przekaźnik włącza się lub wyłącza w zależności od poziomu wilgotności gleby. Sprawdź działanie w suchej glebie, a następnie dodaj wody.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ten kod znajdziesz w folderze [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Udało się — Twój program sterujący przekaźnikiem za pomocą czujnika wilgotności gleby działa!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->