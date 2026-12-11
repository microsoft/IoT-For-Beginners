# Sterowanie przekaźnikiem — Wio Terminal

W tej części lekcji dodasz do urządzenia Wio Terminal przekaźnik oraz czujnik wilgotności gleby, a następnie będziesz sterować przekaźnikiem na podstawie poziomu wilgotności gleby.

## Sprzęt

Do urządzenia Wio Terminal potrzebny jest przekaźnik.

Użyjesz [przekaźnika Grove](https://www.seeedstudio.com/Grove-Relay.html), czyli przekaźnika normalnie otwartego (co oznacza, że obwód wyjściowy jest otwarty lub rozłączony, gdy do przekaźnika nie jest wysyłany sygnał) który obsługuje obwody wyjściowe o parametrach do 250 V i 10 A.

To cyfrowy element wykonawczy, dlatego podłącza się go do pinów cyfrowych urządzenia Wio Terminal. Wspólny port analogowo-/cyfrowy jest już używany przez czujnik wilgotności gleby, więc przekaźnik podłącza się do drugiego portu, który jest wspólnym portem I<sub>2</sub>C i portem cyfrowym.

### Podłącz przekaźnik

Przekaźnik Grove można podłączyć do cyfrowego portu urządzenia Wio Terminal.

#### Zadanie

Podłącz przekaźnik.

![Przekaźnik Grove](../../../../../translated_images/pl/grove-relay.d426958ca210fbd0.webp)

1. Podłącz jeden koniec kabla Grove do gniazda w przekaźniku. Pasuje tylko w jednym kierunku.

1. Odłącz urządzenie Wio Terminal od komputera i innych źródeł zasilania, a następnie podłącz drugi koniec kabla Grove do lewego gniazda Grove urządzenia Wio Terminal, patrząc na ekran. Pozostaw czujnik wilgotności gleby podłączony do prawego gniazda.

![Przekaźnik Grove podłączony do lewego gniazda, a czujnik wilgotności gleby do prawego gniazda](../../../../../translated_images/pl/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Umieść czujnik wilgotności gleby w ziemi, jeśli nie został tam umieszczony podczas poprzedniej lekcji.

## Programowanie przekaźnika

Możesz teraz zaprogramować urządzenie Wio Terminal, aby korzystało z podłączonego przekaźnika.

### Zadanie

Zaprogramuj urządzenie.

1. Otwórz `soil-moisture-sensor` projekt z poprzedniej lekcji w VS Code, jeśli nie jest jeszcze otwarty. Będziesz go teraz rozbudowywać.

2. Dla tego elementu wykonawczego nie ma biblioteki — jest to cyfrowy element wykonawczy sterowany sygnałem wysokim lub niskim. Aby go włączyć, wysyłasz do pinu sygnał wysoki (3,3 V), a aby go wyłączyć, wysyłasz sygnał niski (0 V). Możesz to zrobić za pomocą wbudowanej funkcji Arduino. Zacznij od dodania poniższego kodu na końcu funkcji [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Na początek dodaj poniższy kod na końcu funkcji `setup` aby skonfigurować wspólny port I<sub>2</sub>C/i port cyfrowy jako pin wyjściowy, który będzie wysyłać napięcie do przekaźnika:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` to numer portu wspólnego portu I<sub>2</sub>C/i portu cyfrowego.

1. Aby sprawdzić, czy przekaźnik działa, dodaj poniższy kod do funkcji `loop` , poniżej ostatniego `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kod wysyła sygnał wysoki do pinu, do którego podłączony jest przekaźnik, aby go włączyć, czeka 500 ms (pół sekundy), a następnie wysyła sygnał niski, aby wyłączyć przekaźnik.

1. Skompiluj kod i wgraj go do urządzenia Wio Terminal.

1. Po wgraniu kodu przekaźnik będzie włączać się i wyłączać co 10 sekund, z półsekundowym odstępem między włączeniem a wyłączeniem. Usłyszysz kliknięcie przekaźnika przy włączaniu i wyłączaniu. Dioda LED na płytce Grove zaświeci się, gdy przekaźnik będzie włączony, i zgaśnie, gdy będzie wyłączony.

    ![Przekaźnik włączający się i wyłączający](../../../../../images/relay-turn-on-off.gif)

## Sterowanie przekaźnikiem na podstawie wilgotności gleby

Skoro przekaźnik działa, możesz sterować nim na podstawie odczytów wilgotności gleby.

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

    Ten kod sprawdza poziom wilgotności gleby odczytany przez czujnik. Jeśli wartość przekracza 450, włącza przekaźnik, a gdy spadnie poniżej 450 — wyłącza go.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Skompiluj kod i wgraj go do urządzenia Wio Terminal.

1. Monitoruj urządzenie za pomocą monitora portu szeregowego. Zobaczysz, jak przekaźnik włącza się i wyłącza zależnie od poziomu wilgotności gleby. Wypróbuj go w suchej ziemi, a następnie podlej ją.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ten kod znajdziesz w folderze [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Udało się! Twój program sterujący przekaźnikiem za pomocą czujnika wilgotności gleby działa.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->