# Folosiți certificatul X.509 în codul dispozitivului - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, veți conecta dispozitivul IoT virtual sau Raspberry Pi-ul la IoT Hub folosind certificatul X.509.

## Conectați dispozitivul la IoT Hub

Următorul pas este să conectați dispozitivul la IoT Hub folosind certificatele X.509.

### Sarcină - conectarea la IoT Hub

1. Copiați fișierele cu cheile și certificatele în folderul care conține codul dispozitivului IoT. Dacă folosiți un Raspberry Pi prin VS Code Remote SSH și ați creat cheile pe PC sau Mac, puteți să glisați și să fixați fișierele în exploratorul din VS Code pentru a le copia.

1. Deschideți `app.py` fișierul

1. Pentru a vă conecta folosind un certificat X.509, veți avea nevoie de numele gazdei IoT Hub și de certificatul X.509. Începeți prin a crea o variabilă care conține numele gazdei, adăugând următorul cod înainte de crearea clientului dispozitivului:

    ```python
    host_name = "<host_name>"
    ```

    Înlocuiți `<host_name>` cu numele gazdei IoT Hub. Îl puteți găsi în secțiunea `HostName` din `connection_string`. Va fi numele IoT Hub-ului dvs., terminat cu `.azure-devices.net`

1. Sub aceasta, declarați o variabilă cu ID-ul dispozitivului:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Veți avea nevoie de o instanță a clasei `X509` care conține fișierele X.509. Adăugați `X509` la lista claselor importate din modulul `azure.iot.device` :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Creați o instanță a clasei `X509` folosind fișierele certificatului și cheii, adăugând codul de mai jos, sub declarația `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Aceasta va crea clasa `X509` folosind fișierele `soil-moisture-sensor-x509-cert.pem` și `soil-moisture-sensor-x509-key.pem` create mai devreme.

1. Înlocuiți linia de cod care creează `device_client` dintr-un șir de conexiune cu următoarea:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Astfel, conexiunea se va realiza folosind certificatul X.509 în locul unui șir de conexiune.
    
1. Ștergeți linia care conține variabila `connection_string` .

1. Rulați codul. Monitorizați mesajele trimise către IoT Hub și trimiteți solicitări de metodă directă ca înainte. Veți vedea dispozitivul conectându-se și trimițând citiri ale umidității solului, precum și primind solicitări de metodă directă.

> 💁 Puteți găsi acest cod în folderul [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) sau [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Programul senzorului de umiditate a solului este conectat la IoT Hub folosind un certificat X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->