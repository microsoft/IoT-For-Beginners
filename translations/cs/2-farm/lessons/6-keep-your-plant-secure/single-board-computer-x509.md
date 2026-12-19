# Použití certifikátu X.509 v kódu zařízení – virtuální hardware IoT a Raspberry Pi

V této části lekce připojíte své virtuální zařízení IoT nebo Raspberry Pi k IoT Hubu pomocí certifikátu X.509.

## Připojení zařízení k IoT Hubu

Dalším krokem je připojení zařízení k IoT Hubu pomocí certifikátů X.509.

### Úkol – připojení k IoT Hubu

1. Zkopírujte soubory klíče a certifikátu do složky obsahující kód zařízení IoT. Pokud používáte Raspberry Pi přes VS Code Remote SSH a vytvořili jste klíče na svém PC nebo Macu, můžete soubory zkopírovat přetažením do průzkumníka ve VS Code.

1. Otevřete `app.py` soubor

1. K připojení pomocí certifikátu X.509 budete potřebovat název hostitele IoT Hubu a certifikát X.509. Nejprve vytvořte proměnnou obsahující název hostitele přidáním následujícího kódu před vytvoření klienta zařízení:

    ```python
    host_name = "<host_name>"
    ```

    Nahraďte `<host_name>` názvem hostitele vašeho IoT Hubu. Najdete ho v části `HostName` v části `connection_string`. Bude to název vašeho IoT Hubu končící na `.azure-devices.net`

1. Pod tímto kódem deklarujte proměnnou s ID zařízení:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Budete potřebovat instanci třídy `X509` obsahující soubory X.509. Přidejte `X509` do seznamu tříd importovaných z modulu `azure.iot.device` :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Vytvořte instanci třídy `X509` pomocí souborů certifikátu a klíče přidáním tohoto kódu pod deklaraci `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Tím se vytvoří instance třídy `X509` pomocí souborů `soil-moisture-sensor-x509-cert.pem` a `soil-moisture-sensor-x509-key.pem` vytvořených dříve.

1. Nahraďte řádek kódu, který vytváří `device_client` z připojovacího řetězce, následujícím kódem:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Tím se připojíte pomocí certifikátu X.509 místo připojovacího řetězce.
    
1. Odstraňte řádek s proměnnou `connection_string` .

1. Spusťte kód. Sledujte zprávy odesílané do IoT Hubu a jako předtím odesílejte požadavky na přímé metody. Uvidíte, jak se zařízení připojuje a odesílá hodnoty vlhkosti půdy a také přijímá požadavky na přímé metody.

> 💁 Tento kód najdete ve složce [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) nebo [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Program vašeho snímače vlhkosti půdy je připojený k IoT Hubu pomocí certifikátu X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->