# Koristite X.509 certifikat u kodu uređaja – virtualni IoT hardver i Raspberry Pi

U ovom ćete dijelu lekcije povezati svoj virtualni IoT uređaj ili Raspberry Pi s IoT Hubom pomoću X.509 certifikata.

## Povežite uređaj s IoT Hubom

Sljedeći je korak povezati uređaj s IoT Hubom pomoću X.509 certifikata.

### Zadatak – povezivanje s IoT Hubom

1. Kopirajte datoteke ključa i certifikata u mapu koja sadrži kod vašeg IoT uređaja. Ako koristite Raspberry Pi putem VS Code Remote SSH-a i izradili ste ključeve na PC-ju ili Macu, možete povući i ispustiti datoteke u okno Explorera u VS Codeu da biste ih kopirali.

1. Otvorite `app.py` datoteku

1. Za povezivanje pomoću X.509 certifikata trebat će vam naziv glavnog računala IoT Huba i X.509 certifikat. Najprije stvorite varijablu koja sadrži naziv glavnog računala tako da dodate sljedeći kod prije stvaranja klijenta uređaja:

    ```python
    host_name = "<host_name>"
    ```

    Zamijenite `<host_name>` nazivom glavnog računala vašeg IoT Huba. Možete ga pronaći u `HostName` odjeljku na stranici `connection_string`. To će biti naziv vašeg IoT Huba koji završava s `.azure-devices.net`

1. Ispod toga deklarirajte varijablu s ID-jem uređaja:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Trebat će vam instanca klase `X509` koja sadrži X.509 datoteke. Dodajte `X509` na popis klasa uvezenih iz modula `azure.iot.device` modula:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Stvorite instancu klase `X509` pomoću datoteka certifikata i ključa tako da ispod deklaracije `host_name` dodate ovaj kod:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Time će se stvoriti klasa `X509` pomoću datoteka `soil-moisture-sensor-x509-cert.pem` i `soil-moisture-sensor-x509-key.pem` koje ste ranije izradili.

1. Zamijenite redak koda kojim se stvara klasa `device_client` iz niza za povezivanje sljedećim kodom:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Time ćete se povezati pomoću X.509 certifikata umjesto niza za povezivanje.
    
1. Izbrišite redak s varijablom `connection_string` .

1. Pokrenite kod. Pratite poruke poslane u IoT Hub i šaljite zahtjeve za izravne metode kao i prije. Vidjet ćete kako se uređaj povezuje i šalje očitanja vlažnosti tla te prima zahtjeve za izravne metode.

> Ovaj kod možete pronaći u mapi [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) ili [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) mapi.

😀 Program senzora vlažnosti tla povezan je s vašim IoT Hubom pomoću X.509 certifikata!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->