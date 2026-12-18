# Kết nối thiết bị của bạn với Internet

![Tổng quan bài học dưới dạng ghi chú minh họa](../../../../../translated_images/vi/lesson-4.7344e074ea68fa54.webp)

> Ghi chú minh họa của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Bài học này được giảng dạy trong khuôn khổ chuỗi [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Bài học được giảng dạy qua 2 video: một bài học kéo dài 1 giờ và một giờ trao đổi trực tuyến để tìm hiểu sâu hơn một số phần của bài học và trả lời câu hỏi.

[![Bài học 4: Kết nối thiết bị của bạn với Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Bài học 4: Kết nối thiết bị của bạn với Internet - Giờ trao đổi](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

## Câu hỏi trước bài học

[Câu hỏi trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Giới thiệu

Chữ **I** trong IoT là viết tắt của **Internet** — khả năng kết nối đám mây và các dịch vụ giúp IoT có nhiều tính năng, từ thu thập số đo từ các cảm biến kết nối với thiết bị đến gửi thông điệp điều khiển bộ truyền động. Các thiết bị IoT thường kết nối với một dịch vụ IoT đám mây duy nhất bằng giao thức truyền thông tiêu chuẩn. Dịch vụ đó được kết nối với các phần còn lại trong ứng dụng IoT của bạn, từ dịch vụ AI đưa ra quyết định thông minh dựa trên dữ liệu đến ứng dụng web để điều khiển hoặc lập báo cáo.

> 🎓 Dữ liệu thu thập từ cảm biến và gửi lên đám mây được gọi là dữ liệu đo từ xa.

Thiết bị IoT có thể nhận thông điệp từ đám mây. Thông điệp thường chứa các lệnh — tức là chỉ dẫn để thực hiện một hành động, bên trong thiết bị (chẳng hạn như khởi động lại hoặc cập nhật chương trình cơ sở), hoặc thông qua bộ truyền động (chẳng hạn như bật đèn).

Bài học này giới thiệu một số giao thức truyền thông mà thiết bị IoT có thể dùng để kết nối với đám mây, cũng như các loại dữ liệu mà chúng có thể gửi hoặc nhận. Bạn cũng sẽ thực hành cả hai nội dung này, thêm khả năng điều khiển qua Internet cho đèn ngủ và chuyển logic điều khiển đèn LED sang mã “máy chủ” chạy cục bộ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Giao thức truyền thông](#communication-protocols)
* [Giao thức truyền tải thông điệp đo từ xa theo hàng đợi (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Dữ liệu đo từ xa](#telemetry)
* [Lệnh](#commands)

## Giao thức truyền thông

Có một số giao thức truyền thông phổ biến được các thiết bị IoT sử dụng để giao tiếp với Internet. Những giao thức phổ biến nhất dựa trên mô hình nhắn tin xuất bản/-đăng ký thông qua một loại trình môi giới. Các thiết bị IoT kết nối với trình môi giới, xuất bản dữ liệu đo từ xa và đăng ký nhận lệnh. Các dịch vụ đám mây cũng kết nối với trình môi giới, đăng ký nhận tất cả thông điệp dữ liệu đo từ xa và xuất bản lệnh gửi đến từng thiết bị cụ thể hoặc các nhóm thiết bị.

![Thiết bị IoT kết nối với trình môi giới, xuất bản dữ liệu đo từ xa và đăng ký nhận lệnh. Các dịch vụ đám mây kết nối với trình môi giới, đăng ký nhận tất cả dữ liệu đo từ xa và gửi lệnh đến các thiết bị cụ thể.](../../../../../translated_images/vi/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT là giao thức truyền thông phổ biến nhất dành cho các thiết bị IoT và sẽ được đề cập trong bài học này. Các giao thức khác gồm AMQP và HTTP/HTTPS.

## Giao thức truyền tải thông điệp đo từ xa theo hàng đợi (MQTT)

[MQTT](http://mqtt.org) là một giao thức nhắn tin tiêu chuẩn mở, nhẹ, có thể gửi thông điệp giữa các thiết bị. Giao thức này được thiết kế vào năm 1999 để giám sát các đường ống dẫn dầu, trước khi được IBM phát hành dưới dạng tiêu chuẩn mở 15 năm sau đó.

MQTT có một trình môi giới và nhiều máy khách. Tất cả máy khách kết nối với trình môi giới, và trình môi giới định tuyến thông điệp đến các máy khách liên quan. Thông điệp được định tuyến bằng các chủ đề có tên, thay vì gửi trực tiếp đến một máy khách cụ thể. Máy khách có thể xuất bản lên một chủ đề, và mọi máy khách đăng ký chủ đề đó sẽ nhận được thông điệp.

![Thiết bị IoT xuất bản dữ liệu đo từ xa lên /chủ đề dữ liệu đo từ xa, còn dịch vụ đám mây đăng ký nhận dữ liệu từ chủ đề đó](../../../../../translated_images/vi/mqtt.cbf7f21d9adc3e17.webp)

✅ Hãy tìm hiểu thêm. Nếu có nhiều thiết bị IoT, làm cách nào để đảm bảo trình môi giới MQTT có thể xử lý tất cả thông điệp?

### Kết nối thiết bị IoT của bạn với MQTT

Bước đầu tiên để thêm khả năng điều khiển qua Internet cho đèn ngủ là kết nối thiết bị với một trình môi giới MQTT.

#### Nhiệm vụ

Kết nối thiết bị của bạn với một trình môi giới MQTT.

Trong phần này của bài học, bạn sẽ kết nối đèn ngủ IoT với Internet để có thể điều khiển từ xa. Ở phần sau của bài học, thiết bị IoT sẽ gửi thông điệp dữ liệu đo từ xa về mức ánh sáng qua MQTT đến một trình môi giới MQTT công khai. Một đoạn mã máy chủ do bạn viết sẽ nhận thông điệp này. Mã đó sẽ kiểm tra mức ánh sáng rồi gửi thông điệp lệnh trở lại thiết bị, yêu cầu bật hoặc tắt đèn LED.

Một ứng dụng thực tế của thiết lập như vậy là thu thập dữ liệu từ nhiều cảm biến ánh sáng trước khi quyết định bật đèn tại một địa điểm có nhiều đèn, chẳng hạn như sân vận động. Việc này có thể ngăn đèn bật lên nếu chỉ một cảm biến bị mây che hoặc bị chim che khuất, trong khi các cảm biến khác phát hiện đủ ánh sáng.

✅ Những tình huống nào khác cần đánh giá dữ liệu từ nhiều cảm biến trước khi gửi lệnh?

Thay vì phải xử lý những phức tạp khi thiết lập một trình môi giới MQTT trong bài tập này, bạn có thể dùng máy chủ thử nghiệm công khai chạy [Eclipse Mosquitto](https://www.mosquitto.org), một trình môi giới MQTT mã nguồn mở. Trình môi giới thử nghiệm này được cung cấp công khai tại [test.mosquitto.org](https://test.mosquitto.org)và không yêu cầu tạo tài khoản, nên đây là công cụ tuyệt vời để thử nghiệm máy khách và máy chủ MQTT.

> 💁 Trình môi giới thử nghiệm này công khai và không bảo mật. Bất kỳ ai cũng có thể nghe những gì bạn xuất bản, vì vậy không nên dùng nó với dữ liệu cần được giữ riêng tư

![Sơ đồ luồng của bài tập cho thấy các mức ánh sáng được đọc và kiểm tra, sau đó đèn LED được điều khiển](../../../../../translated_images/vi/assignment-1-internet-flow.3256feab5f052fd2.webp)

Làm theo bước tương ứng bên dưới để kết nối thiết bị với trình môi giới MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Máy tính bảng đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-mqtt.md)

### Tìm hiểu sâu hơn về MQTT

Các chủ đề có thể được phân cấp, và máy khách có thể đăng ký ở nhiều cấp khác nhau trong hệ thống phân cấp bằng ký tự đại diện. Ví dụ: bạn có thể gửi thông điệp dữ liệu đo từ xa về nhiệt độ đến chủ đề `/telemetry/temperature` và thông điệp về độ ẩm đến chủ đề `/telemetry/humidity` sau đó đăng ký chủ đề trong ứng dụng đám mây của bạn để `/telemetry/*` nhận được cả thông điệp dữ liệu đo từ xa về nhiệt độ lẫn độ ẩm.

Thông điệp có thể được gửi với mức chất lượng dịch vụ (QoS), xác định mức đảm bảo thông điệp được nhận.

* Tối đa một lần - thông điệp chỉ được gửi một lần, máy khách và trình môi giới không thực hiện thêm bước nào để xác nhận việc gửi thành công (gửi rồi bỏ).
* Ít nhất một lần - bên gửi thử gửi lại thông điệp nhiều lần cho đến khi nhận được xác nhận (gửi có xác nhận).
* Chính xác một lần - bên gửi và bên nhận thực hiện quy trình bắt tay hai bước để đảm bảo chỉ nhận được một bản sao của thông điệp (gửi đảm bảo).

✅ Trong những tình huống nào bạn cần gửi thông điệp đảm bảo thay vì gửi rồi bỏ?

Mặc dù tên gọi là Message Queueing (các chữ cái đầu trong MQTT), nhưng MQTT thực tế không hỗ trợ hàng đợi thông điệp. Điều này có nghĩa là nếu máy khách ngắt kết nối rồi kết nối lại, máy khách sẽ không nhận được những thông điệp được gửi trong thời gian ngắt kết nối, ngoại trừ những thông điệp mà máy khách đã bắt đầu xử lý bằng quy trình QoS. Thông điệp có thể được đặt cờ lưu giữ. Nếu được đặt, trình môi giới MQTT sẽ lưu trữ thông điệp cuối cùng được gửi lên chủ đề có cờ này và gửi thông điệp đó cho mọi máy khách đăng ký chủ đề sau này. Nhờ vậy, máy khách luôn nhận được thông điệp mới nhất.

MQTT cũng hỗ trợ chức năng duy trì kết nối, kiểm tra xem kết nối còn hoạt động hay không khi có khoảng thời gian dài giữa các thông điệp.

> 🦟 [Mosquitto của Eclipse Foundation](https://mosquitto.org) có một trình môi giới MQTT miễn phí mà bạn có thể tự chạy để thử nghiệm MQTT, cùng với một trình môi giới MQTT công khai để kiểm tra mã của mình, được lưu trữ tại [test.mosquitto.org](https://test.mosquitto.org).

Kết nối MQTT có thể công khai và mở, hoặc được mã hóa và bảo mật bằng tên người dùng và mật khẩu hoặc chứng chỉ.

> 💁 MQTT giao tiếp qua TCP/IP, cùng giao thức mạng nền tảng với HTTP nhưng sử dụng cổng khác. Bạn cũng có thể dùng MQTT qua websockets để giao tiếp với các ứng dụng web chạy trong trình duyệt, hoặc trong những trường hợp tường lửa hay quy tắc mạng khác chặn các kết nối MQTT tiêu chuẩn.

## Dữ liệu đo từ xa

Từ telemetry bắt nguồn từ các gốc tiếng Hy Lạp, có nghĩa là đo lường từ xa. Telemetry là hoạt động thu thập dữ liệu từ cảm biến và gửi dữ liệu đó lên đám mây.

> 💁 Một trong những thiết bị đo từ xa đầu tiên được phát minh ở Pháp vào năm 1874, truyền dữ liệu thời tiết và độ sâu tuyết theo thời gian thực từ Mont Blanc đến Paris. Thiết bị sử dụng dây dẫn vật lý vì khi đó chưa có công nghệ không dây.

Hãy xem lại ví dụ về bộ điều nhiệt thông minh trong Bài học 1.

![Bộ điều nhiệt kết nối Internet sử dụng nhiều cảm biến trong phòng](../../../../../translated_images/vi/telemetry.21e5d8b97649d2eb.webp)

Bộ điều nhiệt có các cảm biến nhiệt độ để thu thập dữ liệu đo từ xa. Nhiều khả năng thiết bị có một cảm biến nhiệt độ tích hợp và có thể kết nối với nhiều cảm biến nhiệt độ bên ngoài qua giao thức không dây như [Bluetooth năng lượng thấp](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Ví dụ về dữ liệu đo từ xa mà thiết bị gửi đi:

| Tên | Giá trị | Mô tả |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Nhiệt độ được đo bằng cảm biến nhiệt độ tích hợp trong bộ điều nhiệt |
| `livingroom_temperature` | 19°C | Nhiệt độ được đo bằng cảm biến nhiệt độ từ xa có tên `livingroom` để xác định phòng đặt cảm biến |
| `bedroom_temperature` | 21°C | Nhiệt độ được đo bằng cảm biến nhiệt độ từ xa có tên `bedroom` để xác định phòng đặt cảm biến |

Sau đó, dịch vụ đám mây có thể dùng dữ liệu đo từ xa này để quyết định những lệnh cần gửi nhằm điều khiển hệ thống sưởi.

### Gửi dữ liệu đo từ xa từ thiết bị IoT

Bước tiếp theo để thêm khả năng điều khiển qua Internet cho đèn ngủ là gửi dữ liệu đo từ xa về mức ánh sáng đến trình môi giới MQTT trên một chủ đề dữ liệu đo từ xa.

#### Nhiệm vụ - gửi dữ liệu đo từ xa từ thiết bị IoT

Gửi dữ liệu đo từ xa về mức ánh sáng đến trình môi giới MQTT.

Dữ liệu được gửi dưới dạng JSON - viết tắt của JavaScript Object Notation, một tiêu chuẩn mã hóa dữ liệu dưới dạng văn bản bằng các cặp khóa/giá trị.

✅ Nếu bạn chưa từng gặp JSON, bạn có thể tìm hiểu thêm tại tài liệu [JSON.org](https://www.json.org/).

Làm theo bước tương ứng bên dưới để gửi dữ liệu đo từ xa từ thiết bị của bạn đến trình môi giới MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Máy tính bảng đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-telemetry.md)

### Nhận dữ liệu đo từ xa từ trình môi giới MQTT

Gửi dữ liệu đo từ xa sẽ chẳng có ích gì nếu không có bên nào ở đầu kia nhận dữ liệu. Cần có thứ gì đó lắng nghe dữ liệu đo từ xa về mức ánh sáng để xử lý dữ liệu. Loại mã “máy chủ” này thường được triển khai lên dịch vụ đám mây như một phần của ứng dụng IoT lớn hơn, nhưng ở đây bạn sẽ chạy mã cục bộ trên máy tính của mình (hoặc trên Pi nếu bạn lập trình trực tiếp tại đó). Mã máy chủ là một ứng dụng Python lắng nghe các thông điệp MQTT chứa mức ánh sáng. Ở phần sau của bài học, bạn sẽ khiến ứng dụng trả lời bằng một thông điệp lệnh, hướng dẫn bật hoặc tắt đèn LED.

✅ Hãy tìm hiểu thêm: Điều gì xảy ra với thông điệp MQTT nếu không có bên nào lắng nghe?

#### Cài đặt Python và VS Code

Nếu chưa cài Python và VS Code trên máy tính của mình, bạn cần cài đặt cả hai để viết mã máy chủ. Nếu bạn đang dùng thiết bị IoT ảo hoặc làm việc trên Raspberry Pi, bạn có thể bỏ qua bước này vì các phần mềm này đã được cài đặt và cấu hình sẵn.

##### Nhiệm vụ - cài đặt Python và VS Code

Cài đặt Python và VS Code.

1. Cài đặt Python. Tham khảo [trang tải xuống Python](https://www.python.org/downloads/) để biết hướng dẫn cài đặt phiên bản Python mới nhất.

1. Cài đặt Visual Studio Code (VS Code). Đây là trình soạn thảo bạn sẽ dùng để viết mã Python cho thiết bị ảo. Tham khảo [tài liệu VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) để biết hướng dẫn cài đặt VS Code.

    > 💁 Nếu thích một công cụ khác, bạn có thể tự do dùng bất kỳ IDE hoặc trình soạn thảo Python nào cho các bài học này, nhưng hướng dẫn sẽ dựa trên VS Code.

1. Cài đặt tiện ích mở rộng Pylance cho VS Code. Đây là tiện ích mở rộng dành cho VS Code, cung cấp hỗ trợ ngôn ngữ Python. Tham khảo [tài liệu tiện ích mở rộng Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) để biết hướng dẫn cài đặt tiện ích mở rộng này trong VS Code.

#### Cấu hình môi trường ảo Python

Một trong những tính năng mạnh mẽ của Python là khả năng cài đặt [các gói pip](https://pypi.org) — đây là những gói mã do người khác viết và phát hành lên Internet. Bạn có thể cài đặt một gói pip vào máy tính chỉ bằng một lệnh, rồi sử dụng gói đó trong mã của mình. Bạn sẽ dùng pip để cài đặt một gói hỗ trợ giao tiếp qua MQTT.

Theo mặc định, khi cài đặt một gói, bạn có thể sử dụng gói đó ở mọi nơi trên máy tính. Điều này có thể dẫn đến vấn đề về phiên bản gói—chẳng hạn như một ứng dụng phụ thuộc vào một phiên bản gói nhưng phiên bản đó bị lỗi khi bạn cài phiên bản mới cho ứng dụng khác. Để khắc phục vấn đề này, bạn có thể sử dụng một [môi trường ảo Python](https://docs.python.org/3/library/venv.html), về cơ bản là một bản sao Python trong một thư mục riêng; khi cài các gói pip, chúng chỉ được cài vào thư mục đó.

##### Bài tập - cấu hình môi trường ảo Python

Cấu hình môi trường ảo Python và cài đặt các gói pip MQTT.

1. Trong terminal hoặc dòng lệnh, chạy lệnh sau tại vị trí bạn chọn để tạo và chuyển đến một thư mục mới:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Bây giờ, chạy lệnh sau để tạo môi trường ảo trong thư mục `.venv` này

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Bạn cần gọi rõ ràng `python3` để tạo môi trường ảo, phòng trường hợp bạn đã cài Python 2 cùng với Python 3 (phiên bản mới nhất). Nếu bạn đã cài Python 2 thì gọi `python` sẽ sử dụng Python 2 thay vì Python 3

1. Kích hoạt môi trường ảo:

    * Trên Windows:
        * Nếu sử dụng Command Prompt hoặc Command Prompt trong Windows Terminal, hãy chạy:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Nếu sử dụng PowerShell, hãy chạy:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Trên macOS hoặc Linux, hãy chạy:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Hãy chạy các lệnh này tại cùng vị trí mà bạn đã chạy lệnh tạo môi trường ảo. Bạn sẽ không bao giờ cần chuyển vào thư mục `.venv` ; hãy luôn chạy lệnh kích hoạt và mọi lệnh cài đặt gói hoặc chạy mã từ thư mục bạn đang ở khi tạo môi trường ảo.

1. Sau khi kích hoạt môi trường ảo, lệnh `python` mặc định sẽ chạy phiên bản Python đã được dùng để tạo môi trường ảo. Chạy lệnh sau để xem phiên bản:

    ```sh
    python --version
    ```

    Kết quả sẽ tương tự như sau:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Hãy sử dụng phiên bản Python hiện vẫn được hỗ trợ. Paho-MQTT 2 yêu cầu Python 3.7 trở lên. Nếu phiên bản Python của bạn quá cũ, hãy cài một phiên bản được hỗ trợ và tạo lại môi trường ảo này.

1. Chạy các lệnh sau để cài đặt gói pip cho [Paho-MQTT](https://pypi.org/project/paho-mqtt/), một thư viện MQTT phổ biến.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Gói pip này chỉ được cài đặt trong môi trường ảo và sẽ không khả dụng bên ngoài môi trường đó.

#### Viết mã máy chủ

Bây giờ có thể viết mã máy chủ bằng Python.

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

1. Khi VS Code khởi chạy, môi trường ảo Python sẽ được kích hoạt. Trạng thái này sẽ hiển thị trên thanh trạng thái phía dưới:

    ![VS Code hiển thị môi trường ảo đã chọn](../../../../../translated_images/vi/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Nếu Terminal của VS Code đã chạy khi VS Code khởi động thì môi trường ảo sẽ chưa được kích hoạt trong đó. Cách đơn giản nhất là đóng terminal bằng nút **Đóng phiên bản terminal đang hoạt động** :

    ![Nút Đóng phiên bản terminal đang hoạt động của VS Code](../../../../../translated_images/vi/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Mở một Terminal mới trong VS Code bằng cách chọn *Terminal -> New Terminal hoặc nhấn `` CTRL+` ``. Terminal mới sẽ tải môi trường ảo; lệnh kích hoạt sẽ xuất hiện trong terminal. Tên môi trường ảo (`.venv`) cũng sẽ hiển thị trong dấu nhắc lệnh:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Mở tệp `app.py` trong Explorer của VS Code và thêm mã sau:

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

    Thay `<ID>` ở dòng 6 bằng ID duy nhất bạn đã dùng khi tạo mã thiết bị.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Trong terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python:

    ```sh
    python app.py
    ```

    Ứng dụng sẽ bắt đầu lắng nghe tin nhắn từ thiết bị IoT.

1. Đảm bảo thiết bị đang chạy và gửi tin nhắn đo từ xa. Điều chỉnh mức ánh sáng mà thiết bị thật hoặc thiết bị ảo của bạn phát hiện. Các tin nhắn nhận được sẽ được in ra terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Tệp app.py trong môi trường ảo nightlight phải đang chạy thì tệp app.py trong môi trường ảo nightlight-server mới nhận được các tin nhắn được gửi đi.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Nên gửi dữ liệu đo từ xa thường xuyên đến mức nào?

Một điều quan trọng cần cân nhắc về dữ liệu đo từ xa là nên đo và gửi dữ liệu thường xuyên đến mức nào? Câu trả lời là: còn tùy. Nếu đo thường xuyên, bạn có thể phản ứng nhanh hơn trước những thay đổi trong số đo, nhưng sẽ tiêu thụ nhiều điện năng và băng thông hơn, tạo ra nhiều dữ liệu hơn và cần nhiều tài nguyên đám mây hơn để xử lý. Bạn cần đo đủ thường xuyên, nhưng không quá thường xuyên.

Đối với bộ điều nhiệt, có lẽ đo vài phút một lần là quá đủ vì nhiệt độ không thay đổi thường xuyên. Nếu chỉ đo mỗi ngày một lần, bạn có thể bật hệ thống sưởi để đối phó với nhiệt độ ban đêm vào giữa một ngày nắng; còn nếu đo mỗi giây, bạn sẽ có hàng nghìn số đo nhiệt độ trùng lặp không cần thiết, chiếm dụng tốc độ và băng thông Internet của người dùng (— một vấn đề đối với những người có gói cước giới hạn băng thông), tiêu thụ nhiều điện năng hơn (có thể gây vấn đề cho các thiết bị chạy bằng pin như cảm biến từ xa) và làm tăng chi phí tài nguyên điện toán đám mây của nhà cung cấp để xử lý và lưu trữ dữ liệu.

Nếu bạn đang giám sát dữ liệu của một thiết bị máy móc trong nhà máy mà khi hỏng có thể gây thiệt hại nghiêm trọng và thất thu hàng triệu đô la, thì việc đo nhiều lần mỗi giây có thể là cần thiết. Lãng phí băng thông còn hơn bỏ lỡ dữ liệu đo từ xa cho biết cần dừng và sửa máy trước khi máy hỏng.

> 💁 Trong tình huống này, bạn có thể cân nhắc dùng một thiết bị biên để xử lý dữ liệu đo từ xa trước, nhằm giảm phụ thuộc vào Internet.

### Mất kết nối

Kết nối Internet có thể không ổn định và thường xuyên bị gián đoạn. Trong trường hợp này, thiết bị IoT nên làm gì—mất dữ liệu hay lưu dữ liệu cho đến khi kết nối được khôi phục? Một lần nữa, câu trả lời là còn tùy.

Đối với bộ điều nhiệt, có lẽ có thể bỏ dữ liệu ngay khi có số đo nhiệt độ mới. Hệ thống sưởi không quan tâm rằng 20 phút trước nhiệt độ là 20,5°C nếu hiện tại nhiệt độ là 19°C; chính nhiệt độ lúc này mới quyết định hệ thống sưởi nên bật hay tắt.

Đối với máy móc, bạn có thể muốn giữ lại dữ liệu, đặc biệt nếu dữ liệu được dùng để tìm xu hướng. Có những mô hình học máy có thể phát hiện điểm bất thường trong luồng dữ liệu bằng cách xem xét dữ liệu trong một khoảng thời gian xác định (chẳng hạn như một giờ gần nhất) và phát hiện dữ liệu bất thường. Cách này thường được dùng cho bảo trì dự đoán, nhằm tìm dấu hiệu cho thấy thiết bị có thể sớm bị hỏng để bạn sửa chữa hoặc thay thế trước khi điều đó xảy ra. Bạn có thể muốn gửi mọi dữ liệu đo từ xa của máy để xử lý nhằm phát hiện điểm bất thường; vì vậy, khi thiết bị IoT kết nối lại được, nó sẽ gửi toàn bộ dữ liệu đo từ xa được tạo ra trong thời gian Internet bị gián đoạn.

Các nhà thiết kế thiết bị IoT cũng nên cân nhắc liệu thiết bị có thể được sử dụng khi Internet bị gián đoạn hoặc khi mất tín hiệu do vị trí hay không. Bộ điều nhiệt thông minh nên có khả năng đưa ra một số quyết định giới hạn để điều khiển hệ thống sưởi nếu không thể gửi dữ liệu đo từ xa lên đám mây do sự cố mất kết nối.

[![Chiếc Ferrari này đã bị biến thành cục gạch vì có người cố nâng cấp nó dưới tầng hầm, nơi không có sóng di động](../../../../../translated_images/vi/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Để MQTT xử lý tình trạng mất kết nối, mã thiết bị và máy chủ cần chịu trách nhiệm đảm bảo việc gửi tin nhắn nếu cần; chẳng hạn, yêu cầu mọi tin nhắn được gửi phải được phản hồi bằng các tin nhắn bổ sung trên một chủ đề phản hồi, và nếu không nhận được phản hồi thì phải xếp hàng thủ công để gửi lại sau.

## Lệnh

Lệnh là những tin nhắn được gửi từ đám mây đến thiết bị, yêu cầu thiết bị thực hiện một việc nào đó. Phần lớn thời gian, việc này liên quan đến việc tạo ra một đầu ra nào đó thông qua cơ cấu chấp hành, nhưng cũng có thể là chỉ thị dành cho chính thiết bị, chẳng hạn như khởi động lại hoặc thu thập thêm dữ liệu đo từ xa rồi gửi lại làm phản hồi cho lệnh.

![Bộ điều nhiệt kết nối Internet nhận lệnh bật hệ thống sưởi](../../../../../translated_images/vi/commands.d6c06bbbb3a02cce.webp)

Bộ điều nhiệt có thể nhận lệnh từ đám mây để bật hệ thống sưởi. Dựa trên dữ liệu đo từ xa từ tất cả cảm biến, nếu dịch vụ đám mây quyết định cần bật hệ thống sưởi thì dịch vụ sẽ gửi lệnh tương ứng.

### Gửi lệnh đến máy chủ MQTT

Bước tiếp theo để biến đèn ngủ điều khiển qua Internet của chúng ta thành hiện thực là để mã máy chủ gửi lệnh trở lại thiết bị IoT nhằm điều khiển đèn dựa trên mức ánh sáng mà thiết bị cảm nhận được.

1. Mở mã máy chủ trong VS Code

1. Thêm dòng sau ngay bên dưới phần khai báo `client_telemetry_topic` để xác định chủ đề dùng để gửi lệnh:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Thêm mã sau vào cuối hàm `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Lệnh này gửi một tin nhắn JSON đến chủ đề lệnh với giá trị `led_on` được đặt thành true hoặc false tùy theo mức ánh sáng có thấp hơn 300 hay không. Nếu mức ánh sáng thấp hơn 300, giá trị true sẽ được gửi để yêu cầu thiết bị bật đèn LED.

1. Chạy mã như trước

1. Điều chỉnh mức ánh sáng mà thiết bị thật hoặc thiết bị ảo của bạn phát hiện. Các tin nhắn nhận được và lệnh được gửi sẽ hiển thị trong terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Dữ liệu đo từ xa và lệnh được gửi trên mỗi loại một chủ đề duy nhất. Điều này có nghĩa là dữ liệu đo từ xa từ nhiều thiết bị sẽ xuất hiện trên cùng một chủ đề dữ liệu đo từ xa, còn lệnh gửi đến nhiều thiết bị sẽ xuất hiện trên cùng một chủ đề lệnh. Nếu muốn gửi lệnh đến một thiết bị cụ thể, bạn có thể dùng nhiều chủ đề, đặt tên bằng ID thiết bị duy nhất, chẳng hạn như `/commands/device1`, `/commands/device2`. Như vậy, một thiết bị có thể chỉ lắng nghe những tin nhắn dành riêng cho thiết bị đó.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Xử lý lệnh trên thiết bị IoT

Giờ đây, khi máy chủ đã gửi lệnh, bạn có thể thêm mã vào thiết bị IoT để xử lý các lệnh đó và điều khiển đèn LED.

Hãy làm theo bước phù hợp bên dưới để lắng nghe lệnh từ máy chủ MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-commands.md)

Sau khi viết và chạy mã này, hãy thử thay đổi mức ánh sáng. Theo dõi đầu ra từ máy chủ và thiết bị, đồng thời quan sát đèn LED khi bạn thay đổi mức ánh sáng.

### Mất kết nối

Dịch vụ đám mây nên làm gì nếu cần gửi lệnh đến một thiết bị IoT đang ngoại tuyến? Một lần nữa, câu trả lời là còn tùy.

Nếu lệnh mới nhất thay thế lệnh trước đó thì có thể bỏ qua các lệnh trước. Nếu dịch vụ đám mây gửi lệnh bật hệ thống sưởi rồi gửi lệnh tắt hệ thống sưởi, thì có thể bỏ qua lệnh bật và không gửi lại.

Nếu các lệnh cần được xử lý theo thứ tự, chẳng hạn như nâng cánh tay rô-bốt lên rồi đóng bộ kẹp, thì cần gửi chúng theo đúng thứ tự sau khi kết nối được khôi phục.

✅ Nếu cần, thiết bị hoặc mã máy chủ có thể đảm bảo các lệnh luôn được gửi và xử lý đúng thứ tự qua MQTT như thế nào?

---

## 🚀 Thử thách

Trong ba bài học vừa qua, thử thách là liệt kê càng nhiều thiết bị IoT trong nhà, trường học hoặc nơi làm việc của bạn càng tốt, xác định xem chúng được xây dựng dựa trên vi điều khiển hay máy tính bo mạch đơn, hoặc kết hợp cả hai, và suy nghĩ về những cảm biến cũng như cơ cấu chấp hành mà chúng sử dụng.

Với những thiết bị này, hãy suy nghĩ xem chúng có thể gửi hoặc nhận những tin nhắn nào. Chúng gửi dữ liệu đo từ xa nào? Chúng có thể nhận tin nhắn hoặc lệnh nào? Bạn có nghĩ chúng an toàn không?

## Câu hỏi trắc nghiệm sau bài học

[Câu hỏi trắc nghiệm sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ôn tập và tự học

Đọc thêm về MQTT trên [trang Wikipedia về MQTT](https://wikipedia.org/wiki/MQTT).

Thử tự chạy một máy chủ MQTT bằng cách sử dụng [Mosquitto](https://www.mosquitto.org) và kết nối với nó từ thiết bị IoT và mã máy chủ của bạn.

> 💁 Mẹo - theo mặc định, Mosquitto không cho phép kết nối ẩn danh (tức là kết nối mà không cần tên người dùng và mật khẩu), và không cho phép kết nối từ bên ngoài máy tính đang chạy nó.
> Bạn có thể khắc phục việc này bằng một [`mosquitto.conf` tệp cấu hình](https://www.mosquitto.org/man/mosquitto-conf-5.html) với nội dung sau:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Bài tập

[So sánh và đối chiếu MQTT với các giao thức giao tiếp khác](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->