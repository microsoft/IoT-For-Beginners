# Čtení dat GPS – virtuální hardware IoT

V této části lekce přidáte do svého virtuálního zařízení IoT senzor GPS a budete z něj číst hodnoty.

## Virtuální hardware

Virtuální zařízení IoT bude používat simulovaný senzor GPS, ke kterému se přistupuje přes UART prostřednictvím sériového portu.

Fyzický senzor GPS bude mít anténu, která zachycuje rádiové vlny ze satelitů GPS a převádí signály GPS na data GPS. Virtuální verze to simuluje tím, že umožňuje nastavit zeměpisnou šířku a délku, odesílat nezpracované věty NMEA nebo nahrát soubor GPX s více polohami, které lze postupně vracet.

> 🎓 Věty NMEA budou vysvětleny později v této lekci

### Přidání senzoru do CounterFit

Chcete-li použít virtuální senzor GPS, musíte ho přidat do aplikace CounterFit

#### Úkol – přidání senzoru do CounterFit

Přidejte senzor GPS do aplikace CounterFit.

1. Vytvořte v počítači novou aplikaci Python ve složce s názvem `gps-sensor` s jediným souborem s názvem `app.py` a virtuálním prostředím Python a přidejte balíčky pip CounterFit.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření a nastavení projektu CounterFit v Pythonu v lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Nainstalujte další balíček Pip, který přidá shim CounterFit schopný komunikovat se senzory používajícími UART přes sériové připojení. Instalaci proveďte v terminálu s aktivovaným virtuálním prostředím.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Ujistěte se, že webová aplikace CounterFit běží

1. Vytvořte senzor GPS:

    1. V části *V poli* v podokně *Senzory* rozbalte pole *Typ senzoru* a vyberte *UART GPS*.

    1. Ponechte *Port* nastavený na */dev/ttyAMA0*

    1. Vyberte tlačítko **Přidat** a vytvořte senzor GPS na portu `/dev/ttyAMA0`

    ![Nastavení senzoru GPS](../../../../../translated_images/cs/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Senzor GPS se vytvoří a zobrazí v seznamu senzorů.

    ![Vytvořený senzor GPS](../../../../../translated_images/cs/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Naprogramování senzoru GPS

Virtuální zařízení IoT lze nyní naprogramovat tak, aby používalo virtuální senzor GPS.

### Úkol – naprogramování senzoru GPS

Naprogramujte aplikaci senzoru GPS.

1. Ujistěte se, že je aplikace `gps-sensor` otevřená ve VS Code

1. Otevřete soubor `app.py` soubor

1. Přidejte následující kód na začátek souboru `app.py` pro připojení aplikace k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Níže přidejte následující kód, který naimportuje potřebné knihovny včetně knihovny pro sériový port CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Tento kód importuje modul `serial` z balíčku `counterfit_shims_serial` pip. Poté se připojí k sériovému portu `/dev/ttyAMA0` – jedná se o adresu sériového portu, který virtuální senzor GPS používá pro svůj port UART.

1. Níže přidejte následující kód, který bude číst data ze sériového portu a vypisovat hodnoty do konzole:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Je definována funkce s názvem `print_gps_data` která vypíše do konzole řádek, který jí byl předán.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Spusťte tento kód v jiném terminálu, než ve kterém běží aplikace CounterFit, aby aplikace CounterFit zůstala spuštěná.

1. V aplikaci CounterFit změňte hodnotu senzoru GPS. Můžete to provést jedním z těchto způsobů:

    * Nastavte **Zdroj** na `Lat/Lon`a nastavte konkrétní zeměpisnou šířku a délku a počet satelitů použitých k získání polohy GPS. Tato hodnota se odešle pouze jednou, proto zaškrtněte políčko **Opakovat** aby se data opakovala každou sekundu.

      ![Senzor GPS s vybranou zeměpisnou šířkou a délkou](../../../../../translated_images/cs/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Nastavte **Zdroj** na `NMEA` a do textového pole přidejte několik vět NMEA. Odešlou se všechny tyto hodnoty, přičemž před každou novou větou GGA bude prodleva 1 sekundu (určující polohu) lze přečíst.

      ![Senzor GPS s nastavenými větami NMEA](../../../../../translated_images/cs/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      K vytvoření těchto vět můžete použít nástroj, například [nmeagen.org](https://www.nmeagen.org) – stačí kreslit do mapy. Tyto hodnoty se odešlou pouze jednou, proto zaškrtněte políčko **Opakovat** aby se data opakovala sekundu poté, co se všechna odešlou.

    * Nastavte **Zdroj** na soubor GPX a nahrajte soubor GPX s polohami na trase. Soubory GPX si můžete stáhnout z řady oblíbených webů s mapami a turistickými trasami, například z [AllTrails](https://www.alltrails.com/). Tyto soubory obsahují více poloh GPS tvořících trasu a senzor GPS bude každou další polohu vracet v intervalu 1 sekundy.

      ![Senzor GPS s nastaveným souborem GPX](../../../../../translated_images/cs/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Tyto hodnoty se odešlou pouze jednou, proto zaškrtněte políčko **Opakovat** aby se data opakovala sekundu poté, co se všechna odešlou.

    Jakmile nakonfigurujete nastavení GPS, vyberte tlačítko **Nastavit** a potvrďte tyto hodnoty v senzoru.

1. Uvidíte nezpracovaný výstup ze senzoru GPS, například tento:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Tento kód najdete ve složce [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Program senzoru GPS úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->