# Wio Terminal

Thiết bị [Wio Terminal của Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) là một vi điều khiển tương thích với Arduino, được tích hợp WiFi cùng một số cảm biến và bộ truyền động, cũng như các cổng để kết nối thêm cảm biến và bộ truyền động, sử dụng một hệ sinh thái phần cứng có tên là [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Một thiết bị Wio Terminal của Seeed Studios](../../../../../translated_images/vi/wio-terminal.b8299ee16587db9a.webp)

## Thiết lập

Để sử dụng Wio Terminal, bạn cần cài đặt một số phần mềm miễn phí trên máy tính. Bạn cũng cần cập nhật phần sụn của Wio Terminal trước khi có thể kết nối thiết bị với WiFi.

### Tác vụ - thiết lập

Cài đặt phần mềm cần thiết và cập nhật phần sụn.

1. Cài đặt Visual Studio Code (VS Code). Đây là trình soạn thảo bạn sẽ dùng để viết mã thiết bị bằng C/C++. Tham khảo [tài liệu VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) để biết hướng dẫn cài đặt VS Code.

    > 💁 Một IDE phổ biến khác để phát triển Arduino là [Arduino IDE](https://www.arduino.cc/en/software). Nếu đã quen với công cụ này, bạn có thể dùng nó thay cho VS Code và PlatformIO, nhưng các bài học sẽ hướng dẫn dựa trên việc sử dụng VS Code.

1. Cài đặt phần mở rộng PlatformIO cho VS Code. Đây là phần mở rộng dành cho VS Code, hỗ trợ lập trình vi điều khiển bằng C/C++. Tham khảo [tài liệu về phần mở rộng PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) để biết hướng dẫn cài đặt phần mở rộng này trong VS Code. Phần mở rộng này cần phần mở rộng Microsoft C/C++ để hoạt động với mã C và C++, và phần mở rộng C/C++ sẽ được cài đặt tự động khi bạn cài đặt PlatformIO.

1. Kết nối Wio Terminal với máy tính. Wio Terminal có cổng USB-C ở mặt dưới và cần được kết nối với cổng USB trên máy tính. Wio Terminal đi kèm cáp USB-C sang USB-A, nhưng nếu máy tính chỉ có cổng USB-C thì bạn sẽ cần cáp USB-C hoặc bộ chuyển đổi USB-A sang USB-C.

1. Làm theo hướng dẫn trong [tài liệu Tổng quan WiFi trên Wiki của Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) để thiết lập Wio Terminal và cập nhật phần sụn.

## Hello world

Theo thông lệ, khi bắt đầu với một ngôn ngữ lập trình hoặc công nghệ mới, người ta thường tạo một ứng dụng 'Hello World' - một ứng dụng nhỏ xuất ra nội dung nào đó, chẳng hạn như văn bản `"Hello World"` để cho thấy rằng tất cả các công cụ đã được cấu hình chính xác.

Ứng dụng Hello World cho Wio Terminal sẽ giúp đảm bảo bạn đã cài đặt Visual Studio Code đúng cách cùng với PlatformIO và thiết lập chúng để phát triển vi điều khiển.

### Tạo dự án PlatformIO

Bước đầu tiên là tạo một dự án mới bằng PlatformIO, được cấu hình cho Wio Terminal.

#### Tác vụ - tạo dự án PlatformIO

Tạo dự án PlatformIO.

1. Kết nối Wio Terminal với máy tính

1. Khởi chạy VS Code

1. Biểu tượng PlatformIO sẽ xuất hiện trên thanh menu bên:

    ![Tùy chọn menu PlatformIO](../../../../../translated_images/vi/vscode-platformio-menu.297be26b9733e5c4.webp)

    Chọn mục menu này, sau đó chọn *PIO Home -> Open*

    ![Tùy chọn mở PlatformIO](../../../../../translated_images/vi/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Trên màn hình chào mừng, chọn nút **+ New Project** nút

    ![Nút tạo dự án mới](../../../../../translated_images/vi/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Cấu hình dự án trong *Project Wizard*:

    1. Đặt tên cho dự án `nightlight`

    1. Trong danh sách thả xuống *Board* nhập `WIO` để lọc các board, rồi chọn *Seeeduino Wio Terminal*

    1. Giữ nguyên *Framework* là *Arduino*

    1. Bạn có thể giữ nguyên ô chọn *Use default location* được chọn, hoặc bỏ chọn rồi chọn vị trí lưu dự án

    1. Chọn nút **Finish** nút

    ![Trình hướng dẫn dự án đã hoàn tất](../../../../../translated_images/vi/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO sẽ tải xuống các thành phần cần thiết để biên dịch mã cho Wio Terminal và tạo dự án. Quá trình này có thể mất vài phút.

### Tìm hiểu dự án PlatformIO

Trình khám phá của VS Code sẽ hiển thị một số tệp và thư mục do trình hướng dẫn PlatformIO tạo ra.

#### Thư mục

* `.pio` - thư mục này chứa dữ liệu tạm thời mà PlatformIO cần, chẳng hạn như thư viện hoặc mã đã biên dịch. Thư mục sẽ tự động được tạo lại nếu bị xóa, và bạn không cần thêm nó vào hệ thống quản lý mã nguồn khi chia sẻ dự án trên các trang như GitHub.
* `.vscode` - thư mục này chứa cấu hình được PlatformIO và VS Code sử dụng. Thư mục sẽ tự động được tạo lại nếu bị xóa, và bạn không cần thêm nó vào hệ thống quản lý mã nguồn khi chia sẻ dự án trên các trang như GitHub.
* `include` - thư mục này dành cho các tệp tiêu đề bên ngoài cần thiết khi thêm thư viện vào mã. Bạn sẽ không dùng thư mục này trong các bài học này.
* `lib` - thư mục này dành cho các thư viện bên ngoài mà bạn muốn gọi từ mã của mình. Bạn sẽ không dùng thư mục này trong các bài học này.
* `src` - thư mục này chứa mã nguồn chính của ứng dụng. Ban đầu, thư mục sẽ có một tệp duy nhất - `main.cpp`.
* `test` - thư mục này là nơi bạn đặt các bài kiểm thử đơn vị cho mã của mình

#### Tệp

* `main.cpp` - tệp này trong thư mục `src` chứa điểm khởi chạy của ứng dụng. Mở tệp này, bạn sẽ thấy đoạn mã sau:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Khi thiết bị khởi động, framework Arduino sẽ chạy hàm `setup` một lần, sau đó chạy lặp đi lặp lại hàm `loop` cho đến khi thiết bị được tắt.

* `.gitignore` - tệp này liệt kê các tệp và thư mục cần bỏ qua khi thêm mã vào hệ thống quản lý mã nguồn Git, chẳng hạn như khi tải mã lên kho lưu trữ trên GitHub.

* `platformio.ini` - tệp này chứa cấu hình cho thiết bị và ứng dụng. Mở tệp này, bạn sẽ thấy đoạn mã sau:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Phần `[env:seeed_wio_terminal]` này chứa cấu hình cho Wio Terminal. Bạn có thể có nhiều phần `env` để mã có thể được biên dịch cho nhiều board khác nhau.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` xác định phần cứng mà Wio Terminal sử dụng (một vi điều khiển dựa trên ATSAMD51)
  * `board = seeed_wio_terminal` xác định loại bo mạch vi điều khiển (Wio Terminal)
  * `framework = arduino` xác định rằng dự án này sử dụng framework Arduino.

### Viết ứng dụng Hello World

Giờ bạn đã sẵn sàng viết ứng dụng Hello World.

#### Tác vụ - viết ứng dụng Hello World

Viết ứng dụng Hello World.

1. Mở tệp `main.cpp` trong VS Code

1. Sửa mã để khớp với nội dung sau:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    Hàm `setup` khởi tạo kết nối với cổng nối tiếp - trong trường hợp này là cổng USB dùng để kết nối Wio Terminal với máy tính. Tham số `9600` là [tốc độ baud](https://wikipedia.org/wiki/Symbol_rate) (còn gọi là tốc độ ký hiệu), hay tốc độ dữ liệu được gửi qua cổng nối tiếp tính bằng bit mỗi giây. Thiết lập này có nghĩa là mỗi giây sẽ gửi 9.600 bit (0 và 1) dữ liệu. Sau đó, chương trình chờ cho đến khi cổng nối tiếp sẵn sàng.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Đưa Wio Terminal vào chế độ tải lên. Bạn cần thực hiện việc này mỗi lần tải mã mới lên thiết bị:

    1. Gạt công tắc nguồn xuống hai lần liên tiếp thật nhanh - mỗi lần công tắc sẽ tự bật trở lại vị trí bật.

    1. Kiểm tra đèn LED trạng thái màu xanh ở bên phải cổng USB. Đèn sẽ nhấp nháy.
    
    [![Video hướng dẫn cách đưa Wio Terminal vào chế độ tải lên](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Nhấp vào hình trên để xem video hướng dẫn cách thực hiện.

1. Biên dịch và tải mã lên Wio Terminal

    1. Mở bảng lệnh của VS Code

    1. Nhập `PlatformIO Upload` để tìm tùy chọn tải lên, rồi chọn *PlatformIO: Upload*

        ![Tùy chọn tải lên PlatformIO trong bảng lệnh](../../../../../translated_images/vi/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO sẽ tự động biên dịch mã nếu cần trước khi tải lên.

    1. Mã sẽ được biên dịch và tải lên Wio Terminal

        > 💁 Nếu bạn dùng macOS, một thông báo về việc *Ổ ĐĨA CHƯA ĐƯỢC THÁO ĐÚNG CÁCH* sẽ xuất hiện. Nguyên nhân là Wio Terminal được gắn như một ổ đĩa trong quá trình nạp mã, rồi bị ngắt kết nối khi mã đã biên dịch được ghi vào thiết bị. Bạn có thể bỏ qua thông báo này.

    ⚠️ Nếu gặp lỗi cho biết cổng tải lên không khả dụng, trước tiên hãy đảm bảo Wio Terminal được kết nối với máy tính, đã bật bằng công tắc ở phía bên trái màn hình và đang ở chế độ tải lên. Đèn xanh ở phía dưới phải sáng, còn đèn xanh dương phải nhấp nháy. Nếu vẫn gặp lỗi, hãy kéo công tắc bật//tắt xuống hai lần liên tiếp thật nhanh để buộc Wio Terminal vào chế độ tải lên, rồi thử tải lên lần nữa.

PlatformIO có một Serial Monitor có thể theo dõi dữ liệu được gửi qua cáp USB từ Wio Terminal. Công cụ này cho phép bạn theo dõi dữ liệu được gửi bởi lệnh `Serial.println("Hello World");` .

1. Mở bảng lệnh của VS Code

1. Nhập `PlatformIO Serial` để tìm tùy chọn Serial Monitor, rồi chọn *PlatformIO: Serial Monitor*

    ![Tùy chọn Serial Monitor của PlatformIO trong bảng lệnh](../../../../../translated_images/vi/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Một cửa sổ terminal mới sẽ mở ra, và dữ liệu được gửi qua cổng nối tiếp sẽ được hiển thị liên tục trong cửa sổ này:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` sẽ in ra Serial Monitor sau mỗi 5 giây.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Chương trình 'Hello World' của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->