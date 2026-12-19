# יצירת מחשב וירטואלי שבו פועל IoT Edge

ב-Azure אפשר ליצור מחשב וירטואלי — מחשב בענן שאפשר להגדיר כרצונכם ולהריץ בו תוכנות משלכם.

> 💁 אפשר לקרוא עוד על מחשבים וירטואליים בדף [מחשב וירטואלי בוויקיפדיה](https://wikipedia.org/wiki/Virtual_machine).

## משימה — הגדרת מחשב וירטואלי של IoT Edge

1. הפעילו את הפקודה הבאה כדי ליצור VM שבו Azure IoT Edge כבר מותקן מראש:

    ```sh
    az deployment group create \
                --resource-group fruit-quality-detector \
                --template-uri https://raw.githubusercontent.com/Azure/iotedge-vm-deploy/1.2.0/edgeDeploy.json \
                --parameters dnsLabelPrefix=<vm_name> \
                --parameters adminUsername=<username> \
                --parameters deviceConnectionString="<connection_string>" \
                --parameters authenticationType=password \
                --parameters adminPasswordOrKey="<password>"
    ```

    החליפו את `<vm_name>` בשם למחשב הווירטואלי הזה. השם צריך להיות ייחודי בכל העולם, לכן השתמשו במשהו כמו `fruit-quality-detector-vm-` ובסוף הוסיפו את שמכם או ערך אחר.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. כדי להפעיל ממנו את מסווג התמונות, תזדקקו לכתובת ה-IP או לשם ה-DNS של ה-VM. הפעילו את הפקודה הבאה כדי לקבל אותם:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    העתיקו את הערך של השדה `PublicIps` או של השדה `Fqdns` .

1. השימוש ב-VM עולה כסף. בעת כתיבת הדברים, השימוש ב-VM מסוג DS1 עולה בערך $0.06 לשעה. כדי לצמצם עלויות, עליכם לכבות את ה-VM כשאינכם משתמשים בו ולמחוק אותו כשתסיימו את הפרויקט הזה.

    אפשר להגדיר את ה-VM כך שייכבה אוטומטית בשעה מסוימת מדי יום. כך, אם תשכחו לכבות אותו, לא תחויבו עבור זמן ארוך יותר מזה שעד הכיבוי האוטומטי. השתמשו בפקודה הבאה כדי להגדיר זאת:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    החליפו את `<vm_name>` בשם המחשב הווירטואלי שלכם.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. מסווג התמונות שלכם יפעל בהתקן הקצה הזה ויאזין ביציאה 80 ((יציאת HTTP הסטנדרטית)). כברירת מחדל, יציאות נכנסות חסומות במחשבים וירטואליים, ולכן תצטרכו להפעיל את יציאה 80. מפעילים יציאות בקבוצות אבטחת רשת, ולכן תחילה עליכם לדעת מה שם קבוצת אבטחת הרשת של ה-VM שלכם. תוכלו למצוא אותו באמצעות הפקודה הבאה:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    העתיקו את הערך של השדה `Name` .

1. הפעילו את הפקודה הבאה כדי להוסיף כלל לפתיחת יציאה 80 בקבוצת אבטחת הרשת:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    החליפו את `<nsg name>` בשם קבוצת אבטחת הרשת מהשלב הקודם.

### משימה — ניהול ה-VM כדי לצמצם עלויות

1. כשאינכם משתמשים ב-VM, עליכם לכבות אותו. כדי לכבות את ה-VM, השתמשו בפקודה הבאה:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    החליפו את `<vm_name>` בשם המחשב הווירטואלי שלכם.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. כדי להפעיל מחדש את ה-VM, השתמשו בפקודה הבאה:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    החליפו את `<vm_name>` בשם המחשב הווירטואלי שלכם.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->