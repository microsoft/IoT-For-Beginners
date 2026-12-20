# Sterowanie przekaźnikiem — Raspberry Pi

W tej części lekcji dodasz do Raspberry Pi przekaźnik oraz czujnik wilgotności gleby i będziesz sterować przekaźnikiem na podstawie poziomu wilgotności gleby.

## Sprzęt

Do Raspberry Pi potrzebny jest przekaźnik.

Przekaźnik, którego użyjesz, to [przekaźnik Grove](https://www.seeedstudio.com/Grove-Relay.html), czyli przekaźnik normalnie otwarty (co oznacza, że obwód wyjściowy jest otwarty, czyli rozłączony, gdy do przekaźnika nie jest wysyłany sygnał) który może obsługiwać obwody wyjściowe o napięciu do 250 V i natężeniu do 10 A.

Jest to cyfrowy element wykonawczy, dlatego podłącza się go do cyfrowego pinu nakładki Grove Base Hat.

### Podłącz przekaźnik

Przekaźnik Grove można podłączyć do Raspberry Pi.

#### Zadanie

Podłącz przekaźnik.

![Przekaźnik Grove](../../../../../translated_images/pl/grove-relay.d426958ca210fbd0.webp)

1. Podłącz jeden koniec kabla Grove do gniazda w przekaźniku. Pasuje tylko w jedną stronę.

1. Przy wyłączonym Raspberry Pi podłącz drugi koniec kabla Grove do cyfrowego gniazda oznaczonego **D5** na nakładce Grove Base Hat podłączonej do Pi. To drugie gniazdo od lewej w rzędzie gniazd obok pinów GPIO. Pozostaw czujnik wilgotności gleby podłączony do gniazda **A0** .

![Przekaźnik Grove podłączony do gniazda D5, a czujnik wilgotności gleby do gniazda A0](../../../../../translated_images/pl/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Umieść czujnik wilgotności gleby w ziemi, jeśli nie został tam już umieszczony podczas poprzedniej lekcji.

## Programowanie przekaźnika

Możesz teraz zaprogramować Raspberry Pi, aby korzystało z podłączonego przekaźnika.

### Zadanie

Zaprogramuj urządzenie.

1. Włącz Pi i poczekaj, aż się uruchomi

1. Otwórz `soil-moisture-sensor` projekt z poprzedniej lekcji w VS Code, jeśli nie jest już otwarty. Będziesz go rozbudowywać.

1. Dodaj poniższy kod do pliku `app.py` poniżej istniejących instrukcji importu:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Ta instrukcja importuje `GroveRelay` z bibliotek Grove Python, aby umożliwić obsługę przekaźnika Grove.

1. Dodaj poniższy kod pod deklaracją klasy `ADC` , aby utworzyć instancję `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Tworzy to przekaźnik korzystający z pinu **D5**, , czyli cyfrowego pinu, do którego podłączono przekaźnik.

1. Aby sprawdzić, czy przekaźnik działa, dodaj poniższy kod do pętli `while True:` :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod włącza przekaźnik, czeka 0,5 sekundy, a następnie go wyłącza.

1. Uruchom aplikację Python. Przekaźnik będzie włączać się i wyłączać co 10 sekund, z półsekundową przerwą między włączeniem a wyłączeniem. Usłyszysz kliknięcie przekaźnika przy włączaniu i wyłączaniu. Dioda LED na płytce Grove zaświeci się, gdy przekaźnik będzie włączony, i zgaśnie, gdy będzie wyłączony.

    ![Włączanie i wyłączanie przekaźnika](../../../../../images/relay-turn-on-off.gif)

## Sterowanie przekaźnikiem na podstawie wilgotności gleby

Teraz, gdy przekaźnik działa, można nim sterować na podstawie odczytów wilgotności gleby.

### Zadanie

Steruj przekaźnikiem.

1. Usuń 3 linie kodu dodane do testowania przekaźnika. Zastąp je poniższym kodem:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ten kod sprawdza poziom wilgotności gleby odczytywany przez czujnik. Jeśli wartość przekracza 450, włącza przekaźnik, a gdy spadnie poniżej 450 — wyłącza go.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Uruchom aplikację Python. Zależnie od poziomu wilgotności gleby przekaźnik będzie się włączać lub wyłączać. Sprawdź działanie w suchej ziemi, a następnie podlej ją.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ten kod znajdziesz w folderze [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Udało się! Program sterujący przekaźnikiem za pomocą czujnika wilgotności gleby działa.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->