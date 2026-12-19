# Przechwytywanie obrazu — Wio Terminal

W tej części lekcji podłączysz aparat do urządzenia Wio Terminal i przechwycisz za jego pomocą obrazy.

## Sprzęt

Do urządzenia Wio Terminal trzeba podłączyć aparat.

Używany aparat to [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). To aparat o rozdzielczości 2 megapikseli, oparty na przetworniku obrazu OV2640. Do przechwytywania obrazów komunikuje się przez interfejs SPI i wykorzystuje I<sup>2</sup>C do konfiguracji przetwornika.

## Podłącz aparat

ArduCam nie ma gniazda Grove, zamiast tego podłącza się ją do magistral SPI i I<sup>2</sup>C za pośrednictwem pinów GPIO urządzenia Wio Terminal.

### Zadanie — podłącz aparat

Podłącz aparat.

![Przetwornik ArduCam](../../../../../translated_images/pl/arducam.20e4e4cbb2682965.webp)

1. Piny u podstawy ArduCam należy podłączyć do pinów GPIO urządzenia Wio Terminal. Aby łatwiej znaleźć właściwe piny, naklej wokół nich naklejkę z oznaczeniami pinów GPIO dołączoną do urządzenia Wio Terminal:

    ![Wio Terminal z naklejką z oznaczeniami pinów GPIO](../../../../../translated_images/pl/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Za pomocą przewodów połączeniowych wykonaj następujące połączenia:

    | Pin ArduCAM | Pin Wio Terminal | Opis                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Wybór układu SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Wyjście kontrolera SPI, wejście urządzenia peryferyjnego |
    | MISO        | 21 (SPI_MISO)    | Wejście kontrolera SPI, wyjście urządzenia peryferyjnego |
    | SCK         | 23 (SPI_SCLK)    | Zegar szeregowy SPI                        |
    | GND         | 6 (GND)          | Masa — 0 V                             |
    | VCC         | 4 (5V)           | Zasilanie 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C — dane szeregowe              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C — zegar szeregowy             |

    ![Wio Terminal podłączony do ArduCam za pomocą przewodów połączeniowych](../../../../../translated_images/pl/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Połączenia GND i VCC zapewniają zasilanie 5 V dla ArduCam. Urządzenie działa przy napięciu 5 V, w przeciwieństwie do czujników Grove, które działają przy napięciu 3 V. Zasilanie jest pobierane bezpośrednio ze złącza USB-C, które zasila urządzenie.

    > 💁 W przypadku połączenia SPI oznaczenia pinów ArduCam i nazwy pinów Wio Terminal używane w kodzie nadal korzystają ze starego nazewnictwa. W instrukcjach tej lekcji będzie używane nowe nazewnictwo, z wyjątkiem nazw pinów występujących w kodzie.

1. Możesz teraz podłączyć Wio Terminal do komputera.

## Zaprogramuj urządzenie, aby połączyć je z aparatem

Możesz teraz zaprogramować Wio Terminal do obsługi podłączonego aparatu ArduCAM.

### Zadanie — zaprogramuj urządzenie, aby połączyć je z aparatem

1. Utwórz zupełnie nowy projekt Wio Terminal w PlatformIO. Nazwij ten projekt `fruit-quality-detector`. Dodaj kod w `setup` funkcji, aby skonfigurować port szeregowy.

1. Dodaj kod do połączenia z Wi-Fi, umieszczając dane logowania do swojej sieci Wi-Fi w pliku o nazwie `config.h`. Pamiętaj, aby dodać wymagane biblioteki do pliku `platformio.ini` .

1. Biblioteka ArduCam nie jest dostępna jako biblioteka Arduino, którą można zainstalować z pliku `platformio.ini` . Zamiast tego trzeba ją zainstalować ze źródeł z repozytorium GitHub. Możesz to zrobić na dwa sposoby:

    * Sklonuj repozytorium z [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Przejdź do repozytorium w GitHub pod adresem [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) i pobierz kod jako plik ZIP za pomocą przycisku **Code** .

1. Potrzebujesz tylko folderu `ArduCAM` z tego kodu. Skopiuj cały folder do folderu `lib` w swoim projekcie.

    > ⚠️ Należy skopiować cały folder, aby kod znajdował się w `lib/ArduCam`. Nie kopiuj tylko zawartości folderu `ArduCam` do folderu `lib` , lecz skopiuj cały folder.

1. Kod biblioteki ArduCam obsługuje wiele typów aparatów. Typ aparatu, którego chcesz używać, określa się za pomocą flag kompilatora — dzięki temu skompilowana biblioteka jest jak najmniejsza, ponieważ usuwany jest kod aparatów, których nie używasz. Aby skonfigurować bibliotekę do obsługi aparatu OV2640, dodaj poniższy kod na końcu pliku `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Ustawia to 2 flagi kompilatora:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Dodaj plik nagłówkowy do folderu `src` o nazwie `camera.h`. Będzie on zawierał kod do komunikacji z aparatem. Dodaj do tego pliku następujący kod:

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    To niskopoziomowy kod, który konfiguruje aparat za pomocą bibliotek ArduCam i w razie potrzeby pobiera obrazy przez magistralę SPI. Kod jest przeznaczony specjalnie dla ArduCam, więc na tym etapie nie musisz się martwić, jak działa.

1. W pliku `main.cpp`dodaj poniższy kod pod pozostałymi instrukcjami `include` , aby dołączyć ten nowy plik i utworzyć instancję klasy aparatu:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Tworzy to obiekt `Camera` zapisujący obrazy jako pliki JPEG o rozdzielczości 640 na 480. Obsługiwane są również wyższe rozdzielczości (do 3280x2464), ale klasyfikator obrazów działa na znacznie mniejszych obrazach (227x227) , więc nie ma potrzeby przechwytywania i wysyłania większych obrazów.

1. Dodaj poniższy kod, aby zdefiniować funkcję konfigurującą aparat:

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    Ta `setupCamera` funkcja rozpoczyna od skonfigurowania pinu wyboru układu SPI (`PIN_SPI_SS`) jako stanu wysokiego, dzięki czemu Wio Terminal staje się kontrolerem SPI. Następnie uruchamia magistrale I<sup>2</sup>C i SPI. Na koniec inicjuje klasę aparatu, która konfiguruje ustawienia przetwornika obrazu i sprawdza, czy wszystko jest prawidłowo podłączone.

1. Wywołaj tę funkcję na końcu funkcji `setup` :

    ```cpp
    setupCamera();
    ```

1. Skompiluj i wgraj ten kod, a następnie sprawdź dane wyjściowe w monitorze portu szeregowego. Jeśli zobaczysz `Error setting up the camera!` , sprawdź okablowanie, aby upewnić się, że wszystkie przewody łączą właściwe piny ArduCam z odpowiednimi pinami GPIO urządzenia Wio Terminal i że wszystkie przewody połączeniowe są prawidłowo osadzone.

## Przechwyć obraz

Możesz teraz zaprogramować Wio Terminal tak, aby przechwytywał obraz po naciśnięciu przycisku.

### Zadanie — przechwyć obraz

1. Mikrokontrolery stale wykonują kod, więc wyzwolenie działania, takiego jak zrobienie zdjęcia, bez reagowania na czujnik nie jest łatwe. Wio Terminal ma przyciski, dlatego można skonfigurować aparat tak, aby jego działanie wyzwalał jeden z nich. Dodaj poniższy kod na końcu funkcji `setup` aby skonfigurować przycisk C (jednego z trzech przycisków u góry, tego położonego najbliżej przełącznika zasilania).

    ![Przycisk C u góry, położony najbliżej przełącznika zasilania](../../../../../translated_images/pl/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Tryb `INPUT_PULLUP` zasadniczo odwraca sygnał wejściowy. Zwykle przycisk wysyła niski sygnał, gdy nie jest naciśnięty, i wysoki sygnał, gdy jest naciśnięty. Po ustawieniu `INPUT_PULLUP`przycisk wysyła wysoki sygnał, gdy nie jest naciśnięty, i niski sygnał, gdy jest naciśnięty.

1. Dodaj pustą funkcję obsługującą naciśnięcie przycisku przed funkcją `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Wywołaj tę funkcję w metodzie `loop` po naciśnięciu przycisku:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    Ten kod sprawdza, czy przycisk jest naciśnięty. Jeśli tak, wywoływana jest funkcja `buttonPressed` , a pętla jest wstrzymywana na 2 sekundy. Daje to czas na zwolnienie przycisku, aby jego dłuższe przytrzymanie nie zostało zarejestrowane dwukrotnie.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Dodaj poniższy kod do funkcji `buttonPressed` :

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    Ten kod rozpoczyna przechwytywanie obrazu przez wywołanie `startCapture`. Sprzęt aparatu nie działa w ten sposób, że zwraca dane na żądanie. Zamiast tego wysyłasz instrukcję rozpoczęcia przechwytywania, a aparat przechwytuje obraz w tle, konwertuje go do formatu JPEG i zapisuje w lokalnym buforze samego aparatu. Wywołanie `captureReady` sprawdza następnie, czy przechwytywanie obrazu zostało zakończone.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Skompiluj i wgraj ten kod, a następnie sprawdź dane wyjściowe w monitorze portu szeregowego. Za każdym razem, gdy naciśniesz przycisk C, zostanie przechwycony obraz, a rozmiar obrazu zostanie wyświetlony w monitorze portu szeregowego.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Różne obrazy będą miały różne rozmiary. Są kompresowane jako pliki JPEG, a rozmiar pliku JPEG dla danej rozdzielczości zależy od zawartości obrazu.

> 💁 Ten kod znajdziesz w folderze [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Udało Ci się przechwycić obrazy za pomocą urządzenia Wio Terminal.

## Opcjonalnie — zweryfikuj obrazy z aparatu za pomocą karty SD

Najprostszym sposobem wyświetlenia obrazów przechwyconych przez aparat jest zapisanie ich na karcie SD w urządzeniu Wio Terminal, a następnie obejrzenie ich na komputerze. Wykonaj ten krok, jeśli masz zapasową kartę microSD oraz gniazdo kart microSD w komputerze lub adapter.

Wio Terminal obsługuje karty microSD o pojemności do 16 GB. Większa karta SD nie będzie działać.

### Zadanie — zweryfikuj obrazy z aparatu za pomocą karty SD

1. Sformatuj kartę microSD w systemie FAT32 lub exFAT, korzystając z odpowiedniej aplikacji na komputerze (Narzędzie Disk Utility w systemie macOS, Eksplorator plików w systemie Windows lub narzędzia wiersza poleceń w systemie Linux)

1. Włóż kartę microSD do gniazda tuż pod przełącznikiem zasilania. Wsuń ją do końca, aż kliknie i pozostanie na miejscu. Być może trzeba będzie docisnąć ją paznokciem lub cienkim narzędziem.

1. Dodaj poniższe instrukcje include na początku pliku `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Dodaj poniższą funkcję przed funkcją `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Konfiguruje ona kartę SD za pomocą magistrali SPI.

1. Wywołaj ją z funkcji `setup` :

    ```cpp
    setupSDCard();
    ```

1. Dodaj poniższy kod przed funkcją `buttonPressed` :

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    Definiuje on globalną zmienną przechowującą licznik plików. Służy ona do tworzenia nazw plików obrazów, dzięki czemu można przechwytywać wiele obrazów i nadawać im kolejne nazwy — `1.jpg`, `2.jpg` i tak dalej.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Wywołaj funkcję `saveToSDCard` z funkcji `buttonPressed` . Wywołanie powinno nastąpić **przed** usunięciem bufora:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Skompiluj i wgraj ten kod, a następnie sprawdź dane wyjściowe w monitorze portu szeregowego. Za każdym razem, gdy naciśniesz przycisk C, obraz zostanie przechwycony i zapisany na karcie SD.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. Odłącz kartę microSD i wysuń ją, lekko wciskając, a następnie zwalniając — karta wyskoczy. Być może trzeba będzie użyć cienkiego narzędzia. Włóż kartę microSD do komputera, aby obejrzeć obrazy.

    ![Zdjęcie banana przechwycone za pomocą ArduCam](../../../../../translated_images/pl/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Może być potrzebne przechwycenie kilku obrazów, zanim aparat dostosuje balans bieli. Zauważysz to po kolorach przechwyconych obrazów — pierwsze mogą mieć nieprawidłowe barwy. Możesz temu zaradzić, zmieniając kod tak, aby przechwycić kilka obrazów, które zostaną pominięte w funkcji `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->