# Konfiguracja mikrofonu i głośników — Wio Terminal

W tej części lekcji dodasz głośnik do urządzenia Wio Terminal. Wio Terminal ma już wbudowany mikrofon, którego można używać do rejestrowania mowy.

## Sprzęt

Wio Terminal ma już wbudowany mikrofon, którego można używać do rejestrowania dźwięku na potrzeby rozpoznawania mowy.

![Mikrofon w urządzeniu Wio Terminal](../../../../../translated_images/pl/wio-mic.3f8c843dbe8ad917.webp)

Aby dodać głośnik, możesz użyć [nakładki ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). To zewnętrzna płytka zawierająca 2 mikrofony MEMS, a także złącze głośnika i gniazdo słuchawkowe.

![Nakładka ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/pl/respeaker.f5d19d1c6b14ab16.webp)

Będziesz potrzebować słuchawek, głośnika z wtykiem 3,5 mm albo głośnika ze złączem JST, takiego jak [głośnik Mono Enclosed Speaker — 2 W, 6 omów](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Aby podłączyć nakładkę ReSpeaker 2-Mics Pi Hat, potrzebujesz 40 przewodów połączeniowych (nazywanych także przewodami męsko-męskimi) .

> 💁 Jeśli potrafisz lutować, możesz użyć [40-pinowej płytki adaptera Raspberry Pi Hat do Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) do podłączenia nakładki ReSpeaker.

Do pobierania i odtwarzania dźwięku potrzebna będzie również karta SD. Wio Terminal obsługuje karty SD o pojemności do 16 GB, które należy sformatować w systemie plików FAT32 lub exFAT.

### Zadanie — podłącz nakładkę ReSpeaker Pi Hat

1. Gdy urządzenie Wio Terminal jest wyłączone, podłącz nakładkę ReSpeaker 2-Mics Pi Hat do urządzenia Wio Terminal za pomocą przewodów połączeniowych i gniazd GPIO z tyłu urządzenia:

    Piny należy połączyć w następujący sposób:

    ![Schemat pinów](../../../../../translated_images/pl/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Ustaw nakładkę ReSpeaker i urządzenie Wio Terminal tak, aby gniazda GPIO były skierowane do góry i znajdowały się po lewej stronie.

1. Zacznij od gniazda w lewym górnym rogu gniazd GPIO nakładki ReSpeaker. Połącz gniazdo w lewym górnym rogu nakładki ReSpeaker z gniazdem w lewym górnym rogu urządzenia Wio Terminal za pomocą przewodu połączeniowego pin-pin.

1. Powtórz tę czynność wzdłuż wszystkich gniazd GPIO po lewej stronie. Upewnij się, że piny są dobrze osadzone.

    ![Nakładka ReSpeaker z lewymi pinami połączonymi z lewymi pinami urządzenia Wio Terminal](../../../../../translated_images/pl/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Nakładka ReSpeaker z lewymi pinami połączonymi z lewymi pinami urządzenia Wio Terminal](../../../../../translated_images/pl/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Jeśli przewody połączeniowe są połączone w taśmy, pozostaw je razem — łatwiej będzie upewnić się, że wszystkie przewody zostały podłączone we właściwej kolejności.

1. Powtórz tę czynność, używając prawych gniazd GPIO nakładki ReSpeaker i urządzenia Wio Terminal. Te przewody należy poprowadzić wokół przewodów już podłączonych.

    ![Nakładka ReSpeaker z prawymi pinami połączonymi z prawymi pinami urządzenia Wio Terminal](../../../../../translated_images/pl/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Nakładka ReSpeaker z prawymi pinami połączonymi z prawymi pinami urządzenia Wio Terminal](../../../../../translated_images/pl/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Jeśli przewody połączeniowe są połączone w taśmy, rozdziel je na dwie taśmy. Poprowadź po jednej z każdej strony już podłączonych przewodów.

    > 💁 Możesz użyć taśmy klejącej, aby unieruchomić piny w bloku i zapobiec ich wysuwaniu się podczas podłączania.
    >
    > ![Piny unieruchomione taśmą](../../../../../translated_images/pl/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Należy podłączyć głośnik.

    * Jeśli używasz głośnika z przewodem JST, podłącz go do portu JST na nakładce ReSpeaker.

      ![Głośnik podłączony do nakładki ReSpeaker przewodem JST](../../../../../translated_images/pl/respeaker-jst-speaker.a441d177809df945.webp)

    * Jeśli używasz głośnika z wtykiem 3,5 mm lub słuchawek, podłącz je do gniazda 3,5 mm.

      ![Głośnik podłączony do nakładki ReSpeaker przez gniazdo 3,5 mm](../../../../../translated_images/pl/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Zadanie — przygotuj kartę SD

1. Podłącz kartę SD do komputera, używając zewnętrznego czytnika, jeśli komputer nie ma gniazda na kartę SD.

1. Sformatuj kartę SD za pomocą odpowiedniego narzędzia na komputerze. Upewnij się, że używasz systemu plików FAT32 lub exFAT.

1. Włóż kartę SD do gniazda karty SD po lewej stronie urządzenia Wio Terminal, tuż pod przyciskiem zasilania. Wsuń kartę do końca, aż kliknie — może być potrzebne cienkie narzędzie lub inna karta SD, aby docisnąć ją do końca.

    ![Wkładanie karty SD do gniazda pod przełącznikiem zasilania](../../../../../translated_images/pl/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Aby wyjąć kartę SD, wciśnij ją lekko — karta wysunie się z gniazda. Może być do tego potrzebne cienkie narzędzie, na przykład płaski śrubokręt lub inna karta SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->