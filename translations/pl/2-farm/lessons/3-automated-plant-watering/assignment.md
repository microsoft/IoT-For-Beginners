# Zbuduj bardziej wydajny cykl nawadniania

## Instrukcje

W tej lekcji omówiono sterowanie przekaźnikiem na podstawie danych z czujnika. Przekaźnik może z kolei sterować pompą w systemie nawadniania. W przypadku określonej objętości gleby uruchomienie pompy na określony czas powinno zawsze w ten sam sposób wpływać na wilgotność gleby. Dzięki temu można oszacować, ile sekund nawadniania odpowiada określonemu spadkowi odczytu wilgotności gleby. Korzystając z tych danych, możesz zbudować system nawadniania zapewniający lepszą kontrolę.

W tym zadaniu obliczysz, jak długo pompa powinna pracować, aby uzyskać określony wzrost wilgotności gleby.

> ⚠️ Jeśli korzystasz z wirtualnego sprzętu IoT, możesz przejść przez cały proces, ale symuluj wyniki, ręcznie zwiększając odczyt wilgotności gleby o stałą wartość za każdą sekundę działania przekaźnika.

1. Zacznij od suchej gleby. Zmierz jej wilgotność.

1. Dodaj stałą ilość wody, uruchamiając pompę na 1 sekundę albo wlewając odmierzoną ilość wody.

    > Pompa powinna zawsze pracować ze stałą wydajnością, więc w każdej sekundzie jej pracy powinna dostarczać tyle samo wody.

1. Poczekaj, aż poziom wilgotności gleby się ustabilizuje, a następnie wykonaj odczyt.

1. Powtórz ten proces kilka razy i utwórz tabelę z wynikami. Przykładową tabelę przedstawiono poniżej.

    | Łączny czas pracy pompy | Wilgotność gleby | Spadek |
    | --- | --: | -: |
    | Sucha | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Oblicz średni wzrost wilgotności gleby na każdą sekundę nawadniania. W powyższym przykładzie każda sekunda nawadniania obniża odczyt średnio o 20,3.

1. Wykorzystaj te dane, aby zwiększyć wydajność kodu serwera, uruchamiając pompę przez wymagany czas, tak aby wilgotność gleby osiągnęła potrzebny poziom.

## Kryteria oceny

| Kryteria | Doskonale | Wystarczająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Rejestrowanie danych o wilgotności gleby | Potrafi zarejestrować wiele odczytów po dodaniu odmierzonej ilości wody | Potrafi zarejestrować niektóre odczyty po dodaniu odmierzonej ilości wody | Potrafi zarejestrować tylko jeden lub dwa odczyty albo nie potrafi dodawać odmierzonych ilości wody |
| Kalibracja kodu serwera | Potrafi obliczyć średni spadek odczytu wilgotności gleby i zaktualizować kod serwera, aby go uwzględniał | Potrafi obliczyć średni spadek, ale nie potrafi zaktualizować kodu serwera, albo nie potrafi poprawnie obliczyć średniej, ale wykorzystuje tę wartość do poprawnej aktualizacji kodu serwera | Nie potrafi obliczyć średniej ani zaktualizować kodu serwera |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->