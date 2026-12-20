# צילום תמונה - Wio Terminal

בחלק זה של השיעור תחברו מצלמה ל-Wio Terminal ותצלמו תמונות באמצעותה.

## חומרה

ל-Wio Terminal דרושה מצלמה.

המצלמה שבה תשתמשו היא [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). זוהי מצלמת 2 מגה־פיקסל המבוססת על חיישן התמונה OV2640. היא מתקשרת דרך ממשק SPI לצילום תמונות, ומשתמשת ב-I<sup>2</sup>C כדי להגדיר את החיישן.

## חיבור המצלמה

ל-ArduCam אין שקע Grove; במקום זאת, היא מתחברת לאפיקי SPI ו-I<sup>2</sup>C באמצעות פיני GPIO ב-Wio Terminal.

### משימה - חיבור המצלמה

חברו את המצלמה.

![חיישן ArduCam](../../../../../translated_images/he/arducam.20e4e4cbb2682965.webp)

1. יש לחבר את הפינים שבבסיס ה-ArduCam לפיני GPIO ב-Wio Terminal. כדי שיהיה קל יותר למצוא את הפינים הנכונים, הדביקו סביב הפינים את מדבקת פיני ה-GPIO שמגיעה עם Wio Terminal:

    ![Wio Terminal עם מדבקת פיני GPIO](../../../../../translated_images/he/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. חברו את החיבורים הבאים באמצעות חוטי מגשר:

    | פין ArduCAM | פין Wio Terminal | תיאור                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | בחירת שבב SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | פלט של הבקר, קלט של ההתקן ההיקפי ב-SPI |
    | MISO        | 21 (SPI_MISO)    | קלט של הבקר, פלט של ההתקן ההיקפי ב-SPI |
    | SCK         | 23 (SPI_SCLK)    | שעון טורי של SPI                        |
    | GND         | 6 (GND)          | הארקה - 0V                             |
    | VCC         | 4 (5V)           | ספק כוח 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C נתונים טוריים              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C שעון טורי             |

    ![Wio Terminal מחובר ל-ArduCam באמצעות חוטי מגשר](../../../../../translated_images/he/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    חיבורי GND ו-VCC מספקים ל-ArduCam מתח של 5V. היא פועלת במתח של 5V, בניגוד לחיישני Grove הפועלים במתח של 3V. המתח מגיע ישירות מחיבור ה-USB-C שמספק חשמל למכשיר.

    > 💁 בחיבור SPI, שמות הפינים המסומנים ב-ArduCam ושמות הפינים של Wio Terminal שבשימוש בקוד עדיין משתמשים בשיטת השמות הישנה. בהוראות שבשיעור הזה נשתמש בשיטת השמות החדשה, למעט במקרים שבהם שמות הפינים מופיעים בקוד.

1. כעת תוכלו לחבר את Wio Terminal למחשב.

## תכנות המכשיר לחיבור למצלמה

כעת אפשר לתכנת את Wio Terminal כדי להשתמש במצלמת ArduCAM המחוברת אליו.

### משימה - תכנות המכשיר לחיבור למצלמה

1. צרו פרויקט חדש לגמרי של Wio Terminal באמצעות PlatformIO. קראו לפרויקט הזה `fruit-quality-detector`. הוסיפו קוד בפונקציה `setup` כדי להגדיר את היציאה הטורית.

1. הוסיפו קוד לחיבור ל-WiFi, ושמרו את פרטי ההתחברות ל-WiFi בקובץ בשם `config.h`. אל תשכחו להוסיף את הספריות הדרושות לקובץ `platformio.ini` .

1. ספריית ArduCam אינה זמינה כספריית Arduino שאפשר להתקין מתוך הקובץ `platformio.ini` . במקום זאת, צריך להתקין אותה מקוד המקור שבדף GitHub שלהם. אפשר לעשות זאת באחת מהדרכים הבאות:

    * לשכפל את המאגר מ- [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * לעבור למאגר ב-GitHub בכתובת [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ולהוריד את הקוד כקובץ zip באמצעות לחיצה על הכפתור **Code** .

1. כל מה שצריך הוא את התיקייה `ArduCAM` מהקוד הזה. העתיקו את התיקייה כולה לתיקייה `lib` בפרויקט שלכם.

    > ⚠️ יש להעתיק את התיקייה כולה, כך שהקוד יימצא בתוך `lib/ArduCam`. אל תעתיקו רק את התוכן של התיקייה `ArduCam` לתוך התיקייה `lib` , אלא העתיקו את התיקייה כולה.

1. קוד ספריית ArduCam תומך בכמה סוגי מצלמות. סוג המצלמה שבה תרצו להשתמש מוגדר באמצעות דגלי מהדר - כך הספרייה שנבנית נשארת קטנה ככל האפשר, כי הקוד למצלמות שאינכם משתמשים בהן מוסר. כדי להגדיר את הספרייה עבור מצלמת OV2640, הוסיפו את השורה הבאה בסוף הקובץ `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    ההגדרה הזו קובעת שני דגלי מהדר:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. הוסיפו קובץ כותרת לתיקייה `src` בשם `camera.h`. הקובץ יכיל קוד לתקשורת עם המצלמה. הוסיפו לקובץ את הקוד הבא:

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

    זהו קוד ברמה נמוכה שמגדיר את המצלמה באמצעות ספריות ArduCam, ושולף תמונות לפי הצורך דרך אפיק SPI. הקוד הזה מיועד במיוחד ל-ArduCam, לכן אין צורך לדאוג בשלב זה לאופן פעולתו.

1. בקובץ `main.cpp`, הוסיפו את הקוד הבא מתחת להוראות ה- `include` האחרות, כדי לכלול את הקובץ החדש הזה וליצור מופע של מחלקת המצלמה:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    הקוד הזה יוצר `Camera` לשמירת התמונות כקובצי JPEG ברזולוציה של 640 על 480. אף שנתמכות גם רזולוציות גבוהות יותר (עד 3280x2464), מסווג התמונות פועל על תמונות קטנות בהרבה (227x227) ולכן אין צורך לצלם ולשלוח תמונות גדולות יותר.

1. הוסיפו מתחת לקוד הזה את הקוד הבא להגדרת פונקציה לאתחול המצלמה:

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

    הפונקציה `setupCamera` מתחילה בהגדרת פין בחירת שבב SPI (`PIN_SPI_SS`) למצב גבוה, וכך מגדירה את Wio Terminal כבקר SPI. לאחר מכן היא מאתחלת את אפיקי I<sup>2</sup>C ו-SPI. לבסוף, היא מאתחלת את מחלקת המצלמה, שמגדירה את הגדרות חיישן המצלמה ומוודאת שכל החיבורים תקינים.

1. קראו לפונקציה הזו בסוף הפונקציה `setup` :

    ```cpp
    setupCamera();
    ```

1. בנו והעלו את הקוד, ובדקו את הפלט בצג הטורי. אם מופיע `Error setting up the camera!` בדקו את החיווט וודאו שכל הכבלים מחברים את הפינים הנכונים ב-ArduCam לפיני GPIO הנכונים ב-Wio Terminal, ושכל חוטי המגשר מחוברים היטב.

## צילום תמונה

כעת אפשר לתכנת את Wio Terminal לצילום תמונה בלחיצת כפתור.

### משימה - צילום תמונה

1. מיקרו־בקרים מריצים את הקוד שלכם ללא הפסקה, ולכן קשה להפעיל פעולה כמו צילום תמונה בלי להגיב לחיישן. ב-Wio Terminal יש כפתורים, ולכן אפשר להגדיר שאחד מהם יפעיל את המצלמה. הוסיפו את הקוד הבא בסוף הפונקציה `setup` כדי להגדיר את כפתור C (שהוא אחד משלושת הכפתורים בחלק העליון, הקרוב ביותר למתג ההפעלה).

    ![כפתור C בחלק העליון, הקרוב ביותר למתג ההפעלה](../../../../../translated_images/he/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    המצב של `INPUT_PULLUP` הופך למעשה את הקלט. לדוגמה, בדרך כלל כפתור שולח אות נמוך כשלא לוחצים עליו, ואות גבוה כשלוחצים עליו. כאשר מגדירים אותו ל- `INPUT_PULLUP`, הוא שולח אות גבוה כשלא לוחצים עליו, ואות נמוך כשלוחצים עליו.

1. הוסיפו פונקציה ריקה שתגיב ללחיצה על הכפתור, לפני הפונקציה `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. קראו לפונקציה הזו במתודה `loop` כשלוחצים על הכפתור:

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

    המפתח הזה בודק אם הכפתור לחוץ. אם הוא לחוץ, הפונקציה `buttonPressed` נקראת, והלולאה מושהית למשך 2 שניות. כך ניתן זמן לשחרר את הכפתור, כדי שלחיצה ממושכת לא תזוהה פעמיים.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. הוסיפו את הקוד הבא לפונקציה `buttonPressed` :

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

    הקוד הזה מתחיל את צילום התמונה במצלמה באמצעות הקריאה `startCapture`. חומרת המצלמה אינה פועלת כך שהיא מחזירה נתונים בעת בקשה; במקום זאת, שולחים הוראה להתחיל בצילום, והמצלמה מצלמת ברקע, ממירה את התמונה ל-JPEG ושומרת אותה במאגר מקומי בתוך המצלמה. הקריאה `captureReady` בודקת אם צילום התמונה הסתיים.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. בנו והעלו את הקוד, ובדקו את הפלט בצג הטורי. בכל פעם שתלחצו על כפתור C, תצולם תמונה וגודל התמונה יישלח לצג הטורי.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    לתמונות שונות יהיו גדלים שונים. הן נדחסות כקובצי JPEG, וגודלו של קובץ JPEG ברזולוציה מסוימת תלוי בתוכן התמונה.

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 צילמתם בהצלחה תמונות באמצעות Wio Terminal.

## אופציונלי - אימות תמונות המצלמה באמצעות כרטיס SD

הדרך הקלה ביותר לצפות בתמונות שצולמו במצלמה היא לשמור אותן בכרטיס SD שב-Wio Terminal, ואז לצפות בהן במחשב. בצעו את השלב הזה אם יש לכם כרטיס microSD פנוי, ובמחשב יש שקע לכרטיס microSD או מתאם.

Wio Terminal תומך רק בכרטיסי microSD בנפח של עד 16GB. אם יש לכם כרטיס SD גדול יותר, הוא לא יעבוד.

### משימה - אימות תמונות המצלמה באמצעות כרטיס SD

1. פרמטו כרטיס microSD במערכת הקבצים FAT32 או exFAT באמצעות היישום המתאים במחשב (Disk Utility ב-macOS, סייר הקבצים ב-Windows או כלי שורת הפקודה ב-Linux)

1. הכניסו את כרטיס ה-microSD לשקע שמתחת למתג ההפעלה. דחפו אותו פנימה עד הסוף, עד שיישמע קליק והוא יישאר במקומו. ייתכן שתצטרכו לדחוף אותו באמצעות ציפורן או כלי דק.

1. הוסיפו את הוראות ה-include הבאות בראש הקובץ `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. הוסיפו את הפונקציה הבאה לפני הפונקציה `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    הקוד הזה מגדיר את כרטיס ה-SD באמצעות אפיק SPI.

1. קראו לפונקציה הזו מתוך הפונקציה `setup` :

    ```cpp
    setupSDCard();
    ```

1. הוסיפו את הקוד הבא מעל הפונקציה `buttonPressed` :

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

    הקוד הזה מגדיר משתנה גלובלי למספר הקבצים. הוא משמש בשמות קובצי התמונות, כדי שאפשר יהיה לצלם תמונות מרובות עם שמות קבצים שעולים במספרם - `1.jpg`, `2.jpg` וכן הלאה.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. קראו לפונקציה `saveToSDCard` מתוך הפונקציה `buttonPressed` . הקריאה צריכה להופיע **לפני** מחיקת המאגר:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. בנו והעלו את הקוד, ובדקו את הפלט בצג הטורי. בכל פעם שתלחצו על כפתור C, תצולם תמונה והיא תישמר בכרטיס ה-SD.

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

1. כבו את המכשיר כדי להוציא את כרטיס ה-microSD: דחפו אותו מעט פנימה ושחררו, והוא יקפוץ החוצה. ייתכן שתצטרכו להשתמש בכלי דק. הכניסו את כרטיס ה-microSD למחשב כדי לצפות בתמונות.

    ![תמונה של בננה שצולמה באמצעות ArduCam](../../../../../translated_images/he/banana-arducam.be1b32d4267a8194.webp)

    > 💁 ייתכן שיהיה צורך לצלם כמה תמונות עד שאיזון הלבן של המצלמה יתכוונן. אפשר להבחין בכך לפי צבע התמונות שצולמו: הצבע של התמונות הראשונות עשוי להיראות לא תקין. תמיד אפשר לעקוף את הבעיה על ידי שינוי הקוד כך שיצלם כמה תמונות שמתעלמים מהן בפונקציה `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->