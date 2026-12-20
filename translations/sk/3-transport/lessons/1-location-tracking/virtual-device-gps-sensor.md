# Čítanie údajov GPS – virtuálny hardvér IoT

V tejto časti lekcie pridáte do virtuálneho zariadenia IoT snímač GPS a budete z neho čítať hodnoty.

## Virtuálny hardvér

Virtuálne zariadenie IoT bude používať simulovaný snímač GPS, ku ktorému sa pristupuje cez UART prostredníctvom sériového portu.

Fyzický snímač GPS má anténu na zachytávanie rádiových vĺn zo satelitov GPS a prevádza signály GPS na údaje GPS. Virtuálna verzia to simuluje tak, že umožňuje nastaviť zemepisnú šírku a dĺžku, odosielať nespracované vety NMEA alebo nahrať súbor GPX s viacerými polohami, ktoré možno postupne vracať.

> 🎓 Vety NMEA sa preberú neskôr v tejto lekcii

### Pridanie snímača do CounterFit

Ak chcete používať virtuálny snímač GPS, musíte ho pridať do aplikácie CounterFit

#### Úloha – pridanie snímača do CounterFit

Pridajte snímač GPS do aplikácie CounterFit.

1. Vytvorte v počítači novú aplikáciu Python v priečinku s názvom `gps-sensor` s jediným súborom s názvom `app.py` a virtuálnym prostredím Python a pridajte balíky CounterFit pip.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie a nastavenie projektu CounterFit Python v lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Nainštalujte ďalší balík Pip, ktorý pridá vrstvu CounterFit shim umožňujúcu komunikáciu so snímačmi založenými na UART cez sériové pripojenie. Uistite sa, že ho inštalujete v termináli s aktivovaným virtuálnym prostredím.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Uistite sa, že webová aplikácia CounterFit je spustená

1. Vytvorte snímač GPS:

    1. V poli *Vytvoriť snímač* na table *Snímače* rozbaľovacom zozname *Typ snímača* vyberte *UART GPS*.

    1. Ponechajte *Port* nastavený na */dev/ttyAMA0*

    1. Vyberte tlačidlo **Pridať** a vytvorte snímač GPS na porte `/dev/ttyAMA0`

    ![Nastavenia snímača GPS](../../../../../translated_images/sk/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Snímač GPS sa vytvorí a zobrazí v zozname snímačov.

    ![Vytvorený snímač GPS](../../../../../translated_images/sk/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programovanie snímača GPS

Virtuálne zariadenie IoT možno teraz naprogramovať tak, aby používalo virtuálny snímač GPS.

### Úloha – naprogramovanie snímača GPS

Naprogramujte aplikáciu snímača GPS.

1. Uistite sa, že je aplikácia `gps-sensor` otvorená vo VS Code

1. Otvorte súbor `app.py` súbor

1. Pridajte na začiatok súboru `app.py` nasledujúci kód na pripojenie aplikácie k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Nižšie pridajte nasledujúci kód na importovanie potrebných knižníc vrátane knižnice pre sériový port CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Tento kód importuje modul `serial` z modulu `counterfit_shims_serial` balík Pip. Potom sa pripojí k `/dev/ttyAMA0` sériovému portu – ide o adresu sériového portu, ktorý virtuálny snímač GPS používa pre svoj port UART.

1. Nižšie pridajte nasledujúci kód na čítanie zo sériového portu a vypisovanie hodnôt do konzoly:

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

    Je definovaná funkcia s názvom `print_gps_data` ktorá vypíše do konzoly riadok, ktorý jej bol odovzdaný.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Spustite tento kód a uistite sa, že používate iný terminál než ten, v ktorom beží aplikácia CounterFit, aby aplikácia CounterFit zostala spustená.

1. V aplikácii CounterFit zmeňte hodnotu snímača GPS. Môžete to urobiť jedným z týchto spôsobov:

    * Nastavte **Zdroj** na `Lat/Lon`, nastavte konkrétnu zemepisnú šírku a dĺžku a počet satelitov použitých na určenie polohy GPS. Táto hodnota sa odošle iba raz, preto začiarknite políčko **Opakovať** a údaje sa budú opakovať každú sekundu.

      ![Snímač GPS s vybranou možnosťou zemepisnej šírky a dĺžky](../../../../../translated_images/sk/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Nastavte **Zdroj** na `NMEA` a do textového poľa pridajte vety NMEA. Odošlú sa všetky tieto hodnoty, pričom pred každou novou vetou GGA bude oneskorenie 1 sekundu (určenie polohy) možno prečítať.

      ![Snímač GPS s nastavenými vetami NMEA](../../../../../translated_images/sk/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Na generovanie týchto viet môžete použiť nástroj, napríklad [nmeagen.org](https://www.nmeagen.org) tak, že ich vytvoríte na mape. Tieto hodnoty sa odošlú iba raz, preto začiarknite políčko **Opakovať** a údaje sa budú opakovať sekundu po odoslaní všetkých hodnôt.

    * Nastavte **Zdroj** na súbor GPX a nahrajte súbor GPX s polohami trasy. Súbory GPX si môžete stiahnuť z mnohých obľúbených stránok s mapami a turistickými trasami, napríklad z [AllTrails](https://www.alltrails.com/). Tieto súbory obsahujú viacero polôh GPS usporiadaných do trasy a snímač GPS bude každú novú polohu vracať v intervaloch 1 sekundy.

      ![Snímač GPS s nastaveným súborom GPX](../../../../../translated_images/sk/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Tieto hodnoty sa odošlú iba raz, preto začiarknite políčko **Opakovať** a údaje sa budú opakovať sekundu po odoslaní všetkých hodnôt.

    Po nakonfigurovaní nastavení GPS vyberte tlačidlo **Nastaviť** a potvrďte tieto hodnoty pre snímač.

1. Zobrazí sa nespracovaný výstup zo snímača GPS, napríklad takýto:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Tento kód nájdete v priečinku [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Program snímača GPS funguje úspešne!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->