# Sprawdzanie jakości owoców za pomocą urządzenia IoT

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-16.215daf18b00631fb.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Wprowadzenie

W poprzedniej lekcji poznano klasyfikatory obrazów oraz sposób ich trenowania w celu wykrywania dobrych i zepsutych owoców. Aby użyć tego klasyfikatora obrazów w aplikacji IoT, trzeba móc zrobić zdjęcie za pomocą pewnego rodzaju kamery i wysłać je do chmury w celu klasyfikacji.

W tej lekcji poznasz czujniki kamer oraz dowiesz się, jak używać ich z urządzeniem IoT do robienia zdjęć. Nauczysz się także wywoływać klasyfikator obrazów z urządzenia IoT.

W tej lekcji omówimy:

* [Czujniki kamer](#camera-sensors)
* [Robienie zdjęć za pomocą urządzenia IoT](#capture-an-image-using-an-iot-device)
* [Publikowanie klasyfikatora obrazów](#publish-your-image-classifier)
* [Klasyfikowanie obrazów z urządzenia IoT](#classify-images-from-your-iot-device)
* [Ulepszanie modelu](#Improve-the-model)

## Czujniki kamer

Czujniki kamer, jak sama nazwa wskazuje, to kamery, które można podłączyć do urządzenia IoT. Mogą robić zdjęcia lub rejestrować strumieniowe wideo. Niektóre zwracają surowe dane obrazu, inne kompresują je do pliku graficznego, takiego jak JPEG lub PNG. Kamery współpracujące z urządzeniami IoT są zazwyczaj znacznie mniejsze i mają niższą rozdzielczość niż te, do których możesz być przyzwyczajony, ale dostępne są również kamery o wysokiej rozdzielczości, dorównujące najlepszym telefonom. Można dostać wszelkiego rodzaju wymienne obiektywy, zestawy z wieloma kamerami, kamery termowizyjne na podczerwień lub kamery UV.

![Światło ze sceny przechodzi przez obiektyw i jest skupiane na czujniku CMOS](../../../../../translated_images/pl/cmos-sensor.75f9cd74decb1371.webp)

Większość czujników kamer wykorzystuje matryce światłoczułe, w których każdy piksel jest fotodiodą. Obiektyw skupia obraz na matrycy, a tysiące lub miliony fotodiod wykrywają padające na nie światło i zapisują je jako dane pikseli.

> 💁 Obiektywy odwracają obraz, a czujnik kamery obraca go z powrotem we właściwą stronę. Tak samo jest w twoich oczach — to, co widzisz, jest rejestrowane do góry nogami na tylnej części oka, a mózg koryguje obraz.

> 🎓 Matryca światłoczuła jest znana jako czujnik aktywnych pikseli (APS), a najpopularniejszym typem APS jest czujnik półprzewodnikowy z tlenku metalu i komplementarny, czyli CMOS. Być może znasz określenie „czujnik CMOS” używane w odniesieniu do czujników kamer.

Czujniki kamer są czujnikami cyfrowymi i przesyłają dane obrazu w postaci cyfrowej, zwykle przy użyciu biblioteki zapewniającej komunikację. Kamery łączą się za pomocą protokołów takich jak SPI, które umożliwiają przesyłanie dużych ilości danych — obrazy są znacznie większe niż pojedyncze wartości z czujnika, takiego jak czujnik temperatury.

✅ Jakie ograniczenia dotyczą rozmiaru obrazów w urządzeniach IoT? Zastanów się zwłaszcza nad ograniczeniami sprzętu mikrokontrolerów.

## Robienie zdjęć za pomocą urządzenia IoT

Możesz użyć urządzenia IoT, aby zrobić zdjęcie i poddać je klasyfikacji.

### Zadanie — zrób zdjęcie za pomocą urządzenia IoT

Wykonaj odpowiedni przewodnik, aby zrobić zdjęcie za pomocą swojego urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-camera.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-camera.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-camera.md)

## Publikowanie klasyfikatora obrazów

W poprzedniej lekcji wytrenowano klasyfikator obrazów. Zanim będzie można użyć go z urządzenia IoT, trzeba opublikować model.

### Iteracje modelu

Podczas trenowania modelu w poprzedniej lekcji być może zauważysz, że karta **Wydajność** wyświetla iteracje z boku. Po pierwszym wytrenowaniu modelu widoczna była *Iteracja 1* w trakcie trenowania. Po ulepszeniu modelu za pomocą obrazów do przewidywania widoczna była *Iteracja 2* w trakcie trenowania.

Za każdym razem, gdy trenujesz model, powstaje nowa iteracja. Pozwala to śledzić różne wersje modelu wytrenowane na różnych zestawach danych. Po wykonaniu **Szybkiego testu**, dostępna jest lista rozwijana, za pomocą której można wybrać iterację i porównać wyniki dla wielu iteracji.

Gdy uznasz, że iteracja jest odpowiednia, możesz ją opublikować, aby udostępnić ją zewnętrznym aplikacjom. Dzięki temu możesz mieć opublikowaną wersję używaną przez urządzenia, a następnie pracować nad nową wersją w kolejnych iteracjach i opublikować ją, gdy uznasz ją za odpowiednią.

### Zadanie — opublikuj iterację

Iteracje publikuje się w portalu Custom Vision.

1. Otwórz portal Custom Vision pod adresem [CustomVision.ai](https://customvision.ai) i zaloguj się, jeśli nie masz jeszcze otwartej sesji. Następnie otwórz swój `fruit-quality-detector` projekt.

1. Wybierz kartę **Wydajność** z opcji u góry

1. Wybierz najnowszą iterację z listy *Iteracje* z boku

1. Wybierz przycisk **Opublikuj** dla iteracji

    ![Przycisk publikowania](../../../../../translated_images/pl/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. W oknie dialogowym *Publikowanie modelu* ustaw *zasób przewidywania* na `fruit-quality-detector-prediction` zasób utworzony w poprzedniej lekcji. Pozostaw nazwę bez zmian `Iteration2`i wybierz przycisk **Opublikuj** .

1. Po opublikowaniu wybierz przycisk **Adres URL przewidywania** . Zostaną wyświetlone szczegóły interfejsu API przewidywania, które będą potrzebne do wywołania modelu z urządzenia IoT. Dolna sekcja nosi nazwę *Jeśli masz plik obrazu*, — to właśnie te szczegóły są potrzebne. Skopiuj wyświetlony adres URL, który będzie wyglądał mniej więcej tak:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Wartość `<location>` będzie lokalizacją używaną podczas tworzenia zasobu Custom Vision, a wartość `<id>` będzie długim identyfikatorem złożonym z liter i cyfr.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Po opublikowaniu nowa iteracja będzie miała inną nazwę. Jak można zmienić iterację używaną przez urządzenie IoT?

## Klasyfikowanie obrazów z urządzenia IoT

Możesz teraz użyć tych danych połączenia, aby wywołać klasyfikator obrazów z urządzenia IoT.

### Zadanie — klasyfikuj obrazy z urządzenia IoT

Wykonaj odpowiedni przewodnik, aby klasyfikować obrazy za pomocą swojego urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-classify-image.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-classify-image.md)

## Ulepszanie modelu

Może się okazać, że wyniki uzyskane przy użyciu kamery podłączonej do urządzenia IoT nie są zgodne z oczekiwaniami. Przewidywania nie zawsze są tak dokładne jak w przypadku obrazów przesłanych z komputera. Dzieje się tak, ponieważ model wytrenowano na danych innych niż te używane do przewidywania.

Aby uzyskać najlepsze wyniki klasyfikatora obrazów, należy trenować model na obrazach jak najbardziej podobnych do tych używanych do przewidywania. Jeśli na przykład do trenowania użyto zdjęć zrobionych aparatem telefonu, jakość obrazu, ostrość i kolory będą się różnić od tych na zdjęciach z kamery podłączonej do urządzenia IoT.

![Dwa zdjęcia bananów: jedno o niskiej rozdzielczości, słabo oświetlone, z urządzenia IoT, a drugie o wysokiej rozdzielczości i dobrze oświetlone, z telefonu](../../../../../translated_images/pl/banana-picture-compare.174df164dc326a42.webp)

Na powyższym obrazie zdjęcie banana po lewej stronie zrobiono kamerą Raspberry Pi, a po prawej — tego samego banana w tym samym miejscu — iPhone'em. Różnica w jakości jest wyraźna: zdjęcie z iPhone'a jest ostrzejsze, ma jaśniejsze kolory i większy kontrast.

✅ Co jeszcze może spowodować błędne przewidywania na obrazach zrobionych urządzeniem IoT? Zastanów się, w jakim otoczeniu może być używane urządzenie IoT i jakie czynniki mogą wpływać na rejestrowany obraz.

Aby ulepszyć model, możesz wytrenować go ponownie na obrazach zrobionych urządzeniem IoT.

### Zadanie — ulepsz model

1. Sklasyfikuj za pomocą urządzenia IoT wiele obrazów zarówno dojrzałych, jak i niedojrzałych owoców.

1. W portalu Custom Vision ponownie wytrenuj model, używając obrazów z karty *Przewidywania* .

    > ⚠️ W razie potrzeby skorzystaj z [instrukcji ponownego trenowania klasyfikatora z lekcji 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Jeśli obrazy znacznie różnią się od oryginalnych obrazów użytych do trenowania, możesz usunąć wszystkie oryginalne obrazy, zaznaczając je na karcie *Obrazy treningowe* i wybierając przycisk **Usuń** . Aby zaznaczyć obraz, najedź na niego kursorem — pojawi się znacznik wyboru. Kliknij go, aby zaznaczyć lub odznaczyć obraz.

1. Wytrenuj nową iterację modelu i opublikuj ją, wykonując powyższe kroki.

1. Zaktualizuj adres URL punktu końcowego w kodzie i ponownie uruchom aplikację.

1. Powtarzaj te kroki, aż uzyskasz zadowalające wyniki przewidywania.

---

## 🚀 Wyzwanie

Jak rozdzielczość obrazu lub oświetlenie wpływają na przewidywanie?

Spróbuj zmienić rozdzielczość obrazów w kodzie urządzenia i sprawdź, czy wpływa to na ich jakość. Spróbuj także zmienić oświetlenie.

Gdybyś tworzył urządzenie produkcyjne przeznaczone do sprzedaży gospodarstwom rolnym lub fabrykom, jak zadbałbyś o to, by zawsze zapewniało spójne wyniki?

## Quiz po lekcji

[Quiz po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Powtórka i samodzielna nauka

Wytrenowano własny model Custom Vision za pomocą portalu. Wymaga to dostępności obrazów, a w rzeczywistych warunkach możesz nie mieć danych treningowych odpowiadających temu, co rejestruje kamera urządzenia. Możesz obejść ten problem, trenując bezpośrednio z urządzenia za pomocą interfejsu API trenowania, aby wytrenować model na obrazach zrobionych urządzeniem IoT.

* Zapoznaj się z interfejsem API trenowania, korzystając z [przewodnika Szybki start dotyczącego zestawu SDK Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Zadanie

[Reagowanie na wyniki klasyfikacji](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->