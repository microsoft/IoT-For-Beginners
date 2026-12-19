# Quizy

To quizy przed wykładami i po nich dotyczące [IoT dla początkujących](https://aka.ms/iot-beginners). Aplikacja korzysta z Vue 3, Vue Router 4 i Vue I18n 11, a do kompilacji w trybie deweloperskim i produkcyjnym używa Vite.

Pytania quizów są pobierane z `src/assets/translations`. Podczas edycji pytań zachowaj ich obecny format JSON; tekst pytań jest wyświetlany jako zwykły tekst, a nie HTML ani wyrażenia komunikatów tłumaczeniowych.

## Konfiguracja projektu

Zainstaluj Node.js 22.12 lub nowszy z linii Node 22 albo Node 24 lub nowszy. W folderze `quiz-app` zainstaluj dokładne wersje zapisane w pliku blokady:

```sh
npm ci
```

Uruchom serwer deweloperski, a następnie otwórz adres localhost wyświetlony w terminalu:

```sh
npm run serve
```

Serwer deweloperski nasłuchuje na `127.0.0.1`. Uruchamiaj go wyłącznie lokalnie: nie jest to serwer produkcyjny i nie należy udostępniać go w Internecie.

## Kompilacja i sprawdzanie

Skompiluj statyczne pliki produkcyjne w `dist`, a następnie sprawdź kod źródłowy za pomocą ESLint:

```sh
npm run build
npm run lint
```

Aby lokalnie wypróbować kompilację produkcyjną, uruchom `npm run preview`. Zarówno polecenia deweloperskie, jak i podglądu są przeznaczone wyłącznie do użytku lokalnego.

Testy regresji w przeglądarce obejmują wszystkie cztery obsługiwane języki, odpowiedzi i ukończenie quizów, nawigację oraz nieobsługiwane dane wejściowe języka. Po skompilowaniu powyższej aplikacji quizowej uruchom te polecenia z katalogu głównego repozytorium, aby zainstalować zależności testowe i przeglądarkę, a następnie wykonać testy:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Wdrażanie w Azure

Wdróż zawartość katalogu `quiz-app/dist`, a nie drzewo źródłowe ani serwer deweloperski. W [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)połącz swoje rozwidlenie i użyj następujących ustawień kompilacji:

| Ustawienie | Wartość |
| --- | --- |
| Lokalizacja aplikacji | `quiz-app` |
| Lokalizacja API | Pozostaw puste |
| Lokalizacja danych wyjściowych | `dist` |
| Node.js | Wersja obsługiwana przez `package.json` |

Pozwól Azure wygenerować przepływ pracy wdrażania i zapisać token wdrożeniowy jako sekret GitHub Actions. Nigdy nie umieszczaj tokenu w kodzie źródłowym.

Dołączony plik `public/staticwebapp.config.json` przekierowuje trasy po stronie klienta, takie jak `/quiz/1` do `index.html`, dzięki czemu odświeżenie adresu URL quizu działa. Inne hosty statyczne wymagają takiego samego mechanizmu awaryjnego dla historii przeglądarki. Aby wdrażać w podkatalogu, ustaw opcję Vite `base` w `vite.config.mjs`; router automatycznie używa tej ścieżki bazowej.

Podziękowania: na podstawie [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->