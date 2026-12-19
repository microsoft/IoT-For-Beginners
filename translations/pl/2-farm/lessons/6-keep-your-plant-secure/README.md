# Zabezpiecz swoje rośliny

![Przegląd tej lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-10.829c86b80b9403bb.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Wprowadzenie

W kilku ostatnich lekcjach utworzyłeś urządzenie IoT do monitorowania gleby i połączyłeś je z chmurą. A co, jeśli hakerzy działający na zlecenie konkurencyjnego rolnika przejęliby kontrolę nad Twoimi urządzeniami IoT? Co, jeśli wysyłaliby wysokie odczyty wilgotności gleby, przez co Twoje rośliny nigdy nie byłyby podlewane, albo uruchomiliby system nawadniania, aby działał bez przerwy, niszcząc rośliny przez nadmierne podlewanie i kosztując Cię małą fortunę na wodzie?

W tej lekcji dowiesz się, jak zabezpieczać urządzenia IoT. Ponieważ jest to ostatnia lekcja w tym projekcie, nauczysz się również usuwać zasoby w chmurze, ograniczając potencjalne koszty.

W tej lekcji omówimy:

* [Dlaczego trzeba zabezpieczać urządzenia IoT?](#why-do-you-need-to-secure-iot-devices)
* [Kryptografia](#cryptography)
* [Zabezpieczanie urządzeń IoT](#secure-your-iot-devices)
* [Generowanie i używanie certyfikatu X.509](#generate-and-use-an-x.509-certificates)

> 🗑 To ostatnia lekcja w tym projekcie, więc po jej ukończeniu i wykonaniu zadania nie zapomnij usunąć usług w chmurze. Będą Ci potrzebne do wykonania zadania, więc najpierw upewnij się, że je ukończysz.
>
> W razie potrzeby zapoznaj się z [przewodnikiem po usuwaniu zasobów projektu](../../../clean-up.md) , aby dowiedzieć się, jak to zrobić.

## Dlaczego trzeba zabezpieczać urządzenia IoT?

Bezpieczeństwo IoT polega na zapewnieniu, że z usługą IoT w chmurze mogą łączyć się i przesyłać do niej telemetrię tylko oczekiwane urządzenia, a polecenia do urządzeń może wysyłać tylko usługa w chmurze. Dane IoT mogą być również danymi osobowymi, w tym medycznymi lub intymnymi, dlatego bezpieczeństwo należy uwzględnić w całej aplikacji, aby zapobiec wyciekowi tych danych.

Jeśli aplikacja IoT nie jest bezpieczna, wiąże się to z wieloma zagrożeniami:

* Fałszywe urządzenie mogłoby wysyłać nieprawidłowe dane, powodując niewłaściwą reakcję aplikacji. Mogłoby na przykład stale wysyłać wysokie odczyty wilgotności gleby, przez co system nawadniania nigdy by się nie uruchomił, a rośliny obumarłyby z braku wody
* Nieupoważnieni użytkownicy mogliby odczytywać dane z urządzeń IoT, w tym dane osobowe lub krytyczne dla firmy
* Hakerzy mogliby wysyłać polecenia sterujące urządzeniem w sposób, który mógłby uszkodzić urządzenie lub podłączony sprzęt
* Łącząc się z urządzeniem IoT, hakerzy mogą uzyskać dostęp do dodatkowych sieci, a następnie do prywatnych systemów
* Złośliwi użytkownicy mogliby uzyskać dostęp do danych osobowych i wykorzystać je do szantażu

To sytuacje z prawdziwego świata, które zdarzają się cały czas. Kilka przykładów podano we wcześniejszych lekcjach, a oto kolejne:

* W 2018 roku hakerzy wykorzystali otwarty punkt dostępu Wi-Fi w termostacie akwarium, aby uzyskać dostęp do sieci kasyna i wykraść dane. [The Hacker News — kasyno zhakowane za pośrednictwem podłączonego do Internetu termometru w akwarium](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* W 2016 roku botnet Mirai przeprowadził atak typu „odmowa usługi” na Dyn, dostawcę usług internetowych, zakłócając działanie dużej części Internetu. Botnet wykorzystywał złośliwe oprogramowanie do łączenia się z urządzeniami IoT, takimi jak rejestratory DVR i kamery, które używały domyślnych nazw użytkownika i haseł, a następnie przeprowadzał atak. [The Guardian — atak DDoS, który zakłócił działanie Internetu, był największym tego rodzaju w historii, twierdzą eksperci](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Firma Spiral Toys udostępniła publicznie w Internecie bazę danych użytkowników swoich połączonych z siecią zabawek CloudPets. [Troy Hunt — wyciekły dane z połączonych z siecią pluszowych misiów CloudPets, a następnie zażądano okupu, ujawniając wiadomości głosowe dzieci](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava oznaczała biegaczy, których mijałeś, i pokazywała ich trasy, pozwalając obcym skutecznie ustalić, gdzie mieszkasz. [Kim Komndo — aplikacja fitness może zaprowadzić nieznajomego prosto pod Twój dom — zmień to ustawienie](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Poszukaj informacji: znajdź więcej przykładów włamań do IoT i naruszeń bezpieczeństwa danych IoT, szczególnie dotyczących przedmiotów osobistych, takich jak szczoteczki do zębów lub wagi podłączone do Internetu. Zastanów się, jaki wpływ te włamania mogłyby mieć na ofiary lub klientów.

> 💁 Bezpieczeństwo to bardzo obszerny temat, a ta lekcja poruszy tylko niektóre podstawowe kwestie związane z łączeniem urządzenia z chmurą. Nie omówimy innych zagadnień, takich jak monitorowanie zmian danych podczas przesyłania, bezpośrednie włamywanie się do urządzeń czy zmiany konfiguracji urządzeń. Włamania do urządzeń IoT stanowią tak poważne zagrożenie, że opracowano narzędzia takie jak [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) . Narzędzia te przypominają programy antywirusowe i zabezpieczające, które możesz mieć na swoim komputerze, ale są przeznaczone dla małych urządzeń IoT o niskim poborze mocy.

## Kryptografia

Gdy urządzenie łączy się z usługą IoT, używa identyfikatora, aby się przedstawić. Problem polega na tym, że ten identyfikator można sklonować — haker może skonfigurować złośliwe urządzenie, które używa tego samego identyfikatora co prawdziwe urządzenie, ale wysyła fałszywe dane.

![Prawidłowe i złośliwe urządzenia mogą używać tego samego identyfikatora do wysyłania telemetrii](../../../../../translated_images/pl/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Można temu zaradzić, przekształcając wysyłane dane w zaszyfrowany format przy użyciu wartości znanej tylko urządzeniu i chmurze, która służy do ich szyfrowania. Ten proces nazywa się *szyfrowaniem*, , a wartość używana do szyfrowania danych nazywa się *kluczem szyfrującym*.

![Jeśli stosowane jest szyfrowanie, akceptowane będą tylko zaszyfrowane wiadomości, a pozostałe zostaną odrzucone](../../../../../translated_images/pl/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Usługa w chmurze może następnie przekształcić dane z powrotem do czytelnego formatu w procesie zwanym *deszyfrowaniem*, przy użyciu tego samego klucza szyfrującego lub *klucza deszyfrującego*. Jeśli wiadomości nie da się odszyfrować za pomocą klucza, oznacza to, że urządzenie zostało zhakowane, a wiadomość zostaje odrzucona.

Technika szyfrowania i deszyfrowania nazywa się *kryptografią*.

### Wczesna kryptografia

Najwcześniejsze rodzaje kryptografii to szyfry podstawieniowe, które powstały 3500 lat temu. W szyfrach podstawieniowych jedną literę zastępuje się inną. Na przykład [szyfr Cezara](https://wikipedia.org/wiki/Caesar_cipher) polega na przesunięciu alfabetu o określoną liczbę pozycji; tylko nadawca zaszyfrowanej wiadomości i jej zamierzony odbiorca wiedzą, o ile liter należy przesunąć alfabet.

Szyfr [Vigenère’a](https://wikipedia.org/wiki/Vigenère_cipher) rozwijał tę metodę, wykorzystując słowa do szyfrowania tekstu, tak aby każda litera oryginalnego tekstu była przesuwana o inną liczbę pozycji, zamiast zawsze o tę samą.

Kryptografię wykorzystywano w wielu celach, na przykład do ochrony receptury szkliwa garncarskiego w starożytnej Mezopotamii, pisania sekretnych miłosnych liścików w Indiach czy ukrywania starożytnych egipskich zaklęć magicznych.

### Nowoczesna kryptografia

Nowoczesna kryptografia jest znacznie bardziej zaawansowana, przez co trudniej ją złamać niż dawne metody. Wykorzystuje skomplikowaną matematykę do szyfrowania danych i tak wiele możliwych kluczy, że ataki siłowe stają się niewykonalne.

Kryptografię stosuje się na wiele sposobów, aby zapewnić bezpieczną komunikację. Jeśli czytasz tę stronę w serwisie GitHub, być może zauważysz, że adres witryny zaczyna się od *HTTPS*, , co oznacza, że komunikacja między przeglądarką a serwerami internetowymi GitHub jest szyfrowana. Gdyby ktoś mógł odczytać ruch internetowy przepływający między Twoją przeglądarką a GitHubem, nie byłby w stanie odczytać danych, ponieważ są zaszyfrowane. Komputer może nawet szyfrować wszystkie dane na dysku twardym, dzięki czemu osoba, która go ukradnie, nie odczyta żadnych danych bez Twojego hasła.

> 🎓 HTTPS to skrót od HyperText Transfer Protocol **Secure**

Niestety, nie wszystko jest bezpieczne. Niektóre urządzenia nie mają żadnych zabezpieczeń, inne są zabezpieczone łatwymi do złamania kluczami, a czasem wszystkie urządzenia danego typu używają tego samego klucza. Zdarzały się przypadki bardzo osobistych urządzeń IoT, do których łączenia przez Wi-Fi lub Bluetooth używano tego samego hasła. Jeśli możesz połączyć się ze swoim urządzeniem, możesz też połączyć się z urządzeniem innej osoby. Po połączeniu można uzyskać dostęp do prywatnych danych lub przejąć kontrolę nad jej urządzeniem.

> 💁 Mimo złożoności nowoczesnej kryptografii i twierdzeń, że złamanie szyfrowania może zająć miliardy lat, rozwój komputerów kwantowych stworzył możliwość złamania wszystkich znanych metod szyfrowania w bardzo krótkim czasie!

### Klucze symetryczne i asymetryczne

Szyfrowanie występuje w dwóch rodzajach — symetrycznym i asymetrycznym.

**Symetryczne** szyfrowanie wykorzystuje ten sam klucz do szyfrowania i odszyfrowywania danych. Zarówno nadawca, jak i odbiorca muszą znać ten sam klucz. Jest to najmniej bezpieczny rodzaj szyfrowania, ponieważ klucz trzeba jakoś udostępnić. Zanim nadawca wyśle odbiorcy zaszyfrowaną wiadomość, może najpierw musieć przesłać mu klucz.

![Szyfrowanie kluczem symetrycznym wykorzystuje ten sam klucz do szyfrowania i odszyfrowywania wiadomości](../../../../../translated_images/pl/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Jeśli klucz zostanie przechwycony podczas przesyłania albo haker włamie się do nadawcy lub odbiorcy i znajdzie klucz, szyfrowanie można złamać.

![Szyfrowanie kluczem symetrycznym jest bezpieczne tylko wtedy, gdy haker nie zdobędzie klucza — w przeciwnym razie może przechwycić i odszyfrować wiadomość](../../../../../translated_images/pl/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymetryczne** szyfrowanie wykorzystuje dwa klucze — klucz szyfrujący i klucz deszyfrujący, nazywane odpowiednio kluczem publicznym i/prywatnym. Klucz publiczny służy do szyfrowania wiadomości, ale nie można go użyć do jej odszyfrowania; klucz prywatny służy do odszyfrowywania wiadomości, ale nie można go użyć do jej zaszyfrowania.

![Szyfrowanie asymetryczne wykorzystuje różne klucze do szyfrowania i odszyfrowywania. Klucz szyfrujący jest wysyłany do nadawców wiadomości, aby mogli zaszyfrować wiadomość przed wysłaniem jej do odbiorcy, który posiada klucze](../../../../../translated_images/pl/send-message-asymmetric.7abe327c62615b8c.webp)

Odbiorca udostępnia swój klucz publiczny, a nadawca używa go do zaszyfrowania wiadomości. Po jej wysłaniu odbiorca odszyfrowuje ją za pomocą swojego klucza prywatnego. Szyfrowanie asymetryczne jest bezpieczniejsze, ponieważ klucz prywatny pozostaje tajny i nie jest udostępniany. Klucz publiczny może być powszechnie dostępny, ponieważ służy wyłącznie do szyfrowania wiadomości.

Szyfrowanie symetryczne jest szybsze niż asymetryczne, a asymetryczne jest bezpieczniejsze. Niektóre systemy łączą oba rodzaje — używają szyfrowania asymetrycznego do zaszyfrowania i udostępnienia klucza symetrycznego, a następnie klucza symetrycznego do szyfrowania wszystkich danych. Dzięki temu bezpieczniej można udostępnić klucz symetryczny nadawcy i odbiorcy, a szyfrowanie i odszyfrowywanie danych przebiega szybciej.

## Zabezpieczanie urządzeń IoT

Urządzenia IoT można zabezpieczać za pomocą szyfrowania symetrycznego lub asymetrycznego. Szyfrowanie symetryczne jest prostsze, ale mniej bezpieczne.

### Klucze symetryczne

Podczas konfigurowania urządzenia IoT do współpracy z usługą IoT Hub użyto parametrów połączenia. Przykładowe parametry połączenia:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Te parametry połączenia składają się z trzech części oddzielonych średnikami, z których każda zawiera klucz i wartość:

| Klucz | Wartość | Opis |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | Adres URL usługi IoT Hub |
| DeviceId | `soil-moisture-sensor` | Unikatowy identyfikator urządzenia |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Klucz symetryczny znany urządzeniu i usłudze IoT Hub |

Ostatnia część tych parametrów połączenia, czyli `SharedAccessKey`, to klucz symetryczny znany zarówno urządzeniu, jak i usłudze IoT Hub. Klucz ten nigdy nie jest wysyłany z urządzenia do chmury ani z chmury do urządzenia. Zamiast tego służy do szyfrowania wysyłanych lub odbieranych danych.

✅ Przeprowadź eksperyment. Jak myślisz, co się stanie, jeśli zmienisz `SharedAccessKey` część parametrów połączenia podczas łączenia urządzenia IoT? Sprawdź to.

Gdy urządzenie po raz pierwszy próbuje się połączyć, wysyła sygnaturę dostępu współdzielonego (SAS) — token zawierający adres URL usługi IoT Hub, znacznik czasu wygaśnięcia sygnatury dostępu (zwykle 1 dzień od bieżącej chwili)oraz sygnaturę. Sygnatura ta zawiera adres URL i czas wygaśnięcia zaszyfrowane za pomocą klucza dostępu współdzielonego z parametrów połączenia.

Usługa IoT Hub odszyfrowuje tę sygnaturę za pomocą klucza dostępu współdzielonego i zezwala urządzeniu na połączenie, jeśli odszyfrowana wartość odpowiada adresowi URL i czasowi wygaśnięcia. Weryfikuje również, czy bieżący czas nie przekroczył terminu wygaśnięcia, aby zapobiec przechwyceniu tokenu SAS prawdziwego urządzenia przez złośliwe urządzenie i wykorzystaniu go.

To elegancki sposób na sprawdzenie, czy nadawca jest właściwym urządzeniem. Wysyłając znane dane zarówno w postaci odszyfrowanej, jak i zaszyfrowanej, serwer może zweryfikować urządzenie, sprawdzając, czy wynik odszyfrowania zaszyfrowanych danych jest zgodny z przesłaną wersją odszyfrowaną. Jeśli są zgodne, oznacza to, że nadawca i odbiorca mają ten sam symetryczny klucz szyfrujący.

> 💁 Ze względu na czas wygaśnięcia urządzenie IoT musi znać dokładny czas, zwykle odczytywany z serwera [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Jeśli czas jest nieprawidłowy, połączenie się nie powiedzie.

Po nawiązaniu połączenia wszystkie dane wysyłane z urządzenia do usługi IoT Hub lub z usługi IoT Hub do urządzenia będą szyfrowane za pomocą klucza dostępu współdzielonego.

✅ Jak myślisz, co się stanie, jeśli wiele urządzeń będzie używać tych samych parametrów połączenia?

> 💁 Przechowywanie tego klucza w kodzie jest niebezpieczną praktyką. Jeśli haker uzyska dostęp do kodu źródłowego, może zdobyć klucz. Utrudnia to również publikowanie kodu, ponieważ dla każdego urządzenia trzeba byłoby ponownie skompilować go z aktualizowanym kluczem. Lepiej wczytywać ten klucz z modułu bezpieczeństwa sprzętowego — układu w urządzeniu IoT, który przechowuje zaszyfrowane wartości możliwe do odczytania przez kod.
>
> Podczas nauki IoT często łatwiej jest umieścić klucz w kodzie, tak jak w jednej z wcześniejszych lekcji, ale trzeba dopilnować, aby nie został on dodany do publicznego repozytorium kodu źródłowego.

Urządzenia mają 2 klucze i 2 odpowiadające im parametry połączenia. Dzięki temu można rotować klucze — czyli przełączyć się z jednego klucza na drugi, jeśli pierwszy zostanie przejęty, a następnie wygenerować pierwszy klucz ponownie.

### Certyfikaty X.509

Korzystając z szyfrowania asymetrycznego z użyciem klucza publicznego/i prywatnego, musisz udostępnić swój klucz publiczny każdemu, kto chce wysłać ci dane. Problem polega na tym, jak odbiorca twojego klucza może mieć pewność, że to rzeczywiście twój klucz publiczny, a nie klucz kogoś, kto podszywa się pod ciebie? Zamiast udostępniać klucz, możesz umieścić swój klucz publiczny w certyfikacie zweryfikowanym przez zaufaną stronę trzecią. Taki certyfikat nazywa się certyfikatem X.509.

Certyfikaty X.509 to dokumenty cyfrowe zawierające klucz publiczny z pary kluczy/publicznego i prywatnego. Zazwyczaj są wydawane przez jedną z kilku zaufanych organizacji nazywanych [urzędami certyfikacji](https://wikipedia.org/wiki/Certificate_authority) (UC), a następnie podpisywane cyfrowo przez urząd certyfikacji, aby potwierdzić, że klucz jest prawidłowy i pochodzi od ciebie. Ufasz certyfikatowi i temu, że klucz publiczny należy do osoby lub podmiotu wskazanego w certyfikacie, ponieważ ufasz urzędowi certyfikacji — podobnie jak ufasz paszportowi lub prawu jazdy, bo ufasz krajowi, który je wydał. Certyfikaty są płatne, dlatego do celów testowych możesz też utworzyć certyfikat samodzielnie i podpisać go własnym podpisem.

> 💁 Nigdy nie używaj certyfikatu z podpisem własnym w wersji produkcyjnej.

Certyfikaty zawierają różne pola, między innymi informacje o tym, od kogo pochodzi klucz publiczny, dane urzędu certyfikacji, który wydał certyfikat, okres jego ważności oraz sam klucz publiczny. Przed użyciem certyfikatu dobrą praktyką jest sprawdzenie, czy został podpisany przez pierwotny urząd certyfikacji.

✅ Pełną listę pól w certyfikacie znajdziesz w samouczku [Microsoft Understanding X.509 Public Key Certificates](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

W przypadku korzystania z certyfikatów X.509 zarówno nadawca, jak i odbiorca mają własne klucze publiczne i prywatne, a także certyfikaty X.509 zawierające klucz publiczny. Wymieniają się certyfikatami X.509, używając kluczy publicznych drugiej strony do szyfrowania wysyłanych danych oraz własnego klucza prywatnego do odszyfrowywania otrzymanych danych.

![Zamiast udostępniać klucz publiczny, możesz udostępnić certyfikat. Użytkownik certyfikatu może sprawdzić, czy pochodzi on od ciebie, kontaktując się z urzędem certyfikacji, który go podpisał.](../../../../../translated_images/pl/send-message-certificate.9cc576ac1e46b76e.webp)

Jedną z największych zalet certyfikatów X.509 jest możliwość udostępniania ich między urządzeniami. Możesz utworzyć jeden certyfikat, przekazać go do IoT Hub i używać go na wszystkich swoich urządzeniach. Każde urządzenie musi wtedy znać tylko klucz prywatny, aby odszyfrować wiadomości otrzymane z IoT Hub.

Certyfikat używany przez urządzenie do szyfrowania wiadomości wysyłanych do IoT Hub został opublikowany przez Microsoft. Jest to ten sam certyfikat, z którego korzysta wiele usług Azure, i czasami jest on wbudowany w zestawy SDK

> 💁 Pamiętaj, że klucz publiczny jest właśnie tym — publiczny. Klucz publiczny platformy Azure służy wyłącznie do szyfrowania danych wysyłanych do Azure, a nie do ich odszyfrowywania, dlatego można go udostępniać wszędzie, również w kodzie źródłowym. Możesz go na przykład znaleźć w [kodzie źródłowym Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Z certyfikatami X.509 wiąże się wiele specjalistycznych terminów. Definicje niektórych z nich znajdziesz w [przystępnym przewodniku po terminologii certyfikatów X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generowanie i używanie certyfikatu X.509

Aby wygenerować certyfikat X.509:

1. Utwórz klucz publiczny/i prywatny. Jednym z najczęściej używanych algorytmów do generowania pary kluczy/publicznego i prywatnego jest [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Prześlij klucz publiczny wraz z powiązanymi danymi do podpisania przez urząd certyfikacji albo podpisz go samodzielnie

Azure CLI zawiera polecenia umożliwiające utworzenie nowej tożsamości urządzenia w IoT Hub oraz automatyczne wygenerowanie klucza publicznego/i prywatnego, a także utworzenie certyfikatu z podpisem własnym.

> 💁 Jeśli chcesz poznać szczegółowe instrukcje zamiast korzystać z Azure CLI, znajdziesz je w samouczku [Using OpenSSL to create self-signed certificates w dokumentacji Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Zadanie — utwórz tożsamość urządzenia przy użyciu certyfikatu X.509

1. Uruchom następujące polecenie, aby zarejestrować nową tożsamość urządzenia i automatycznie wygenerować klucze oraz certyfikaty:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Zadanie — użyj certyfikatu X.509 w kodzie urządzenia

Wykonaj odpowiedni przewodnik, aby połączyć urządzenie IoT z chmurą przy użyciu certyfikatu X.509:

* [Arduino — Wio Terminal](wio-terminal-x509.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-x509.md)

---

## 🚀 Wyzwanie

Usługi Azure, takie jak grupy zasobów i IoT Hub, można tworzyć, zarządzać nimi i usuwać je na różne sposoby. Jednym z nich jest [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) — internetowy interfejs z graficznym interfejsem użytkownika, który umożliwia zarządzanie usługami Azure.

Przejdź do [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) i zapoznaj się z portalem. Spróbuj utworzyć w nim IoT Hub, a następnie go usunąć.

**Wskazówka** — podczas tworzenia usług w portalu nie musisz wcześniej tworzyć grupy zasobów; możesz ją utworzyć w trakcie tworzenia usługi. Po zakończeniu pamiętaj, aby ją usunąć!

Wiele dokumentacji, samouczków i przewodników dotyczących Azure Portal znajdziesz w [dokumentacji Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz po lekcji

[Quiz po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Powtórka i samodzielna nauka

* Przeczytaj o historii kryptografii na stronie [History of cryptography w Wikipedii](https://wikipedia.org/wiki/History_of_cryptography).
* Przeczytaj o certyfikatach X.509 na stronie [X.509 w Wikipedii](https://wikipedia.org/wiki/X.509).

## Zadanie

[Zbuduj nowe urządzenie IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->