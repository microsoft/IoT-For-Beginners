# Čítanie údajov GPS – Raspberry Pi

V tejto časti lekcie pridáte k Raspberry Pi snímač GPS a prečítate z neho hodnoty.

## Hardvér

Raspberry Pi potrebuje snímač GPS.

Použijete snímač [Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Tento snímač sa dokáže pripojiť k viacerým systémom GPS, vďaka čomu rýchlo a presne určí polohu. Snímač sa skladá z 2 častí – zo základnej elektroniky snímača a externej antény pripojenej tenkým káblom, ktorá zachytáva rádiové vlny zo satelitov.

Ide o snímač UART, ktorý odosiela údaje GPS cez UART.

## Pripojenie snímača GPS

Snímač GPS Grove možno pripojiť k Raspberry Pi.

### Úloha – pripojte snímač GPS

Pripojte snímač GPS.

![Snímač GPS Grove](../../../../../translated_images/sk/grove-gps-sensor.247943bf69b03f0d.webp)

1. Zasuňte jeden koniec kábla Grove do konektora na snímači GPS. Dá sa zasunúť iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove do konektora UART označeného **UART** na doske Grove Base pripojenej k Raspberry Pi. Tento konektor je v prostrednom rade, na strane bližšie k slotu na kartu SD, na opačnej strane ako porty USB a ethernetový konektor.

    ![Snímač GPS Grove pripojený ku konektoru UART](../../../../../translated_images/sk/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Umiestnite snímač GPS tak, aby mala pripojená anténa výhľad na oblohu – ideálne vedľa otvoreného okna alebo vonku. Čistejší signál sa zachytáva ľahšie, keď anténe nič neprekáža.

## Programovanie snímača GPS

Teraz možno Raspberry Pi naprogramovať na používanie pripojeného snímača GPS.

### Úloha – naprogramujte snímač GPS

Naprogramujte zariadenie.

1. Zapnite Raspberry Pi a počkajte, kým sa spustí.

1. Snímač GPS má 2 LED diódy – modrá bliká pri prenose údajov a zelená bliká každú sekundu pri prijímaní údajov zo satelitov. Po zapnutí Raspberry Pi skontrolujte, či modrá LED dióda bliká. Po niekoľkých minútach začne blikať aj zelená LED dióda. Ak sa tak nestane, možno bude potrebné premiestniť anténu.

1. Spustite VS Code priamo na Raspberry Pi alebo sa pripojte pomocou rozšírenia Remote SSH.

    > ⚠️ V prípade potreby si pozrite [pokyny na nastavenie a spustenie VS Code v lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. V novších verziách Raspberry Pi s podporou Bluetooth dochádza ku konfliktu medzi sériovým portom používaným rozhraním Bluetooth a portom používaným konektorom Grove UART. Vyriešite to takto:

    1. V termináli VS Code upravte súbor `/boot/config.txt` pomocou `nano`, vstavaného textového editora terminálu. Použite nasledujúci príkaz:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Tento súbor nemožno upraviť vo VS Code, pretože ho treba upraviť s `sudo` oprávneniami, teda so zvýšenými oprávneniami. VS Code sa nespúšťa s týmito oprávneniami.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Môžete vložiť text pomocou bežných klávesových skratiek svojho zariadenia (`Ctrl+v` v systéme Windows, Linux alebo Raspberry Pi OS, `Cmd+v` v systéme macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Tento súbor obsahuje viacero dvojíc kľúčov/a hodnôt oddelených medzerami. Odstráňte všetky dvojice kľúčov/a hodnôt pre kľúč `console`. Pravdepodobne budú vyzerať približne takto:

        ```output
        console=serial0,115200 console=tty1 
        ```

        K týmto položkám môžete prejsť pomocou klávesov so šípkami a potom ich odstrániť bežnými klávesmi `del` alebo `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Nová verzia bude vyzerať takto:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Podľa vyššie uvedených krokov súbor uložte a ukončite editor nano.

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. V termináli vytvorte nový priečinok v `pi` domovskom adresári používateľa s názvom `gps-sensor`. V tomto priečinku vytvorte súbor s názvom `app.py`.

1. Otvorte tento priečinok vo VS Code.

1. Modul GPS odosiela údaje UART cez sériový port. Nainštalujte balík `pyserial` Pip, ktorý umožňuje komunikovať so sériovým portom z kódu v Pythone:

    ```sh
    pip3 install pyserial
    ```

1. Do súboru `app.py` pridajte nasledujúci kód:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Tento kód importuje modul `serial` z balíka `pyserial` Pip. Potom sa pripojí k `/dev/ttyAMA0` sériovému portu – ide o adresu sériového portu, ktorý doska Grove Pi Base Hat používa pre svoj port UART. Následne vymaže všetky existujúce údaje z tohto sériového pripojenia.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Spustite tento kód. Zobrazí sa nespracovaný výstup zo snímača GPS, podobný nasledujúcemu:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Ak sa pri zastavení a opätovnom spustení kódu zobrazí niektorá z nasledujúcich chýb, pridajte do cyklu while blok `try - except` .

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Tento kód nájdete v priečinku [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Program pre snímač GPS úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->