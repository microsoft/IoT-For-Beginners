# Kết nối thiết bị của bạn với Internet

![Tổng quan bài học dưới dạng sketchnote](../../../../../translated_images/vi/lesson-4.7344e074ea68fa54.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Bài học này được giảng dạy trong khuôn khổ [loạt bài Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Bài học được giảng dạy qua 2 video — một bài học dài 1 giờ và một buổi hỏi đáp dài 1 giờ đi sâu hơn vào một số phần của bài học và trả lời câu hỏi.

[![Bài 4: Kết nối thiết bị của bạn với Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Bài 4: Kết nối thiết bị của bạn với Internet — Giờ hỏi đáp](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Nhấp vào các hình ảnh phía trên để xem video

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Giới thiệu

Chữ **I** trong IoT là viết tắt của **Internet** — khả năng kết nối đám mây và các dịch vụ cho phép nhiều tính năng của thiết bị IoT, từ thu thập số đo từ các cảm biến kết nối với thiết bị đến gửi thông điệp để điều khiển bộ truyền động. Thiết bị IoT thường kết nối với một dịch vụ đám mây IoT duy nhất bằng giao thức truyền thông tiêu chuẩn; dịch vụ đó kết nối với phần còn lại của ứng dụng IoT, từ các dịch vụ AI đưa ra quyết định thông minh dựa trên dữ liệu đến ứng dụng web dùng để điều khiển hoặc lập báo cáo.

> 🎓 Dữ liệu được thu thập từ cảm biến và gửi lên đám mây được gọi là dữ liệu đo từ xa.

Thiết bị IoT có thể nhận thông điệp từ đám mây. Thông thường, các thông điệp này chứa lệnh — tức là chỉ dẫn để thực hiện một hành động, bên trong thiết bị (chẳng hạn như khởi động lại hoặc cập nhật chương trình cơ sở), hoặc thông qua bộ truyền động (chẳng hạn như bật đèn).

Bài học này giới thiệu một số giao thức truyền thông mà thiết bị IoT có thể sử dụng để kết nối với đám mây, cùng các loại dữ liệu chúng có thể gửi hoặc nhận. Bạn cũng sẽ thực hành với cả hai, bổ sung khả năng điều khiển đèn ngủ qua Internet và chuyển logic điều khiển LED sang mã “máy chủ” chạy cục bộ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Giao thức truyền thông](#communication-protocols)
* [Giao thức truyền tải thông điệp theo hàng đợi dữ liệu đo từ xa (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Dữ liệu đo từ xa](#telemetry)
* [Lệnh](#commands)

## Giao thức truyền thông

Có một số giao thức truyền thông phổ biến được thiết bị IoT sử dụng để giao tiếp qua Internet. Những giao thức phổ biến nhất dựa trên mô hình nhắn tin publish/subscribe thông qua một dạng bộ môi giới nào đó. Thiết bị IoT kết nối với bộ môi giới, gửi dữ liệu đo từ xa và đăng ký nhận lệnh. Các dịch vụ đám mây cũng kết nối với bộ môi giới, đăng ký nhận tất cả thông điệp dữ liệu đo từ xa và gửi lệnh đến từng thiết bị cụ thể hoặc nhóm thiết bị.

![Thiết bị IoT kết nối với bộ môi giới, gửi dữ liệu đo từ xa và đăng ký nhận lệnh. Các dịch vụ đám mây kết nối với bộ môi giới, đăng ký nhận tất cả dữ liệu đo từ xa và gửi lệnh đến các thiết bị cụ thể.](../../../../../translated_images/vi/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT là giao thức truyền thông phổ biến nhất dành cho thiết bị IoT và sẽ được đề cập trong bài học này. Các giao thức khác bao gồm AMQP và HTTP/HTTPS.

## Giao thức truyền tải thông điệp theo hàng đợi dữ liệu đo từ xa (MQTT)

[MQTT](http://mqtt.org) là một giao thức nhắn tin tiêu chuẩn mở, gọn nhẹ, có thể gửi thông điệp giữa các thiết bị. Giao thức này được thiết kế vào năm 1999 để giám sát đường ống dẫn dầu, trước khi được IBM phát hành dưới dạng tiêu chuẩn mở 15 năm sau đó.

MQTT có một bộ môi giới và nhiều máy khách. Tất cả máy khách kết nối với bộ môi giới, và bộ môi giới định tuyến thông điệp đến các máy khách phù hợp. Thông điệp được định tuyến bằng các chủ đề có tên, thay vì gửi trực tiếp đến từng máy khách. Máy khách có thể gửi thông điệp lên một chủ đề, và bất kỳ máy khách nào đăng ký chủ đề đó đều sẽ nhận được thông điệp.

![Thiết bị IoT gửi dữ liệu đo từ xa lên /chủ đề dữ liệu đo từ xa và dịch vụ đám mây đăng ký chủ đề đó](../../../../../translated_images/vi/mqtt.cbf7f21d9adc3e17.webp)

✅ Hãy tìm hiểu. Nếu có nhiều thiết bị IoT, làm thế nào để đảm bảo bộ môi giới MQTT của bạn có thể xử lý tất cả thông điệp?

### Kết nối thiết bị IoT với MQTT

Bước đầu tiên để bổ sung khả năng điều khiển đèn ngủ qua Internet là kết nối đèn với một bộ môi giới MQTT.

#### Nhiệm vụ

Kết nối thiết bị của bạn với một bộ môi giới MQTT.

Trong phần này của bài học, bạn sẽ kết nối đèn ngủ IoT với Internet để có thể điều khiển từ xa. Sau đó trong bài học, thiết bị IoT sẽ gửi thông điệp dữ liệu đo từ xa về mức độ ánh sáng qua MQTT đến một bộ môi giới MQTT công khai; một đoạn mã máy chủ bạn viết sẽ nhận dữ liệu này. Mã sẽ kiểm tra mức độ ánh sáng và gửi thông điệp lệnh trở lại thiết bị, yêu cầu bật hoặc tắt LED.

Trường hợp sử dụng thực tế của thiết lập này có thể là thu thập dữ liệu từ nhiều cảm biến ánh sáng trước khi quyết định bật đèn tại nơi có nhiều đèn, chẳng hạn như sân vận động. Cách này có thể ngăn đèn bật lên nếu chỉ một cảm biến bị mây hoặc chim che khuất, trong khi các cảm biến khác vẫn phát hiện đủ ánh sáng.

✅ Những tình huống nào khác cần đánh giá dữ liệu từ nhiều cảm biến trước khi gửi lệnh?

Thay vì phải xử lý sự phức tạp khi thiết lập bộ môi giới MQTT trong khuôn khổ bài tập này, bạn có thể dùng máy chủ thử nghiệm công khai chạy [Eclipse Mosquitto](https://www.mosquitto.org), một bộ môi giới MQTT mã nguồn mở. Bộ môi giới thử nghiệm này được cung cấp công khai tại [test.mosquitto.org](https://test.mosquitto.org), không yêu cầu tạo tài khoản, nên đây là công cụ tuyệt vời để thử nghiệm máy khách và máy chủ MQTT.

> 💁 Bộ môi giới thử nghiệm này là công khai và không bảo mật. Bất kỳ ai cũng có thể nghe được những gì bạn gửi, vì vậy không nên dùng bộ môi giới này với dữ liệu cần được giữ riêng tư

![Sơ đồ luồng của bài tập cho thấy mức độ ánh sáng được đọc và kiểm tra, sau đó LED được điều khiển](../../../../../translated_images/vi/assignment-1-internet-flow.3256feab5f052fd2.webp)

Thực hiện bước phù hợp bên dưới để kết nối thiết bị của bạn với bộ môi giới MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-mqtt.md)

### Tìm hiểu sâu hơn về MQTT

Chủ đề có thể được phân cấp, và máy khách có thể đăng ký các cấp khác nhau trong hệ thống phân cấp bằng cách sử dụng ký tự đại diện. Ví dụ: bạn có thể gửi thông điệp dữ liệu đo nhiệt độ đến chủ đề `/telemetry/temperature` và thông điệp độ ẩm đến chủ đề `/telemetry/humidity` ; sau đó, trong ứng dụng đám mây, bạn đăng ký chủ đề `/telemetry/*` để nhận cả thông điệp dữ liệu đo nhiệt độ và độ ẩm.

Thông điệp có thể được gửi với mức chất lượng dịch vụ (QoS), mức này xác định mức độ đảm bảo thông điệp được nhận.

* Tối đa một lần — thông điệp chỉ được gửi một lần và máy khách cùng bộ môi giới không thực hiện thêm bước nào để xác nhận đã gửi thành công (gửi rồi quên).
* Ít nhất một lần — bên gửi thử gửi lại thông điệp nhiều lần cho đến khi nhận được xác nhận (gửi có xác nhận).
* Chính xác một lần — bên gửi và bên nhận thực hiện bắt tay hai bước để đảm bảo chỉ nhận được một bản sao của thông điệp (gửi đảm bảo).

✅ Những tình huống nào có thể cần thông điệp được gửi đảm bảo thay vì gửi rồi quên?

Mặc dù tên gọi là Message Queueing (các chữ cái đầu trong MQTT), giao thức này thực tế không hỗ trợ hàng đợi thông điệp. Điều đó có nghĩa là nếu máy khách ngắt kết nối rồi kết nối lại, máy khách sẽ không nhận được các thông điệp đã gửi trong thời gian ngắt kết nối, ngoại trừ những thông điệp mà máy khách đã bắt đầu xử lý bằng quy trình QoS. Thông điệp có thể được đặt cờ retained. Nếu cờ này được bật, bộ môi giới MQTT sẽ lưu thông điệp cuối cùng được gửi lên một chủ đề có cờ này và gửi thông điệp đó cho bất kỳ máy khách nào đăng ký chủ đề sau đó. Nhờ vậy, máy khách luôn nhận được thông điệp mới nhất.

MQTT cũng hỗ trợ chức năng duy trì kết nối để kiểm tra xem kết nối còn hoạt động hay không trong những khoảng thời gian dài giữa các thông điệp.

> 🦟 [Mosquitto của Eclipse Foundation](https://mosquitto.org) có một bộ môi giới MQTT miễn phí mà bạn có thể tự chạy để thử nghiệm với MQTT, cùng một bộ môi giới MQTT công khai để kiểm tra mã của bạn, được lưu trữ tại [test.mosquitto.org](https://test.mosquitto.org).

Kết nối MQTT có thể công khai và mở, hoặc được mã hóa và bảo mật bằng tên người dùng và mật khẩu, hoặc chứng chỉ.

> 💁 MQTT giao tiếp qua TCP/IP, cùng giao thức mạng nền tảng với HTTP nhưng sử dụng cổng khác. Bạn cũng có thể dùng MQTT qua websockets để giao tiếp với ứng dụng web chạy trong trình duyệt, hoặc trong những trường hợp tường lửa hay quy tắc mạng khác chặn kết nối MQTT tiêu chuẩn.

## Dữ liệu đo từ xa

Từ telemetry bắt nguồn từ các từ gốc tiếng Hy Lạp có nghĩa là đo lường từ xa. Telemetry là hoạt động thu thập dữ liệu từ cảm biến và gửi dữ liệu đó lên đám mây.

> 💁 Một trong những thiết bị telemetry đầu tiên được phát minh ở Pháp vào năm 1874 và gửi dữ liệu thời tiết cùng độ sâu tuyết theo thời gian thực từ Mont Blanc đến Paris. Thiết bị này sử dụng dây dẫn vật lý vì khi đó chưa có công nghệ không dây.

Hãy xem lại ví dụ về bộ điều nhiệt thông minh trong Bài 1.

![Bộ điều nhiệt kết nối Internet sử dụng nhiều cảm biến trong phòng](../../../../../translated_images/vi/telemetry.21e5d8b97649d2eb.webp)

Bộ điều nhiệt có các cảm biến nhiệt độ để thu thập dữ liệu đo từ xa. Nhiều khả năng thiết bị có một cảm biến nhiệt độ tích hợp, đồng thời có thể kết nối với nhiều cảm biến nhiệt độ bên ngoài thông qua một giao thức không dây như [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Ví dụ về dữ liệu đo từ xa mà thiết bị có thể gửi:

| Tên | Giá trị | Mô tả |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Nhiệt độ được đo bởi cảm biến nhiệt độ tích hợp trong bộ điều nhiệt |
| `livingroom_temperature` | 19°C | Nhiệt độ được đo bởi một cảm biến nhiệt độ từ xa có tên `livingroom` để xác định căn phòng đặt cảm biến |
| `bedroom_temperature` | 21°C | Nhiệt độ được đo bởi một cảm biến nhiệt độ từ xa có tên `bedroom` để xác định căn phòng đặt cảm biến |

Sau đó, dịch vụ đám mây có thể dùng dữ liệu đo từ xa này để quyết định gửi những lệnh nào nhằm điều khiển hệ thống sưởi.

### Gửi dữ liệu đo từ xa từ thiết bị IoT

Bước tiếp theo để bổ sung khả năng điều khiển đèn ngủ qua Internet là gửi dữ liệu đo mức độ ánh sáng đến bộ môi giới MQTT trên một chủ đề dữ liệu đo từ xa.

#### Nhiệm vụ — gửi dữ liệu đo từ xa từ thiết bị IoT

Gửi dữ liệu đo mức độ ánh sáng đến bộ môi giới MQTT.

Dữ liệu được gửi dưới dạng mã hóa JSON — viết tắt của JavaScript Object Notation, một tiêu chuẩn mã hóa dữ liệu dạng văn bản bằng các cặp khóa/giá trị.

✅ Nếu bạn chưa biết về JSON, bạn có thể tìm hiểu thêm tại [tài liệu trên JSON.org](https://www.json.org/).

Thực hiện bước phù hợp bên dưới để gửi dữ liệu đo từ xa từ thiết bị của bạn đến bộ môi giới MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-telemetry.md)

### Nhận dữ liệu đo từ xa từ bộ môi giới MQTT

Gửi dữ liệu đo từ xa chẳng ích gì nếu không có ai ở đầu bên kia lắng nghe. Cần có thứ gì đó lắng nghe dữ liệu đo mức độ ánh sáng để xử lý. Loại mã “máy chủ” này thường được triển khai lên dịch vụ đám mây trong khuôn khổ một ứng dụng IoT lớn hơn, nhưng ở đây bạn sẽ chạy mã cục bộ trên máy tính (hoặc trên Pi nếu bạn trực tiếp lập trình trên đó). Mã máy chủ là một ứng dụng Python lắng nghe các thông điệp dữ liệu đo mức độ ánh sáng qua MQTT. Sau đó trong bài học này, bạn sẽ lập trình để ứng dụng gửi lại thông điệp lệnh yêu cầu bật hoặc tắt LED.

✅ Hãy tìm hiểu: Điều gì xảy ra với thông điệp MQTT nếu không có bên nào lắng nghe?

#### Cài đặt Python và VS Code

Nếu chưa cài Python và VS Code trên máy tính, bạn cần cài đặt cả hai để lập trình máy chủ. Nếu đang dùng thiết bị IoT ảo hoặc làm việc trên Raspberry Pi, bạn có thể bỏ qua bước này vì các phần mềm này lẽ ra đã được cài đặt và cấu hình sẵn.

##### Nhiệm vụ — cài đặt Python và VS Code

Cài đặt Python và VS Code.

1. Cài đặt Python. Tham khảo [trang tải xuống Python](https://www.python.org/downloads/) để biết hướng dẫn cài đặt phiên bản Python mới nhất.

1. Cài đặt Visual Studio Code (VS Code). Đây là trình soạn thảo bạn sẽ dùng để viết mã Python cho thiết bị ảo. Tham khảo [tài liệu VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) để biết hướng dẫn cài đặt VS Code.

    > 💁 Bạn có thể tự do sử dụng bất kỳ IDE hoặc trình soạn thảo Python nào cho các bài học này nếu có công cụ yêu thích, nhưng hướng dẫn trong bài học sẽ dựa trên VS Code.

1. Cài đặt tiện ích mở rộng Pylance cho VS Code. Đây là tiện ích mở rộng của VS Code cung cấp hỗ trợ ngôn ngữ Python. Tham khảo [tài liệu về tiện ích mở rộng Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) để biết hướng dẫn cài đặt tiện ích mở rộng này trong VS Code.

#### Cấu hình môi trường ảo Python

Một trong những tính năng mạnh mẽ của Python là khả năng cài đặt [các gói pip](https://pypi.org) — đây là các gói mã do người khác viết và phát hành trên Internet. Bạn có thể cài đặt gói pip vào máy tính chỉ bằng một lệnh, rồi sử dụng gói đó trong mã của mình. Bạn sẽ dùng pip để cài đặt một gói hỗ trợ giao tiếp qua MQTT.

Theo mặc định, khi cài đặt một gói, gói đó sẽ khả dụng ở mọi nơi trên máy tính của bạn; điều này có thể dẫn đến vấn đề về phiên bản gói—chẳng hạn như một ứng dụng phụ thuộc vào một phiên bản gói bị lỗi khi bạn cài đặt phiên bản mới cho ứng dụng khác. Để khắc phục vấn đề này, bạn có thể sử dụng một [môi trường ảo Python](https://docs.python.org/3/library/venv.html), về cơ bản là một bản sao Python trong một thư mục riêng; khi cài đặt các gói pip, chúng chỉ được cài vào thư mục đó.

##### Bài tập - cấu hình môi trường ảo Python

Cấu hình môi trường ảo Python và cài đặt các gói pip MQTT.

1. Trong terminal hoặc dòng lệnh, chạy lệnh sau tại vị trí bạn chọn để tạo và chuyển đến một thư mục mới:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Tiếp theo, chạy lệnh sau để tạo môi trường ảo trong thư mục `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Bạn cần gọi rõ ràng `python3` để tạo môi trường ảo, phòng trường hợp bạn đã cài Python 2 cùng với Python 3 (phiên bản mới nhất). Nếu đã cài Python2, việc gọi `python` sẽ dùng Python 2 thay vì Python 3

1. Kích hoạt môi trường ảo:

    * Trên Windows:
        * Nếu bạn dùng Command Prompt hoặc Command Prompt trong Windows Terminal, hãy chạy:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Nếu bạn dùng PowerShell, hãy chạy:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Trên macOS hoặc Linux, hãy chạy:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Bạn cần chạy các lệnh này tại cùng vị trí đã chạy lệnh tạo môi trường ảo. Bạn không bao giờ cần chuyển vào thư mục `.venv` , hãy luôn chạy lệnh kích hoạt cũng như mọi lệnh cài đặt gói hoặc chạy mã từ thư mục bạn đang ở khi tạo môi trường ảo.

1. Sau khi kích hoạt môi trường ảo, lệnh `python` mặc định sẽ chạy phiên bản Python đã được dùng để tạo môi trường ảo. Chạy lệnh sau để xem phiên bản:

    ```sh
    python --version
    ```

    Kết quả sẽ tương tự như sau:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Hãy dùng một phiên bản Python hiện còn được hỗ trợ. Paho-MQTT 2 yêu cầu Python 3.7 trở lên. Nếu phiên bản Python của bạn quá cũ, hãy cài đặt phiên bản được hỗ trợ và tạo lại môi trường ảo này.

1. Chạy các lệnh sau để cài đặt gói pip cho [Paho-MQTT](https://pypi.org/project/paho-mqtt/), một thư viện MQTT phổ biến.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Gói pip này sẽ chỉ được cài trong môi trường ảo và sẽ không khả dụng ở bên ngoài môi trường này.

#### Viết mã máy chủ

Giờ đây có thể viết mã máy chủ bằng Python.

##### Bài tập - viết mã máy chủ

Viết mã máy chủ.

1. Trong terminal hoặc dòng lệnh, chạy lệnh sau bên trong môi trường ảo để tạo một tệp Python có tên `app.py`:

    * Trên Windows, chạy:

        ```cmd
        type nul > app.py
        ```

    * Trên macOS hoặc Linux, chạy:

        ```cmd
        touch app.py
        ```

1. Mở thư mục hiện tại trong VS Code:

    ```sh
    code .
    ```

1. Khi VS Code khởi chạy, môi trường ảo Python sẽ được kích hoạt. Trạng thái này sẽ hiển thị ở thanh trạng thái phía dưới:

    ![VS Code hiển thị môi trường ảo đang được chọn](../../../../../translated_images/vi/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Nếu Terminal của VS Code đã chạy khi VS Code khởi động, môi trường ảo sẽ không được kích hoạt trong Terminal đó. Cách dễ nhất là đóng Terminal bằng nút **Đóng phiên bản Terminal đang hoạt động** :

    ![Nút Đóng phiên bản Terminal đang hoạt động của VS Code](../../../../../translated_images/vi/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Khởi chạy Terminal mới trong VS Code bằng cách chọn *Terminal -> New Terminal, hoặc nhấn `` CTRL+` ``. Terminal mới sẽ tải môi trường ảo và lệnh kích hoạt sẽ xuất hiện trong Terminal. Tên môi trường ảo (`.venv`) cũng sẽ hiển thị trong dấu nhắc lệnh:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Mở tệp `app.py` trong trình khám phá của VS Code và thêm đoạn mã sau:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Thay thế `<ID>` ở dòng 6 bằng ID duy nhất mà bạn đã dùng khi tạo mã thiết bị.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Trong Terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python:

    ```sh
    python app.py
    ```

    Ứng dụng sẽ bắt đầu lắng nghe các thông điệp từ thiết bị IoT.

1. Đảm bảo thiết bị của bạn đang chạy và gửi thông điệp đo từ xa. Điều chỉnh mức ánh sáng mà thiết bị thật hoặc thiết bị ảo của bạn phát hiện. Các thông điệp nhận được sẽ được in ra Terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Tệp app.py trong môi trường ảo nightlight phải đang chạy để tệp app.py trong môi trường ảo nightlight-server nhận được các thông điệp đang được gửi.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Nên gửi dữ liệu đo từ xa bao lâu một lần?

Một điều quan trọng cần cân nhắc với dữ liệu đo từ xa là nên đo và gửi dữ liệu thường xuyên đến mức nào. Câu trả lời là: tùy trường hợp. Đo thường xuyên giúp bạn phản hồi nhanh hơn trước những thay đổi trong kết quả đo, nhưng sẽ tiêu thụ nhiều điện năng hơn, dùng nhiều băng thông hơn, tạo ra nhiều dữ liệu hơn và cần thêm tài nguyên đám mây để xử lý. Bạn cần đo đủ thường xuyên, nhưng không quá thường xuyên.

Với bộ điều nhiệt, có lẽ đo vài phút một lần là quá đủ vì nhiệt độ không thay đổi thường xuyên đến vậy. Nếu chỉ đo một lần mỗi ngày, bạn có thể vẫn sưởi ấm nhà theo nhiệt độ ban đêm vào giữa một ngày nắng; còn nếu đo mỗi giây, bạn sẽ có hàng nghìn phép đo nhiệt độ trùng lặp không cần thiết, làm tiêu tốn tốc độ Internet và băng thông của người dùng (—một vấn đề đối với những người có gói băng thông hạn chế), tiêu thụ nhiều điện năng hơn, có thể gây vấn đề cho các thiết bị dùng pin như cảm biến từ xa, đồng thời làm tăng chi phí tài nguyên điện toán đám mây của nhà cung cấp để xử lý và lưu trữ dữ liệu.

Nếu bạn đang giám sát dữ liệu của một thiết bị trong nhà máy mà khi hỏng có thể gây thiệt hại nghiêm trọng và mất hàng triệu đô la doanh thu, thì có thể cần đo nhiều lần mỗi giây. Lãng phí băng thông vẫn tốt hơn là bỏ lỡ dữ liệu đo từ xa cho biết máy cần được dừng lại và sửa chữa trước khi hỏng.

> 💁 Trong tình huống này, bạn có thể cân nhắc dùng một thiết bị biên để xử lý dữ liệu đo từ xa trước, nhằm giảm sự phụ thuộc vào Internet.

### Mất kết nối

Kết nối Internet có thể không ổn định và thường xuyên bị gián đoạn. Trong những trường hợp này, thiết bị IoT nên làm gì—để mất dữ liệu hay lưu dữ liệu cho đến khi kết nối được khôi phục? Một lần nữa, câu trả lời là tùy trường hợp.

Với bộ điều nhiệt, có lẽ có thể bỏ dữ liệu ngay khi có phép đo nhiệt độ mới. Hệ thống sưởi không cần biết rằng 20 phút trước nhiệt độ là 20,5°C nếu hiện tại đã là 19°C; chính nhiệt độ hiện tại mới quyết định có nên bật hay tắt hệ thống sưởi.

Với máy móc, có thể bạn muốn giữ lại dữ liệu, đặc biệt nếu dữ liệu được dùng để tìm xu hướng. Có những mô hình học máy có thể phát hiện điểm bất thường trong luồng dữ liệu bằng cách xem xét dữ liệu trong một khoảng thời gian xác định (chẳng hạn như một giờ vừa qua) và phát hiện dữ liệu bất thường. Cách này thường được dùng để bảo trì dự đoán, tìm dấu hiệu cho thấy một thứ gì đó có thể sắp hỏng để bạn sửa chữa hoặc thay thế trước khi việc đó xảy ra. Bạn có thể muốn gửi mọi dữ liệu đo từ xa của máy để xử lý nhằm phát hiện bất thường; như vậy, khi thiết bị IoT kết nối lại được, nó sẽ gửi toàn bộ dữ liệu đo từ xa được tạo ra trong thời gian Internet bị gián đoạn.

Các nhà thiết kế thiết bị IoT cũng nên cân nhắc liệu thiết bị có thể được sử dụng khi Internet bị gián đoạn hoặc mất tín hiệu do vị trí hay không. Bộ điều nhiệt thông minh nên có thể đưa ra một số quyết định hạn chế để điều khiển hệ thống sưởi nếu không thể gửi dữ liệu đo từ xa lên đám mây do sự cố.

[![Chiếc Ferrari này đã bị biến thành cục gạch vì có người cố nâng cấp nó dưới tầng hầm, nơi không có sóng di động](../../../../../translated_images/vi/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Để MQTT xử lý tình trạng mất kết nối, mã thiết bị và mã máy chủ cần chịu trách nhiệm đảm bảo thông điệp được gửi đi nếu cần; ví dụ, yêu cầu mọi thông điệp đã gửi phải được phản hồi bằng thông điệp bổ sung trên một chủ đề phản hồi, nếu không thì tự đưa chúng vào hàng đợi để gửi lại sau.

## Lệnh

Lệnh là các thông điệp được gửi từ đám mây đến thiết bị, chỉ thị thiết bị thực hiện một việc nào đó. Phần lớn thời gian, việc này liên quan đến việc tạo ra một dạng đầu ra thông qua cơ cấu chấp hành, nhưng cũng có thể là chỉ thị dành cho chính thiết bị, chẳng hạn như khởi động lại hoặc thu thập thêm dữ liệu đo từ xa rồi gửi lại để phản hồi lệnh.

![Bộ điều nhiệt kết nối Internet nhận lệnh bật hệ thống sưởi](../../../../../translated_images/vi/commands.d6c06bbbb3a02cce.webp)

Bộ điều nhiệt có thể nhận lệnh từ đám mây để bật hệ thống sưởi. Dựa trên dữ liệu đo từ xa từ tất cả các cảm biến, nếu dịch vụ đám mây quyết định rằng cần bật hệ thống sưởi thì dịch vụ sẽ gửi lệnh tương ứng.

### Gửi lệnh đến MQTT broker

Bước tiếp theo để hoàn thiện đèn ngủ điều khiển qua Internet là để mã máy chủ gửi lệnh trở lại thiết bị IoT, nhằm điều khiển đèn dựa trên mức ánh sáng mà thiết bị cảm nhận được.

1. Mở mã máy chủ trong VS Code

1. Thêm dòng sau vào sau phần khai báo `client_telemetry_topic` để xác định chủ đề sẽ gửi lệnh đến:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Thêm đoạn mã sau vào cuối hàm `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Đoạn mã này gửi một thông điệp JSON đến chủ đề lệnh với giá trị `led_on` được đặt thành true hoặc false tùy thuộc vào việc mức ánh sáng có thấp hơn 300 hay không. Nếu mức ánh sáng thấp hơn 300, true sẽ được gửi để yêu cầu thiết bị bật đèn LED.

1. Chạy mã như trước

1. Điều chỉnh mức ánh sáng mà thiết bị thật hoặc thiết bị ảo của bạn phát hiện. Các thông điệp nhận được và lệnh được gửi sẽ được ghi vào Terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Dữ liệu đo từ xa và lệnh đang được gửi trên mỗi loại chỉ một chủ đề. Điều này có nghĩa là dữ liệu đo từ xa từ nhiều thiết bị sẽ xuất hiện trên cùng một chủ đề dữ liệu đo từ xa, còn lệnh gửi đến nhiều thiết bị sẽ xuất hiện trên cùng một chủ đề lệnh. Nếu muốn gửi lệnh đến một thiết bị cụ thể, bạn có thể dùng nhiều chủ đề, đặt tên bằng ID thiết bị duy nhất, chẳng hạn như `/commands/device1`, `/commands/device2`. Như vậy, thiết bị có thể lắng nghe những thông điệp chỉ dành riêng cho thiết bị đó.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Xử lý lệnh trên thiết bị IoT

Giờ đây, khi các lệnh đang được gửi từ máy chủ, bạn có thể thêm mã vào thiết bị IoT để xử lý chúng và điều khiển đèn LED.

Làm theo bước phù hợp bên dưới để lắng nghe lệnh từ MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-commands.md)

Sau khi viết và chạy đoạn mã này, hãy thử thay đổi mức ánh sáng. Theo dõi đầu ra từ máy chủ và thiết bị, đồng thời quan sát đèn LED khi bạn thay đổi mức ánh sáng.

### Mất kết nối

Dịch vụ đám mây nên làm gì nếu cần gửi lệnh đến một thiết bị IoT đang ngoại tuyến? Một lần nữa, câu trả lời là tùy trường hợp.

Nếu lệnh mới nhất ghi đè lệnh trước đó thì có lẽ có thể bỏ qua các lệnh cũ. Nếu dịch vụ đám mây gửi lệnh bật hệ thống sưởi rồi gửi lệnh tắt hệ thống sưởi, thì có thể bỏ qua lệnh bật và không gửi lại.

Nếu cần xử lý các lệnh theo trình tự—chẳng hạn như nâng cánh tay rô-bốt lên rồi đóng bộ kẹp—thì phải gửi chúng theo đúng thứ tự sau khi kết nối được khôi phục.

✅ Nếu cần, thiết bị hoặc mã máy chủ có thể đảm bảo các lệnh luôn được gửi và xử lý theo đúng thứ tự qua MQTT bằng cách nào?

---

## 🚀 Thử thách

Trong ba bài học vừa qua, thử thách là liệt kê càng nhiều thiết bị IoT trong nhà, trường học hoặc nơi làm việc của bạn càng tốt, xác định xem chúng được xây dựng dựa trên vi điều khiển hay máy tính bo mạch đơn, hoặc kết hợp cả hai, và suy nghĩ xem chúng đang sử dụng những cảm biến và cơ cấu chấp hành nào.

Với những thiết bị này, hãy nghĩ xem chúng có thể gửi hoặc nhận những thông điệp nào. Chúng gửi dữ liệu đo từ xa nào? Chúng có thể nhận những thông điệp hoặc lệnh nào? Bạn có nghĩ chúng an toàn không?

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ôn tập và tự học

Đọc thêm về MQTT trên [trang Wikipedia về MQTT](https://wikipedia.org/wiki/MQTT).

Thử tự chạy một MQTT broker bằng cách sử dụng [Mosquitto](https://www.mosquitto.org) và kết nối với broker đó từ thiết bị IoT và mã máy chủ của bạn.

> 💁 Mẹo - theo mặc định, Mosquitto không cho phép kết nối ẩn danh (tức là kết nối mà không cần tên người dùng và mật khẩu), và không cho phép kết nối từ bên ngoài máy tính đang chạy nó.
> Bạn có thể khắc phục điều này bằng một [`mosquitto.conf` tệp cấu hình](https://www.mosquitto.org/man/mosquitto-conf-5.html) với nội dung sau:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Bài tập

[So sánh và đối chiếu MQTT với các giao thức truyền thông khác](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->