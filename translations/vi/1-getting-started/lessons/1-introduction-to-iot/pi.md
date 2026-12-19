# Raspberry Pi

Raspberry Pi là một [Raspberry Pi](https://raspberrypi.org) là máy tính bo mạch đơn. Bạn có thể thêm cảm biến và bộ truyền động bằng nhiều thiết bị và hệ sinh thái khác nhau; trong các bài học này, chúng ta sẽ sử dụng hệ sinh thái phần cứng có tên là [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Bạn sẽ lập trình cho Pi và truy cập các cảm biến Grove bằng Python.

![Raspberry Pi 4](../../../../../translated_images/vi/raspberry-pi-4.fd4590d308c3d456.webp)

## Thiết lập

Nếu sử dụng Raspberry Pi làm phần cứng IoT, bạn có hai lựa chọn: thực hiện tất cả các bài học này và lập trình trực tiếp trên Pi, hoặc kết nối từ xa với Pi ở chế độ 'headless' và lập trình trên máy tính của bạn.

Trước khi bắt đầu, bạn cũng cần kết nối Grove Base Hat với Pi.

### Nhiệm vụ - thiết lập

Lắp Grove Base Hat lên Pi và cấu hình Pi

1. Kết nối Grove Base Hat với Pi. Ổ cắm trên hat vừa khít với tất cả các chân GPIO trên Pi; trượt hết xuống các chân để hat được cố định chắc chắn trên đế. Hat nằm phía trên Pi và che phủ nó.

    ![Lắp Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Quyết định cách bạn muốn lập trình cho Pi, rồi chuyển đến phần thích hợp bên dưới:

    * [Làm việc trực tiếp trên Pi](#work-directly-on-your-pi)
    * [Truy cập từ xa để lập trình cho Pi](#remote-access-to-code-the-pi)

### Làm việc trực tiếp trên Pi

Nếu muốn làm việc trực tiếp trên Pi, bạn có thể sử dụng phiên bản máy tính để bàn của Raspberry Pi OS và cài đặt tất cả công cụ cần thiết.

#### Nhiệm vụ - làm việc trực tiếp trên Pi

Thiết lập Pi để phát triển.

1. Làm theo hướng dẫn trong [hướng dẫn thiết lập Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) để thiết lập Pi, kết nối Pi với bàn phím,/chuột/màn hình, kết nối Pi với mạng Wi-Fi hoặc Ethernet, rồi cập nhật phần mềm.

Để lập trình cho Pi bằng các cảm biến và bộ truyền động Grove, bạn cần cài đặt trình soạn thảo để viết mã cho thiết bị, cùng nhiều thư viện và công cụ tương tác với phần cứng Grove.

1. Sau khi Pi khởi động lại, mở Terminal bằng cách nhấp vào **Terminal** trên thanh menu phía trên, hoặc chọn *Menu -> Accessories -> Terminal*

1. Chạy lệnh sau để đảm bảo hệ điều hành và phần mềm đã cài đặt được cập nhật:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Chạy các lệnh sau để cài đặt tất cả thư viện cần thiết cho phần cứng Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Trước tiên, lệnh này cài đặt Git cùng với Pip để cài đặt các gói Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Khởi động lại Pi bằng menu hoặc chạy lệnh sau trong Terminal:

    ```sh
    sudo reboot
    ```

1. Sau khi Pi khởi động lại, mở lại Terminal và chạy lệnh sau để cài đặt [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - đây là trình soạn thảo bạn sẽ dùng để viết mã cho thiết bị bằng Python.

    ```sh
    sudo apt install code
    ```

    Sau khi cài đặt, bạn có thể mở VS Code từ menu phía trên.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Cài đặt Pylance. Đây là tiện ích mở rộng cho VS Code, cung cấp hỗ trợ ngôn ngữ Python. Tham khảo [tài liệu về tiện ích mở rộng Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) để biết hướng dẫn cài đặt tiện ích mở rộng này trong VS Code.

### Truy cập từ xa để lập trình cho Pi

Thay vì lập trình trực tiếp trên Pi, bạn có thể chạy Pi ở chế độ 'headless', nghĩa là không kết nối với bàn phím,/chuột/hay màn hình, rồi cấu hình và lập trình cho Pi từ máy tính bằng Visual Studio Code.

#### Thiết lập Pi OS

Để lập trình từ xa, cần cài đặt Pi OS trên thẻ SD.

##### Nhiệm vụ - thiết lập Pi OS

Thiết lập Pi OS ở chế độ headless.

1. Tải xuống **Raspberry Pi Imager** từ [trang phần mềm Raspberry Pi OS](https://www.raspberrypi.org/software/) và cài đặt

1. Lắp thẻ SD vào máy tính, dùng bộ chuyển đổi nếu cần

1. Khởi chạy Raspberry Pi Imager

1. Trong Raspberry Pi Imager, chọn nút **CHOOSE OS** , sau đó chọn *Raspberry Pi OS (Other)*, rồi chọn *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager với Raspberry Pi OS Lite được chọn](../../../../../translated_images/vi/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite là phiên bản Raspberry Pi OS không có giao diện máy tính để bàn hoặc các công cụ dựa trên giao diện người dùng. Những thứ này không cần thiết cho Pi chạy ở chế độ headless; phiên bản này cũng nhỏ gọn hơn và khởi động nhanh hơn.

1. Chọn nút **CHOOSE STORAGE** , rồi chọn thẻ SD của bạn

1. Mở **Advanced Options** bằng cách nhấn `Ctrl+Shift+X`. Các tùy chọn này cho phép cấu hình trước một số thiết lập của Raspberry Pi OS trước khi ghi hệ điều hành vào thẻ SD.

    1. Đánh dấu vào ô **Enable SSH** và đặt mật khẩu cho `pi` người dùng. Đây là mật khẩu bạn sẽ dùng để đăng nhập vào Pi sau này.

    1. Nếu định kết nối với Pi qua Wi-Fi, hãy đánh dấu vào ô **Configure WiFi** và nhập SSID cùng mật khẩu Wi-Fi, đồng thời chọn quốc gia của mạng Wi-Fi. Bạn không cần thực hiện việc này nếu dùng cáp Ethernet. Hãy đảm bảo mạng bạn kết nối cũng là mạng mà máy tính đang sử dụng.

    1. Đánh dấu vào ô **Set locale settings** rồi đặt quốc gia và múi giờ của bạn

    1. Chọn nút **SAVE** ’

1. Chọn nút **WRITE** để ghi hệ điều hành vào thẻ SD. Nếu dùng macOS, bạn sẽ được yêu cầu nhập mật khẩu vì công cụ nền dùng để ghi ảnh đĩa cần quyền truy cập đặc biệt.

Hệ điều hành sẽ được ghi vào thẻ SD; sau khi hoàn tất, hệ điều hành sẽ đẩy thẻ ra và thông báo cho bạn. Tháo thẻ SD khỏi máy tính, lắp vào Pi, cấp nguồn cho Pi và đợi khoảng 2 phút để Pi khởi động hoàn tất.

#### Kết nối với Pi

Bước tiếp theo là truy cập Pi từ xa. Bạn có thể thực hiện việc này bằng `ssh`, công cụ có sẵn trên macOS, Linux và các phiên bản Windows gần đây.

##### Nhiệm vụ - kết nối với Pi

Truy cập Pi từ xa.

1. Mở Terminal hoặc Command Prompt, rồi nhập lệnh sau để kết nối với Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Nếu bạn đang dùng phiên bản Windows cũ chưa có `ssh` được cài đặt, bạn có thể dùng OpenSSH. Hướng dẫn cài đặt có trong [tài liệu cài đặt OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Lệnh này sẽ kết nối với Pi và yêu cầu mật khẩu.

    Khả năng tìm máy tính trong mạng bằng cách sử dụng `<hostname>.local` là tính năng được bổ sung tương đối gần đây cho Linux và Windows. Nếu bạn dùng Linux hoặc Windows và gặp lỗi không tìm thấy tên máy chủ, bạn cần cài đặt thêm phần mềm để bật mạng ZeroConf (còn được Apple gọi là Bonjour):

    1. Nếu dùng Linux, hãy cài đặt Avahi bằng lệnh sau:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Nếu dùng Windows, cách dễ nhất để bật ZeroConf là cài đặt [Bonjour Print Services cho Windows](http://support.apple.com/kb/DL999). Bạn cũng có thể cài đặt [iTunes cho Windows](https://www.apple.com/itunes/download/) để có phiên bản mới hơn của tiện ích (không có phiên bản độc lập).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Nhập mật khẩu bạn đã đặt trong mục Advanced Options của Raspberry Pi Imager

#### Cấu hình phần mềm trên Pi

Sau khi kết nối với Pi, bạn cần đảm bảo hệ điều hành đã được cập nhật và cài đặt nhiều thư viện, công cụ tương tác với phần cứng Grove.

##### Nhiệm vụ - cấu hình phần mềm trên Pi

Cấu hình phần mềm Pi đã cài đặt và cài đặt các thư viện Grove.

1. Từ phiên `ssh` của bạn, chạy lệnh sau để cập nhật rồi khởi động lại Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi sẽ được cập nhật và khởi động lại. Phiên `ssh` sẽ kết thúc khi Pi khởi động lại, vì vậy hãy đợi khoảng 30 giây rồi kết nối lại.

1. Từ phiên `ssh` đã kết nối lại, chạy các lệnh sau để cài đặt tất cả thư viện cần thiết cho phần cứng Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Trước tiên, lệnh này cài đặt Git cùng với Pip để cài đặt các gói Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Khởi động lại Pi bằng cách chạy lệnh sau:

    ```sh
    sudo reboot
    ```

    Phiên `ssh` sẽ kết thúc khi Pi khởi động lại. Bạn không cần kết nối lại.

#### Cấu hình VS Code để truy cập từ xa

Sau khi cấu hình Pi, bạn có thể kết nối với Pi bằng Visual Studio Code (VS Code) trên máy tính của mình - đây là trình soạn thảo văn bản miễn phí dành cho nhà phát triển, bạn sẽ dùng để viết mã cho thiết bị bằng Python.

##### Nhiệm vụ - cấu hình VS Code để truy cập từ xa

Cài đặt phần mềm cần thiết và kết nối từ xa với Pi.

1. Cài đặt VS Code trên máy tính bằng cách làm theo [tài liệu VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Làm theo hướng dẫn trong [tài liệu Phát triển từ xa bằng SSH với VS Code](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) để cài đặt các thành phần cần thiết

1. Làm theo cùng hướng dẫn đó để kết nối VS Code với Pi

1. Sau khi kết nối, hãy làm theo [hướng dẫn quản lý tiện ích mở rộng](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) để cài đặt [tiện ích mở rộng Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) từ xa trên Pi

## Hello world

Theo thông lệ, khi bắt đầu học một ngôn ngữ lập trình hoặc công nghệ mới, ta tạo một ứng dụng 'Hello World' - một ứng dụng nhỏ xuất ra nội dung như văn bản `"Hello World"` để cho thấy tất cả công cụ đã được cấu hình chính xác.

Ứng dụng Hello World trên Pi sẽ giúp đảm bảo Python và Visual Studio Code được cài đặt chính xác.

Ứng dụng này sẽ nằm trong một thư mục có tên là `nightlight`, và sẽ được dùng lại với mã khác trong các phần tiếp theo của bài tập này để xây dựng ứng dụng đèn ngủ.

### Nhiệm vụ - hello world

Tạo ứng dụng Hello World.

1. Mở VS Code trực tiếp trên Pi, hoặc mở trên máy tính và kết nối với Pi bằng tiện ích mở rộng Remote SSH

1. Khởi chạy Terminal của VS Code bằng cách chọn *Terminal -> New Terminal, hoặc nhấn `` CTRL+` ``. Thao tác này sẽ mở đến `pi` thư mục chính của người dùng.

1. Chạy các lệnh sau để tạo thư mục chứa mã của bạn và tạo một tệp Python có tên `app.py` bên trong thư mục đó:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Mở thư mục này trong VS Code bằng cách chọn *File -> Open...* và chọn thư mục *nightlight* , sau đó chọn **OK**

    ![Hộp thoại mở tệp của VS Code hiển thị thư mục nightlight](../../../../../translated_images/vi/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Mở `app.py` tệp từ trình khám phá của VS Code và thêm mã sau:

    ```python
    print('Hello World!')
    ```

    Hàm `print` in ra bảng điều khiển bất cứ nội dung nào được truyền vào hàm đó.

1. Trong Terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python của bạn:

    ```sh
    python app.py
    ```

    > 💁 Có thể bạn cần gọi tường minh `python3` để chạy mã này nếu bạn đã cài Python 2 cùng với Python 3 (phiên bản mới nhất). Nếu bạn đã cài Python 2 thì gọi `python` sẽ dùng Python 2 thay vì Python 3. Theo mặc định, các phiên bản Raspberry Pi OS mới nhất chỉ cài Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Chương trình 'Hello World' của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->