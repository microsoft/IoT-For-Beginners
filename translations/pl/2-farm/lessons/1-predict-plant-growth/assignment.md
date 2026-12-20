# Wizualizuj dane GDD za pomocą notatnika Jupyter

## Instrukcje

Podczas tej lekcji zebrano dane GDD za pomocą czujnika IoT. Aby uzyskać dobre dane GDD, trzeba zbierać dane przez kilka dni. Do wizualizacji danych o temperaturze i obliczania GDD można użyć narzędzi takich jak [notatniki Jupyter](https://jupyter.org) do analizy danych.

Zacznij od zbierania danych przez kilka dni. Upewnij się, że kod serwera działa przez cały czas, gdy działa urządzenie IoT — możesz w tym celu zmienić ustawienia zarządzania energią lub uruchomić coś takiego jak [ten skrypt Pythona utrzymujący system w stanie aktywności](https://github.com/jaqsparow/keep-system-active).

Gdy masz już dane o temperaturze, możesz użyć notatnika Jupyter z tego repozytorium, aby je zwizualizować i obliczyć GDD. Notatniki Jupyter łączą kod i instrukcje w blokach zwanych *komórkami*, często zawierających kod w Pythonie. Możesz przeczytać instrukcje, a następnie uruchamiać każdy blok kodu po kolei. Możesz też edytować kod. Na przykład w tym notatniku możesz zmienić temperaturę bazową używaną do obliczania GDD dla swojej rośliny.

1. Utwórz folder o nazwie `gdd-calculation`

1. Pobierz plik [gdd.ipynb](./code-notebook/gdd.ipynb) i skopiuj go do folderu `gdd-calculation` .

1. Skopiuj plik `temperature.csv` utworzony przez serwer MQTT

1. Utwórz nowe środowisko wirtualne Pythona w folderze `gdd-calculation` .

1. Zainstaluj za pomocą pip pakiety potrzebne do obsługi notatników Jupyter oraz biblioteki do zarządzania danymi i tworzenia ich wykresów:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Uruchom notatnik w Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter uruchomi się i otworzy notatnik w przeglądarce. Wykonuj instrukcje zawarte w notatniku, aby zwizualizować zmierzone temperatury i obliczyć sumę stopniodni (GDD).

    ![The jupyter notebook](../../../../../translated_images/pl/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Kryteria oceny

| Kryterium | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Rejestrowanie danych | Zarejestrowano dane z co najmniej 2 pełnych dni | Zarejestrowano dane z co najmniej 1 pełnego dnia | Zarejestrowano pewną ilość danych |
| Obliczanie GDD | Pomyślnie uruchomiono notatnik i obliczono GDD | Pomyślnie uruchomiono notatnik | Nie udało się uruchomić notatnika |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->