# Reagowanie na wyniki klasyfikacji

## Instrukcje

Twoje urządzenie sklasyfikowało obrazy i uzyskało wartości dla przewidywań. Może wykorzystać te informacje do wykonania jakiegoś działania — na przykład wysłać je do usługi IoT Hub, aby inne systemy mogły je przetworzyć, albo sterować elementem wykonawczym, takim jak dioda LED, która zapala się, gdy owoc jest niedojrzały.

Dodaj do urządzenia kod, który będzie reagować w wybrany przez Ciebie sposób — wysyłać dane do usługi IoT Hub, sterować elementem wykonawczym albo łączyć oba te działania: wysyłać dane do usługi IoT Hub, gdzie kod bezserwerowy ustali, czy owoc jest dojrzały, i odeśle polecenie sterujące elementem wykonawczym.

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Reagowanie na przewidywania | Udało się zaimplementować reakcję na przewidywania, która działa konsekwentnie dla przewidywań o tej samej wartości. | Udało się zaimplementować reakcję niezależną od przewidywań, na przykład samo wysyłanie surowych danych do usługi IoT Hub. | Nie udało się zaprogramować urządzenia tak, aby reagowało na przewidywania. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->