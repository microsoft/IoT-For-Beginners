# Zbuduj uniwersalny tłumacz

## Instrukcje

Uniwersalny tłumacz to urządzenie, które może tłumaczyć między wieloma językami, umożliwiając porozumiewanie się osobom mówiącym różnymi językami. Wykorzystaj wiedzę zdobytą podczas kilku ostatnich lekcji, aby zbudować uniwersalny tłumacz przy użyciu 2 urządzeń IoT.

> Jeśli nie masz 2 urządzeń, wykonaj kroki z kilku poprzednich lekcji, aby skonfigurować wirtualne urządzenie IoT, które będzie pełnić rolę jednego z urządzeń IoT.

Skonfiguruj jedno urządzenie dla jednego języka, a drugie dla innego. Każde urządzenie powinno odbierać mowę, przekształcać ją na tekst, wysyłać tekst do drugiego urządzenia za pośrednictwem IoT Hub i aplikacji Functions, a następnie tłumaczyć go i odtwarzać przetłumaczoną mowę.

> 💁 Wskazówka: Wysyłając mowę z jednego urządzenia do drugiego, wyślij również informację, w jakim jest języku, aby ułatwić tłumaczenie. Możesz nawet najpierw zarejestrować każde urządzenie za pomocą IoT Hub i aplikacji Functions, przekazując obsługiwany przez nie język do zapisania w Azure Storage. Następnie możesz użyć aplikacji Functions do wykonywania tłumaczeń i wysyłania przetłumaczonego tekstu do urządzenia IoT.

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Stworzenie uniwersalnego tłumacza | Udało się zbudować uniwersalny tłumacz, który przekształca mowę wykrytą przez jedno urządzenie w mowę odtwarzaną przez inne urządzenie w innym języku | Udało się uruchomić niektóre elementy, takie jak przechwytywanie mowy lub tłumaczenie, ale nie udało się zbudować kompletnego rozwiązania | Nie udało się zbudować żadnej części działającego uniwersalnego tłumacza |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->