# Čitanje GPS podataka – Wio Terminal

U ovom ćete dijelu lekcije dodati GPS senzor u Wio Terminal i očitavati vrijednosti s njega.

## Hardver

Za Wio Terminal potreban je GPS senzor.

Senzor koji ćete upotrijebiti je [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ovaj se senzor može povezati s više GPS sustava radi brzog i preciznog određivanja položaja. Senzor se sastoji od 2 dijela – osnovne elektronike senzora i vanjske antene povezane tankom žicom koja hvata radiovalove sa satelita.

Ovo je UART senzor pa šalje GPS podatke putem UART-a.

### Povežite GPS senzor

Grove GPS senzor može se povezati s Wio Terminalom.

#### Zadatak – povezivanje GPS senzora

Povežite GPS senzor.

![Grove GPS senzor](../../../../../translated_images/hr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Umetnite jedan kraj Grove kabela u utičnicu na GPS senzoru. Može se umetnuti samo u jednom smjeru.

1. Dok Wio Terminal nije povezan s računalom ni drugim izvorom napajanja, spojite drugi kraj Grove kabela u lijevu Grove utičnicu na Wio Terminalu, gledajući zaslon. To je utičnica najbliža gumbu za uključivanje.

    ![Grove GPS senzor povezan s lijevom utičnicom](../../../../../translated_images/hr/wio-gps-sensor.19fd52b81ce58095.webp)

1. Postavite GPS senzor tako da pričvršćena antena ima pogled na nebo – idealno pokraj otvorenog prozora ili na otvorenom. Lakše je dobiti jasniji signal ako ništa ne ometa antenu.

1. Sada možete povezati Wio Terminal s računalom.

1. GPS senzor ima 2 LED diode – plavu koja treperi pri prijenosu podataka i zelenu koja treperi svake sekunde pri primanju podataka sa satelita. Provjerite treperi li plava LED dioda kad uključite Wio Terminal. Nakon nekoliko minuta počet će treperiti zelena LED dioda. Ako se to ne dogodi, možda ćete morati premjestiti antenu.

## Programiranje GPS senzora

Sada se Wio Terminal može programirati za upotrebu priključenog GPS senzora.

### Zadatak – programiranje GPS senzora

Programirajte uređaj.

1. Izradite potpuno novi projekt za Wio Terminal pomoću PlatformIO-a. Nazovite taj projekt `gps-sensor`. Dodajte kôd u `setup` funkciju za konfiguriranje serijskog priključka.

1. Dodajte sljedeću direktivu include na početak `main.cpp` datoteke. Time se uključuje datoteka zaglavlja s funkcijama za konfiguriranje lijevog Grove priključka za UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Ispod toga dodajte sljedeći redak kôda kako biste deklarirali serijsku vezu s UART priključkom:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Morate dodati kôd za preusmjeravanje nekih internih rukovatelja signalima na ovaj serijski priključak. Dodajte sljedeći kôd ispod deklaracije `Serial3` :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. U `setup` funkciji, ispod mjesta na kojem je `Serial` priključak konfiguriran, konfigurirajte UART serijski priključak sljedećim kôdom:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Ispod ovog kôda u `setup` funkciji dodajte sljedeći kôd za povezivanje pina Grove sa serijskim priključkom:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Dodajte sljedeću funkciju prije `loop` funkcije kako biste poslali GPS podatke na serijski monitor:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. U `loop` funkciju dodajte sljedeći kôd za čitanje s UART serijskog priključka i ispis izlaza na serijski monitor:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Ovaj kôd čita s UART serijskog priključka. Funkcija `readStringUntil` čita do završnog znaka, u ovom slučaju znaka za novi redak. Time će se pročitati cijela NMEA rečenica (NMEA rečenice završavaju znakom za novi redak). Dok god se podaci mogu čitati s UART serijskog priključka, čitaju se i šalju na serijski monitor putem funkcije `printGPSData` . Kad više nema podataka za čitanje, funkcija `loop` odgađa izvršavanje na 1 sekundu (1.000 ms).

1. Izgradite kôd i prenesite ga na Wio Terminal.

1. Nakon prijenosa možete pratiti GPS podatke pomoću serijskog monitora.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Ovaj kôd možete pronaći u mapi [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Program GPS senzora uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->