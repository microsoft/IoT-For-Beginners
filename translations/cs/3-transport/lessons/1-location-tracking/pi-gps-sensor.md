# Čtení dat GPS – Raspberry Pi

V této části lekce připojíte k Raspberry Pi snímač GPS a budete z něj číst hodnoty.

## Hardware

Raspberry Pi potřebuje snímač GPS.

Použijete snímač [Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Tento snímač se může připojit k několika systémům GPS, aby rychle a přesně určil polohu. Snímač se skládá ze 2 částí – z hlavní elektroniky a externí antény, která je připojena tenkým vodičem a zachytává rádiové vlny ze satelitů.

Jde o snímač UART, který tedy odesílá data GPS přes UART.

## Připojení snímače GPS

Snímač Grove GPS lze připojit k Raspberry Pi.

### Úkol – připojte snímač GPS

Připojte snímač GPS.

![Snímač Grove GPS](../../../../../translated_images/cs/grove-gps-sensor.247943bf69b03f0d.webp)

1. Zasuňte jeden konec kabelu Grove do konektoru na snímači GPS. Lze jej zasunout pouze jedním směrem.

1. Když je Raspberry Pi vypnuté, připojte druhý konec kabelu Grove ke konektoru UART označenému **UART** na rozšiřující desce Grove Base připojené k Pi. Tento konektor se nachází v prostřední řadě, na straně blíže ke slotu pro kartu SD, na opačném konci než porty USB a ethernetový konektor.

    ![Snímač Grove GPS připojený ke konektoru UART](../../../../../translated_images/cs/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Umístěte snímač GPS tak, aby jeho připojená anténa měla výhled na oblohu – ideálně vedle otevřeného okna nebo venku. Čistší signál se přijímá snáze, když anténě nic nepřekáží.

## Programování snímače GPS

Nyní lze Raspberry Pi naprogramovat tak, aby používalo připojený snímač GPS.

### Úkol – naprogramujte snímač GPS

Naprogramujte zařízení.

1. Zapněte Pi a počkejte, než se spustí

1. Snímač GPS má 2 LED diody – modrá bliká při přenosu dat a zelená bliká každou sekundu při příjmu dat ze satelitů. Po zapnutí Pi zkontrolujte, že modrá LED bliká. Po několika minutách začne blikat zelená LED; pokud ne, možná bude potřeba změnit polohu antény.

1. Spusťte VS Code přímo na Pi nebo se připojte pomocí rozšíření Remote SSH.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k nastavení a spuštění VS Code v lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. U novějších verzí Raspberry Pi s podporou Bluetooth dochází ke konfliktu mezi sériovým portem používaným Bluetooth a portem používaným konektorem Grove UART. Vyřešíte to takto:

    1. V terminálu VS Code upravte soubor `/boot/config.txt` pomocí `nano`, vestavěného textového editoru terminálu, a to následujícím příkazem:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Tento soubor nelze upravit ve VS Code, protože ho musíte upravit pomocí `sudo` oprávnění, tedy se zvýšenými oprávněními. VS Code tato oprávnění nemá.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Vložit můžete pomocí obvyklých klávesových zkratek svého zařízení (`Ctrl+v` ve Windows, Linuxu nebo Raspberry Pi OS, `Cmd+v` v systému macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Tento soubor obsahuje několik dvojic klíčů/hodnot oddělených mezerami. Odstraňte všechny dvojice klíčů/hodnot pro klíč `console`. Pravděpodobně budou vypadat nějak takto:

        ```output
        console=serial0,115200 console=tty1 
        ```

        K těmto položkám můžete přejít pomocí kurzorových kláves a pak je odstranit obvyklou klávesou `del` nebo `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Nová verze bude vypadat takto:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Uložte tento soubor a ukončete nano podle výše uvedených pokynů

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. V terminálu vytvořte novou složku v `pi` domovském adresáři uživatele s názvem `gps-sensor`. V této složce vytvořte soubor s názvem `app.py`.

1. Otevřete tuto složku ve VS Code

1. Modul GPS odesílá data UART přes sériový port. Nainstalujte balíček `pyserial` Pip, který umožňuje komunikovat se sériovým portem z kódu Pythonu:

    ```sh
    pip3 install pyserial
    ```

1. Přidejte následující kód do souboru `app.py` :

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

    Tento kód importuje modul `serial` z balíčku `pyserial` Pip. Poté se připojí k `/dev/ttyAMA0` sériovému portu – jde o adresu sériového portu, který rozšiřující deska Grove Pi Base Hat používá pro svůj port UART. Pak vymaže veškerá data, která už v tomto sériovém připojení jsou.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Spusťte tento kód. Zobrazí se nezpracovaný výstup ze snímače GPS, například takovýto:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Pokud se při zastavení a opětovném spuštění kódu zobrazí některá z následujících chyb, přidejte do cyklu while blok `try - except` .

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

> 💁 Tento kód najdete ve složce [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Program snímače GPS funguje správně!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->