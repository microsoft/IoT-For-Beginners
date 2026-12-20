# Sterowanie przekaźnikiem — wirtualny sprzęt IoT

W tej części lekcji dodasz do swojego wirtualnego urządzenia IoT przekaźnik, oprócz czujnika wilgotności gleby, i będziesz nim sterować w zależności od poziomu wilgotności gleby.

## Wirtualny sprzęt

Wirtualne urządzenie IoT będzie korzystać z symulowanego przekaźnika Grove. Dzięki temu to laboratorium będzie działać tak samo jak na Raspberry Pi z fizycznym przekaźnikiem Grove.

W fizycznym urządzeniu IoT przekaźnik byłby przekaźnikiem normalnie otwartym (co oznacza, że obwód wyjściowy jest otwarty lub odłączony, gdy do przekaźnika nie jest wysyłany żaden sygnał). Taki przekaźnik może obsługiwać obwody wyjściowe o napięciu do 250 V i natężeniu 10 A.

### Dodawanie przekaźnika do CounterFit

Aby użyć wirtualnego przekaźnika, musisz dodać go do aplikacji CounterFit

#### Zadanie

Dodaj przekaźnik do aplikacji CounterFit.

1. Otwórz `soil-moisture-sensor` projekt z poprzedniej lekcji w VS Code, jeśli nie jest już otwarty. Będziesz dodawać elementy do tego projektu.

1. Upewnij się, że aplikacja internetowa CounterFit jest uruchomiona

1. Utwórz przekaźnik:

    1. W polu *Utwórz aktuator* w panelu *Aktuatory* rozwiń pole *Typ aktuatora* i wybierz *Przekaźnik*.

    1. Ustaw *Pin* na *5*

    1. Wybierz **Dodaj** przycisk, aby utworzyć przekaźnik na pinie 5

    ![Ustawienia przekaźnika](../../../../../translated_images/pl/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Przekaźnik zostanie utworzony i pojawi się na liście aktuatorów.

    ![Utworzony przekaźnik](../../../../../translated_images/pl/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programowanie przekaźnika

Aplikację czujnika wilgotności gleby można teraz zaprogramować tak, aby korzystała z wirtualnego przekaźnika.

### Zadanie

Zaprogramuj wirtualne urządzenie.

1. Otwórz `soil-moisture-sensor` projekt z poprzedniej lekcji w VS Code, jeśli nie jest już otwarty. Będziesz dodawać elementy do tego projektu.

1. Dodaj poniższy kod do pliku `app.py` poniżej istniejących instrukcji importu:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Ta instrukcja importuje `GroveRelay` z bibliotek Grove Python shim, aby umożliwić komunikację z wirtualnym przekaźnikiem Grove.

1. Dodaj poniższy kod pod deklaracją klasy `ADC` aby utworzyć instancję `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Tworzy to przekaźnik z użyciem pinu **5**, , do którego podłączono przekaźnik.

1. Aby sprawdzić, czy przekaźnik działa, dodaj poniższy kod do pętli `while True:` :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod włącza przekaźnik, czeka 0,5 sekundy, a następnie go wyłącza.

1. Uruchom aplikację Python. Przekaźnik będzie włączać się i wyłączać co 10 sekund, z półsekundowym odstępem między włączeniem a wyłączeniem. W aplikacji CounterFit zobaczysz, jak wirtualny przekaźnik zamyka się i otwiera, gdy jest włączany i wyłączany.

    ![Wirtualny przekaźnik włączający się i wyłączający](../../../../../images/virtual-relay-turn-on-off.gif)

## Sterowanie przekaźnikiem na podstawie wilgotności gleby

Teraz, gdy przekaźnik działa, można nim sterować w odpowiedzi na odczyty wilgotności gleby.

### Zadanie

Steruj przekaźnikiem.

1. Usuń 3 linie kodu dodane w celu przetestowania przekaźnika. Zastąp je poniższym kodem:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ten kod sprawdza poziom wilgotności gleby odczytany przez czujnik. Jeśli wartość przekracza 450, włącza przekaźnik, a jeśli spadnie poniżej 450 — wyłącza go.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Uruchom aplikację Python. Zobaczysz, że przekaźnik włącza się lub wyłącza w zależności od poziomu wilgotności gleby. Zmień *Wartość* lub ustawienia *Losowe* czujnika wilgotności gleby, aby zobaczyć zmianę wartości.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ten kod znajdziesz w [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) folderze.

😀 Udało Ci się utworzyć program, w którym wirtualny czujnik wilgotności gleby steruje przekaźnikiem!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->