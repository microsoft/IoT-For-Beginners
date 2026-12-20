# Automatyczne podlewanie roślin

![Schematyczny przegląd tej lekcji](../../../../../translated_images/pl/lesson-7.30b5f577d3cb8e03.webp)

> Schemat autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

Ta lekcja została poprowadzona w ramach serii [IoT dla początkujących: Projekt 2 — cyfrowe rolnictwo](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) zorganizowanej przez [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatyczne podlewanie roślin z wykorzystaniem IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Wprowadzenie

Na poprzedniej lekcji dowiedziałeś się, jak monitorować wilgotność gleby. Na tej lekcji dowiesz się, jak zbudować podstawowe elementy automatycznego systemu podlewania, który reaguje na wilgotność gleby. Dowiesz się również o opóźnieniach — o tym, że czujniki mogą potrzebować czasu, aby zareagować na zmiany, a elementy wykonawcze mogą potrzebować czasu, aby zmienić właściwości mierzone przez czujniki.

Na tej lekcji omówimy:

* [Sterowanie urządzeniami dużej mocy za pomocą urządzenia IoT małej mocy](#control-high-power-devices-from-a-low-power-iot-device)
* [Sterowanie przekaźnikiem](#control-a-relay)
* [Sterowanie rośliną za pomocą MQTT](#control-a-relay)
* [Opóźnienia czujników i elementów wykonawczych](#sensor-and-actuator-timing)
* [Dodawanie opóźnień do serwera sterującego rośliną](#add-timing-to-your-plant-control-server)

## Sterowanie urządzeniami dużej mocy za pomocą urządzenia IoT małej mocy

Urządzenia IoT działają przy niskim napięciu. Wystarcza ono do obsługi czujników i elementów wykonawczych o małej mocy, takich jak diody LED, ale jest zbyt niskie, by sterować większym sprzętem, na przykład pompą wodną używaną do nawadniania. Nawet niewielkie pompy, których można używać do roślin doniczkowych, pobierają zbyt duży prąd dla zestawu deweloperskiego IoT i mogłyby go przepalić.

> 🎓 Prąd, mierzony w amperach (A), to ilość energii elektrycznej przepływającej przez obwód. Napięcie zapewnia siłę napędową, a prąd określa, jak dużo energii jest przepychane. Więcej o prądzie przeczytasz na stronie Wikipedii poświęconej [prądowi elektrycznemu](https://wikipedia.org/wiki/Electric_current).

Rozwiązaniem jest podłączenie pompy do zewnętrznego źródła zasilania i użycie elementu wykonawczego do włączania pompy, podobnie jak w przypadku włączania światła. Przełączenie przełącznika wymaga niewielkiej ilości energii (pochodzącej z energii twojego ciała) , a w ten sposób światło zostaje podłączone do sieci elektrycznej o napięciu 110 V/240 V.

![Przełącznik włącza zasilanie światła](../../../../../translated_images/pl/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Prąd z sieci](https://wikipedia.org/wiki/Mains_electricity) to energia elektryczna dostarczana do domów i firm przez krajową infrastrukturę w wielu częściach świata.

✅ Urządzenia IoT zazwyczaj mogą dostarczać napięcie 3,3 V lub 5 V przy natężeniu poniżej 1 ampera (1 A) prądu. Dla porównania, napięcie sieciowe wynosi najczęściej 230 V (120 V w Ameryce Północnej i 100 V w Japonii), a sieć może zasilać urządzenia pobierające 30 A.

Można do tego użyć wielu różnych elementów wykonawczych, w tym urządzeń mechanicznych, które można przymocować do istniejących przełączników i które naśladują włączanie ich palcem. Najpopularniejszym rozwiązaniem jest przekaźnik.

### Przekaźniki

Przekaźnik to przełącznik elektromechaniczny, który przekształca sygnał elektryczny w ruch mechaniczny przełączający obwód. Podstawowym elementem przekaźnika jest elektromagnes.

> 🎓 [Elektromagnesy](https://wikipedia.org/wiki/Electromagnet) to magnesy powstające w wyniku przepływu prądu przez cewkę z drutu. Po włączeniu prądu cewka staje się namagnesowana. Po wyłączeniu prądu cewka traci swoje właściwości magnetyczne.

![Po włączeniu elektromagnes wytwarza pole magnetyczne, które zamyka przełącznik obwodu wyjściowego](../../../../../translated_images/pl/relay-on.4db16a0fd6b66926.webp)

W przekaźniku obwód sterujący zasila elektromagnes. Gdy elektromagnes jest włączony, przyciąga dźwignię, która porusza przełącznikiem, zamyka parę styków i zamyka obwód wyjściowy.

![Po wyłączeniu elektromagnes nie wytwarza pola magnetycznego, co otwiera przełącznik obwodu wyjściowego](../../../../../translated_images/pl/relay-off.c34a178a2960fecd.webp)

Gdy obwód sterujący jest wyłączony, elektromagnes przestaje działać, zwalniając dźwignię i otwierając styki, co wyłącza obwód wyjściowy. Przekaźniki to cyfrowe elementy wykonawcze — wysoki sygnał włącza przekaźnik, a niski go wyłącza.

Obwód wyjściowy może służyć do zasilania dodatkowego sprzętu, na przykład systemu nawadniania. Urządzenie IoT może włączyć przekaźnik, zamykając obwód wyjściowy zasilający system nawadniania, dzięki czemu rośliny zostaną podlane. Następnie urządzenie IoT może wyłączyć przekaźnik, odcinając zasilanie systemu nawadniania i zatrzymując przepływ wody.

![Przekaźnik włącza się, uruchamiając pompę, która dostarcza wodę do rośliny](../../../../../images/strawberry-pump.gif)

Na powyższym filmie włącza się przekaźnik. Dioda LED na przekaźniku świeci, sygnalizując, że jest on włączony (niektóre płytki z przekaźnikami mają diody LED sygnalizujące, czy przekaźnik jest włączony, czy wyłączony), a do pompy doprowadzane jest zasilanie, które ją uruchamia i pompuje wodę do rośliny.

> 💁 Przekaźniki mogą też służyć do przełączania między dwoma obwodami wyjściowymi, zamiast włączania i wyłączania jednego obwodu. Gdy dźwignia się porusza, przełącza obwód z jednego wyjścia na drugie; obwody te zwykle współdzielą wspólne zasilanie lub wspólne połączenie z masą.

✅ Zbierz informacje: Istnieje wiele typów przekaźników, które różnią się między innymi tym, czy obwód sterujący włącza, czy wyłącza przekaźnik po podaniu zasilania, oraz liczbą obwodów wyjściowych. Dowiedz się więcej o tych typach.

Gdy dźwignia się porusza, zwykle słychać wyraźne kliknięcie, gdy styka się z elektromagnesem.

> 💁 Przekaźnik można podłączyć tak, by zamknięcie połączenia odcinało zasilanie przekaźnika i go wyłączało, co z kolei przywraca zasilanie i ponownie go włącza, i tak dalej. Oznacza to, że przekaźnik będzie klikać niezwykle szybko, wydając brzęczący dźwięk. Tak działały niektóre z pierwszych brzęczyków stosowanych w elektrycznych dzwonkach do drzwi.

### Zasilanie przekaźnika

Elektromagnes nie potrzebuje dużo energii, aby się aktywować i przyciągnąć dźwignię — można nim sterować za pomocą wyjścia 3,3 V lub 5 V zestawu deweloperskiego IoT. Obwód wyjściowy może obsługiwać znacznie większą moc, zależnie od przekaźnika, w tym napięcie sieciowe, a nawet wyższe poziomy mocy stosowane w przemyśle. Dzięki temu zestaw deweloperski IoT może sterować systemem nawadniania — od małej pompy dla pojedynczej rośliny po ogromny system przemysłowy obsługujący całe gospodarstwo rolne.

![Przekaźnik Grove z oznaczonym obwodem sterującym, obwodem wyjściowym i przekaźnikiem](../../../../../translated_images/pl/grove-relay-labelled.293e068f5c3c2a19.webp)

Powyższy obraz przedstawia przekaźnik Grove. Obwód sterujący łączy się z urządzeniem IoT i włącza lub wyłącza przekaźnik za pomocą napięcia 3,3 V lub 5 V. Obwód wyjściowy ma dwa zaciski — każdy z nich może służyć jako zasilanie lub masa. Obwód wyjściowy może obsłużyć napięcie do 250 V przy natężeniu 10 A, co wystarcza do zasilania różnych urządzeń sieciowych. Dostępne są przekaźniki obsługujące jeszcze większą moc.

![Pompa podłączona przez przekaźnik](../../../../../translated_images/pl/pump-wired-to-relay.66c5cfc0d8918990.webp)

Na powyższym obrazie zasilanie jest doprowadzane do pompy przez przekaźnik. Czerwony przewód łączy zacisk +5 V zasilacza USB z jednym zaciskiem obwodu wyjściowego przekaźnika, a drugi czerwony przewód łączy drugi zacisk obwodu wyjściowego z pompą. Czarny przewód łączy pompę z masą zasilacza USB. Gdy przekaźnik się włącza, zamyka obwód, doprowadzając do pompy napięcie 5 V, co ją uruchamia.

## Sterowanie przekaźnikiem

Możesz sterować przekaźnikiem za pomocą zestawu deweloperskiego IoT.

### Zadanie — sterowanie przekaźnikiem

Skorzystaj z odpowiedniego przewodnika, aby sterować przekaźnikiem za pomocą urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-relay.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-relay.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-relay.md)

## Sterowanie rośliną za pomocą MQTT

Dotychczas przekaźnikiem sterowało bezpośrednio urządzenie IoT, na podstawie pojedynczego odczytu wilgotności gleby. W komercyjnym systemie nawadniania logika sterowania jest scentralizowana, co umożliwia podejmowanie decyzji o podlewaniu na podstawie danych z wielu czujników oraz zmianę wszystkich ustawień w jednym miejscu. Aby to zasymulować, możesz sterować przekaźnikiem przez MQTT.

### Zadanie — sterowanie przekaźnikiem przez MQTT

1. Dodaj odpowiednie biblioteki MQTT/pakiety pip i kod do swojego `soil-moisture-sensor` projektu, aby połączyć się z MQTT. Ustaw identyfikator klienta na `soilmoisturesensor_client` z przedrostkiem zawierającym Twój identyfikator.

    > ⚠️ W razie potrzeby skorzystaj z [instrukcji nawiązywania połączenia z MQTT z projektu 1, lekcji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Dodaj odpowiedni kod urządzenia, aby wysyłać dane telemetryczne zawierające ustawienia wilgotności gleby. W wiadomości telemetrycznej nazwij właściwość `soil_moisture`.

    > ⚠️ W razie potrzeby skorzystaj z [instrukcji wysyłania danych telemetrycznych do MQTT z projektu 1, lekcji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Utwórz lokalny kod serwera, który będzie subskrybować dane telemetryczne i wysyłać polecenie sterujące przekaźnikiem, w folderze o nazwie `soil-moisture-sensor-server`. Nadaj właściwości w wiadomości polecenia nazwę `relay_on`, a identyfikator klienta ustaw na `soilmoisturesensor_server` z przedrostkiem zawierającym Twój identyfikator. Zachowaj tę samą strukturę co w kodzie serwera napisanym do projektu 1, lekcji 4, ponieważ później na tej lekcji będziesz go rozbudowywać.

    > ⚠️ W razie potrzeby skorzystaj z [instrukcji wysyłania danych telemetrycznych do MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) oraz [wysyłania poleceń przez MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) z projektu 1, lekcji 4.

1. Dodaj odpowiedni kod urządzenia, aby sterować przekaźnikiem na podstawie odebranych poleceń, używając `relay_on` właściwości z wiadomości. Wysyłaj wartość true dla `relay_on` , jeśli `soil_moisture` jest większa niż 450; w przeciwnym razie wysyłaj wartość false — tak samo jak w logice dodanej wcześniej do urządzenia IoT.

    > ⚠️ W razie potrzeby skorzystaj z [instrukcji reagowania na polecenia z MQTT z projektu 1, lekcji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Ten kod znajdziesz w folderze [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Upewnij się, że kod działa na urządzeniu i lokalnym serwerze, a następnie przetestuj go, zmieniając poziom wilgotności gleby — możesz zmienić wartości wysyłane przez czujnik wirtualny albo zmienić wilgotność gleby, dolewając wody lub wyjmując czujnik z gleby.

## Opóźnienia czujników i elementów wykonawczych

Na lekcji 3 zbudowałeś lampkę nocną — diodę LED, która włącza się, gdy tylko czujnik światła wykryje niski poziom oświetlenia. Czujnik światła natychmiast wykrywał zmianę poziomu oświetlenia, a urządzenie mogło szybko zareagować; jedynym ograniczeniem była długość opóźnienia w `loop` funkcji lub `while True:` . Jako programista IoT nie zawsze możesz liczyć na tak szybką pętlę sprzężenia zwrotnego.

### Opóźnienia związane z wilgotnością gleby

Jeśli na poprzedniej lekcji używałeś fizycznego czujnika wilgotności gleby, zapewne zauważyłeś, że po podlaniu rośliny odczyt wilgotności gleby spadał dopiero po kilku sekundach. Nie wynika to z powolnego działania czujnika, lecz z tego, że woda potrzebuje czasu, aby przeniknąć przez glebę.

> 💁 Jeśli podlewałeś roślinę zbyt blisko czujnika, odczyt mógł szybko spaść, a potem ponownie wzrosnąć — dzieje się tak, ponieważ woda znajdująca się w pobliżu czujnika rozprzestrzenia się w pozostałej części gleby, zmniejszając wilgotność gleby przy czujniku.

![Pomiar wilgotności gleby wynoszący 658 nie zmienia się podczas podlewania; spada do 320 dopiero po podlaniu, gdy woda przeniknie przez glebę](../../../../../translated_images/pl/soil-moisture-travel.a0e31af222cf1438.webp)

Na powyższym diagramie odczyt wilgotności gleby wynosi 658. Roślina zostaje podlana, ale odczyt nie zmienia się od razu, ponieważ woda nie dotarła jeszcze do czujnika. Podlewanie może się nawet zakończyć, zanim woda dotrze do czujnika, a wartość spadnie, odzwierciedlając nowy poziom wilgotności.

Jeśli piszesz kod sterujący systemem nawadniania za pomocą przekaźnika na podstawie poziomu wilgotności gleby, musisz uwzględnić to opóźnienie i zaprogramować inteligentniejsze sterowanie czasem w urządzeniu IoT.

✅ Zastanów się przez chwilę, jak można to zrobić.

### Sterowanie z uwzględnieniem opóźnień czujników i elementów wykonawczych

Wyobraź sobie, że masz zbudować system nawadniania dla gospodarstwa rolnego. Ustalono, że optymalny poziom wilgotności gleby dla uprawianych roślin, zależnie od rodzaju gleby, odpowiada analogowemu odczytowi napięcia 400–450.

Możesz zaprogramować urządzenie tak samo jak lampkę nocną — za każdym razem, gdy czujnik odczyta wartość powyżej 450, włącz przekaźnik, aby uruchomić pompę. Problem polega na tym, że woda potrzebuje czasu, aby przepłynąć z pompy przez glebę do czujnika. Czujnik zatrzyma dopływ wody po wykryciu poziomu 450, ale poziom wilgotności będzie nadal spadać, ponieważ doprowadzona woda wciąż będzie wsiąkać w glebę. W rezultacie marnuje się wodę i istnieje ryzyko uszkodzenia korzeni.

✅ Pamiętaj — zbyt duża ilość wody może być dla roślin równie szkodliwa jak jej niedobór, a ponadto marnuje cenne zasoby.

Lepszym rozwiązaniem jest zrozumienie, że między włączeniem siłownika a zmianą właściwości odczytywanej przez czujnik występuje opóźnienie. Oznacza to, że czujnik powinien odczekać chwilę przed ponownym pomiarem, a siłownik powinien być wyłączony przez pewien czas przed wykonaniem kolejnego pomiaru.

Jak długo przekaźnik powinien być za każdym razem włączony? Lepiej zachować ostrożność: włączaj przekaźnik na krótko, a potem poczekaj, aż woda wsiąknie, i ponownie sprawdź poziom wilgotności. W końcu zawsze możesz włączyć go ponownie, aby dodać więcej wody, ale nie możesz usunąć jej z gleby.

> 💁 Ten rodzaj sterowania czasowego jest ściśle związany z budowanym urządzeniem IoT, mierzoną właściwością oraz używanymi czujnikami i siłownikami.

![Roślina truskawki podłączona do źródła wody za pomocą pompy, która jest podłączona do przekaźnika. Zarówno przekaźnik, jak i czujnik wilgotności gleby w doniczce są podłączone do Raspberry Pi](../../../../../translated_images/pl/strawberry-with-pump.b410fc72ac6aabad.webp)

Na przykład mam roślinę truskawki z czujnikiem wilgotności gleby i pompą sterowaną przez przekaźnik. Zauważyłem, że po dodaniu wody odczyt wilgotności gleby stabilizuje się po około 20 sekundach. Oznacza to, że muszę wyłączyć przekaźnik i odczekać 20 sekund przed sprawdzeniem poziomu wilgotności. Wolę dodać za mało wody niż za dużo — pompę zawsze mogę włączyć ponownie, ale nie mogę usunąć wody z rośliny.

![Krok 1: wykonaj pomiar. Krok 2: dodaj wodę. Krok 3: poczekaj, aż woda wsiąknie w glebę. Krok 4: wykonaj ponowny pomiar](../../../../../translated_images/pl/soil-moisture-delay.865f3fae206db01d.webp)

Oznacza to, że najlepszym rozwiązaniem byłby cykl podlewania przebiegający mniej więcej tak:

* Włącz pompę na 5 sekund
* Odczekaj 20 sekund
* Sprawdź wilgotność gleby
* Jeśli poziom nadal przekracza wymaganą wartość, powtórz powyższe kroki

5 sekund może być zbyt długim czasem pracy pompy, zwłaszcza jeśli poziom wilgotności tylko nieznacznie przekracza wymaganą wartość. Najlepiej sprawdzić to w praktyce, a następnie dostosować czas na podstawie danych z czujnika, stale korygując ustawienia. Można nawet zastosować dokładniejsze sterowanie, na przykład włączać pompę na 1 s na każde 100 jednostek powyżej wymaganego poziomu wilgotności gleby, zamiast korzystać ze stałego czasu 5 sekund.

✅ Zrób rozeznanie: Czy należy uwzględnić inne kwestie związane z czasem? Czy roślinę można podlewać zawsze, gdy wilgotność gleby jest zbyt niska, czy też są pory dnia bardziej lub mniej odpowiednie do podlewania roślin?

> 💁 Podczas sterowania automatycznymi systemami nawadniania upraw na zewnątrz można również uwzględnić prognozę pogody. Jeśli spodziewany jest deszcz, podlewanie można wstrzymać do czasu, aż przestanie padać. Wtedy gleba może być już wystarczająco wilgotna i nie będzie wymagała podlewania. Jest to znacznie wydajniejsze niż marnowanie wody przez podlewanie tuż przed deszczem.

## Dodaj sterowanie czasowe do serwera sterującego rośliną

Kod serwera można zmodyfikować, aby sterować czasem cyklu podlewania i odczekiwaniem na zmianę poziomu wilgotności gleby. Logika serwera sterująca czasem pracy przekaźnika wygląda następująco:

1. Odbierz komunikat telemetryczny
1. Sprawdź poziom wilgotności gleby
1. Jeśli jest prawidłowy, nic nie rób. Jeśli odczyt jest zbyt wysoki (czyli wilgotność gleby jest zbyt niska) to:
    1. Wyślij polecenie włączenia przekaźnika
    1. Odczekaj 5 sekund
    1. Wyślij polecenie wyłączenia przekaźnika
    1. Odczekaj 20 sekund, aż poziom wilgotności gleby się ustabilizuje

Cykl podlewania, czyli czas od odebrania komunikatu telemetrycznego do ponownej gotowości do przetwarzania poziomu wilgotności gleby, trwa około 25 sekund. Wysyłamy informacje o poziomie wilgotności gleby co 10 sekund, więc może się zdarzyć, że komunikat zostanie odebrany, gdy serwer czeka na ustabilizowanie się poziomu wilgotności gleby. Może to rozpocząć kolejny cykl podlewania.

Można temu zaradzić na dwa sposoby:

* Zmienić kod urządzenia IoT tak, aby wysyłało dane telemetryczne tylko raz na minutę. Dzięki temu cykl podlewania zakończy się przed wysłaniem kolejnego komunikatu.
* Zrezygnować z subskrypcji danych telemetrycznych na czas cyklu podlewania

Pierwsze rozwiązanie nie zawsze sprawdza się na dużych farmach. Rolnik może chcieć rejestrować poziom wilgotności gleby podczas podlewania, aby później go analizować, na przykład by poznać przepływ wody w różnych częściach farmy i lepiej ukierunkować nawadnianie. Drugie rozwiązanie jest lepsze — kod po prostu ignoruje dane telemetryczne, gdy nie może ich wykorzystać, ale nadal są one dostępne dla innych usług, które mogą je subskrybować.

> 💁 Dane IoT nie są przesyłane tylko z jednego urządzenia do jednej usługi. Wiele urządzeń może wysyłać dane do brokera, a wiele usług może je z niego odbierać. Na przykład jedna usługa może odbierać dane o wilgotności gleby i zapisywać je w bazie danych do późniejszej analizy. Inna usługa może odbierać te same dane telemetryczne, aby sterować systemem nawadniania.

### Zadanie — dodaj sterowanie czasowe do serwera sterującego rośliną

Zaktualizuj kod serwera tak, aby przekaźnik działał przez 5 sekund, a następnie odczekaj 20 sekund.

1. Otwórz folder `soil-moisture-sensor-server` w VS Code, jeśli nie jest już otwarty. Upewnij się, że środowisko wirtualne jest aktywne.

1. Otwórz `app.py` plik

1. Dodaj następujący kod do `app.py` pliku poniżej istniejących instrukcji importu:

    ```python
    import threading
    ```

    Ta instrukcja importuje `threading` z bibliotek Pythona. Moduł threading pozwala Pythonowi wykonywać inny kod podczas oczekiwania.

1. Dodaj następujący kod przed `handle_telemetry` funkcją obsługującą komunikaty telemetryczne odbierane przez kod serwera:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Określa to, jak długo ma działać przekaźnik (`water_time`)oraz jak długo należy potem odczekać przed sprawdzeniem wilgotności gleby (`wait_time`).

1. Poniżej tego kodu dodaj:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Ten kod definiuje funkcję o nazwie `send_relay_command` która wysyła przez MQTT polecenie sterujące przekaźnikiem. Dane telemetryczne są tworzone jako słownik, a następnie konwertowane na ciąg JSON. Wartość przekazana do `state` określa, czy przekaźnik ma być włączony, czy wyłączony.

1. Po funkcji `send_relay_code` dodaj następujący kod:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Ten kod definiuje funkcję sterującą przekaźnikiem zgodnie z wymaganymi ustawieniami czasu. Najpierw rezygnuje z subskrypcji danych telemetrycznych, aby podczas podlewania nie przetwarzać komunikatów o wilgotności gleby. Następnie wysyła polecenie włączenia przekaźnika. Potem czeka `water_time` przed wysłaniem polecenia wyłączenia przekaźnika. Na koniec czeka, aż poziom wilgotności gleby się ustabilizuje, przez `wait_time` sekund. Następnie ponownie subskrybuje dane telemetryczne.

1. Zmień funkcję `handle_telemetry` na następującą:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Ten kod sprawdza poziom wilgotności gleby. Jeśli jest on większy niż 450, gleba wymaga podlewania, więc wywoływana jest funkcja `control_relay` Funkcja ta działa w osobnym wątku, w tle.

1. Upewnij się, że urządzenie IoT działa, a następnie uruchom ten kod. Zmień poziom wilgotności gleby i obserwuj, co dzieje się z przekaźnikiem — powinien włączyć się na 5 sekund, a następnie pozostać wyłączony przez co najmniej 20 sekund. Może włączyć się ponownie tylko wtedy, gdy poziom wilgotności gleby jest niewystarczający.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Dobrym sposobem na przetestowanie tego rozwiązania w symulowanym systemie nawadniania jest użycie suchej gleby, a następnie ręczne dolewanie wody, gdy przekaźnik jest włączony. Przestań dolewać wodę, gdy przekaźnik się wyłączy.

> 💁 Ten kod znajdziesz w folderze [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Jeśli chcesz użyć pompy do zbudowania prawdziwego systemu nawadniania, możesz skorzystać z [pompy wodnej 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) z [zasilaczem USB z zaciskami](https://www.adafruit.com/product/3628). Upewnij się, że zasilanie pompy jest podłączone przez przekaźnik.

---

## 🚀 Wyzwanie

Czy przychodzą Ci do głowy inne urządzenia IoT lub urządzenia elektryczne, w których występuje podobny problem — od chwili zadziałania siłownika do dotarcia skutków jego działania do czujnika upływa trochę czasu? Prawdopodobnie masz kilka takich urządzeń w domu lub szkole.

* Jakie właściwości mierzą?
* Jak długo po użyciu siłownika trwa zmiana mierzonej właściwości?
* Czy to problem, jeśli wartość właściwości przekroczy wymaganą wartość?
* Jak w razie potrzeby można przywrócić wymaganą wartość?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Powtórka i samodzielna nauka

* Przeczytaj więcej o przekaźnikach, w tym o ich historycznym zastosowaniu w centralach telefonicznych, na [stronie Wikipedii o przekaźnikach](https://wikipedia.org/wiki/Relay).

## Zadanie

[Zbuduj wydajniejszy cykl podlewania](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->