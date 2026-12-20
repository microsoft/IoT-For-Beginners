# Chuyển cây của bạn lên đám mây

![Tổng quan bài học bằng sketchnote](../../../../../translated_images/vi/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Bài học này được giảng dạy trong khuôn khổ [Chuỗi bài học IoT cho người mới bắt đầu, Dự án 2 - Nông nghiệp số](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Kết nối thiết bị của bạn với đám mây bằng Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Bài kiểm tra trước buổi học

[Bài kiểm tra trước buổi học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Giới thiệu

Trong bài học trước, bạn đã tìm hiểu cách kết nối cây của mình với một MQTT broker và điều khiển rơ-le từ một đoạn mã máy chủ chạy cục bộ. Đây là nền tảng của loại hệ thống tưới nước tự động kết nối Internet được sử dụng cho mọi quy mô, từ từng cây riêng lẻ tại nhà cho đến các trang trại thương mại.

Thiết bị IoT giao tiếp với một MQTT broker công khai để minh họa các nguyên tắc, nhưng đây không phải là cách đáng tin cậy hoặc an toàn nhất. Trong bài học này, bạn sẽ tìm hiểu về đám mây và các khả năng IoT do dịch vụ đám mây công cộng cung cấp. Bạn cũng sẽ học cách chuyển cây của mình từ MQTT broker công khai sang một trong những dịch vụ đám mây này.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Đám mây là gì?](#what-is-the-cloud)
* [Tạo gói đăng ký đám mây](#create-a-cloud-subscription)
* [Dịch vụ IoT trên đám mây](#cloud-iot-services)
* [Tạo dịch vụ IoT trên đám mây](#create-an-iot-service-in-the-cloud)
* [Giao tiếp với IoT Hub](#communicate-with-iot-hub)
* [Kết nối thiết bị của bạn với dịch vụ IoT](#connect-your-device-to-the-iot-service)

## Đám mây là gì?

Trước khi có đám mây, khi một công ty muốn cung cấp dịch vụ cho nhân viên (chẳng hạn như cơ sở dữ liệu hoặc lưu trữ tệp), hoặc cho công chúng (chẳng hạn như trang web), họ sẽ xây dựng và vận hành một trung tâm dữ liệu. Đó có thể là một căn phòng có một số ít máy tính hoặc một tòa nhà có rất nhiều máy tính. Công ty sẽ quản lý mọi thứ, bao gồm:

* Mua máy tính
* Bảo trì phần cứng
* Điện năng và làm mát
* Mạng
* Bảo mật, bao gồm bảo vệ tòa nhà và bảo mật phần mềm trên máy tính
* Cài đặt và cập nhật phần mềm

Việc này có thể rất tốn kém, đòi hỏi nhiều nhân viên có chuyên môn khác nhau và rất chậm thay đổi khi cần. Ví dụ, nếu một cửa hàng trực tuyến cần chuẩn bị cho mùa lễ hội bận rộn, họ sẽ phải lên kế hoạch trước nhiều tháng để mua thêm phần cứng, cấu hình, cài đặt và cài phần mềm vận hành quy trình bán hàng. Sau khi mùa lễ hội kết thúc và doanh số giảm trở lại, họ sẽ phải để những máy tính đã trả tiền nằm không cho đến mùa cao điểm tiếp theo.

✅ Bạn nghĩ cách này có giúp các công ty hành động nhanh chóng không? Nếu một nhà bán lẻ quần áo trực tuyến đột nhiên trở nên nổi tiếng vì một người nổi tiếng được nhìn thấy mặc quần áo của họ, liệu họ có thể nhanh chóng tăng năng lực tính toán để xử lý lượng đơn hàng tăng đột biến không?

### Máy tính của người khác

Đám mây thường được gọi đùa là “máy tính của người khác”. Ý tưởng ban đầu rất đơn giản: thay vì mua máy tính, bạn thuê máy tính của người khác. Một bên khác, nhà cung cấp dịch vụ điện toán đám mây, sẽ quản lý các trung tâm dữ liệu khổng lồ. Họ chịu trách nhiệm mua và lắp đặt phần cứng, quản lý điện năng và làm mát, mạng, bảo mật tòa nhà, cập nhật phần cứng và phần mềm — mọi thứ. Với tư cách khách hàng, bạn thuê những máy tính mình cần, thuê thêm khi nhu cầu tăng đột biến rồi giảm số lượng thuê khi nhu cầu giảm. Các trung tâm dữ liệu đám mây này có mặt trên khắp thế giới.

![Một trung tâm dữ liệu đám mây của Microsoft](../../../../../translated_images/vi/azure-region-existing.73f704604f2aa6cb.webp)
![Khu mở rộng dự kiến của một trung tâm dữ liệu đám mây của Microsoft](../../../../../translated_images/vi/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Các trung tâm dữ liệu này có thể rộng đến vài kilomet vuông. Những hình ảnh phía trên được chụp cách đây vài năm tại một trung tâm dữ liệu đám mây của Microsoft, cho thấy quy mô ban đầu cùng với khu vực dự kiến mở rộng. Khu đất được giải phóng để mở rộng có diện tích hơn 5 kilomet vuông.

> 💁 Những trung tâm dữ liệu này cần lượng điện lớn đến mức một số nơi có nhà máy điện riêng. Nhờ quy mô và mức đầu tư của các nhà cung cấp dịch vụ đám mây, chúng thường rất thân thiện với môi trường. Chúng hiệu quả hơn nhiều trung tâm dữ liệu nhỏ cộng lại, chủ yếu chạy bằng năng lượng tái tạo, và các nhà cung cấp dịch vụ đám mây nỗ lực giảm lãng phí, cắt giảm lượng nước sử dụng và trồng lại rừng để bù đắp cho những khu rừng bị chặt phá nhằm lấy đất xây trung tâm dữ liệu. Bạn có thể đọc thêm về cách một nhà cung cấp dịch vụ đám mây đang thúc đẩy tính bền vững trên [trang web về tính bền vững của Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Hãy tìm hiểu: Đọc về các nền tảng đám mây lớn như [Azure của Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) hoặc [GCP của Google](https://cloud.google.com). Họ có bao nhiêu trung tâm dữ liệu và chúng nằm ở đâu trên thế giới?

Sử dụng đám mây giúp giảm chi phí cho các công ty và cho phép họ tập trung vào thế mạnh của mình, đồng thời giao chuyên môn về điện toán đám mây cho nhà cung cấp. Các công ty không còn cần thuê hoặc mua chỗ đặt trung tâm dữ liệu, trả tiền cho nhiều nhà cung cấp kết nối và điện năng, hay tuyển chuyên gia. Thay vào đó, họ có thể trả một hóa đơn hằng tháng cho nhà cung cấp dịch vụ đám mây để được lo liệu mọi thứ.

Nhờ lợi thế quy mô, nhà cung cấp dịch vụ đám mây có thể giảm chi phí bằng cách mua máy tính số lượng lớn với giá thấp hơn, đầu tư vào công cụ để giảm khối lượng công việc bảo trì, thậm chí tự thiết kế và chế tạo phần cứng để cải thiện dịch vụ đám mây.

### Microsoft Azure

Azure là nền tảng đám mây dành cho nhà phát triển của Microsoft, và đây là nền tảng đám mây bạn sẽ sử dụng trong các bài học này. Video dưới đây giới thiệu ngắn gọn về Azure:

[![Video giới thiệu tổng quan về Azure](../../../../../translated_images/vi/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Tạo gói đăng ký đám mây

Để sử dụng các dịch vụ trên đám mây, bạn cần đăng ký một gói dịch vụ với nhà cung cấp dịch vụ đám mây. Trong bài học này, bạn sẽ đăng ký gói Azure của Microsoft. Nếu đã có gói đăng ký Azure, bạn có thể bỏ qua bước này. Thông tin về gói đăng ký được mô tả ở đây chính xác tại thời điểm viết bài, nhưng có thể thay đổi.

> 💁 Nếu bạn đang học các bài này thông qua trường học, bạn có thể đã có sẵn gói đăng ký Azure. Hãy hỏi giáo viên của bạn.

Có hai loại gói đăng ký Azure miễn phí mà bạn có thể đăng ký:

* **Azure dành cho sinh viên** - Đây là gói đăng ký dành cho sinh viên từ 18 tuổi trở lên. Bạn không cần thẻ tín dụng để đăng ký và sử dụng địa chỉ email trường học để xác minh mình là sinh viên. Khi đăng ký, bạn nhận được$100 để chi tiêu cho tài nguyên đám mây, cùng với các dịch vụ miễn phí, bao gồm phiên bản miễn phí của một dịch vụ IoT. Gói này có hiệu lực trong 12 tháng và bạn có thể gia hạn mỗi năm nếu vẫn còn là sinh viên.

* **Gói đăng ký Azure miễn phí** - Đây là gói đăng ký dành cho những người không phải sinh viên. Bạn cần thẻ tín dụng để đăng ký gói, nhưng thẻ sẽ không bị tính phí; thẻ chỉ được dùng để xác minh bạn là người thật chứ không phải bot. Bạn nhận được $200 tín dụng để sử dụng cho bất kỳ dịch vụ nào trong 30 ngày đầu tiên, cùng với các gói miễn phí của dịch vụ Azure. Khi đã sử dụng hết tín dụng, thẻ của bạn sẽ không bị tính phí trừ khi bạn chuyển sang gói trả theo mức sử dụng.

> 💁 Microsoft có cung cấp gói Azure for Students Starter cho sinh viên dưới 18 tuổi, nhưng tại thời điểm viết bài, gói này không hỗ trợ dịch vụ IoT.

### Nhiệm vụ - đăng ký gói dịch vụ đám mây miễn phí

Nếu bạn là sinh viên từ 18 tuổi trở lên, bạn có thể đăng ký gói Azure for Students. Bạn cần xác minh bằng địa chỉ email trường học. Có hai cách để thực hiện:

* Đăng ký gói GitHub Student Developer Pack tại [education.github.com/pack](https://education.github.com/pack). Gói này cho phép bạn sử dụng nhiều công cụ và ưu đãi, bao gồm GitHub và Microsoft Azure. Sau khi đăng ký gói Developer Pack, bạn có thể kích hoạt ưu đãi Azure for Students.

* Đăng ký trực tiếp tài khoản Azure for Students tại [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Nếu địa chỉ email trường học của bạn không được nhận diện, hãy tạo một [vấn đề trong repo này](https://github.com/Microsoft/IoT-For-Beginners/issues) và chúng tôi sẽ xem liệu có thể thêm địa chỉ đó vào danh sách cho phép của Azure for Students hay không.

Nếu bạn không phải là sinh viên hoặc không có địa chỉ email trường học hợp lệ, bạn có thể đăng ký gói Azure Free.

* Đăng ký gói Azure Free tại [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Dịch vụ IoT trên đám mây

MQTT broker thử nghiệm công khai mà bạn đã sử dụng là một công cụ tuyệt vời để học tập, nhưng có một số nhược điểm khi dùng trong môi trường thương mại:

* Độ tin cậy - đây là dịch vụ miễn phí, không có cam kết đảm bảo và có thể bị tắt bất cứ lúc nào
* Bảo mật - dịch vụ công khai nên bất kỳ ai cũng có thể nghe lén dữ liệu đo từ xa của bạn hoặc gửi lệnh điều khiển phần cứng
* Hiệu năng - dịch vụ được thiết kế chỉ để xử lý một vài tin nhắn thử nghiệm, nên không thể xử lý lượng lớn tin nhắn được gửi đi
* Khám phá - không có cách nào để biết những thiết bị nào đang được kết nối

Dịch vụ IoT trên đám mây giải quyết những vấn đề này. Chúng được các nhà cung cấp dịch vụ đám mây lớn duy trì, những đơn vị đầu tư mạnh vào độ tin cậy và sẵn sàng khắc phục mọi sự cố có thể phát sinh. Chúng tích hợp sẵn tính năng bảo mật để ngăn tin tặc đọc dữ liệu hoặc gửi lệnh trái phép. Chúng cũng có hiệu năng cao, có thể xử lý hàng triệu tin nhắn mỗi ngày và tận dụng đám mây để mở rộng quy mô khi cần.

> 💁 Dù bạn phải trả phí hằng tháng để sử dụng những lợi ích này, hầu hết nhà cung cấp dịch vụ đám mây đều cung cấp phiên bản miễn phí của dịch vụ IoT, giới hạn số lượng tin nhắn mỗi ngày hoặc số thiết bị có thể kết nối. Phiên bản miễn phí này thường là quá đủ để nhà phát triển tìm hiểu dịch vụ. Trong bài học này, bạn sẽ sử dụng phiên bản miễn phí.

Thiết bị IoT kết nối với dịch vụ đám mây bằng SDK thiết bị (một thư viện cung cấp mã để làm việc với các tính năng của dịch vụ), hoặc kết nối trực tiếp thông qua một giao thức truyền thông như MQTT hoặc HTTP. SDK thiết bị thường là lựa chọn dễ nhất vì nó xử lý mọi thứ cho bạn, chẳng hạn như xác định các chủ đề cần xuất bản hoặc đăng ký và cách xử lý bảo mật.

![Thiết bị kết nối với một dịch vụ bằng SDK thiết bị. Mã máy chủ cũng kết nối với dịch vụ thông qua SDK](../../../../../translated_images/vi/iot-service-connectivity.7e873847921a5d6f.webp)

Sau đó, thiết bị của bạn giao tiếp với các phần khác trong ứng dụng thông qua dịch vụ này — tương tự như cách bạn gửi dữ liệu đo từ xa và nhận lệnh qua MQTT. Việc này thường được thực hiện bằng SDK của dịch vụ hoặc một thư viện tương tự. Tin nhắn được gửi từ thiết bị đến dịch vụ, nơi các thành phần khác trong ứng dụng có thể đọc chúng, và tin nhắn cũng có thể được gửi ngược lại thiết bị.

![Các thiết bị không có khóa bí mật hợp lệ không thể kết nối với dịch vụ IoT](../../../../../translated_images/vi/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Các dịch vụ này triển khai bảo mật bằng cách ghi nhận tất cả thiết bị có thể kết nối và gửi dữ liệu, bằng cách đăng ký trước thiết bị với dịch vụ hoặc cấp cho thiết bị khóa bí mật hay chứng chỉ để chúng tự đăng ký với dịch vụ trong lần kết nối đầu tiên. Thiết bị không xác định không thể kết nối; nếu thử kết nối, dịch vụ sẽ từ chối kết nối và bỏ qua tin nhắn do chúng gửi.

✅ Hãy tìm hiểu: Nhược điểm của việc mở một dịch vụ IoT để bất kỳ thiết bị hoặc đoạn mã nào cũng có thể kết nối là gì? Bạn có tìm được ví dụ cụ thể về việc tin tặc lợi dụng điều này không?

Các thành phần khác trong ứng dụng có thể kết nối với dịch vụ IoT để tìm hiểu những thiết bị nào đang được kết nối hoặc đã đăng ký, đồng thời giao tiếp trực tiếp với các thiết bị đó theo nhóm hoặc riêng lẻ.

> 💁 Dịch vụ IoT cũng triển khai các tính năng bổ sung, và nhà cung cấp dịch vụ đám mây có thêm các dịch vụ và ứng dụng có thể kết nối với dịch vụ này. Ví dụ, nếu bạn muốn lưu trữ tất cả tin nhắn dữ liệu đo từ xa do mọi thiết bị gửi đi trong cơ sở dữ liệu, thường chỉ cần vài lần nhấp trong công cụ cấu hình của nhà cung cấp dịch vụ đám mây để kết nối dịch vụ với cơ sở dữ liệu và truyền dữ liệu vào đó.

## Tạo dịch vụ IoT trên đám mây

Giờ đây bạn đã có gói đăng ký Azure, bạn có thể đăng ký một dịch vụ IoT. Dịch vụ IoT của Microsoft có tên là Azure IoT Hub.

![Logo Azure IoT Hub](../../../../../translated_images/vi/azure-iot-hub-logo.28a19de76d0a1932.webp)

Video dưới đây giới thiệu ngắn gọn về Azure IoT Hub:

[![Video giới thiệu tổng quan về Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

✅ Hãy dành chút thời gian tìm hiểu và đọc phần giới thiệu về IoT Hub trong [tài liệu Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Các dịch vụ đám mây có sẵn trong Azure có thể được cấu hình thông qua cổng thông tin trên web hoặc giao diện dòng lệnh (CLI). Trong nhiệm vụ này, bạn sẽ sử dụng CLI.

### Nhiệm vụ - cài đặt Azure CLI

Để sử dụng Azure CLI, trước tiên bạn cần cài đặt công cụ này trên PC hoặc Mac.

1. Làm theo hướng dẫn trong [tài liệu Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) để cài đặt CLI.

1. Azure CLI hỗ trợ nhiều tiện ích mở rộng giúp bổ sung khả năng quản lý nhiều dịch vụ Azure. Cài đặt tiện ích mở rộng IoT bằng cách chạy lệnh sau trong dòng lệnh hoặc terminal của bạn:

    ```sh
    az extension add --name azure-iot
    ```

1. Chạy lệnh sau trong dòng lệnh hoặc terminal để đăng nhập vào gói đăng ký Azure của bạn từ Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Nếu bạn có nhiều đăng ký Azure, chẳng hạn như đăng ký do trường học cấp và đăng ký Azure for Students của riêng bạn, bạn cần chọn đăng ký muốn sử dụng. Chạy lệnh sau để liệt kê tất cả đăng ký mà bạn có quyền truy cập:

    ```sh
    az account list --output table
    ```

    Trong kết quả, bạn sẽ thấy tên của từng đăng ký cùng với `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Để chọn đăng ký muốn sử dụng, hãy dùng lệnh sau:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Thay thế `<SubscriptionId>` bằng Id của đăng ký bạn muốn sử dụng. Sau khi chạy lệnh này, hãy chạy lại lệnh liệt kê tài khoản. Bạn sẽ thấy cột `IsDefault` được đánh dấu là `True` cho đăng ký bạn vừa đặt làm mặc định.

### Bài tập - tạo nhóm tài nguyên

Các dịch vụ Azure, chẳng hạn như phiên bản IoT Hub, máy ảo, cơ sở dữ liệu hoặc dịch vụ AI, được gọi là **tài nguyên**. Mỗi tài nguyên phải nằm trong một **Nhóm tài nguyên**, một nhóm logic gồm một hoặc nhiều tài nguyên.

> 💁 Sử dụng nhóm tài nguyên nghĩa là bạn có thể quản lý nhiều dịch vụ cùng lúc. Ví dụ: sau khi hoàn thành tất cả bài học của dự án này, bạn có thể xóa nhóm tài nguyên và tất cả tài nguyên bên trong sẽ tự động bị xóa.

1. Có nhiều trung tâm dữ liệu Azure trên khắp thế giới, được chia thành các khu vực. Khi tạo tài nguyên hoặc nhóm tài nguyên Azure, bạn phải chỉ định nơi muốn tạo tài nguyên đó. Chạy lệnh sau để lấy danh sách các vị trí:

    ```sh
    az account list-locations --output table
    ```

    Bạn sẽ thấy danh sách các vị trí. Danh sách này sẽ khá dài.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Ghi lại giá trị trong cột `Name` của khu vực gần bạn nhất. Bạn có thể tìm các khu vực trên bản đồ tại trang [Địa lý Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Chạy lệnh sau để tạo một nhóm tài nguyên có tên `soil-moisture-sensor`. Tên nhóm tài nguyên phải là duy nhất trong đăng ký của bạn.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Thay thế `<location>` bằng vị trí bạn đã chọn ở bước trước.

### Bài tập - tạo IoT Hub

Giờ đây, bạn có thể tạo tài nguyên IoT Hub trong nhóm tài nguyên của mình.

1. Dùng lệnh sau để tạo tài nguyên IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên cho hub của bạn. Tên này phải là duy nhất trên toàn cầu - nghĩa là không IoT Hub nào do bất kỳ ai tạo có thể dùng cùng tên. Tên này được dùng trong URL trỏ đến hub, vì vậy cần phải là duy nhất. Hãy dùng tên như `soil-moisture-sensor-` và thêm một mã định danh duy nhất ở cuối, chẳng hạn một vài từ ngẫu nhiên hoặc tên của bạn.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub sẽ được tạo. Có thể mất khoảng một phút để hoàn tất.

## Giao tiếp với IoT Hub

Trong bài học trước, bạn đã dùng MQTT và gửi tin nhắn qua lại trên các chủ đề khác nhau, mỗi chủ đề có mục đích riêng. Thay vì gửi tin nhắn qua các chủ đề khác nhau, IoT Hub có một số phương thức được xác định sẵn để thiết bị giao tiếp với Hub hoặc để Hub giao tiếp với thiết bị.

> 💁 Bên dưới, việc giao tiếp giữa IoT Hub và thiết bị của bạn có thể sử dụng MQTT, HTTPS hoặc AMQP.

* Từ thiết bị lên đám mây (D2C) : đây là các tin nhắn được gửi từ thiết bị đến IoT Hub, chẳng hạn như dữ liệu đo từ xa. Sau đó, mã ứng dụng của bạn có thể đọc chúng từ IoT Hub.

    > 🎓 Bên dưới, IoT Hub sử dụng một dịch vụ Azure có tên là [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Khi viết mã để đọc tin nhắn được gửi đến hub, chúng thường được gọi là sự kiện.

* Từ đám mây xuống thiết bị (C2D) : đây là các tin nhắn được gửi từ mã ứng dụng, thông qua IoT Hub, đến thiết bị IoT

* Yêu cầu phương thức trực tiếp - đây là các tin nhắn được gửi từ mã ứng dụng thông qua IoT Hub đến thiết bị IoT, để yêu cầu thiết bị thực hiện một việc nào đó, chẳng hạn như điều khiển bộ truyền động. Những tin nhắn này cần có phản hồi để mã ứng dụng của bạn biết liệu chúng đã được xử lý thành công hay chưa.

* Device twins - đây là các tài liệu JSON được đồng bộ giữa thiết bị và IoT Hub, dùng để lưu trữ các cài đặt hoặc thuộc tính khác do thiết bị báo cáo hoặc cần được thiết lập trên thiết bị (được IoT Hub gọi là) mong muốn.

IoT Hub có thể lưu trữ tin nhắn và yêu cầu phương thức trực tiếp trong một khoảng thời gian có thể cấu hình (mặc định là một ngày), vì vậy nếu thiết bị hoặc mã ứng dụng mất kết nối, chúng vẫn có thể truy xuất các tin nhắn được gửi trong thời gian ngoại tuyến sau khi kết nối lại. Device twins được lưu giữ vĩnh viễn trong IoT Hub, vì vậy thiết bị có thể kết nối lại bất cứ lúc nào và nhận device twin mới nhất.

✅ Tìm hiểu thêm: Đọc thêm về các loại tin nhắn này trong tài liệu [Hướng dẫn giao tiếp từ thiết bị lên đám mây](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), và [Hướng dẫn giao tiếp từ đám mây xuống thiết bị](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) của IoT Hub.

## Kết nối thiết bị với dịch vụ IoT

Sau khi tạo hub, thiết bị IoT của bạn có thể kết nối với hub. Chỉ các thiết bị đã đăng ký mới có thể kết nối với dịch vụ, vì vậy trước tiên bạn cần đăng ký thiết bị. Khi đăng ký, bạn có thể nhận được một chuỗi kết nối để thiết bị sử dụng khi kết nối. Chuỗi kết nối này dành riêng cho thiết bị, chứa thông tin về IoT Hub, thiết bị và khóa bí mật cho phép thiết bị này kết nối.

> 🎓 Chuỗi kết nối là thuật ngữ chung chỉ một đoạn văn bản chứa thông tin chi tiết về kết nối. Chuỗi này được dùng khi kết nối với IoT Hub, cơ sở dữ liệu và nhiều dịch vụ khác. Thông thường, chuỗi gồm mã định danh dịch vụ, chẳng hạn URL, và thông tin bảo mật như khóa bí mật. Các thông tin này được truyền cho SDK để kết nối với dịch vụ.

> ⚠️ Cần bảo mật chuỗi kết nối! Bảo mật sẽ được đề cập chi tiết hơn trong bài học sau.

### Bài tập - đăng ký thiết bị IoT

Có thể đăng ký thiết bị IoT với IoT Hub bằng Azure CLI.

1. Chạy lệnh sau để đăng ký thiết bị:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Khi thiết bị IoT kết nối với IoT Hub bằng SDK, thiết bị cần sử dụng chuỗi kết nối cung cấp URL của hub cùng với khóa bí mật. Chạy lệnh sau để lấy chuỗi kết nối:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

1. Lưu chuỗi kết nối hiển thị trong kết quả vì bạn sẽ cần dùng đến sau này.

### Bài tập - kết nối thiết bị IoT với đám mây

Làm theo hướng dẫn phù hợp để kết nối thiết bị IoT với đám mây:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-connect-hub.md)

### Bài tập - theo dõi sự kiện

Hiện tại, bạn sẽ không cập nhật mã máy chủ. Thay vào đó, bạn có thể dùng Azure CLI để theo dõi các sự kiện từ thiết bị IoT.

1. Đảm bảo thiết bị IoT của bạn đang chạy và gửi các giá trị đo độ ẩm đất từ xa

1. Chạy lệnh sau trong dấu nhắc lệnh hoặc terminal để theo dõi các tin nhắn được gửi đến IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Nội dung của `payload` sẽ khớp với tin nhắn do thiết bị IoT gửi.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Các tin nhắn này tự động được gắn thêm một số thuộc tính, chẳng hạn như dấu thời gian gửi. Chúng được gọi là *chú thích*. Để xem tất cả chú thích của tin nhắn, hãy dùng lệnh sau:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Các giá trị thời gian trong phần chú thích được tính theo [thời gian UNIX](https://wikipedia.org/wiki/Unix_time), biểu thị số giây kể từ nửa đêm ngày 1<sup>tháng</sup> 1 năm 1970.

    Exit the event monitor when you are done.

### Bài tập - điều khiển thiết bị IoT

Bạn cũng có thể dùng Azure CLI để gọi các phương thức trực tiếp trên thiết bị IoT.

1. Chạy lệnh sau trong dấu nhắc lệnh hoặc terminal để gọi phương thức `relay_on` trên thiết bị IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Lặp lại bước trên, nhưng đặt `--method-name` thành `relay_off`. Bạn sẽ thấy rơ-le tắt và đầu ra tương ứng từ thiết bị IoT.

---

## 🚀 Thử thách

Gói miễn phí của IoT Hub cho phép 8.000 tin nhắn mỗi ngày. Mã bạn viết gửi tin nhắn đo từ xa mỗi 10 giây. Nếu cứ 10 giây gửi một tin nhắn thì mỗi ngày sẽ gửi bao nhiêu tin nhắn?

Hãy nghĩ xem nên gửi số đo độ ẩm đất thường xuyên đến mức nào. Bạn có thể thay đổi mã như thế nào để vẫn nằm trong gói miễn phí và kiểm tra thường xuyên khi cần nhưng không quá thường xuyên? Nếu muốn thêm thiết bị thứ hai thì sao?

## Câu hỏi ôn tập sau bài học

[Câu hỏi ôn tập sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Ôn tập & Tự học

SDK IoT Hub là mã nguồn mở cho cả Arduino và Python. Trong các kho mã trên GitHub có một số ví dụ minh họa cách làm việc với những tính năng IoT Hub khác nhau.

* Nếu đang dùng Wio Terminal, hãy xem [các ví dụ Arduino trên GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Nếu đang dùng Raspberry Pi hoặc thiết bị ảo, hãy xem [các ví dụ Python trên GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Bài tập

[Tìm hiểu về các dịch vụ đám mây](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->