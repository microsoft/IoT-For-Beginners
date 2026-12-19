# Uruchamianie innych usług na brzegu sieci

## Instrukcje

Na brzegu sieci można uruchamiać nie tylko klasyfikatory obrazów — na urządzeniu IoT Edge można wdrożyć wszystko, co da się spakować do kontenera. Kod bezserwerowy działający jako Azure Functions, na przykład wyzwalacze utworzone we wcześniejszych lekcjach, może działać w kontenerach, a zatem także na urządzeniu IoT Edge.

Wybierz jedną z poprzednich lekcji i spróbuj uruchomić aplikację Azure Functions w kontenerze IoT Edge. Wskazówki dotyczące wykonania tego zadania z użyciem innego projektu aplikacji Functions znajdziesz w [Samouczek: wdrażanie usługi Azure Functions jako modułów IoT Edge w dokumentacji Microsoft](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Wdrożenie aplikacji Azure Functions na IoT Edge | Udało się wdrożyć aplikację Azure Functions na IoT Edge i użyć jej z urządzeniem IoT do uruchomienia wyzwalacza na podstawie danych IoT | Udało się wdrożyć aplikację Functions na IoT Edge, ale nie udało się uruchomić wyzwalacza | Nie udało się wdrożyć aplikacji Functions na IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->