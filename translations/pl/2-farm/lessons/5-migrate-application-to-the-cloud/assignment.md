# Dodawanie ręcznego sterowania przekaźnikiem

## Instrukcje

Kod bezserwerowy można uruchamiać na wiele sposobów, między innymi za pomocą żądań HTTP. Możesz użyć wyzwalaczy HTTP, aby dodać ręczne sterowanie przekaźnikiem, dzięki czemu będzie można włączać go i wyłączać za pomocą żądania internetowego.

W tym zadaniu musisz dodać dwa wyzwalacze HTTP do aplikacji Functions, aby włączać i wyłączać przekaźnik, wykorzystując to, czego nauczono się na tej lekcji, do wysyłania poleceń do urządzenia.

Kilka wskazówek:

* Możesz dodać wyzwalacz HTTP do istniejącej aplikacji Functions za pomocą następującego polecenia:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Zastąp `<trigger name>` nazwą wyzwalacza HTTP. Użyj czegoś w rodzaju `relay_on` oraz `relay_off`

* Wyzwalacze HTTP mogą mieć kontrolę dostępu. Domyślnie wymagają przekazania w adresie URL klucza API specyficznego dla funkcji, aby ją uruchomić. W tym zadaniu możesz usunąć to ograniczenie, aby każdy mógł uruchomić funkcję. W tym celu zaktualizuj `authLevel` ustawienie w `function.json` pliku dla wyzwalaczy HTTP w następujący sposób:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Więcej informacji o tej kontroli dostępu znajdziesz w [dokumentacji dotyczącej kluczy dostępu do funkcji](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Wyzwalacze HTTP domyślnie obsługują żądania GET i POST. Oznacza to, że możesz wywoływać je za pomocą przeglądarki internetowej — przeglądarki wysyłają żądania GET.

    Po lokalnym uruchomieniu aplikacji Functions zobaczysz adres URL wyzwalacza:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Wklej adres URL do przeglądarki i naciśnij `return`, lub `Ctrl+click` (`Cmd+click` w systemie macOS) kliknij łącze w oknie terminala w VS Code, aby otworzyć je w domyślnej przeglądarce. Spowoduje to uruchomienie wyzwalacza.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Po wdrożeniu aplikacji Functions adres URL wyzwalacza HTTP będzie miał postać:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Gdzie `<functions app name>` to nazwa aplikacji Functions, a `<trigger name>` to nazwa wyzwalacza.

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Utworzenie wyzwalaczy HTTP | Utworzono 2 wyzwalacze do włączania i wyłączania przekaźnika, nadając im odpowiednie nazwy | Utworzono jeden wyzwalacz o odpowiedniej nazwie | Nie udało się utworzyć żadnych wyzwalaczy |
| Sterowanie przekaźnikiem za pomocą wyzwalaczy HTTP | Udało się połączyć oba wyzwalacze z IoT Hub i prawidłowo sterować przekaźnikiem | Udało się połączyć jeden wyzwalacz z IoT Hub i prawidłowo sterować przekaźnikiem | Nie udało się połączyć wyzwalaczy z IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->