# Używanie certyfikatu X.509 w kodzie urządzenia — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji połączysz wirtualne urządzenie IoT lub Raspberry Pi z usługą IoT Hub przy użyciu certyfikatu X.509.

## Łączenie urządzenia z usługą IoT Hub

Następnym krokiem jest połączenie urządzenia z usługą IoT Hub przy użyciu certyfikatów X.509.

### Zadanie — łączenie z usługą IoT Hub

1. Skopiuj pliki klucza i certyfikatu do folderu zawierającego kod urządzenia IoT. Jeśli korzystasz z Raspberry Pi przez VS Code Remote SSH i klucze zostały utworzone na komputerze PC lub Mac, możesz przeciągnąć pliki do eksploratora w VS Code, aby je skopiować.

1. Otwórz `app.py` plik

1. Aby połączyć się przy użyciu certyfikatu X.509, potrzebujesz nazwy hosta usługi IoT Hub oraz certyfikatu X.509. Najpierw utwórz zmienną zawierającą nazwę hosta, dodając poniższy kod przed utworzeniem klienta urządzenia:

    ```python
    host_name = "<host_name>"
    ```

    Zastąp `<host_name>` nazwą hosta usługi IoT Hub. Znajdziesz ją w sekcji `HostName` Przegląd `connection_string`. Będzie to nazwa usługi IoT Hub zakończona na `.azure-devices.net`

1. Poniżej zadeklaruj zmienną zawierającą identyfikator urządzenia:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Potrzebna będzie instancja klasy `X509` zawierającej pliki X.509. Dodaj `X509` do listy klas importowanych z modułu `azure.iot.device` modułu:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Utwórz instancję klasy `X509` przy użyciu plików certyfikatu i klucza, dodając poniższy kod pod deklaracją `host_name` zmiennej:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Spowoduje to utworzenie klasy `X509` z plików `soil-moisture-sensor-x509-cert.pem` i `soil-moisture-sensor-x509-key.pem` utworzonych wcześniej.

1. Zastąp wiersz kodu, który tworzy `device_client` na podstawie ciągu połączenia, następującym kodem:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Spowoduje to nawiązanie połączenia przy użyciu certyfikatu X.509 zamiast ciągu połączenia.
    
1. Usuń wiersz ze zmienną `connection_string` .

1. Uruchom kod. Monitoruj wiadomości wysyłane do usługi IoT Hub i wysyłaj żądania metod bezpośrednich tak jak wcześniej. Zobaczysz, że urządzenie nawiązuje połączenie i wysyła odczyty wilgotności gleby, a także odbiera żądania metod bezpośrednich.

> Ten kod znajdziesz w folderze [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) lub w folderze [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Program czujnika wilgotności gleby jest połączony z usługą IoT Hub przy użyciu certyfikatu X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->