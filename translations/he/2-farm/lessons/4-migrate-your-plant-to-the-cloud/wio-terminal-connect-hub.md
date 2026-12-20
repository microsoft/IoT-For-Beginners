# חיבור מכשיר ה-IoT שלך לענן - Wio Terminal

בחלק זה של השיעור תחברו את Wio Terminal ל-IoT Hub שלכם, כדי לשלוח נתוני טלמטריה ולקבל פקודות.

## חיבור המכשיר ל-IoT Hub

השלב הבא הוא לחבר את המכשיר ל-IoT Hub.

### משימה - התחברות ל-IoT Hub

1. פתח את ה `soil-moisture-sensor` פרויקט ב-VS Code

1. פתח את ה `platformio.ini` קובץ. הסר את התלות ב- `knolleary/PubSubClient` ספרייה. היא שימשה להתחברות למתווך MQTT ציבורי, ואינה נחוצה כדי להתחבר ל-IoT Hub.

1. הוסף את התלויות הבאות בספריות:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    ה `Seeed Arduino RTC` ספרייה מספקת קוד לאינטראקציה עם שעון זמן אמת ב-Wio Terminal, המשמש למעקב אחר השעה. שאר הספריות מאפשרות למכשיר ה-IoT שלך להתחבר ל-IoT Hub.

1. הוסף את הקוד הבא לתחתית קובץ ה `platformio.ini` קובץ:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    הדבר מגדיר דגל מהדר הדרוש בעת הידור של קוד Arduino IoT Hub.

1. פתח את ה `config.h` קובץ הכותרת. הסר את כל הגדרות MQTT והוסף את הקבוע הבא עבור מחרוזת החיבור של המכשיר:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    החלף את `<connection string>` במחרוזת החיבור של המכשיר שהעתקת קודם.

1. החיבור ל-IoT Hub משתמש באסימון מבוסס-זמן. פירוש הדבר הוא שמכשיר ה-IoT צריך לדעת מה השעה הנוכחית. בניגוד למערכות הפעלה כמו Windows, macOS או Linux, מיקרו-בקרים אינם מסנכרנים את השעה הנוכחית באופן אוטומטי דרך האינטרנט. לכן יהיה עליך להוסיף קוד שיקבל את השעה הנוכחית משרת [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) לאחר קבלת השעה, אפשר לאחסן אותה בשעון זמן אמת ב-Wio Terminal, וכך לאפשר בקשת השעה הנכונה במועד מאוחר יותר, בהנחה שהמכשיר לא יאבד מתח. הוסף קובץ חדש בשם `ntp.h` עם הקוד הבא:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    פרטי הקוד הזה חורגים מתחום השיעור. הוא מגדיר פונקציה בשם `initTime` שמקבלת את השעה הנוכחית משרת NTP ומשתמשת בה כדי לכוון את השעון ב-Wio Terminal.

1. פתח את ה `main.cpp` קובץ והסר את כל קוד ה-MQTT, כולל קובץ הכותרת `PubSubClient.h` ‎, ההצהרה על המשתנה `PubSubClient` ‎, ה `reconnectMQTTClient` ו- `createMQTTClient` מתודות, וכן כל קריאה למשתנים ולמתודות אלה. קובץ זה צריך להכיל רק קוד להתחברות ל-WiFi, לקבלת נתוני לחות הקרקע וליצירת מסמך JSON עם הנתונים.

1. הוסף את הוראות ה `#include` בראש קובץ ה `main.cpp` כדי לכלול קובצי כותרת עבור ספריות IoT Hub ועבור הגדרת השעה:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. הוסף את הקריאה הבאה לסוף הפונקציה `setup` כדי להגדיר את השעה הנוכחית:

    ```cpp
    initTime();
    ```

1. הוסף את הצהרת המשתנה הבאה בראש הקובץ, ממש מתחת להוראות ה-include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    הדבר מצהיר על `IOTHUB_DEVICE_CLIENT_LL_HANDLE`‎, ידית לחיבור ל-IoT Hub.

1. מתחת לכך, הוסף את הקוד הבא:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    הקוד הזה מצהיר על פונקציית callback שתיקרא כאשר מצב החיבור ל-IoT Hub ישתנה, למשל בעת התחברות או התנתקות. המצב נשלח ליציאה הטורית.

1. מתחת לכך, הוסף פונקציה להתחברות ל-IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    הקוד הזה מאתחל את קוד ספריית IoT Hub, ואז יוצר חיבור באמצעות מחרוזת החיבור שבקובץ הכותרת `config.h` ‎. החיבור הזה מבוסס על MQTT. אם החיבור נכשל, הודעה על כך נשלחת ליציאה הטורית — אם תראה זאת בפלט, בדוק את מחרוזת החיבור. לבסוף, מוגדרת פונקציית callback של מצב החיבור.

1. קרא לפונקציה הזאת בפונקציית `setup` מתחת לקריאה ל- `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. בדומה ללקוח MQTT, הקוד הזה פועל בשרשור יחיד ולכן יש לתת לו זמן לעבד הודעות שנשלחות מהרכזת ואליה. הוסף את הקוד הבא בראש פונקציית ה `loop` כדי לעשות זאת:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. בנה והעלה את הקוד הזה. תראה את החיבור בצג הטורי:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    בפלט אפשר לראות את שליפת זמן ה-NTP, ולאחריה את התחברות לקוח המכשיר. החיבור עשוי להימשך כמה שניות, ולכן ייתכן שתראה בפלט את לחות הקרקע בזמן שהמכשיר מתחבר.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## שליחת טלמטריה

כעת, כשהמכשיר מחובר, אפשר לשלוח טלמטריה ל-IoT Hub במקום למתווך MQTT.

### משימה - שליחת טלמטריה

1. הוסף את הפונקציה הבאה מעל הפונקציה `setup` ‎:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    הקוד הזה יוצר הודעת IoT Hub ממחרוזת שמועברת כפרמטר, שולח אותה לרכזת ואז מנקה את אובייקט ההודעה.

1. קרא לקוד הזה בפונקציה `loop` ‎, מיד אחרי השורה שבה נתוני הטלמטריה נשלחים ליציאה הטורית:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## טיפול בפקודות

המכשיר שלך צריך לטפל בפקודה מקוד השרת כדי לשלוט בממסר. הפקודה נשלחת כבקשת מתודה ישירה.

## משימה - טיפול בבקשת מתודה ישירה

1. הוסף את הקוד הבא לפני הפונקציה `connectIoTHub` ‎:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    הקוד הזה מגדיר מתודת callback שספריית IoT Hub יכולה לקרוא כאשר היא מקבלת בקשת מתודה ישירה. המתודה שהתבקשה מופיעה בפרמטר `method_name` ‎. הפונקציה הזאת מדפיסה את שם המתודה שנקראה ליציאה הטורית, ואז מפעילה או מכבה את הממסר בהתאם לשם המתודה.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. הוסף את הקוד הבא לסוף הפונקציה `directMethodCallback` ‎:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    בקשות למתודות ישירות צריכות לקבל תגובה, והתגובה מורכבת משני חלקים — תגובה כטקסט וקוד החזרה. הקוד הזה ייצור תוצאה כמסמך JSON הבא:

    ```JSON
    {
        "Result": ""
    }
    ```

    לאחר מכן, היא מועתקת לפרמטר `response` ‎, וגודל התגובה מוגדר בפרמטר `response_size` ‎. הקוד הזה מחזיר לאחר מכן `IOTHUB_CLIENT_OK` כדי לציין שהמתודה טופלה בהצלחה.

1. חבר את ה-callback על ידי הוספת הקוד הבא לסוף הפונקציה `connectIoTHub` ‎:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. הפונקציה `loop` תקרא לפונקציה `IoTHubDeviceClient_LL_DoWork` כדי לעבד אירועים שנשלחו על ידי IoT Hub. היא נקראת רק כל 10 שניות בגלל ה `delay`‎, כלומר מתודות ישירות מעובדות רק כל 10 שניות. כדי לייעל זאת, אפשר לממש את ההשהיה של 10 השניות כהשהיות קצרות רבות, תוך קריאה ל- `IoTHubDeviceClient_LL_DoWork` בכל פעם. לשם כך, הוסף את הקוד הבא מעל הפונקציה `loop` ‎:

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    הקוד הזה יבצע לולאה חוזרת, יקרא ל- `IoTHubDeviceClient_LL_DoWork` וישהה למשך 100 אלפיות השנייה בכל פעם. הוא יעשה זאת פעמים רבות ככל שיידרש כדי להשהות למשך פרק הזמן שצוין בפרמטר  `delay_time` ‎. פירוש הדבר הוא שהמכשיר ממתין לכל היותר 100 אלפיות השנייה לפני עיבוד בקשות למתודות ישירות.

1. בפונקציה `loop` ‎, הסר את הקריאה ל- `IoTHubDeviceClient_LL_DoWork`‎, והחלף את הקריאה ל- `delay(10000)` בקריאה הבאה לפונקציה החדשה הזאת:

    ```cpp
    work_delay(10000);
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [הקוד/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 התוכנית של חיישן לחות הקרקע שלך מחוברת ל-IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->