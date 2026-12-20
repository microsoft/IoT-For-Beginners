# Zbuduj detektor jakości owoców

## Instrukcje

Zbuduj detektor jakości owoców!

Wykorzystaj wszystko, czego do tej pory się nauczyłeś, i zbuduj prototyp detektora jakości owoców. Uruchamiaj klasyfikację obrazów na podstawie bliskości, korzystając z modelu AI działającego na urządzeniu brzegowym, zapisuj wyniki klasyfikacji w pamięci masowej i steruj diodą LED w zależności od dojrzałości owocu.

Powinieneś móc połączyć te elementy, korzystając z kodu napisanego wcześniej podczas wszystkich dotychczasowych lekcji.

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Skonfiguruj wszystkie usługi | Udało się skonfigurować IoT Hub, aplikację Azure Functions i usługę Azure Storage | Udało się skonfigurować IoT Hub, ale nie aplikację Azure Functions ani usługę Azure Storage | Nie udało się skonfigurować żadnych internetowych usług IoT |
| Monitoruj bliskość i wysyłaj dane do IoT Hub, jeśli obiekt znajduje się bliżej niż określona wcześniej odległość, a następnie uruchamiaj kamerę za pomocą polecenia | Udało się zmierzyć odległość i wysłać wiadomość do IoT Hub, gdy obiekt znalazł się wystarczająco blisko, a także wysłać polecenie uruchamiające kamerę | Udało się zmierzyć bliskość i wysłać dane do IoT Hub, ale nie udało się wysłać polecenia do kamery | Nie udało się zmierzyć odległości i wysłać wiadomości do IoT Hub ani uruchomić polecenia  |
| Zrób zdjęcie, sklasyfikuj je i wyślij wyniki do IoT Hub | Udało się zrobić zdjęcie, sklasyfikować je za pomocą urządzenia brzegowego i wysłać wyniki do IoT Hub | Udało się sklasyfikować obraz, ale nie za pomocą urządzenia brzegowego, albo nie udało się wysłać wyników do IoT Hub | Nie udało się sklasyfikować obrazu |
| Włączaj lub wyłączaj diodę LED w zależności od wyników klasyfikacji, używając polecenia wysłanego do urządzenia | Udało się włączyć diodę LED za pomocą polecenia, gdy owoc był niedojrzały | Udało się wysłać polecenie do urządzenia, ale nie udało się sterować diodą LED | Nie udało się wysłać polecenia sterującego diodą LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->