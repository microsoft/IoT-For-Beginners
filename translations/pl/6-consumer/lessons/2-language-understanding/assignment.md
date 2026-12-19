# Anulowanie minutnika

## Instrukcje

Do tej pory w tej lekcji wytrenowano model, aby rozpoznawał ustawianie minutnika. Inną przydatną funkcją jest anulowanie minutnika — być może chleb jest już gotowy i można wyjąć go z piekarnika, zanim upłynie ustawiony czas.

Dodaj do aplikacji LUIS nową intencję anulowania minutnika. Nie będzie potrzebować żadnych encji, ale będzie wymagać przykładowych zdań. Obsłuż ją w kodzie bezserwerowym, jeśli jest intencją o najwyższym wyniku: zapisz w logu, że intencja została rozpoznana, i zwróć odpowiednią odpowiedź.

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Dodanie intencji anulowania minutnika do aplikacji LUIS | Udało się dodać intencję i wytrenować model | Udało się dodać intencję, ale nie wytrenować modelu | Nie udało się dodać intencji ani wytrenować modelu  |
| Obsługa intencji w aplikacji bezserwerowej | Udało się wykryć intencję jako intencję o najwyższym wyniku i zapisać ją w logu | Udało się wykryć intencję jako intencję o najwyższym wyniku | Nie udało się wykryć intencji jako intencji o najwyższym wyniku |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->