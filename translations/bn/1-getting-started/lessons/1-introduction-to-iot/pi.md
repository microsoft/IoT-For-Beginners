# Raspberry Pi

এই [Raspberry Pi](https://raspberrypi.org) একটি একক-বোর্ড কম্পিউটার। বিভিন্ন ধরনের ডিভাইস ও ইকোসিস্টেম ব্যবহার করে আপনি এতে সেন্সর ও অ্যাকচুয়েটর যোগ করতে পারেন। আর এই পাঠগুলোর জন্য আমরা [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)নামের একটি হার্ডওয়্যার ইকোসিস্টেম ব্যবহার করব। আপনি আপনার Pi-তে কোড লিখবেন এবং Python ব্যবহার করে Grove সেন্সরগুলোতে প্রবেশ করবেন।

![একটি Raspberry Pi 4](../../../../../translated_images/bn/raspberry-pi-4.fd4590d308c3d456.webp)

## সেটআপ

আপনি যদি আপনার IoT হার্ডওয়্যার হিসেবে Raspberry Pi ব্যবহার করেন, তাহলে আপনার সামনে দুটি বিকল্প আছে—এই পাঠগুলোর সবকটি সম্পন্ন করে সরাসরি Pi-তে কোড লিখতে পারেন, অথবা 'হেডলেস' Pi-তে দূর থেকে সংযোগ করে আপনার কম্পিউটার থেকে কোড লিখতে পারেন।

শুরু করার আগে, আপনাকে Grove Base Hat-টিও আপনার Pi-তে সংযুক্ত করতে হবে।

### কাজ - সেটআপ

আপনার Pi-তে Grove base hat স্থাপন করুন এবং Pi কনফিগার করুন

1. Grove base hat-টি আপনার Pi-তে সংযুক্ত করুন। Hat-এর সকেটটি Pi-এর সব GPIO পিনের ওপর বসে; পিন বরাবর পুরোটা নিচে নামিয়ে শক্তভাবে বেসে বসান। এটি Pi-এর ওপর বসে এবং সেটিকে ঢেকে রাখে।

    ![Grove hat বসানো](../../../../../images/pi-grove-hat-fitting.gif)

1. আপনি কীভাবে আপনার Pi-তে প্রোগ্রাম লিখতে চান তা ঠিক করুন, তারপর নিচের প্রাসঙ্গিক বিভাগে যান:

    * [সরাসরি আপনার Pi-তে কাজ করুন](#work-directly-on-your-pi)
    * [Pi-তে কোড লেখার জন্য দূরবর্তী প্রবেশাধিকার](#remote-access-to-code-the-pi)

### সরাসরি আপনার Pi-তে কাজ করুন

আপনি যদি সরাসরি আপনার Pi-তে কাজ করতে চান, Raspberry Pi OS-এর ডেস্কটপ সংস্করণ ব্যবহার করতে পারেন এবং আপনার প্রয়োজনীয় সব টুল ইনস্টল করতে পারেন।

#### কাজ - সরাসরি আপনার Pi-তে কাজ করুন

ডেভেলপমেন্টের জন্য আপনার Pi সেট আপ করুন।

1. নির্দেশনা অনুসরণ করুন [Raspberry Pi সেটআপ নির্দেশিকা](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) আপনার Pi সেট আপ করতে, সেটিকে একটি কিবোর্ডের সঙ্গে সংযুক্ত করুন/মাউস/মনিটরের সঙ্গে সংযুক্ত করুন, WiFi বা ইথারনেট নেটওয়ার্কে যুক্ত করুন এবং সফটওয়্যার আপডেট করুন।

Grove সেন্সর ও অ্যাকচুয়েটর ব্যবহার করে Pi-তে প্রোগ্রাম লিখতে হলে, ডিভাইসের কোড লেখার জন্য একটি এডিটর এবং Grove হার্ডওয়্যারের সঙ্গে কাজ করে এমন বিভিন্ন লাইব্রেরি ও টুল ইনস্টল করতে হবে।

1. আপনার Pi পুনরায় চালু হলে, ক্লিক করে Terminal চালু করুন **Terminal** উপরের মেনু বারের আইকনে, অথবা বেছে নিন *মেনু -> আনুষঙ্গিক সরঞ্জাম -> Terminal*

1. OS ও ইনস্টল করা সফটওয়্যার হালনাগাদ আছে কি না নিশ্চিত করতে নিচের কমান্ডটি চালান:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove হার্ডওয়্যারের জন্য প্রয়োজনীয় সব লাইব্রেরি ইনস্টল করতে নিচের কমান্ডগুলো চালান:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    এটি Python প্যাকেজ ইনস্টল করার জন্য Git-এর পাশাপাশি Pip ইনস্টল করে শুরু হয়।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. মেনু ব্যবহার করে, অথবা Terminal-এ নিচের কমান্ডটি চালিয়ে Pi পুনরায় চালু করুন:

    ```sh
    sudo reboot
    ```

1. Pi পুনরায় চালু হলে, Terminal আবার চালু করুন এবং ইনস্টল করতে নিচের কমান্ডটি চালান [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - এটি সেই এডিটর, যেখানে আপনি Python-এ আপনার ডিভাইসের কোড লিখবেন।

    ```sh
    sudo apt install code
    ```

    এটি ইনস্টল হলে, উপরের মেনু থেকে VS Code চালু করা যাবে।

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance ইনস্টল করুন। এটি VS Code-এর একটি এক্সটেনশন, যা Python ভাষার সহায়তা দেয়। নির্দেশনার জন্য দেখুন [Pylance এক্সটেনশনের ডকুমেন্টেশন](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) VS Code-এ এই এক্সটেনশন ইনস্টল করার নির্দেশনার জন্য।

### Pi-তে কোড লেখার জন্য দূরবর্তী প্রবেশাধিকার

সরাসরি Pi-তে কোড লেখার পরিবর্তে, আপনি এটিকে 'হেডলেস' অবস্থায় চালাতে পারেন, অর্থাৎ কিবোর্ডের সঙ্গে সংযুক্ত না রেখে/মাউস/মনিটর, এবং Visual Studio Code ব্যবহার করে আপনার কম্পিউটার থেকে সেটি কনফিগার ও কোড করতে পারেন।

#### Pi OS সেট আপ করুন

দূর থেকে কোড লিখতে হলে, একটি SD Card-এ Pi OS ইনস্টল করতে হবে।

##### কাজ - Pi OS সেট আপ করুন

হেডলেস Pi OS সেট আপ করুন।

1. ডাউনলোড করুন **Raspberry Pi Imager** থেকে [Raspberry Pi OS সফটওয়্যার পৃষ্ঠা](https://www.raspberrypi.org/software/) এবং এটি ইনস্টল করুন

1. প্রয়োজনে অ্যাডাপ্টার ব্যবহার করে, আপনার কম্পিউটারে একটি SD card ঢোকান

1. Raspberry Pi Imager চালু করুন

1. Raspberry Pi Imager-এ, নির্বাচন করুন **CHOOSE OS** বোতামটি, তারপর নির্বাচন করুন *Raspberry Pi OS (Other)*, এরপর নির্বাচন করুন *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager-এ Raspberry Pi OS Lite নির্বাচিত অবস্থায়](../../../../../translated_images/bn/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite হলো Raspberry Pi OS-এর এমন একটি সংস্করণ, যাতে ডেস্কটপ UI বা UI-ভিত্তিক টুল নেই। হেডলেস Pi-তে এগুলোর দরকার হয় না; এগুলো বাদ থাকায় ইনস্টলেশন ছোট হয় এবং চালু হতে কম সময় লাগে।

1. নির্বাচন করুন **CHOOSE STORAGE** বোতামটি, তারপর আপনার SD card নির্বাচন করুন

1. চালু করুন **Advanced Options** চেপে `Ctrl+Shift+X`. এই বিকল্পগুলো SD card-এ ইমেজ লেখার আগে Raspberry Pi OS-এর কিছু প্রাথমিক কনফিগারেশন করতে দেয়।

    1. চেক করুন **Enable SSH** চেকবক্সটি, এবং এর জন্য একটি পাসওয়ার্ড সেট করুন `pi` ব্যবহারকারী। পরে Pi-তে লগ ইন করতে এই পাসওয়ার্ড ব্যবহার করবেন।

    1. আপনি যদি WiFi-এর মাধ্যমে Pi-তে সংযোগ করার পরিকল্পনা করেন, তাহলে চেক করুন **Configure WiFi** চেকবক্সটি, এবং আপনার WiFi SSID ও পাসওয়ার্ড লিখুন; পাশাপাশি আপনার WiFi-এর দেশ নির্বাচন করুন। ইথারনেট কেবল ব্যবহার করলে এটি করার দরকার নেই। নিশ্চিত করুন যে আপনি যে নেটওয়ার্কে যুক্ত হচ্ছেন, আপনার কম্পিউটারও সেই একই নেটওয়ার্কে আছে।

    1. চেক করুন **Set locale settings** চেকবক্সটি, এবং আপনার দেশ ও সময় অঞ্চল সেট করুন

    1. নির্বাচন করুন **SAVE** বোতামটি

1. নির্বাচন করুন **WRITE** বোতামটি, যাতে SD card-এ OS লেখা হয়। আপনি macOS ব্যবহার করলে, পাসওয়ার্ড দিতে বলা হবে, কারণ ডিস্ক ইমেজ লেখার অন্তর্নিহিত টুলটির বিশেষাধিকারপ্রাপ্ত প্রবেশাধিকার প্রয়োজন।

OS-টি SD card-এ লেখা হবে। কাজ শেষ হলে OS card-টি বের করে দেবে এবং আপনাকে জানাবে। আপনার কম্পিউটার থেকে SD card সরিয়ে Pi-তে ঢোকান, Pi-তে বিদ্যুৎ সংযোগ দিন এবং ঠিকভাবে চালু হতে প্রায় ২ মিনিট অপেক্ষা করুন।

#### Pi-তে সংযোগ করুন

পরবর্তী ধাপ হলো দূর থেকে Pi-তে প্রবেশ করা। এটি করতে পারেন `ssh`দিয়ে, যা macOS, Linux এবং Windows-এর সাম্প্রতিক সংস্করণগুলোতে পাওয়া যায়।

##### কাজ - Pi-তে সংযোগ করুন

দূর থেকে Pi-তে প্রবেশ করুন।

1. Terminal বা Command Prompt চালু করুন, তারপর Pi-তে সংযোগ করতে নিচের কমান্ডটি লিখুন:

    ```sh
    ssh pi@raspberrypi.local
    ```

    আপনি যদি Windows-এর এমন পুরোনো সংস্করণ ব্যবহার করেন, যাতে `ssh` ইনস্টল করা নেই, তাহলে OpenSSH ব্যবহার করতে পারেন। ইনস্টল করার নির্দেশনা পাবেন [OpenSSH ইনস্টলেশন ডকুমেন্টেশনে](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. এতে আপনার Pi-তে সংযোগ হওয়ার কথা এবং পাসওয়ার্ড চাওয়া হবে।

    নেটওয়ার্কে কম্পিউটার খুঁজে পেতে `<hostname>.local` ব্যবহার করার সুবিধাটি Linux ও Windows-এ তুলনামূলকভাবে নতুন। আপনি Linux বা Windows ব্যবহার করলে এবং Hostname খুঁজে না পাওয়ার কোনো ত্রুটি দেখা দিলে, ZeroConf নেটওয়ার্কিং চালু করতে অতিরিক্ত সফটওয়্যার ইনস্টল করতে হবে (Apple-এর ভাষায় Bonjour নামেও পরিচিত):

    1. Linux ব্যবহার করলে, নিচের কমান্ডটি দিয়ে Avahi ইনস্টল করুন:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windows ব্যবহার করলে, ZeroConf চালু করার সবচেয়ে সহজ উপায় হলো ইনস্টল করা [Windows-এর জন্য Bonjour Print Services](http://support.apple.com/kb/DL999). এছাড়াও ইনস্টল করতে পারেন [Windows-এর জন্য iTunes](https://www.apple.com/itunes/download/) ইউটিলিটির আরও নতুন সংস্করণ পেতে (যা আলাদাভাবে পাওয়া যায় না).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager-এর Advanced Options-এ সেট করা পাসওয়ার্ডটি লিখুন

#### Pi-তে সফটওয়্যার কনফিগার করুন

Pi-তে সংযোগ করার পর, OS হালনাগাদ আছে কি না নিশ্চিত করতে হবে এবং Grove হার্ডওয়্যারের সঙ্গে কাজ করে এমন বিভিন্ন লাইব্রেরি ও টুল ইনস্টল করতে হবে।

##### কাজ - Pi-তে সফটওয়্যার কনফিগার করুন

ইনস্টল করা Pi সফটওয়্যার কনফিগার করুন এবং Grove লাইব্রেরিগুলো ইনস্টল করুন।

1. আপনার `ssh` সেশন থেকে, Pi আপডেট করে পুনরায় চালু করতে নিচের কমান্ডটি চালান:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi আপডেট হয়ে পুনরায় চালু হবে। Pi পুনরায় চালু হলে `ssh` সেশনটি শেষ হবে, তাই প্রায় ৩০ সেকেন্ড অপেক্ষা করে আবার সংযোগ করুন।

1. আবার সংযুক্ত হওয়া `ssh` সেশন থেকে, Grove হার্ডওয়্যারের জন্য প্রয়োজনীয় সব লাইব্রেরি ইনস্টল করতে নিচের কমান্ডগুলো চালান:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    এটি Python প্যাকেজ ইনস্টল করার জন্য Git-এর পাশাপাশি Pip ইনস্টল করে শুরু হয়।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. নিচের কমান্ডটি চালিয়ে Pi পুনরায় চালু করুন:

    ```sh
    sudo reboot
    ```

    আপনার `ssh` Pi পুনরায় চালু হলে সেশনটি শেষ হবে। আবার সংযোগ করার দরকার নেই।

#### দূরবর্তী প্রবেশাধিকারের জন্য VS Code কনফিগার করুন

Pi কনফিগার করা হয়ে গেলে, আপনি আপনার কম্পিউটার থেকে Visual Studio Code ব্যবহার করে এতে সংযোগ করতে পারেন (VS Code) দিয়ে—এটি একটি বিনামূল্যের ডেভেলপার টেক্সট এডিটর, যেখানে আপনি Python-এ আপনার ডিভাইসের কোড লিখবেন।

##### কাজ - দূরবর্তী প্রবেশাধিকারের জন্য VS Code কনফিগার করুন

প্রয়োজনীয় সফটওয়্যার ইনস্টল করুন এবং দূর থেকে আপনার Pi-তে সংযোগ করুন।

1. অনুসরণ করে আপনার কম্পিউটারে VS Code ইনস্টল করুন [VS Code ডকুমেন্টেশন](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. নির্দেশনাগুলো অনুসরণ করুন [SSH ব্যবহার করে VS Code Remote Development ডকুমেন্টেশন](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) প্রয়োজনীয় উপাদানগুলো ইনস্টল করতে

1. একই নির্দেশনা অনুসরণ করে, VS Code-কে Pi-তে সংযুক্ত করুন

1. সংযুক্ত হয়ে গেলে, অনুসরণ করুন [এক্সটেনশন পরিচালনার](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) নির্দেশনাগুলো, যাতে ইনস্টল করা যায় [Pylance এক্সটেনশনটি](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) দূর থেকে Pi-তে

## হ্যালো ওয়ার্ল্ড

নতুন কোনো প্রোগ্রামিং ভাষা বা প্রযুক্তি শেখা শুরু করার সময় 'Hello World' অ্যাপ্লিকেশন তৈরি করা একটি প্রচলিত রীতি—এটি একটি ছোট অ্যাপ্লিকেশন, যা এমন কিছু লেখা আউটপুট দেয় `"Hello World"` যাতে বোঝা যায় সব টুল সঠিকভাবে কনফিগার করা হয়েছে।

Pi-এর Hello World অ্যাপটি নিশ্চিত করবে যে Python এবং Visual Studio Code সঠিকভাবে ইনস্টল করা হয়েছে।

এই অ্যাপটি নামের একটি ফোল্ডারে থাকবে `nightlight`, এবং এই অ্যাসাইনমেন্টের পরবর্তী অংশগুলোতে নাইটলাইট অ্যাপ্লিকেশন তৈরির জন্য ভিন্ন কোডসহ এটি আবার ব্যবহার করা হবে।

### কাজ - হ্যালো ওয়ার্ল্ড

Hello World অ্যাপটি তৈরি করুন।

1. সরাসরি Pi-তে, অথবা আপনার কম্পিউটারে VS Code চালু করুন এবং Remote SSH extension ব্যবহার করে Pi-তে সংযোগ করুন

1. VS Code টার্মিনাল চালু করতে নির্বাচন করুন *টার্মিনাল -> নতুন টার্মিনাল, অথবা চাপুন `` CTRL+` ``. `pi` এটি ব্যবহারকারীর হোম ডিরেক্টরিতে খুলবে।

1. আপনার কোডের জন্য একটি ডিরেক্টরি তৈরি করতে এবং সেই ডিরেক্টরির মধ্যে `app.py` নামে একটি Python ফাইল তৈরি করতে নিচের কমান্ডগুলো চালান:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. নির্বাচন করে এই ফোল্ডারটি VS Code-এ খুলুন *ফাইল -> খুলুন...* এবং *nightlight* ফোল্ডারটি নির্বাচন করুন, তারপর নির্বাচন করুন **ঠিক আছে**

    ![nightlight ফোল্ডারটি দেখানো VS Code-এর খোলার ডায়ালগ](../../../../../translated_images/bn/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code এক্সপ্লোরার থেকে `app.py` ফাইলটি খুলুন এবং নিচের কোড যোগ করুন:

    ```python
    print('Hello World!')
    ```

    এই `print` ফাংশনটি এতে যা পাস করা হয়, তা কনসোলে প্রিন্ট করে।

1. আপনার Python অ্যাপ চালাতে VS Code টার্মিনাল থেকে নিচের কমান্ডটি চালান:

    ```sh
    python app.py
    ```

    > 💁 আপনাকে স্পষ্টভাবে `python3` কল করতে হতে পারে, যদি Python 3-এর পাশাপাশি Python 2 ইনস্টল করা থাকে, তাহলে এই কোডটি চালানোর জন্য (সর্বশেষ সংস্করণ). `python` । Python2 ইনস্টল করা থাকলে, এটি কল করলে Python 3-এর বদলে Python 2 ব্যবহার হবে। ডিফল্টভাবে, Raspberry Pi OS-এর সর্বশেষ সংস্করণগুলোতে শুধু Python 3 ইনস্টল করা থাকে।

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 আপনি এই কোডটি খুঁজে পাবেন [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ফোল্ডারে।

😀 আপনার 'Hello World' প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->