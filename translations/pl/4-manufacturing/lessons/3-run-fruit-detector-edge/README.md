# Uruchom wykrywanie owoców na urządzeniu brzegowym

![Przegląd tej lekcji w formie szkicu](../../../../../translated_images/pl/lesson-17.bc333c3c35ba8e42.webp)

> Szkic autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.

Ten film przedstawia omówienie uruchamiania klasyfikatorów obrazów na urządzeniach IoT — temat ten jest poruszany w tej lekcji.

[![Custom Vision AI na platformie Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Test przed lekcją

[Test przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Wprowadzenie

W poprzedniej lekcji użyto klasyfikatora obrazów do klasyfikowania dojrzałych i niedojrzałych owoców. W tym celu obraz zarejestrowany przez kamerę urządzenia IoT był wysyłany przez internet do usługi w chmurze. Takie wywołania zajmują czas, kosztują pieniądze i — w zależności od używanego rodzaju danych obrazu — mogą mieć wpływ na prywatność.

W tej lekcji dowiesz się, jak uruchamiać modele uczenia maszynowego (ML) na urządzeniach brzegowych — urządzeniach IoT działających w Twojej sieci, a nie w chmurze. Poznasz zalety i wady przetwarzania brzegowego w porównaniu z przetwarzaniem w chmurze, dowiesz się, jak wdrożyć model AI na urządzeniu brzegowym oraz jak uzyskać do niego dostęp z urządzenia IoT.

W tej lekcji omówimy:

* [Przetwarzanie brzegowe](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Rejestrowanie urządzenia IoT Edge](#register-an-iot-edge-device)
* [Konfigurowanie urządzenia IoT Edge](#set-up-an-iot-edge-device)
* [Eksportowanie modelu](#export-your-model)
* [Przygotowywanie kontenera do wdrożenia](#prepare-your-container-for-deployment)
* [Wdrażanie kontenera](#deploy-your-container)
* [Korzystanie z urządzenia IoT Edge](#use-your-iot-edge-device)

## Przetwarzanie brzegowe

Przetwarzanie brzegowe polega na przetwarzaniu danych IoT przez komputery znajdujące się jak najbliżej miejsca ich generowania. Zamiast przetwarzać dane w chmurze, przenosi się je na jej brzeg — do sieci wewnętrznej.

![Diagram architektury przedstawiający usługi internetowe w chmurze i urządzenia IoT w sieci lokalnej](../../../../../translated_images/pl/cloud-without-edge.b4da641f6022c95e.webp)

W dotychczasowych lekcjach urządzenia zbierały dane i wysyłały je do chmury w celu analizy, uruchamiania funkcji bezserwerowych lub modeli AI.

![Diagram architektury przedstawiający urządzenia IoT w sieci lokalnej połączone z urządzeniami brzegowymi, które z kolei łączą się z chmurą](../../../../../translated_images/pl/cloud-with-edge.1e26462c62c126fe.webp)

Przetwarzanie brzegowe polega na przeniesieniu niektórych usług chmurowych poza chmurę, na komputery działające w tej samej sieci co urządzenia IoT, i komunikowaniu się z chmurą tylko w razie potrzeby. Można na przykład uruchamiać modele AI na urządzeniach brzegowych, aby analizować dojrzałość owoców, a do chmury wysyłać tylko wyniki analizy, takie jak liczba dojrzałych owoców w porównaniu z niedojrzałymi.

✅ Zastanów się nad aplikacjami IoT, które do tej pory udało Ci się zbudować. Które ich elementy można przenieść na urządzenia brzegowe?

### Zalety

Zalety przetwarzania brzegowego to:

1. **Szybkość** — przetwarzanie brzegowe sprawdza się doskonale w przypadku danych wrażliwych na czas, ponieważ działania są wykonywane w tej samej sieci co urządzenie, zamiast wymagać komunikacji przez internet. Umożliwia to szybsze działanie, ponieważ sieci wewnętrzne mogą być znacznie szybsze od połączeń internetowych, a dane pokonują znacznie krótszą drogę.

    > 💁 Mimo że w połączeniach internetowych wykorzystuje się światłowody, które umożliwiają przesyłanie danych z prędkością światła, dotarcie danych do dostawców usług chmurowych na całym świecie może zająć trochę czasu. Na przykład wysłanie danych z Europy do usług chmurowych w USA wymaga co najmniej 28 ms na pokonanie przez nie Atlantyku w światłowodzie — nie uwzględnia to czasu potrzebnego na dotarcie danych do transatlantyckiego kabla, konwersję sygnału elektrycznego na świetlny i z powrotem po drugiej stronie oceanu, a następnie przesłanie danych ze światłowodu do dostawcy usług chmurowych.

    Przetwarzanie brzegowe wymaga również mniejszego ruchu sieciowego, co ogranicza ryzyko spowolnienia przesyłania danych z powodu przeciążenia ograniczonej przepustowości połączenia internetowego.

1. **Dostępność zdalna** — przetwarzanie brzegowe sprawdza się przy ograniczonym lub braku połączenia, a także wtedy, gdy korzystanie z niego przez cały czas jest zbyt kosztowne. Dotyczy to na przykład pracy na obszarach dotkniętych katastrofami humanitarnymi, gdzie infrastruktura jest ograniczona, lub w krajach rozwijających się.

1. **Niższe koszty** — zbieranie, przechowywanie i analizowanie danych oraz wyzwalanie działań na urządzeniu brzegowym ogranicza korzystanie z usług chmurowych, co może obniżyć całkowity koszt aplikacji IoT. Ostatnio wzrosła liczba urządzeń przeznaczonych do przetwarzania brzegowego, takich jak płytki akceleratorów AI, na przykład [Jetson Nano firmy NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), które mogą uruchamiać obciążenia AI przy użyciu sprzętu opartego na procesorach GPU w urządzeniach kosztujących mniej niż$100.

1. **Prywatność i bezpieczeństwo** — w przypadku przetwarzania brzegowego dane pozostają w Twojej sieci i nie są przesyłane do chmury. Często jest to preferowane w przypadku danych wrażliwych i umożliwiających identyfikację osoby, zwłaszcza że po ich przeanalizowaniu nie trzeba ich przechowywać, co znacznie ogranicza ryzyko wycieku. Przykłady takich danych to dane medyczne i nagrania z kamer monitoringu.

1. **Obsługa niezabezpieczonych urządzeń** — jeśli masz urządzenia z rozpoznanymi lukami w zabezpieczeniach, których nie chcesz podłączać bezpośrednio do swojej sieci ani internetu, możesz połączyć je z oddzielną siecią, do której podłączone jest bramowe urządzenie IoT Edge. To urządzenie brzegowe może być również połączone z szerszą siecią lub internetem i zarządzać przepływem danych w obie strony.

1. **Obsługa niezgodnych urządzeń** — jeśli masz urządzenia, które nie mogą łączyć się z IoT Hub, na przykład urządzenia obsługujące tylko połączenia HTTP lub urządzenia łączące się wyłącznie przez Bluetooth, możesz użyć urządzenia brzegowego IoT jako bramy przekazującej komunikaty do IoT Hub.

✅ Poszukaj informacji: jakie inne zalety może mieć przetwarzanie brzegowe?

### Wady

Przetwarzanie brzegowe ma również wady, przez które chmura może być lepszym rozwiązaniem:

1. **Skalowalność i elastyczność** — przetwarzanie w chmurze może dostosowywać się do bieżących potrzeb sieciowych i ilości danych przez dodawanie lub zmniejszanie liczby serwerów i innych zasobów. Dodanie kolejnych komputerów brzegowych wymaga ręcznego instalowania dodatkowych urządzeń.

1. **Niezawodność i odporność** — przetwarzanie w chmurze zapewnia wiele serwerów, często w różnych lokalizacjach, co umożliwia nadmiarowość i odzyskiwanie po awarii. Zapewnienie takiego samego poziomu nadmiarowości na urządzeniach brzegowych wymaga dużych nakładów i wielu prac konfiguracyjnych.

1. **Konserwacja** — dostawcy usług chmurowych zajmują się konserwacją i aktualizacjami systemu.

✅ Poszukaj informacji: jakie inne wady może mieć przetwarzanie brzegowe?

Wady te są w gruncie rzeczy przeciwieństwem zalet korzystania z chmury — trzeba samodzielnie budować urządzenia i zarządzać nimi, zamiast korzystać z wiedzy i możliwości dostawców usług chmurowych.

Niektóre zagrożenia łagodzi sama specyfika przetwarzania brzegowego. Jeśli na przykład urządzenie brzegowe w fabryce zbiera dane z maszyn, nie trzeba uwzględniać niektórych scenariuszy odzyskiwania po awarii. W razie awarii zasilania w fabryce nie jest potrzebne zapasowe urządzenie brzegowe, ponieważ maszyny generujące przetwarzane przez nie dane również nie będą zasilane.

W systemach IoT często warto łączyć przetwarzanie w chmurze i na urządzeniach brzegowych, korzystając z poszczególnych rozwiązań w zależności od potrzeb systemu, jego klientów i osób nim zarządzających.

## Azure IoT Edge

![Logo Azure IoT Edge](../../../../../translated_images/pl/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge to usługa, która pomaga przenosić obciążenia z chmury na urządzenia brzegowe. Konfigurujesz urządzenie jako urządzenie brzegowe, a następnie wdrażasz na nim kod z chmury. Pozwala to łączyć możliwości chmury i urządzeń brzegowych.

> 🎓 *Obciążenia* to termin określający każdą usługę wykonującą jakąś pracę, na przykład modele AI, aplikacje lub funkcje bezserwerowe.

Możesz na przykład wytrenować klasyfikator obrazów w chmurze, a następnie wdrożyć go z chmury na urządzeniu brzegowym. Urządzenie IoT będzie wtedy wysyłać obrazy do urządzenia brzegowego w celu ich klasyfikacji, zamiast przesyłać je przez internet. Jeśli trzeba wdrożyć nową wersję modelu, można wytrenować ją w chmurze, a następnie użyć IoT Edge, aby zaktualizować model na urządzeniu brzegowym.

> 🎓 Oprogramowanie wdrażane w IoT Edge jest nazywane *modułami*. Domyślnie IoT Edge uruchamia moduły komunikujące się z IoT Hub, takie jak moduł `edgeAgent` oraz `edgeHub` moduły. Po wdrożeniu klasyfikator obrazów jest wdrażany jako dodatkowy moduł.

IoT Edge jest wbudowane w IoT Hub, więc urządzeniami brzegowymi można zarządzać za pomocą tej samej usługi, której używa się do zarządzania urządzeniami IoT, z takim samym poziomem bezpieczeństwa.

IoT Edge uruchamia kod z *kontenerów* — samodzielnych aplikacji uruchamianych w izolacji od pozostałych aplikacji na komputerze. Uruchomiony kontener działa jak oddzielny komputer wewnątrz Twojego komputera, z własnym oprogramowaniem, usługami i aplikacjami. Zazwyczaj kontenery nie mają dostępu do niczego na komputerze, chyba że zdecydujesz się udostępnić im na przykład folder. Kontener udostępnia następnie usługi przez otwarty port, z którym można się połączyć lub udostępnić go w sieci.

![Żądanie internetowe przekierowane do kontenera](../../../../../translated_images/pl/container-web-browser.4ee81dd4f0d8838c.webp)

Możesz na przykład uruchomić witrynę internetową w kontenerze na porcie 80, domyślnym porcie HTTP, a następnie udostępnić ją z komputera również na porcie 80.

✅ Poszukaj informacji: dowiedz się więcej o kontenerach i usługach takich jak Docker lub Moby.

Za pomocą Custom Vision można pobierać klasyfikatory obrazów i wdrażać je jako kontenery — uruchamiane bezpośrednio na urządzeniu lub wdrażane za pośrednictwem IoT Edge. Po uruchomieniu w kontenerze można uzyskiwać do nich dostęp za pomocą tego samego interfejsu API REST co w przypadku wersji chmurowej, ale z punktem końcowym wskazującym urządzenie brzegowe, na którym działa kontener.

## Rejestrowanie urządzenia IoT Edge

Aby używać urządzenia IoT Edge, należy je zarejestrować w IoT Hub.

### Zadanie — rejestrowanie urządzenia IoT Edge

1. Utwórz usługę IoT Hub w `fruit-quality-detector` grupie zasobów. Nadaj jej unikatową nazwę opartą na `fruit-quality-detector`.

1. Zarejestruj w IoT Hub urządzenie IoT Edge o nazwie `fruit-quality-detector-edge` Polecenie, które to umożliwia, jest podobne do polecenia używanego do rejestrowania urządzenia innego niż brzegowe, z tą różnicą, że należy przekazać flagę `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą swojej usługi IoT Hub.

1. Pobierz parametry połączenia urządzenia za pomocą następującego polecenia:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą swojej usługi IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Konfigurowanie urządzenia IoT Edge

Po utworzeniu rejestracji urządzenia brzegowego w IoT Hub można skonfigurować to urządzenie.

### Zadanie — instalowanie i uruchamianie środowiska uruchomieniowego IoT Edge

**Środowisko uruchomieniowe IoT Edge obsługuje wyłącznie kontenery systemu Linux.** Można je uruchamiać w systemie Linux lub w systemie Windows za pomocą maszyn wirtualnych z systemem Linux.

* Jeśli używasz Raspberry Pi jako urządzenia IoT, działa ono na obsługiwanej wersji systemu Linux i może hostować środowisko uruchomieniowe IoT Edge. Postępuj zgodnie z instrukcjami [instalowania Azure IoT Edge dla systemu Linux w dokumentacji Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) aby zainstalować IoT Edge i ustawić parametry połączenia.

    > 💁 Pamiętaj, że Raspberry Pi OS jest odmianą systemu Debian Linux.

* Jeśli nie używasz Raspberry Pi, ale masz komputer z systemem Linux, możesz uruchomić środowisko IoT Edge. Postępuj zgodnie z instrukcjami [instalowania Azure IoT Edge dla systemu Linux w dokumentacji Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) aby zainstalować IoT Edge i ustawić parametry połączenia.

* Jeśli używasz systemu Windows, możesz zainstalować środowisko uruchomieniowe IoT Edge na maszynie wirtualnej z systemem Linux, postępując zgodnie z sekcją [instalowanie i uruchamianie środowiska uruchomieniowego IoT Edge w przewodniku Szybki start dotyczącym wdrażania pierwszego modułu IoT Edge na urządzeniu z systemem Windows w dokumentacji Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Możesz zakończyć, gdy dojdziesz do sekcji *Wdrażanie modułu* .

* Jeśli używasz systemu macOS, możesz utworzyć maszynę wirtualną (VM) w chmurze i użyć jej jako urządzenia IoT Edge. Są to komputery, które można utworzyć w chmurze i uzyskiwać do nich dostęp przez internet. Możesz utworzyć maszynę wirtualną z systemem Linux i zainstalowanym IoT Edge. Postępuj zgodnie z instrukcjami [tworzenia maszyny wirtualnej z uruchomionym IoT Edge](vm-iotedge.md) , aby dowiedzieć się, jak to zrobić.

## Eksportowanie modelu

Aby uruchomić klasyfikator na urządzeniu brzegowym, trzeba go wyeksportować z Custom Vision. Custom Vision może wygenerować dwa rodzaje modeli — standardowe i kompaktowe. Modele kompaktowe korzystają z różnych technik zmniejszania rozmiaru, dzięki czemu można je pobrać i wdrożyć na urządzeniach IoT.

Podczas tworzenia klasyfikatora obrazów użyto domeny *Food* , czyli wersji modelu zoptymalizowanej pod kątem trenowania na obrazach żywności. W Custom Vision można zmienić domenę projektu, a następnie użyć danych treningowych do wytrenowania nowego modelu w nowej domenie. Wszystkie domeny obsługiwane przez Custom Vision są dostępne w wersji standardowej i kompaktowej.

### Zadanie — wytrenuj model w domenie Food (compact) (kompaktowej)

1. Otwórz portal Custom Vision pod adresem [CustomVision.ai](https://customvision.ai) i zaloguj się, jeśli nie masz go już otwartego. Następnie otwórz swój `fruit-quality-detector` projekt.

1. Wybierz przycisk **Ustawienia** — (ikonę ⚙)

1. Na liście *Domeny* wybierz *Food (compact)*

1. W sekcji *Eksportuj możliwości*, upewnij się, że *Podstawowe platformy (Tensorflow, CoreML, ONNX, ...)* jest zaznaczona.

1. U dołu strony Ustawienia wybierz **Zapisz zmiany**.

1. Ponownie wytrenuj model za pomocą przycisku **Trenuj** wybierając opcję *Szybkie trenowanie*.

### Zadanie — eksportowanie modelu

Po wytrenowaniu modelu należy wyeksportować go jako kontener.

1. Wybierz kartę **Wydajność** i znajdź najnowszą iterację wytrenowaną przy użyciu domeny kompaktowej.

1. Wybierz przycisk **Eksportuj** u góry strony.

1. Wybierz **DockerFile**, a następnie wybierz wersję zgodną z urządzeniem brzegowym:

    * Jeśli uruchamiasz IoT Edge na komputerze z systemem Linux lub Windows albo na maszynie wirtualnej, wybierz wersję *Linux* .
    * Jeśli uruchamiasz IoT Edge na urządzeniu Raspberry Pi, wybierz wersję *ARM (Raspberry Pi 3)* .

    > 🎓 Docker to jedno z najpopularniejszych narzędzi do zarządzania kontenerami, a plik DockerFile zawiera instrukcje dotyczące konfigurowania kontenera.

1. Wybierz **Eksportuj** aby usługa Custom Vision utworzyła odpowiednie pliki, a następnie wybierz **Pobierz** aby pobrać je w pliku ZIP.

1. Zapisz pliki na komputerze, a następnie rozpakuj folder.

## Przygotowanie kontenera do wdrożenia

![Kontenery są tworzone, a następnie przesyłane do rejestru kontenerów. Następnie są wdrażane z rejestru kontenerów na urządzenie brzegowe przy użyciu IoT Edge](../../../../../translated_images/pl/container-edge-flow.c246050dd60ceefd.webp)

Po pobraniu modelu należy utworzyć z niego kontener, a następnie przesłać go do rejestru kontenerów — lokalizacji online, w której można przechowywać kontenery. IoT Edge może następnie pobrać kontener z rejestru i przesłać go na urządzenie.

![Logo usługi Azure Container Registry](../../../../../translated_images/pl/azure-container-registry-logo.09494206991d4b29.webp)

Rejestrem kontenerów używanym w tej lekcji będzie Azure Container Registry. Ta usługa nie jest bezpłatna, dlatego aby ograniczyć koszty, pamiętaj o [wyczyszczeniu projektu](../../../clean-up.md) po zakończeniu pracy.

> 💁 Koszty korzystania z usługi Azure Container Registry możesz sprawdzić na [stronie z cennikiem usługi Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Zadanie — instalowanie platformy Docker

Aby utworzyć i wdrożyć klasyfikator, może być konieczne zainstalowanie [platformy Docker](https://www.docker.com/).

Musisz to zrobić tylko wtedy, gdy planujesz utworzyć kontener na innym urządzeniu niż to, na którym zainstalowano IoT Edge — podczas instalowania IoT Edge platforma Docker jest instalowana automatycznie.

1. Jeśli tworzysz kontener Docker na urządzeniu innym niż urządzenie IoT Edge, postępuj zgodnie z instrukcjami instalacji platformy Docker na stronie [instalacji platformy Docker](https://www.docker.com/products/docker-desktop) aby zainstalować Docker Desktop lub aparat Docker. Po instalacji upewnij się, że działa.

### Zadanie — tworzenie zasobu rejestru kontenerów

1. Uruchom następujące polecenie w terminalu lub wierszu polecenia, aby utworzyć zasób Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Zastąp `<Container registry name>` unikatową nazwą rejestru kontenerów, używając wyłącznie liter i cyfr. Utwórz ją na podstawie `fruitqualitydetector`. Ta nazwa stanie się częścią adresu URL służącego do uzyskiwania dostępu do rejestru kontenerów, dlatego musi być unikatowa globalnie.

1. Zaloguj się do usługi Azure Container Registry za pomocą następującego polecenia:

    ```sh
    az acr login --name <Container registry name>
    ```

    Zastąp `<Container registry name>` nazwą używaną dla rejestru kontenerów.

1. Ustaw tryb administratora dla rejestru kontenerów, aby można było wygenerować hasło, używając następującego polecenia:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Zastąp `<Container registry name>` nazwą używaną dla rejestru kontenerów.

1. Wygeneruj hasła dla rejestru kontenerów za pomocą następującego polecenia:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Zastąp `<Container registry name>` nazwą używaną dla rejestru kontenerów.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Zadanie — tworzenie kontenera

Pobrany z usługi Custom Vision plik DockerFile zawierał instrukcje tworzenia kontenera oraz kod aplikacji, który będzie w nim uruchamiany. Kod ten udostępnia niestandardowy model Custom Vision i interfejs API REST do jego wywoływania. Za pomocą platformy Docker możesz utworzyć oznaczony tagiem kontener na podstawie pliku DockerFile, a następnie przesłać go do rejestru kontenerów.

> 🎓 Kontenery otrzymują tag określający ich nazwę i wersję. Gdy trzeba zaktualizować kontener, można utworzyć go ponownie z tym samym tagiem, ale z nowszą wersją.

1. Otwórz terminal lub wiersz polecenia i przejdź do rozpakowanego modelu pobranego z usługi Custom Vision.

1. Uruchom następujące polecenie, aby utworzyć obraz i przypisać mu tag:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Zastąp `<platform>` platformą, na której będzie działać ten kontener. Jeśli uruchamiasz IoT Edge na urządzeniu Raspberry Pi, ustaw wartość `linux/armhf`, w przeciwnym razie ustaw wartość `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Zadanie — przesyłanie kontenera do rejestru kontenerów

1. Użyj następującego polecenia, aby przesłać kontener do rejestru kontenerów:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Zastąp `<Container registry name>` nazwą używaną dla rejestru kontenerów.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Aby sprawdzić, czy przesyłanie się powiodło, wyświetl listę kontenerów w rejestrze za pomocą następującego polecenia:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Zastąp `<Container registry name>` nazwą używaną dla rejestru kontenerów.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Na wyjściu zobaczysz swój klasyfikator.

## Wdrażanie kontenera

Kontener można teraz wdrożyć na urządzeniu IoT Edge. W tym celu należy zdefiniować manifest wdrożenia — dokument JSON zawierający listę modułów, które zostaną wdrożone na urządzeniu brzegowym.

### Zadanie — tworzenie manifestu wdrożenia

1. Utwórz nowy plik o nazwie `deployment.json` w dowolnym miejscu na komputerze.

1. Dodaj do tego pliku następującą zawartość:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Ten plik znajdziesz w folderze [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. W folderze zawierającym manifest wdrożenia uruchom następujące polecenie:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą centrum IoT.

    The image classifier module will be deployed to your edge device.

### Zadanie — sprawdzanie, czy klasyfikator działa

1. Połącz się z urządzeniem IoT Edge:

    * Jeśli używasz urządzenia Raspberry Pi do uruchamiania IoT Edge, połącz się przez SSH z terminala lub zdalnej sesji SSH w programie VS Code
    * Jeśli uruchamiasz IoT Edge w kontenerze systemu Linux w systemie Windows, wykonaj czynności opisane w [przewodniku weryfikacji poprawności konfiguracji](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) aby połączyć się z urządzeniem IoT Edge.
    * Jeśli uruchamiasz IoT Edge na maszynie wirtualnej, możesz połączyć się z nią przez SSH, używając `adminUsername` oraz `password` ustawionych podczas tworzenia maszyny wirtualnej, a także adresu IP lub nazwy DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Lub:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Po wyświetleniu monitu wprowadź hasło

1. Po nawiązaniu połączenia uruchom następujące polecenie, aby wyświetlić listę modułów IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Być może trzeba będzie uruchomić to polecenie z użyciem `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Sprawdź dzienniki modułu klasyfikatora obrazów za pomocą następującego polecenia:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Być może trzeba będzie uruchomić to polecenie z użyciem `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Zadanie — testowanie klasyfikatora obrazów

1. Możesz przetestować klasyfikator obrazów za pomocą CURL, używając adresu IP lub nazwy hosta komputera, na którym działa agent IoT Edge. Znajdź adres IP:

    * Jeśli używasz tego samego komputera, na którym działa IoT Edge, możesz użyć `localhost` jako nazwy hosta.
    * Jeśli używasz maszyny wirtualnej, możesz użyć jej adresu IP lub nazwy DNS
    * W przeciwnym razie możesz uzyskać adres IP komputera, na którym działa IoT Edge:
      * W systemie Windows 10 postępuj zgodnie z instrukcjami w przewodniku [znajdowania adresu IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * W systemie macOS postępuj zgodnie z instrukcjami w przewodniku [jak znaleźć adres IP na komputerze Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * W systemie Linux zapoznaj się z sekcją dotyczącą znajdowania prywatnego adresu IP w przewodniku [jak znaleźć adres IP w systemie Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Możesz przetestować kontener z plikiem lokalnym, uruchamiając następujące polecenie curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Zastąp `<IP address or name>` adresem IP lub nazwą hosta komputera, na którym działa IoT Edge. Zastąp `<file_Name>` nazwą pliku do przetestowania.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Nie trzeba tu podawać klucza predykcji, ponieważ nie korzystamy z zasobu platformy Azure. Zamiast tego zabezpieczenia należy skonfigurować w sieci wewnętrznej zgodnie z jej potrzebami, zamiast polegać na publicznym punkcie końcowym i kluczu interfejsu API.

## Korzystanie z urządzenia IoT Edge

Po wdrożeniu klasyfikatora obrazów na urządzeniu IoT Edge możesz korzystać z niego za pośrednictwem urządzenia IoT.

### Zadanie — korzystanie z urządzenia IoT Edge

Wykonaj odpowiednie instrukcje, aby klasyfikować obrazy za pomocą klasyfikatora IoT Edge:

* [Arduino — Wio Terminal](wio-terminal.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer.md)

### Ponowne trenowanie modelu

Jedną z wad uruchamiania klasyfikatorów obrazów na IoT Edge jest brak połączenia z projektem Custom Vision. Jeśli sprawdzisz kartę **Predykcje** w usłudze Custom Vision, nie zobaczysz obrazów sklasyfikowanych za pomocą klasyfikatora działającego na urządzeniu brzegowym.

Takie działanie jest oczekiwane — obrazy nie są wysyłane do chmury w celu klasyfikacji, więc nie będą tam dostępne. Jedną z zalet korzystania z IoT Edge jest prywatność — obrazy nie opuszczają sieci. Kolejną zaletą jest możliwość pracy w trybie offline, bez konieczności przesyłania obrazów, gdy urządzenie nie ma połączenia z internetem. Wadą jest utrudnione ulepszanie modelu — trzeba wdrożyć inny sposób przechowywania obrazów, aby można je było ręcznie ponownie sklasyfikować i wykorzystać do ulepszenia oraz ponownego trenowania klasyfikatora obrazów.

✅ Zastanów się, jak przesyłać obrazy w celu ponownego trenowania klasyfikatora.

---

## 🚀 Wyzwanie

Uruchamianie modeli AI na urządzeniach brzegowych może być szybsze niż w chmurze — opóźnienie związane z transmisją sieciową jest mniejsze. Może też być wolniejsze, ponieważ sprzęt uruchamiający model może być mniej wydajny niż infrastruktura chmurowa.

Zmierz czas i porównaj, czy wywołanie urządzenia brzegowego jest szybsze czy wolniejsze niż wywołanie chmury. Zastanów się, jakie są przyczyny różnicy lub jej braku. Poszukaj informacji o sposobach przyspieszania uruchamiania modeli AI na urządzeniach brzegowych za pomocą specjalistycznego sprzętu.

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Powtórka i samodzielna nauka

* Przeczytaj więcej o kontenerach na stronie [Wirtualizacja na poziomie systemu operacyjnego w Wikipedii](https://wikipedia.org/wiki/OS-level_virtualization)
* Dowiedz się więcej o przetwarzaniu brzegowym, ze szczególnym uwzględnieniem tego, jak 5G może przyczynić się do jego rozwoju, w artykule [Czym jest przetwarzanie brzegowe i dlaczego ma znaczenie? w serwisie NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Dowiedz się więcej o uruchamianiu usług AI w IoT Edge, oglądając odcinek [Dowiedz się, jak używać Azure IoT Edge z gotową usługą AI działającą na urządzeniu brzegowym do wykrywania języka, z serii Learn Live w Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Zadanie

[Uruchamianie innych usług na urządzeniu brzegowym](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->