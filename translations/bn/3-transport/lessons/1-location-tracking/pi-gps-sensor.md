# GPS ডেটা পড়ুন - Raspberry Pi

এই পাঠের এই অংশে, আপনি আপনার Raspberry Pi-তে একটি GPS সেন্সর যোগ করবেন এবং সেটি থেকে মান পড়বেন।

## হার্ডওয়্যার

Raspberry Pi-এর জন্য একটি GPS সেন্সর প্রয়োজন।

আপনি যে সেন্সরটি ব্যবহার করবেন, সেটি হলো [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)। এই সেন্সরটি দ্রুত ও নির্ভুল অবস্থান নির্ণয়ের জন্য একাধিক GPS সিস্টেমের সঙ্গে সংযোগ করতে পারে। সেন্সরটি দুটি অংশ দিয়ে তৈরি—সেন্সরের মূল ইলেকট্রনিক্স এবং স্যাটেলাইট থেকে আসা রেডিও তরঙ্গ গ্রহণের জন্য একটি সরু তার দিয়ে যুক্ত বাহ্যিক অ্যান্টেনা।

এটি একটি UART সেন্সর, তাই এটি UART-এর মাধ্যমে GPS ডেটা পাঠায়।

## GPS সেন্সর সংযুক্ত করুন

Grove GPS সেন্সরটি Raspberry Pi-এর সঙ্গে সংযুক্ত করা যায়।

### কাজ - GPS সেন্সর সংযুক্ত করুন

GPS সেন্সরটি সংযুক্ত করুন।

![একটি Grove GPS সেন্সর](../../../../../translated_images/bn/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove কেবলের এক প্রান্ত GPS সেন্সরের সকেটে ঢোকান। এটি কেবল এক দিক দিয়েই ঢুকবে।

1. Raspberry Pi বন্ধ থাকা অবস্থায়, Grove কেবলের অন্য প্রান্তটি চিহ্নিত UART সকেটে সংযুক্ত করুন **UART** Pi-তে লাগানো Grove Base hat-এ। এই সকেটটি মাঝের সারিতে, SD Card স্লটের কাছের পাশে, USB পোর্ট ও ইথারনেট সকেটের বিপরীত প্রান্তে অবস্থিত।

    ![UART সকেটে সংযুক্ত Grove GPS সেন্সর](../../../../../translated_images/bn/pi-gps-sensor.1f99ee2b2f652891.webp)

1. GPS সেন্সরটি এমনভাবে রাখুন যাতে সংযুক্ত অ্যান্টেনাটি আকাশের দিকে খোলা থাকে—আদর্শভাবে খোলা জানালার পাশে অথবা বাইরে। অ্যান্টেনার পথে কোনো বাধা না থাকলে স্পষ্ট সংকেত পাওয়া সহজ হয়।

## GPS সেন্সর প্রোগ্রাম করুন

এখন সংযুক্ত GPS সেন্সরটি ব্যবহার করার জন্য Raspberry Pi-কে প্রোগ্রাম করা যাবে।

### কাজ - GPS সেন্সর প্রোগ্রাম করুন

ডিভাইসটি প্রোগ্রাম করুন।

1. Pi চালু করুন এবং বুট হওয়ার জন্য অপেক্ষা করুন

1. GPS সেন্সরে ২টি LED আছে—ডেটা পাঠানোর সময় একটি নীল LED জ্বলে ওঠে এবং স্যাটেলাইট থেকে ডেটা পাওয়ার সময় প্রতি সেকেন্ডে একটি সবুজ LED জ্বলে ওঠে। Pi চালু করার সময় নীল LED-টি জ্বলছে কি না নিশ্চিত করুন। কয়েক মিনিট পর সবুজ LED জ্বলবে—না জ্বললে, অ্যান্টেনার অবস্থান পরিবর্তন করতে হতে পারে।

1. Pi-তে সরাসরি অথবা Remote SSH এক্সটেনশনের মাধ্যমে সংযোগ করে VS Code চালু করুন।

    > ⚠️ প্রয়োজনে আপনি [VS Code সেটআপ ও চালু করার নির্দেশনার জন্য পাঠ ১ দেখতে পারেন](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth সমর্থনকারী Raspberry Pi-এর নতুন সংস্করণগুলোতে Bluetooth-এর ব্যবহৃত সিরিয়াল পোর্ট এবং Grove UART পোর্টের ব্যবহৃত পোর্টের মধ্যে দ্বন্দ্ব দেখা দেয়। এটি ঠিক করতে, নিচের কাজগুলো করুন:

    1. VS Code টার্মিনাল থেকে সম্পাদনা করুন `/boot/config.txt` ফাইলটি, ব্যবহার করে `nano`—একটি বিল্ট-ইন টার্মিনাল টেক্সট এডিটর—নিচের কমান্ডটি দিয়ে:

        ```sh
        sudo nano /boot/config.txt
        ```

        > এই ফাইলটি VS Code দিয়ে সম্পাদনা করা যাবে না, কারণ এটি সম্পাদনা করতে আপনার প্রয়োজন `sudo` অনুমতি, অর্থাৎ উচ্চতর অনুমতি। VS Code এই অনুমতি নিয়ে চলে না।

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        আপনার ডিভাইসের স্বাভাবিক কীবোর্ড শর্টকাট ব্যবহার করে পেস্ট করতে পারেন (`Ctrl+v` Windows, Linux অথবা Raspberry Pi OS-এ, `Cmd+v` macOS-এ).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. এই ফাইলটিতে বেশ কিছু কী/মান জোড়া আছে, যেগুলো স্পেস দিয়ে আলাদা করা। কী/এর জন্য থাকা যেকোনো কী `console`মান জোড়া সরিয়ে দিন। সেগুলো সম্ভবত এ রকম দেখাবে:

        ```output
        console=serial0,115200 console=tty1 
        ```

        কার্সর কী ব্যবহার করে এই এন্ট্রিগুলোতে যেতে পারেন, তারপর স্বাভাবিক `del` অথবা `backspace` কী ব্যবহার করে মুছে ফেলুন।

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        নতুন সংস্করণটি হবে:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. এই ফাইলটি সংরক্ষণ করে nano থেকে বেরিয়ে আসতে উপরের ধাপগুলো অনুসরণ করুন

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. টার্মিনাল থেকে একটি নতুন ফোল্ডার তৈরি করুন `pi` ব্যবহারকারীর হোম ডিরেক্টরিতে, যার নাম `gps-sensor`। এই ফোল্ডারে একটি ফাইল তৈরি করুন, যার নাম `app.py`.

1. এই ফোল্ডারটি VS Code-এ খুলুন

1. GPS মডিউলটি একটি সিরিয়াল পোর্টের মাধ্যমে UART ডেটা পাঠায়। আপনার Python কোড থেকে সিরিয়াল পোর্টের সঙ্গে যোগাযোগ করতে `pyserial` Pip প্যাকেজটি ইনস্টল করুন:

    ```sh
    pip3 install pyserial
    ```

1. নিচের কোডটি আপনার `app.py` ফাইলে যোগ করুন:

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

    এই কোডটি `serial` মডিউলটি আমদানি করে `pyserial` Pip প্যাকেজ থেকে। এরপর এটি `/dev/ttyAMA0` সিরিয়াল পোর্টের সঙ্গে সংযোগ স্থাপন করে—এটি হলো Grove Pi Base Hat-এর UART পোর্টের জন্য ব্যবহৃত সিরিয়াল পোর্টের ঠিকানা। তারপর এটি এই সিরিয়াল সংযোগের পুরোনো ডেটা মুছে দেয়।

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. এই কোডটি চালান। আপনি GPS সেন্সর থেকে কাঁচা আউটপুট দেখতে পাবেন, যা নিচের মতো হতে পারে:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > কোড বন্ধ করে আবার চালু করার সময় নিচের ত্রুটিগুলোর কোনো একটি পেলে, আপনার while লুপে একটি `try - except` ব্লক যোগ করুন।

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

> 💁 এই কোডটি আপনি খুঁজে পাবেন [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) ফোল্ডারে।

😀 আপনার GPS সেন্সরের প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->