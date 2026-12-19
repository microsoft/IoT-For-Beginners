# Di chuyển logic ứng dụng của bạn lên đám mây

![Tổng quan bài học bằng hình minh họa ghi chú](../../../../../translated_images/vi/lesson-9.dfe99c8e891f48e1.webp)

> Minh họa ghi chú của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.


Bài học này được giảng dạy trong khuôn khổ [Dự án IoT cho người mới bắt đầu 2 - Nông nghiệp số](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Điều khiển thiết bị IoT bằng mã không máy chủ](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Câu đố trước bài học

[Câu đố trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Giới thiệu

Trong bài học trước, bạn đã tìm hiểu cách kết nối hệ thống giám sát độ ẩm đất cho cây và điều khiển rơ-le với một dịch vụ IoT trên đám mây. Bước tiếp theo là chuyển mã máy chủ điều khiển thời điểm bật tắt rơ-le lên đám mây. Trong bài học này, bạn sẽ tìm hiểu cách thực hiện điều đó bằng các hàm không máy chủ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Không máy chủ là gì?](#what-is-serverless)
* [Tạo ứng dụng không máy chủ](#create-a-serverless-application)
* [Tạo trình kích hoạt sự kiện IoT Hub](#create-an-iot-hub-event-trigger)
* [Gửi yêu cầu phương thức trực tiếp từ mã không máy chủ](#send-direct-method-requests-from-serverless-code)
* [Triển khai mã không máy chủ lên đám mây](#deploy-your-serverless-code-to-the-cloud)

## Không máy chủ là gì?

Không máy chủ, hay điện toán không máy chủ, là việc tạo các khối mã nhỏ chạy trên đám mây để phản hồi nhiều loại sự kiện khác nhau. Khi sự kiện xảy ra, mã của bạn sẽ chạy và nhận dữ liệu về sự kiện đó. Các sự kiện này có thể đến từ nhiều nguồn khác nhau, bao gồm yêu cầu web, tin nhắn được đưa vào hàng đợi, thay đổi dữ liệu trong cơ sở dữ liệu hoặc tin nhắn do thiết bị IoT gửi đến một dịch vụ IoT.

![Các sự kiện được gửi từ một dịch vụ IoT đến dịch vụ không máy chủ, tất cả được nhiều hàm xử lý đồng thời](../../../../../translated_images/vi/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Nếu trước đây bạn đã dùng trình kích hoạt cơ sở dữ liệu, bạn có thể hình dung đây là điều tương tự: mã được kích hoạt bởi một sự kiện, chẳng hạn như chèn một hàng.

![Khi nhiều sự kiện được gửi cùng lúc, dịch vụ không máy chủ sẽ mở rộng quy mô để xử lý tất cả cùng lúc](../../../../../translated_images/vi/serverless-scaling.f8c769adf0413fd1.webp)

Mã của bạn chỉ chạy khi sự kiện xảy ra; vào những lúc khác, không có gì giữ cho mã hoạt động. Sự kiện xảy ra, mã của bạn được tải và chạy. Nhờ vậy, khả năng mở rộng của hệ thống không máy chủ rất cao: nếu nhiều sự kiện xảy ra cùng lúc, nhà cung cấp đám mây có thể chạy hàm của bạn đồng thời nhiều lần tùy theo nhu cầu trên bất kỳ máy chủ nào họ có sẵn. Nhược điểm là nếu cần chia sẻ thông tin giữa các sự kiện, bạn phải lưu thông tin ở đâu đó, chẳng hạn như cơ sở dữ liệu, thay vì lưu trong bộ nhớ.

Mã của bạn được viết dưới dạng một hàm nhận thông tin chi tiết về sự kiện làm tham số. Bạn có thể dùng nhiều ngôn ngữ lập trình để viết các hàm không máy chủ này.

> 🎓 Không máy chủ còn được gọi là Hàm dưới dạng dịch vụ (FaaS) vì mỗi trình kích hoạt sự kiện được triển khai dưới dạng một hàm trong mã.

Dù tên gọi là vậy, hệ thống không máy chủ thực sự vẫn sử dụng máy chủ. Tên gọi này xuất phát từ việc với tư cách nhà phát triển, bạn không cần quan tâm đến các máy chủ cần thiết để chạy mã; điều duy nhất bạn quan tâm là mã chạy để phản hồi một sự kiện. Nhà cung cấp đám mây có một môi trường chạy không máy chủ *runtime* quản lý việc cấp phát máy chủ, mạng, lưu trữ, CPU, bộ nhớ và mọi thứ khác cần thiết để chạy mã của bạn. Với mô hình này, bạn không thể trả phí theo máy chủ cho dịch vụ vì không có máy chủ nào được tính riêng. Thay vào đó, bạn trả phí theo thời gian mã chạy và dung lượng bộ nhớ được sử dụng.

> 💰 Không máy chủ là một trong những cách ít tốn kém nhất để chạy mã trên đám mây. Ví dụ, tại thời điểm viết bài, một nhà cung cấp đám mây cho phép tổng số lần thực thi tất cả các hàm không máy chủ của bạn đạt 1.000.000 lần mỗi tháng trước khi bắt đầu tính phí; sau đó họ tính$0,20 USD cho mỗi 1.000.000 lần thực thi. Khi mã không chạy, bạn không phải trả phí.

Với tư cách nhà phát triển IoT, mô hình không máy chủ rất phù hợp. Bạn có thể viết một hàm được gọi để phản hồi tin nhắn gửi từ bất kỳ thiết bị IoT nào được kết nối với dịch vụ IoT lưu trữ trên đám mây của bạn. Mã sẽ xử lý mọi tin nhắn được gửi đến, nhưng chỉ chạy khi cần.

✅ Hãy xem lại mã máy chủ bạn đã viết để lắng nghe tin nhắn qua MQTT. Mã đó có thể chạy trên đám mây bằng mô hình không máy chủ như thế nào? Theo bạn, cần thay đổi mã ra sao để hỗ trợ điện toán không máy chủ?

> 💁 Ngoài chạy mã, mô hình không máy chủ còn được áp dụng cho các dịch vụ đám mây khác. Ví dụ: cơ sở dữ liệu không máy chủ có sẵn trên đám mây theo mô hình tính phí không máy chủ, trong đó bạn trả phí cho mỗi yêu cầu gửi đến cơ sở dữ liệu, chẳng hạn như truy vấn hoặc chèn dữ liệu; mức phí thường dựa trên khối lượng công việc cần để xử lý yêu cầu. Ví dụ: một truy vấn chọn một hàng theo khóa chính sẽ tốn ít phí hơn một thao tác phức tạp nối nhiều bảng và trả về hàng nghìn hàng.

## Tạo ứng dụng không máy chủ

Dịch vụ điện toán không máy chủ của Microsoft có tên là Azure Functions.

![Logo Azure Functions](../../../../../translated_images/vi/azure-functions-logo.1cfc8e3204c9c44a.webp)

Video ngắn dưới đây giới thiệu tổng quan về Azure Functions

[![Video tổng quan về Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

✅ Hãy dành chút thời gian tìm hiểu và đọc phần tổng quan về Azure Functions trong [tài liệu Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Để viết Azure Functions, trước tiên bạn tạo ứng dụng Azure Functions bằng ngôn ngữ mình chọn. Theo mặc định, Azure Functions hỗ trợ Python, JavaScript, TypeScript, C#, F#, Java và Powershell. Trong bài học này, bạn sẽ tìm hiểu cách viết ứng dụng Azure Functions bằng Python.

> 💁 Azure Functions cũng hỗ trợ trình xử lý tùy chỉnh, nhờ đó bạn có thể viết hàm bằng bất kỳ ngôn ngữ nào hỗ trợ yêu cầu HTTP, kể cả các ngôn ngữ cũ như COBOL.

Ứng dụng Functions gồm một hoặc nhiều *trình kích hoạt* - các hàm phản hồi sự kiện. Bạn có thể có nhiều trình kích hoạt trong một ứng dụng Functions, tất cả cùng dùng chung cấu hình. Ví dụ: trong tệp cấu hình của ứng dụng Functions, bạn có thể khai báo thông tin kết nối IoT Hub để mọi hàm trong ứng dụng đều có thể dùng thông tin đó để kết nối và lắng nghe sự kiện.

### Bài tập - cài đặt bộ công cụ Azure Functions

> Tại thời điểm viết bài, các công cụ mã Azure Functions chưa hoạt động hoàn toàn với các dự án Python trên Apple Silicon. Thay vào đó, bạn cần dùng máy Mac chạy chip Intel, máy tính Windows hoặc máy tính Linux.

Một tính năng tuyệt vời của Azure Functions là bạn có thể chạy chúng trên máy cục bộ. Bạn có thể chạy trên máy tính của mình cùng môi trường chạy được dùng trên đám mây, nhờ đó viết mã phản hồi tin nhắn IoT và chạy mã tại chỗ. Bạn thậm chí có thể gỡ lỗi mã khi các sự kiện được xử lý. Khi đã hài lòng với mã, bạn có thể triển khai mã lên đám mây.

Bộ công cụ Azure Functions có sẵn dưới dạng CLI, được gọi là Azure Functions Core Tools.

1. Cài đặt các công cụ cốt lõi Azure Functions theo hướng dẫn trong [tài liệu Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Cài đặt tiện ích Azure Functions cho VS Code. Tiện ích này hỗ trợ tạo, gỡ lỗi và triển khai Azure Functions. Tham khảo [tài liệu về tiện ích Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) để biết hướng dẫn cài đặt tiện ích này trong VS Code.

Khi triển khai ứng dụng Azure Functions lên đám mây, ứng dụng cần dùng một lượng nhỏ bộ nhớ đám mây để lưu trữ những thứ như tệp ứng dụng và tệp nhật ký. Khi chạy ứng dụng Functions trên máy cục bộ, bạn vẫn cần kết nối với bộ nhớ đám mây, nhưng thay vì dùng bộ nhớ đám mây thực, bạn có thể dùng trình giả lập lưu trữ có tên là [Azurite](https://github.com/Azure/Azurite). Trình giả lập này chạy cục bộ nhưng hoạt động như bộ nhớ đám mây.

> 🎓 Trong Azure, bộ nhớ mà Azure Functions sử dụng là Azure Storage Account. Các tài khoản này có thể lưu trữ tệp, blob, dữ liệu trong bảng hoặc dữ liệu trong hàng đợi. Bạn có thể dùng chung một tài khoản lưu trữ cho nhiều ứng dụng, chẳng hạn như ứng dụng Functions và ứng dụng web.

1. Azurite là một ứng dụng Node.js, vì vậy bạn cần cài đặt Node.js. Bạn có thể tìm hướng dẫn tải xuống và cài đặt trên [trang web Node.js](https://nodejs.org/). Nếu dùng máy Mac, bạn cũng có thể cài đặt bằng [Homebrew](https://formulae.brew.sh/formula/node).

1. Cài đặt Azurite bằng lệnh sau (`npm` là công cụ được cài đặt khi bạn cài Node.js):

    ```sh
    npm install -g azurite
    ```

1. Tạo một thư mục có tên `azurite` để Azurite dùng lưu trữ dữ liệu:

    ```sh
    mkdir azurite
    ```

1. Chạy Azurite và truyền thư mục mới này vào:

    ```sh
    azurite --location azurite
    ```

    Trình giả lập lưu trữ Azurite sẽ khởi chạy và sẵn sàng để môi trường chạy Functions cục bộ kết nối.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Bài tập - tạo dự án Azure Functions

Có thể dùng CLI Azure Functions để tạo ứng dụng Functions mới.

1. Tạo thư mục cho ứng dụng Functions và chuyển đến thư mục đó. Đặt tên là `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Tạo môi trường ảo Python bên trong thư mục này:

    ```sh
    python3 -m venv .venv
    ```

1. Kích hoạt môi trường ảo:

    * Trên Windows:
        * Nếu dùng Command Prompt hoặc Command Prompt trong Windows Terminal, hãy chạy:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Nếu dùng PowerShell, hãy chạy:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Trên macOS hoặc Linux, hãy chạy:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Các lệnh này cần được chạy tại cùng vị trí bạn đã chạy lệnh tạo môi trường ảo. Bạn sẽ không bao giờ cần chuyển vào thư mục `.venv` ; bạn luôn cần chạy lệnh kích hoạt và mọi lệnh cài đặt gói hoặc chạy mã từ thư mục nơi bạn tạo môi trường ảo.

1. Chạy lệnh sau để tạo ứng dụng Functions trong thư mục này:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Lệnh này sẽ tạo ba tệp trong thư mục hiện tại:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Tệp `local.settings.json` có một thiết lập cho tài khoản lưu trữ mà ứng dụng Functions sẽ sử dụng. Theo mặc định, thiết lập này để trống nên cần được đặt giá trị. Để kết nối với trình giả lập lưu trữ cục bộ Azurite, hãy đặt giá trị này như sau:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Cài đặt các gói Pip cần thiết bằng tệp requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Các gói Pip cần thiết phải được liệt kê trong tệp này để khi ứng dụng Functions được triển khai lên đám mây, môi trường chạy có thể đảm bảo cài đặt đúng các gói.

1. Để kiểm tra mọi thứ hoạt động chính xác, bạn có thể khởi động môi trường chạy Functions. Chạy lệnh sau để thực hiện việc này:

    ```sh
    func start
    ```

    Bạn sẽ thấy môi trường chạy khởi động và thông báo rằng không tìm thấy hàm công việc nào (trình kích hoạt).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Nếu nhận được thông báo về tường lửa, hãy cấp quyền truy cập vì `func` ứng dụng cần có khả năng đọc và ghi vào mạng của bạn.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Bạn có thể bỏ qua các cảnh báo này miễn là ứng dụng Functions khởi động chính xác và liệt kê các hàm đang chạy. Như đã đề cập trong [câu hỏi này trên Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) có thể bỏ qua cảnh báo đó.

1. Dừng ứng dụng Functions bằng cách nhấn `ctrl+c`.

1. Mở thư mục hiện tại trong VS Code, bằng cách mở VS Code rồi mở thư mục này, hoặc chạy lệnh sau:

    ```sh
    code .
    ```

    VS Code sẽ phát hiện dự án Functions của bạn và hiển thị thông báo:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Thông báo](../../../../../translated_images/vi/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Đảm bảo môi trường ảo Python đang hoạt động trong thiết bị đầu cuối VS Code. Hãy dừng rồi khởi động lại môi trường nếu cần.

## Tạo trình kích hoạt sự kiện IoT Hub

Ứng dụng Functions là khung vỏ cho mã serverless của bạn. Để phản hồi các sự kiện của IoT Hub, bạn có thể thêm trình kích hoạt IoT Hub vào ứng dụng này. Trình kích hoạt cần kết nối với luồng thông báo được gửi đến IoT Hub và phản hồi các thông báo đó. Để lấy luồng thông báo này, trình kích hoạt cần kết nối với *điểm cuối tương thích Event Hub*.

IoT Hub được xây dựng dựa trên một dịch vụ Azure khác có tên Azure Event Hubs. Event Hubs là dịch vụ cho phép bạn gửi và nhận thông báo; IoT Hub mở rộng dịch vụ này bằng cách bổ sung các tính năng dành cho thiết bị IoT. Cách kết nối để đọc thông báo từ IoT Hub cũng giống như khi bạn sử dụng Event Hubs.

✅ Tìm hiểu thêm: Đọc phần tổng quan về Event Hubs trong [tài liệu Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Các tính năng cơ bản của dịch vụ này khác IoT Hub như thế nào?

Để thiết bị IoT kết nối với IoT Hub, thiết bị cần sử dụng khóa bí mật để đảm bảo chỉ những thiết bị được phép mới có thể kết nối. Điều tương tự cũng áp dụng khi kết nối để đọc thông báo; mã của bạn cần một chuỗi kết nối có chứa khóa bí mật cùng thông tin chi tiết về IoT Hub.

> 💁 Chuỗi kết nối mặc định bạn nhận được có quyền **iothubowner** , cho phép mọi mã sử dụng chuỗi này có toàn quyền trên IoT Hub. Tốt nhất, bạn nên kết nối với mức quyền thấp nhất cần thiết. Nội dung này sẽ được đề cập trong bài học tiếp theo.

Sau khi trình kích hoạt kết nối, mã bên trong hàm sẽ được gọi cho từng thông báo gửi đến IoT Hub, bất kể thiết bị nào đã gửi thông báo. Thông báo sẽ được truyền vào trình kích hoạt dưới dạng tham số.

### Nhiệm vụ - lấy chuỗi kết nối điểm cuối tương thích Event Hub

1. Trong thiết bị đầu cuối VS Code, chạy lệnh sau để lấy chuỗi kết nối cho điểm cuối tương thích Event Hub của IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Thay `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

1. Trong VS Code, mở tệp `local.settings.json` . Thêm giá trị bổ sung sau vào bên trong phần `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Thay `<connection string>` bằng giá trị ở bước trước. Bạn cần thêm dấu phẩy sau dòng phía trên để JSON hợp lệ.

### Nhiệm vụ - tạo trình kích hoạt sự kiện

Bây giờ bạn đã sẵn sàng tạo trình kích hoạt sự kiện.

1. Trong thiết bị đầu cuối VS Code, chạy lệnh sau từ bên trong thư mục `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Thao tác này tạo một Function mới có tên `iot-hub-trigger`. Trình kích hoạt sẽ kết nối với điểm cuối tương thích Event Hub trên IoT Hub, vì vậy bạn có thể sử dụng trình kích hoạt event hub. Không có trình kích hoạt IoT Hub riêng biệt.

Thao tác này sẽ tạo một thư mục bên trong thư mục `soil-moisture-trigger` có tên là `iot-hub-trigger` , chứa hàm này. Thư mục này sẽ có các tệp sau:

* `__init__.py` - đây là tệp mã Python chứa trình kích hoạt, sử dụng quy ước đặt tên tệp Python tiêu chuẩn để biến thư mục này thành một mô-đun Python.

    Tệp này sẽ chứa đoạn mã sau:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Phần cốt lõi của trình kích hoạt là hàm `main` . Chính hàm này được gọi khi có sự kiện từ IoT Hub. Hàm này có một tham số tên là `event` chứa một `EventHubEvent`. Mỗi khi một thông báo được gửi đến IoT Hub, hàm này sẽ được gọi và thông báo đó được truyền vào dưới dạng `event`, cùng với các thuộc tính giống như những chú thích bạn đã thấy trong bài học trước.

    The core of this function logs the event.

* `function.json` - tệp này chứa cấu hình cho trình kích hoạt. Cấu hình chính nằm trong phần có tên `bindings`. Binding là thuật ngữ chỉ kết nối giữa Azure Functions và các dịch vụ Azure khác. Hàm này có một binding đầu vào đến event hub - nó kết nối với event hub và nhận dữ liệu.

    > 💁 Bạn cũng có thể có binding đầu ra để gửi kết quả của hàm đến một dịch vụ khác. Ví dụ: bạn có thể thêm binding đầu ra đến cơ sở dữ liệu và trả về sự kiện IoT Hub từ hàm; sự kiện đó sẽ tự động được chèn vào cơ sở dữ liệu.

    ✅ Tìm hiểu thêm: Đọc về binding trong tài liệu [các khái niệm về trình kích hoạt và binding của Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Phần `bindings` bao gồm cấu hình cho binding. Các giá trị cần chú ý là:

  * `"type": "eventHubTrigger"` - mục này cho hàm biết cần lắng nghe các sự kiện từ Event Hub
  * `"name": "events"` - đây là tên tham số cần dùng cho các sự kiện Event Hub. Tên này khớp với tên tham số trong hàm `main` trong mã Python.
  * `"direction": "in"` - đây là binding đầu vào; dữ liệu từ event hub được đưa vào hàm
  * `"connection": ""` - mục này xác định tên cài đặt dùng để đọc chuỗi kết nối. Khi chạy cục bộ, giá trị cài đặt này sẽ được đọc từ tệp `local.settings.json` .

    > 💁 Không thể lưu chuỗi kết nối trong tệp `function.json` ; phải đọc chuỗi này từ phần cài đặt. Việc này nhằm tránh vô tình để lộ chuỗi kết nối.

1. Do [một lỗi trong mẫu Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), mục `function.json` có giá trị không chính xác cho trường `cardinality` . Hãy cập nhật trường này từ `many` thành `one`:

    ```json
    "cardinality": "one",
    ```

1. Cập nhật giá trị của `"connection"` trong tệp `function.json` để trỏ đến giá trị mới bạn đã thêm vào tệp `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Hãy nhớ - giá trị này cần trỏ đến phần cài đặt, không phải chứa chuỗi kết nối thực tế.

1. Chuỗi kết nối chứa giá trị `eventHubName` , vì vậy giá trị tương ứng trong tệp `function.json` cần được xóa. Hãy cập nhật giá trị này thành chuỗi trống:

    ```json
    "eventHubName": "",
    ```

### Nhiệm vụ - chạy trình kích hoạt sự kiện

1. Đảm bảo bạn không chạy trình giám sát sự kiện IoT Hub. Nếu trình này chạy cùng lúc với ứng dụng Functions, ứng dụng Functions sẽ không thể kết nối và nhận sự kiện.

    > 💁 Nhiều ứng dụng có thể kết nối với các điểm cuối IoT Hub bằng các *nhóm người tiêu dùng*. . Nội dung này sẽ được đề cập trong bài học sau.

1. Để chạy ứng dụng Functions, hãy chạy lệnh sau trong thiết bị đầu cuối VS Code

    ```sh
    func start
    ```

    Ứng dụng Functions sẽ khởi động và phát hiện hàm `iot-hub-trigger` . Sau đó, ứng dụng sẽ xử lý mọi sự kiện đã được gửi đến IoT Hub trong ngày vừa qua.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Mỗi lần gọi hàm sẽ được bao quanh bởi một khối `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` trong kết quả đầu ra, giúp bạn thấy số lượng thông báo được xử lý trong mỗi lần gọi hàm.

1. Đảm bảo thiết bị IoT của bạn đang chạy. Bạn sẽ thấy các thông báo độ ẩm đất mới xuất hiện trong ứng dụng Functions.

1. Dừng rồi khởi động lại ứng dụng Functions. Bạn sẽ thấy ứng dụng không xử lý lại các thông báo cũ mà chỉ xử lý các thông báo mới.

> 💁 VS Code cũng hỗ trợ gỡ lỗi ứng dụng Functions. Bạn có thể đặt điểm dừng bằng cách nhấp vào lề cạnh đầu mỗi dòng mã, hoặc đặt con trỏ trên một dòng mã rồi chọn *Run -> Toggle breakpoint*, hoặc nhấn `F9`. Bạn có thể khởi chạy trình gỡ lỗi bằng cách chọn *Run -> Start debugging*, nhấn `F5`, hoặc chọn ngăn *Run and debug* rồi chọn nút **Start debugging** . Bằng cách này, bạn có thể xem chi tiết các sự kiện đang được xử lý.

#### Khắc phục sự cố

* Nếu gặp lỗi sau:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Hãy kiểm tra xem Azurite có đang chạy không và bạn đã đặt `AzureWebJobsStorage` trong tệp `local.settings.json` thành `UseDevelopmentStorage=true`.

* Nếu gặp lỗi sau:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Hãy kiểm tra xem bạn đã đặt `cardinality` trong tệp `function.json` thành `one`.

* Nếu gặp lỗi sau:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Hãy kiểm tra xem bạn đã đặt `eventHubName` trong tệp `function.json` thành chuỗi trống.

## Gửi yêu cầu phương thức trực tiếp từ mã serverless

Cho đến nay, ứng dụng Functions của bạn đang lắng nghe thông báo từ IoT Hub thông qua điểm cuối tương thích Event Hub. Bây giờ bạn cần gửi lệnh đến thiết bị IoT. Việc này được thực hiện bằng cách sử dụng một kết nối khác đến IoT Hub thông qua *Registry Manager*. Registry Manager là công cụ cho phép bạn xem những thiết bị nào đã đăng ký với IoT Hub và giao tiếp với các thiết bị đó bằng cách gửi thông báo từ đám mây đến thiết bị, gửi yêu cầu phương thức trực tiếp hoặc cập nhật device twin. Bạn cũng có thể dùng công cụ này để đăng ký, cập nhật hoặc xóa thiết bị IoT khỏi IoT Hub.

Để kết nối với Registry Manager, bạn cần một chuỗi kết nối.

### Nhiệm vụ - lấy chuỗi kết nối Registry Manager

1. Để lấy chuỗi kết nối, hãy chạy lệnh sau:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Thay `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Trong VS Code, mở tệp `local.settings.json` . Thêm giá trị bổ sung sau vào bên trong phần `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Thay `<connection string>` bằng giá trị ở bước trước. Bạn cần thêm dấu phẩy sau dòng phía trên để JSON hợp lệ.

### Nhiệm vụ - gửi yêu cầu phương thức trực tiếp đến thiết bị

1. SDK cho Registry Manager có sẵn dưới dạng gói Pip. Thêm dòng sau vào tệp `requirements.txt` để thêm gói này làm phần phụ thuộc:

    ```sh
    azure-iot-hub
    ```

1. Đảm bảo thiết bị đầu cuối VS Code đã kích hoạt môi trường ảo, rồi chạy lệnh sau để cài đặt các gói Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Thêm các lệnh nhập sau vào tệp `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Lệnh này nhập một số thư viện hệ thống, cũng như các thư viện để tương tác với Registry Manager và gửi yêu cầu phương thức trực tiếp.

1. Xóa mã bên trong phương thức `main` , nhưng giữ nguyên phương thức đó.

1. Trong phương thức `main` , thêm đoạn mã sau:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Đoạn mã này trích xuất nội dung phần thân của sự kiện, trong đó có thông báo JSON do thiết bị IoT gửi.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Bên dưới đoạn này, thêm đoạn mã sau:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Đoạn mã này lấy độ ẩm đất từ thông báo. Sau đó, mã kiểm tra độ ẩm đất và tùy theo giá trị, tạo một lớp trợ giúp cho yêu cầu phương thức trực tiếp `relay_on` hoặc `relay_off` . Yêu cầu phương thức không cần tải trọng, vì vậy một tài liệu JSON trống sẽ được gửi.

1. Bên dưới đoạn này, thêm đoạn mã sau:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Đoạn mã này tải `REGISTRY_MANAGER_CONNECTION_STRING` từ tệp `local.settings.json` . Các giá trị trong tệp này được cung cấp dưới dạng biến môi trường và có thể được đọc bằng hàm `os.environ` , một hàm trả về từ điển chứa tất cả biến môi trường.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Thêm đoạn mã sau bên dưới:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Đoạn mã này yêu cầu trình quản lý registry gửi yêu cầu phương thức trực tiếp đến thiết bị đã gửi dữ liệu đo từ xa.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Chạy ứng dụng Functions và đảm bảo thiết bị IoT đang gửi dữ liệu. Bạn sẽ thấy các thông báo được xử lý và các yêu cầu phương thức trực tiếp được gửi đi. Di chuyển cảm biến độ ẩm đất ra vào đất để xem các giá trị thay đổi và rơ-le bật, tắt.

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Triển khai mã serverless của bạn lên đám mây

Mã của bạn hiện đã hoạt động cục bộ, vì vậy bước tiếp theo là triển khai Ứng dụng Functions lên đám mây.

### Tác vụ - tạo tài nguyên đám mây

Ứng dụng Functions của bạn cần được triển khai vào một tài nguyên Functions App trên Azure, nằm trong Nhóm tài nguyên mà bạn đã tạo cho IoT Hub. Bạn cũng cần tạo một Tài khoản lưu trữ trên Azure để thay thế tài khoản mô phỏng đang chạy cục bộ.

1. Chạy lệnh sau để tạo tài khoản lưu trữ:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Thay thế `<storage_name>` bằng tên cho tài khoản lưu trữ của bạn. Tên này phải là duy nhất trên toàn cầu vì nó là một phần của URL dùng để truy cập tài khoản lưu trữ. Tên chỉ được chứa chữ cái thường và chữ số, không có ký tự nào khác, đồng thời giới hạn tối đa 24 ký tự. Hãy dùng tên như `sms` và thêm một mã định danh duy nhất vào cuối, chẳng hạn vài từ ngẫu nhiên hoặc tên của bạn.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Chạy lệnh sau để tạo Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Thay thế `<location>` bằng vị trí bạn đã dùng khi tạo Nhóm tài nguyên trong bài học trước.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tác vụ - tải lên các cài đặt ứng dụng

Khi phát triển Ứng dụng Functions, bạn đã lưu một số cài đặt trong tệp `local.settings.json` cho các chuỗi kết nối đến IoT Hub. Bạn cần ghi các cài đặt này vào Application Settings trong Function App trên Azure để mã của bạn có thể sử dụng chúng.

> 🎓 Tệp `local.settings.json` chỉ dành cho các cài đặt phát triển cục bộ và không nên được đưa vào hệ thống kiểm soát mã nguồn như GitHub. Khi triển khai lên đám mây, Application Settings sẽ được sử dụng. Application Settings là các cặp khóa/giá trị được lưu trữ trên đám mây và được đọc từ các biến môi trường, trong mã của bạn hoặc bởi môi trường thực thi khi kết nối mã với IoT Hub.

1. Chạy lệnh sau để đặt cài đặt `IOT_HUB_CONNECTION_STRING` trong Application Settings của Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Thay thế `<functions_app_name>` bằng tên bạn đã dùng cho Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Lặp lại bước trên, nhưng đặt giá trị của `REGISTRY_MANAGER_CONNECTION_STRING` thành giá trị tương ứng trong tệp `local.settings.json` .

Khi chạy các lệnh này, chúng cũng sẽ xuất ra danh sách tất cả Application Settings của ứng dụng Functions. Bạn có thể dùng danh sách này để kiểm tra xem các giá trị đã được đặt chính xác chưa.

> 💁 Bạn sẽ thấy một giá trị đã được đặt cho `AzureWebJobsStorage`. Trong tệp `local.settings.json` của bạn, giá trị này được đặt để sử dụng trình mô phỏng bộ nhớ cục bộ. Khi tạo Functions App, bạn truyền tài khoản lưu trữ dưới dạng tham số và cài đặt này sẽ được tự động thiết lập.

### Tác vụ - triển khai Functions App lên đám mây

Giờ đây Functions App đã sẵn sàng, bạn có thể triển khai mã của mình.

1. Chạy lệnh sau từ terminal của VS Code để phát hành Functions App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Thay thế `<functions_app_name>` bằng tên bạn đã dùng cho Functions App.

Mã sẽ được đóng gói và gửi đến Functions App, nơi mã sẽ được triển khai và khởi chạy. Bạn sẽ thấy nhiều dòng đầu ra trên bảng điều khiển, kết thúc bằng xác nhận triển khai và danh sách các hàm đã triển khai. Trong trường hợp này, danh sách chỉ có hàm kích hoạt.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Đảm bảo thiết bị IoT đang chạy. Thay đổi độ ẩm bằng cách điều chỉnh độ ẩm đất hoặc di chuyển cảm biến ra vào đất. Bạn sẽ thấy rơ-le bật và tắt khi độ ẩm đất thay đổi.

---

## 🚀 Thử thách

Trong bài học trước, bạn đã quản lý thời gian hoạt động của rơ-le bằng cách hủy đăng ký nhận thông báo MQTT trong lúc rơ-le bật và một khoảng thời gian ngắn sau khi rơ-le tắt. Bạn không thể dùng phương pháp này ở đây - bạn không thể hủy đăng ký trigger IoT Hub.

Hãy nghĩ về những cách khác nhau để xử lý việc này trong Functions App của bạn.

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Ôn tập & Tự học

* Tìm hiểu về điện toán serverless trên [trang Điện toán serverless trên Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Đọc về cách sử dụng serverless trên Azure, cùng một số ví dụ khác, trong bài viết [Go serverless for your IoT needs trên blog Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Tìm hiểu thêm về Azure Functions trên [kênh YouTube Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Bài tập

[Thêm chức năng điều khiển rơ-le thủ công](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->