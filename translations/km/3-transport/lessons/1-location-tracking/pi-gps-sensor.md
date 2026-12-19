# អានទិន្នន័យ GPS - Raspberry Pi

ក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងបន្ថែមឧបករណ៍ចាប់សញ្ញា GPS ទៅ Raspberry Pi របស់អ្នក ហើយអានតម្លៃពីវា។

## ផ្នែករឹង

Raspberry Pi ត្រូវការឧបករណ៍ចាប់សញ្ញា GPS។

ឧបករណ៍ចាប់សញ្ញាដែលអ្នកនឹងប្រើគឺ [ឧបករណ៍ចាប់សញ្ញា Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). ឧបករណ៍ចាប់សញ្ញានេះអាចភ្ជាប់ទៅប្រព័ន្ធ GPS ច្រើន ដើម្បីកំណត់ទីតាំងបានលឿន និងត្រឹមត្រូវ។ ឧបករណ៍ចាប់សញ្ញានេះមានពីរផ្នែក គឺគ្រឿងអេឡិចត្រូនិកស្នូលរបស់ឧបករណ៍ចាប់សញ្ញា និងអង់តែនខាងក្រៅដែលភ្ជាប់ដោយខ្សែស្តើង ដើម្បីទទួលរលកវិទ្យុពីផ្កាយរណប។

នេះជាឧបករណ៍ចាប់សញ្ញា UART ដូច្នេះវាបញ្ជូនទិន្នន័យ GPS តាម UART។

## ភ្ជាប់ឧបករណ៍ចាប់សញ្ញា GPS

អាចភ្ជាប់ឧបករណ៍ចាប់សញ្ញា Grove GPS ទៅ Raspberry Pi បាន។

### កិច្ចការ - ភ្ជាប់ឧបករណ៍ចាប់សញ្ញា GPS

ភ្ជាប់ឧបករណ៍ចាប់សញ្ញា GPS។

![ឧបករណ៍ចាប់សញ្ញា Grove GPS](../../../../../translated_images/km/grove-gps-sensor.247943bf69b03f0d.webp)

1. ដោតចុងម្ខាងនៃខ្សែ Grove ទៅក្នុងរន្ធនៅលើឧបករណ៍ចាប់សញ្ញា GPS។ អាចដោតបានតែទិសមួយប៉ុណ្ណោះ។

1. នៅពេល Raspberry Pi បិទ សូមភ្ជាប់ចុងម្ខាងទៀតនៃខ្សែ Grove ទៅរន្ធ UART ដែលមានស្លាក **UART** នៅលើ Grove Base hat ដែលភ្ជាប់ទៅ Pi។ រន្ធនេះស្ថិតនៅជួរកណ្ដាល ខាងដែលនៅជិតរន្ធដោតកាត SD និងនៅចុងម្ខាងទៀតពីរន្ធ USB និងរន្ធ Ethernet។

    ![ឧបករណ៍ចាប់សញ្ញា Grove GPS បានភ្ជាប់ទៅរន្ធ UART](../../../../../translated_images/km/pi-gps-sensor.1f99ee2b2f652891.webp)

1. ដាក់ឧបករណ៍ចាប់សញ្ញា GPS ដោយឱ្យអង់តែនដែលភ្ជាប់មកជាមួយអាចទទួលសញ្ញាពីមេឃបាន ដោយល្អបំផុតគឺនៅជិតបង្អួចដែលបើក ឬនៅខាងក្រៅ។ ការទទួលសញ្ញាឱ្យច្បាស់កាន់តែងាយស្រួល ប្រសិនបើគ្មានអ្វីរាំងផ្លូវអង់តែន។

## សរសេរកម្មវិធីសម្រាប់ឧបករណ៍ចាប់សញ្ញា GPS

ឥឡូវនេះ អាចសរសេរកម្មវិធី Raspberry Pi ឱ្យប្រើឧបករណ៍ចាប់សញ្ញា GPS ដែលបានភ្ជាប់បានហើយ។

### កិច្ចការ - សរសេរកម្មវិធីសម្រាប់ឧបករណ៍ចាប់សញ្ញា GPS

សរសេរកម្មវិធីសម្រាប់ឧបករណ៍។

1. បើក Pi ហើយរង់ចាំឱ្យវាចាប់ផ្ដើម

1. ឧបករណ៍ចាប់សញ្ញា GPS មានអំពូល LED 2 គឺអំពូល LED ពណ៌ខៀវដែលភ្លឹបភ្លែតនៅពេលបញ្ជូនទិន្នន័យ និងអំពូល LED ពណ៌បៃតងដែលភ្លឹបភ្លែតរៀងរាល់វិនាទី នៅពេលទទួលទិន្នន័យពីផ្កាយរណប។ ត្រូវប្រាកដថាអំពូល LED ពណ៌ខៀវកំពុងភ្លឹបភ្លែតនៅពេលអ្នកបើក Pi។ បន្ទាប់ពីពីរបីនាទី អំពូល LED ពណ៌បៃតងនឹងភ្លឹបភ្លែត ប្រសិនបើមិនដូច្នោះទេ អ្នកប្រហែលជាត្រូវប្ដូរទីតាំងអង់តែន។

1. បើក VS Code ដោយផ្ទាល់នៅលើ Pi ឬភ្ជាប់តាមរយៈផ្នែកបន្ថែម Remote SSH។

    > ⚠️ អ្នកអាចយោងទៅ [ការណែនាំអំពីការរៀបចំ និងបើកដំណើរការ VS Code ក្នុងមេរៀនទី 1 ប្រសិនបើចាំបាច់](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. នៅក្នុង Raspberry Pi ជំនាន់ថ្មីៗដែលគាំទ្រ Bluetooth មានការប៉ះទង្គិចគ្នារវាងច្រកសៀរៀលដែលប្រើសម្រាប់ Bluetooth និងច្រកដែលប្រើដោយរន្ធ Grove UART។ ដើម្បីដោះស្រាយបញ្ហានេះ សូមធ្វើដូចខាងក្រោម៖

    1. ពីស្ថានីយ VS Code កែសម្រួលឯកសារ `/boot/config.txt` ដោយប្រើ `nano`ដែលជាកម្មវិធីកែសម្រួលអត្ថបទក្នុងស្ថានីយដែលមានស្រាប់ ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

        ```sh
        sudo nano /boot/config.txt
        ```

        > មិនអាចកែសម្រួលឯកសារនេះដោយប្រើ VS Code បានទេ ព្រោះអ្នកត្រូវកែសម្រួលវាដោយប្រើ `sudo` សិទ្ធិ ដែលជាសិទ្ធិកម្រិតខ្ពស់។ VS Code មិនដំណើរការដោយប្រើសិទ្ធិនេះទេ។

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        អ្នកអាចបិទភ្ជាប់ដោយប្រើផ្លូវកាត់ក្តារចុចធម្មតាសម្រាប់ឧបករណ៍របស់អ្នក (`Ctrl+v` នៅលើ Windows, Linux ឬ Raspberry Pi OS, `Cmd+v` នៅលើ macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. ឯកសារនេះមានគូ/តម្លៃជាច្រើនដែលបំបែកដោយដកឃ្លា។ លុបគូ/តម្លៃណាមួយសម្រាប់សោ `console`. ពួកវាប្រហែលជាមានរូបរាងដូចនេះ៖

        ```output
        console=serial0,115200 console=tty1 
        ```

        អ្នកអាចប្រើគ្រាប់ចុចទស្សន៍ទ្រនិចដើម្បីរុករកទៅកាន់ធាតុទាំងនេះ បន្ទាប់មកលុបដោយប្រើគ្រាប់ចុច `del` ឬ `backspace` ធម្មតា។

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        កំណែថ្មីនឹងមានដូចនេះ៖

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. អនុវត្តតាមជំហានខាងលើ ដើម្បីរក្សាទុកឯកសារនេះ ហើយចេញពី nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. ពីស្ថានីយ បង្កើតថតថ្មីមួយនៅក្នុង `pi` ថតផ្ទះរបស់អ្នកប្រើ ដែលមានឈ្មោះថា `gps-sensor`. បង្កើតឯកសារមួយនៅក្នុងថតនេះ ដែលមានឈ្មោះថា `app.py`.

1. បើកថតនេះក្នុង VS Code

1. ម៉ូឌុល GPS បញ្ជូនទិន្នន័យ UART តាមច្រកសៀរៀល។ ដំឡើង `pyserial` កញ្ចប់ Pip ដើម្បីទាក់ទងជាមួយច្រកសៀរៀលពីកូដ Python របស់អ្នក៖

    ```sh
    pip3 install pyserial
    ```

1. បន្ថែមកូដខាងក្រោមទៅក្នុងឯកសារ `app.py` របស់អ្នក៖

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

    កូដនេះនាំចូលម៉ូឌុល `serial` ពីកញ្ចប់ `pyserial` Pip។ បន្ទាប់មក វាភ្ជាប់ទៅ `/dev/ttyAMA0` ច្រកសៀរៀល ដែលជាអាសយដ្ឋានរបស់ច្រកសៀរៀលដែល Grove Pi Base Hat ប្រើសម្រាប់ច្រក UART របស់វា។ បន្ទាប់មក វាសម្អាតទិន្នន័យដែលមានស្រាប់ទាំងអស់ពីការតភ្ជាប់សៀរៀលនេះ។

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. ដំណើរការកូដនេះ។ អ្នកនឹងឃើញលទ្ធផលដើមពីឧបករណ៍ចាប់សញ្ញា GPS ដែលមានប្រហែលដូចខាងក្រោម៖

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > ប្រសិនបើអ្នកទទួលបានកំហុសណាមួយក្នុងចំណោមកំហុសខាងក្រោម នៅពេលបញ្ឈប់ និងចាប់ផ្ដើមកូដរបស់អ្នកឡើងវិញ សូមបន្ថែមប្លុក `try - except` ទៅក្នុងរង្វិលជុំ while របស់អ្នក។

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

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) ។

😀 កម្មវិធីឧបករណ៍ចាប់សញ្ញា GPS របស់អ្នកដំណើរការដោយជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->