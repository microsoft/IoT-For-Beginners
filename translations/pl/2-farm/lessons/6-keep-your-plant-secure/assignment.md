# Zbuduj nowe urządzenie IoT

## Instrukcje

W ciągu ostatnich 6 lekcji poznano zagadnienia związane z cyfrowym rolnictwem oraz sposoby wykorzystywania urządzeń IoT do gromadzenia danych, przewidywania wzrostu roślin i automatyzacji podlewania na podstawie odczytów wilgotności gleby.

Wykorzystaj zdobytą wiedzę, aby zbudować nowe urządzenie IoT z wybranym czujnikiem i elementem wykonawczym. Wysyłaj dane telemetryczne do usługi IoT Hub i użyj ich do sterowania elementem wykonawczym za pomocą kodu bezserwerowego. Możesz użyć czujnika i elementu wykonawczego, z których korzystano już w tym projekcie lub w poprzednim, albo spróbować czegoś nowego, jeśli masz inny sprzęt.

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Zaprogramowanie urządzenia IoT do korzystania z czujnika i elementu wykonawczego | Zaprogramowano urządzenie IoT współpracujące z czujnikiem i elementem wykonawczym | Zaprogramowano urządzenie IoT współpracujące z czujnikiem lub elementem wykonawczym | Nie udało się zaprogramować urządzenia IoT do korzystania z czujnika ani elementu wykonawczego |
| Połączenie urządzenia IoT z usługą IoT Hub | Udało się wdrożyć usługę IoT Hub, wysyłać do niej dane telemetryczne i odbierać z niej polecenia | Udało się wdrożyć usługę IoT Hub oraz wysyłać do niej dane telemetryczne lub odbierać z niej polecenia | Nie udało się wdrożyć usługi IoT Hub ani nawiązać z nią komunikacji z urządzenia IoT |
| Sterowanie elementem wykonawczym za pomocą kodu bezserwerowego | Udało się wdrożyć usługę Azure Function, która steruje urządzeniem po wyzwoleniu zdarzeniami telemetrycznymi | Udało się wdrożyć usługę Azure Function wyzwalaną zdarzeniami telemetrycznymi, ale nie udało się sterować elementem wykonawczym | Nie udało się wdrożyć usługi Azure Function |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->