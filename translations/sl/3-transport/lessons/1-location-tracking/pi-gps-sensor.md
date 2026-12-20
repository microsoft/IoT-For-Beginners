# Branje podatkov GPS – Raspberry Pi

V tem delu lekcije boste Raspberry Pi dodali senzor GPS in z njega brali vrednosti.

## Strojna oprema

Raspberry Pi potrebuje senzor GPS.

Uporabili boste [senzor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ta senzor se lahko poveže z več sistemi GPS, da hitro in natančno določi položaj. Sestavljen je iz dveh delov: jedrne elektronike senzorja in zunanje antene, ki je z njo povezana s tanko žico ter sprejema radijske valove s satelitov.

To je senzor UART, zato podatke GPS pošilja prek povezave UART.

## Priključite senzor GPS

Senzor Grove GPS lahko priključite na Raspberry Pi.

### Naloga – priključite senzor GPS

Priključite senzor GPS.

![Senzor Grove GPS](../../../../../translated_images/sl/grove-gps-sensor.247943bf69b03f0d.webp)

1. En konec kabla Grove vstavite v vtičnico na senzorju GPS. Vstaviti ga je mogoče samo v eno smer.

1. Ko je Raspberry Pi izklopljen, drugi konec kabla Grove priključite v vtičnico UART z oznako **UART** na ploščici Grove Base Hat, priključeni na Pi. Ta vtičnica je v srednji vrsti, na strani, ki je bliže reži za kartico SD, nasproti vrat USB in ethernetne vtičnice.

    ![Senzor Grove GPS, priključen v vtičnico UART](../../../../../translated_images/sl/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Senzor GPS namestite tako, da bo priložena antena imela neoviran pogled na nebo – najbolje ob odprtem oknu ali na prostem. Čistejši signal boste lažje sprejeli, če pred anteno ne bo ovir.

## Programiranje senzorja GPS

Zdaj lahko Raspberry Pi programirate za uporabo priključenega senzorja GPS.

### Naloga – programirajte senzor GPS

Programirajte napravo.

1. Vklopite Pi in počakajte, da se zažene

1. Senzor GPS ima dve lučki LED: modra utripa ob pošiljanju podatkov, zelena pa vsako sekundo, ko sprejema podatke s satelitov. Prepričajte se, da modra lučka utripa, ko vklopite Pi. Po nekaj minutah bo začela utripati tudi zelena. Če ne, boste morda morali prestaviti anteno.

1. Zaženite VS Code neposredno na Pi ali pa se povežite z razširitvijo Remote SSH.

    > ⚠️ Po potrebi si lahko ogledate [navodila za nastavitev in zagon VS Code v 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Pri novejših različicah Raspberry Pi, ki podpirajo Bluetooth, pride do spora med serijskimi vrati, ki jih uporablja Bluetooth, in vrati, ki jih uporablja vrata Grove UART. To odpravite tako:

    1. V terminalu VS Code uredite `/boot/config.txt` datoteko z uporabo `nano`, vgrajenega urejevalnika besedila v terminalu, z naslednjim ukazom:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Te datoteke ni mogoče urejati v VS Code, saj jo morate urediti z `sudo` dovoljenji, ki zagotavljajo povišane pravice. VS Code se ne izvaja s temi pravicami.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Besedilo lahko prilepite z običajnimi bližnjicami na tipkovnici za svojo napravo (`Ctrl+v` v sistemih Windows, Linux ali Raspberry Pi OS, `Cmd+v` v sistemu macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Ta datoteka vsebuje več parov ključ/vrednost, ločenih s presledki. Odstranite vse pare ključ/vrednost za ključ `console`. Verjetno so videti nekako tako:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Do teh vnosov se pomaknite s puščičnimi tipkami, nato pa jih izbrišite z običajnima tipkama `del` ali `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Nova različica bo videti tako:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Sledite zgornjim korakom, da shranite datoteko in zaprete nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. V terminalu ustvarite novo mapo v `pi` domači mapi uporabnika z imenom `gps-sensor`. V tej mapi ustvarite datoteko z imenom `app.py`.

1. To mapo odprite v VS Code

1. Modul GPS pošilja podatke UART prek serijskih vrat. Namestite paket `pyserial` Pip za komunikacijo s serijskimi vrati iz kode Python:

    ```sh
    pip3 install pyserial
    ```

1. V svojo datoteko `app.py` dodajte naslednjo kodo:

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

    Ta koda uvozi modul `serial` iz paketa `pyserial` Pip. Nato vzpostavi povezavo z `/dev/ttyAMA0` serijskimi vrati – to je naslov serijskih vrat, ki jih ploščica Grove Pi Base Hat uporablja za svoja vrata UART. Nato izbriše morebitne obstoječe podatke iz te serijske povezave.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Zaženite to kodo. Prikazal se bo neobdelan izpis iz senzorja GPS, podoben temu:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Če se pri ustavljanju in ponovnem zagonu kode prikaže ena od naslednjih napak, v zanko while dodajte blok `try - except` .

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

> 💁 To kodo najdete v mapi [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Program za senzor GPS je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->