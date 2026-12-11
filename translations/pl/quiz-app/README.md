# Quizy

To quizy przed wykładami i po nich dla [IoT dla początkujących](https://aka.ms/iot-beginners). Aplikacja korzysta z Vue 3, Vue Router 4 i Vue I18n 11, a do tworzenia wersji deweloperskich i produkcyjnych używa Vite.

Pytania quizu są dołączane z `src/assets/translations`. Podczas edytowania pytań zachowaj ich dotychczasowy format JSON; tekst pytań jest wyświetlany jako zwykły tekst, a nie HTML ani wyrażenia składni wiadomości tłumaczeniowych.

## Konfiguracja projektu

Zainstaluj Node.js w wersji 22.12 lub nowszej z linii Node 22 albo w wersji 24 lub nowszej. Z folderu `quiz-app` zainstaluj dokładne wersje zapisane w pliku blokady:

```sh
npm ci
```

Uruchom serwer deweloperski, a następnie otwórz adres localhost wyświetlony w terminalu:

```sh
npm run serve
```

Serwer deweloperski nasłuchuje na `127.0.0.1`. Uruchamiaj go lokalnie: nie jest to serwer produkcyjny i nie należy udostępniać go w Internecie.

## Budowanie i sprawdzanie

Zbuduj statyczne pliki produkcyjne w `dist`, a następnie sprawdź kod źródłowy za pomocą ESLint:

```sh
npm run build
npm run lint
```

Aby lokalnie przetestować wersję produkcyjną, uruchom `npm run preview`. Zarówno polecenia uruchamiające tryb deweloperski, jak i podgląd działają wyłącznie lokalnie.

Testy regresyjne w przeglądarce obejmują wszystkie cztery obsługiwane języki, odpowiedzi na quizy i ich ukończenie, nawigację oraz nieobsługiwane dane wejściowe języka. Po zbudowaniu powyższej aplikacji quizowej uruchom te polecenia z katalogu głównego repozytorium, aby zainstalować zależności testowe i przeglądarkę, a następnie uruchomić testy:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Wdrażanie na Azure

Wdróż zawartość `quiz-app/dist`, a nie drzewo źródłowe ani serwer deweloperski. W [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), połącz swój fork i użyj następujących ustawień kompilacji:

| Ustawienie | Wartość |
| --- | --- |
| Lokalizacja aplikacji | `quiz-app` |
| Lokalizacja API | Pozostaw puste |
| Lokalizacja danych wyjściowych | `dist` |
| Node.js | Wersja obsługiwana przez `package.json` |

Pozwól Azure wygenerować przepływ pracy wdrażania i zapisać token wdrożeniowy jako sekret GitHub Actions. Nigdy nie umieszczaj tokenu w kodzie źródłowym.

Dołączony plik `public/staticwebapp.config.json` przepisuje trasy po stronie klienta, takie jak `/quiz/1` na `index.html`, dzięki czemu odświeżenie adresu URL quizu działa. Inne statyczne usługi hostingowe wymagają takiego samego mechanizmu awaryjnego dla historii przeglądarki. Aby wdrożyć aplikację w podkatalogu, ustaw opcję Vite `base` w pliku `vite.config.mjs`; router automatycznie używa tej ścieżki bazowej.

Podziękowania: na podstawie [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->