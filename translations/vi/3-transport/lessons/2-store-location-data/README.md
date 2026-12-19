# Lưu trữ dữ liệu vị trí

![Tổng quan bài học bằng sketchnote](../../../../../translated_images/vi/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Giới thiệu

Trong bài học trước, bạn đã tìm hiểu cách sử dụng cảm biến GPS để thu thập dữ liệu vị trí. Để dùng dữ liệu này trực quan hóa vị trí của một xe tải chở đầy thực phẩm và hành trình của xe, cần gửi dữ liệu đến một dịch vụ IoT trên đám mây, rồi lưu trữ ở đâu đó.

Trong bài học này, bạn sẽ tìm hiểu các cách lưu trữ dữ liệu IoT khác nhau và cách dùng mã không máy chủ để lưu trữ dữ liệu từ dịch vụ IoT của mình.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Dữ liệu có cấu trúc và không có cấu trúc](#structured-and-unstructured-data)
* [Gửi dữ liệu GPS đến IoT Hub](#send-gps-data-to-an-iot-hub)
* [Luồng dữ liệu nóng, ấm và lạnh](#hot-warm-and-cold-paths)
* [Xử lý sự kiện GPS bằng mã không máy chủ](#handle-gps-events-using-serverless-code)
* [Tài khoản Azure Storage](#azure-storage-accounts)
* [Kết nối mã không máy chủ với bộ lưu trữ](#connect-your-serverless-code-to-storage)

## Dữ liệu có cấu trúc và không có cấu trúc

Hệ thống máy tính xử lý dữ liệu, và dữ liệu có đủ mọi hình dạng, kích thước khác nhau. Dữ liệu có thể là những con số đơn lẻ, lượng lớn văn bản, video và hình ảnh, hay dữ liệu IoT. Thông thường, dữ liệu được chia thành một trong hai loại: *có cấu trúc* và dữ liệu *không có cấu trúc* .

* **Dữ liệu có cấu trúc** là dữ liệu có cấu trúc được xác định rõ ràng, cố định và không thay đổi, thường được ánh xạ thành các bảng dữ liệu có quan hệ với nhau. Ví dụ: thông tin cá nhân của một người, gồm tên, ngày sinh và địa chỉ.

* **Dữ liệu không có cấu trúc** là dữ liệu không có cấu trúc cố định, được xác định rõ ràng, bao gồm cả dữ liệu có cấu trúc thường xuyên thay đổi. Ví dụ: các tài liệu như văn bản hoặc bảng tính.

✅ Hãy tìm hiểu thêm: Bạn có nghĩ ra ví dụ nào khác về dữ liệu có cấu trúc và không có cấu trúc không?

> 💁 Ngoài ra còn có dữ liệu bán cấu trúc: dữ liệu có cấu trúc nhưng không phù hợp với các bảng dữ liệu cố định

Dữ liệu IoT thường được xem là dữ liệu không có cấu trúc.

Hãy tưởng tượng bạn đang bổ sung thiết bị IoT cho đội xe của một trang trại thương mại lớn. Bạn có thể muốn dùng các thiết bị khác nhau cho từng loại phương tiện. Ví dụ:

* Đối với các phương tiện nông trại như máy kéo, bạn cần dữ liệu GPS để đảm bảo chúng hoạt động đúng trên các cánh đồng
* Đối với xe tải giao thực phẩm đến kho, bạn cần dữ liệu GPS cùng với dữ liệu tốc độ và gia tốc để đảm bảo tài xế lái xe an toàn, cũng như dữ liệu nhận dạng tài xế và thời gian bắt đầu/và kết thúc ca làm để đảm bảo tài xế tuân thủ luật địa phương về giờ làm việc
* Đối với xe tải đông lạnh, bạn cũng cần dữ liệu nhiệt độ để đảm bảo thực phẩm không quá nóng hoặc quá lạnh và bị hỏng trong quá trình vận chuyển

Dữ liệu này có thể thay đổi liên tục. Ví dụ: nếu thiết bị IoT nằm trong cabin xe tải, dữ liệu mà thiết bị gửi có thể thay đổi khi rơ-moóc được thay thế; chẳng hạn, chỉ gửi dữ liệu nhiệt độ khi xe kéo rơ-moóc đông lạnh.

✅ Có thể thu thập những dữ liệu IoT nào khác? Hãy nghĩ đến các loại hàng hóa xe tải có thể chở, cũng như dữ liệu bảo trì.

Dữ liệu này khác nhau tùy từng phương tiện, nhưng tất cả đều được gửi đến cùng một dịch vụ IoT để xử lý. Dịch vụ IoT cần có khả năng xử lý dữ liệu không có cấu trúc này, lưu trữ dữ liệu theo cách cho phép tìm kiếm hoặc phân tích, đồng thời hỗ trợ các cấu trúc dữ liệu khác nhau.

### Lưu trữ SQL và NoSQL

Cơ sở dữ liệu là các dịch vụ cho phép bạn lưu trữ và truy vấn dữ liệu. Cơ sở dữ liệu có hai loại: SQL và NoSQL

#### Cơ sở dữ liệu SQL

Những cơ sở dữ liệu đầu tiên là Hệ thống quản lý cơ sở dữ liệu quan hệ (RDBMS), hay cơ sở dữ liệu quan hệ. Chúng còn được gọi là cơ sở dữ liệu SQL, theo tên Ngôn ngữ truy vấn có cấu trúc (SQL) được dùng để tương tác với chúng nhằm thêm, xóa, cập nhật hoặc truy vấn dữ liệu. Các cơ sở dữ liệu này có một lược đồ — tập hợp các bảng dữ liệu được xác định rõ ràng, tương tự như bảng tính. Mỗi bảng có nhiều cột được đặt tên. Khi chèn dữ liệu, bạn thêm một hàng vào bảng và điền giá trị vào từng cột. Điều này giữ dữ liệu trong một cấu trúc rất cố định — dù bạn có thể để trống cột, nếu muốn thêm cột mới thì phải thực hiện trên cơ sở dữ liệu và điền giá trị cho các hàng hiện có. Các cơ sở dữ liệu này có tính quan hệ, nghĩa là một bảng có thể có quan hệ với bảng khác.

![Cơ sở dữ liệu quan hệ, trong đó ID của bảng User liên kết với cột user ID của bảng purchases, còn ID của bảng products liên kết với product ID của bảng purchases](../../../../../translated_images/vi/sql-database.be160f12bfccefd3.webp)

Ví dụ: nếu lưu thông tin cá nhân của người dùng trong một bảng, bạn sẽ có một loại ID duy nhất nội bộ cho mỗi người dùng, được dùng trong một hàng của bảng chứa tên và địa chỉ của họ. Nếu muốn lưu thêm thông tin khác về người dùng đó, chẳng hạn như các giao dịch mua hàng, trong một bảng khác, bạn sẽ có một cột trong bảng mới dành cho ID của người dùng đó. Khi tra cứu người dùng, bạn có thể dùng ID của họ để lấy thông tin cá nhân từ bảng này và các giao dịch mua hàng từ bảng khác.

Cơ sở dữ liệu SQL rất phù hợp để lưu trữ dữ liệu có cấu trúc và khi bạn muốn đảm bảo dữ liệu khớp với lược đồ của mình.

✅ Nếu trước đây bạn chưa dùng SQL, hãy dành chút thời gian tìm hiểu về ngôn ngữ này trên [trang SQL trên Wikipedia](https://wikipedia.org/wiki/SQL).

Một số cơ sở dữ liệu SQL nổi tiếng là Microsoft SQL Server, MySQL và PostgreSQL.

✅ Hãy tìm hiểu thêm: Đọc về một số cơ sở dữ liệu SQL này và các khả năng của chúng.

#### Cơ sở dữ liệu NoSQL

Cơ sở dữ liệu NoSQL được gọi là NoSQL vì chúng không có cấu trúc cố định như cơ sở dữ liệu SQL. Chúng còn được gọi là cơ sở dữ liệu tài liệu vì có thể lưu trữ dữ liệu không có cấu trúc, chẳng hạn như tài liệu.

> 💁 Dù có tên như vậy, một số cơ sở dữ liệu NoSQL cho phép bạn dùng SQL để truy vấn dữ liệu.

![Tài liệu trong các thư mục của cơ sở dữ liệu NoSQL](../../../../../translated_images/vi/noqsl-database.62d24ccf5b73f60d.webp)

Cơ sở dữ liệu NoSQL không có lược đồ xác định trước để giới hạn cách lưu trữ dữ liệu; thay vào đó, bạn có thể chèn mọi dữ liệu không có cấu trúc, thường bằng các tài liệu JSON. Các tài liệu này có thể được sắp xếp vào thư mục, tương tự như tệp trên máy tính. Mỗi tài liệu có thể có các trường khác với những tài liệu khác. Ví dụ: nếu lưu dữ liệu IoT từ các phương tiện trong trang trại, một số tài liệu có thể có trường dữ liệu gia tốc kế và tốc độ, còn những tài liệu khác có thể có trường nhiệt độ trong rơ-moóc. Nếu bổ sung loại xe tải mới, chẳng hạn loại có cân tích hợp để theo dõi trọng lượng nông sản chở theo, thiết bị IoT của bạn có thể thêm trường mới này và dữ liệu vẫn được lưu trữ mà không cần thay đổi cơ sở dữ liệu.

Một số cơ sở dữ liệu NoSQL nổi tiếng gồm Azure CosmosDB, MongoDB và CouchDB.

✅ Hãy tìm hiểu thêm: Đọc về một số cơ sở dữ liệu NoSQL này và các khả năng của chúng.

Trong bài học này, bạn sẽ dùng bộ lưu trữ NoSQL để lưu dữ liệu IoT.

## Gửi dữ liệu GPS đến IoT Hub

Trong bài học trước, bạn đã thu thập dữ liệu GPS từ cảm biến GPS được kết nối với thiết bị IoT. Để lưu dữ liệu IoT này trên đám mây, bạn cần gửi dữ liệu đến một dịch vụ IoT. Một lần nữa, bạn sẽ dùng Azure IoT Hub, cùng dịch vụ đám mây IoT mà bạn đã dùng trong dự án trước.

![Gửi dữ liệu đo từ xa GPS từ thiết bị IoT đến IoT Hub](../../../../../translated_images/vi/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Bài tập — gửi dữ liệu GPS đến IoT Hub

1. Tạo IoT Hub mới bằng gói miễn phí.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo IoT Hub trong dự án 2, bài học 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) nếu cần.

    Nhớ tạo một Resource Group mới. Đặt tên cho Resource Group mới là `gps-sensor`, và đặt cho IoT Hub mới một tên duy nhất dựa trên `gps-sensor`chẳng hạn như `gps-sensor-<your name>`.

    > 💁 Nếu vẫn còn IoT Hub từ dự án trước, bạn có thể dùng lại. Hãy nhớ dùng tên của IoT Hub này và Resource Group chứa nó khi tạo các dịch vụ khác.

1. Thêm thiết bị mới vào IoT Hub. Đặt tên thiết bị là `gps-sensor`. Lấy chuỗi kết nối của thiết bị.

1. Cập nhật mã trên thiết bị để gửi dữ liệu GPS đến IoT Hub mới bằng chuỗi kết nối thiết bị ở bước trước.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn kết nối thiết bị với IoT Hub trong dự án 2, bài học 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) nếu cần.

1. Khi gửi dữ liệu GPS, hãy gửi dưới dạng JSON theo định dạng sau:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Gửi dữ liệu GPS mỗi phút để không dùng hết hạn mức tin nhắn hằng ngày.

Nếu dùng Wio Terminal, hãy nhớ thêm tất cả thư viện cần thiết và đặt thời gian bằng máy chủ NTP. Mã của bạn cũng cần đảm bảo đã đọc hết dữ liệu từ cổng nối tiếp trước khi gửi vị trí GPS, bằng cách dùng mã hiện có từ bài học trước. Dùng đoạn mã sau để tạo tài liệu JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Nếu dùng thiết bị IoT ảo, hãy nhớ cài đặt tất cả thư viện cần thiết bằng môi trường ảo.

Với cả Raspberry Pi và thiết bị IoT ảo, hãy dùng mã hiện có từ bài học trước để lấy giá trị vĩ độ và kinh độ, sau đó gửi chúng theo định dạng JSON chính xác bằng đoạn mã sau:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [mã/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [mã/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) hoặc [mã/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Chạy mã trên thiết bị và đảm bảo tin nhắn được gửi đến IoT Hub bằng `az iot hub monitor-events` lệnh CLI.

## Luồng dữ liệu nóng, ấm và lạnh

Dữ liệu truyền từ thiết bị IoT lên đám mây không phải lúc nào cũng được xử lý theo thời gian thực. Một số dữ liệu cần xử lý theo thời gian thực, dữ liệu khác có thể được xử lý sau một khoảng thời gian ngắn, còn một số dữ liệu có thể được xử lý muộn hơn nhiều. Luồng dữ liệu đến các dịch vụ khác nhau để được xử lý vào những thời điểm khác nhau được gọi là luồng nóng, ấm và lạnh.

### Luồng nóng

Luồng nóng là dữ liệu cần được xử lý theo thời gian thực hoặc gần với thời gian thực. Bạn sẽ dùng dữ liệu luồng nóng cho các cảnh báo, chẳng hạn cảnh báo khi xe đang đến gần trạm hoặc khi nhiệt độ trong xe tải đông lạnh quá cao.

Để dùng dữ liệu luồng nóng, mã của bạn sẽ phản hồi các sự kiện ngay khi chúng được dịch vụ đám mây nhận.

### Luồng ấm

Luồng ấm là dữ liệu có thể được xử lý một lúc sau khi nhận, chẳng hạn để lập báo cáo hoặc phân tích ngắn hạn. Bạn sẽ dùng dữ liệu luồng ấm cho báo cáo hằng ngày về quãng đường xe đã đi, dựa trên dữ liệu thu thập vào ngày hôm trước.

Sau khi được dịch vụ đám mây nhận, dữ liệu luồng ấm được lưu trong một loại bộ lưu trữ có thể truy cập nhanh.

### Luồng lạnh

Luồng lạnh là dữ liệu lịch sử, được lưu trữ dài hạn để xử lý khi cần. Ví dụ: bạn có thể dùng luồng lạnh để lập báo cáo quãng đường xe đi được hằng năm hoặc phân tích các tuyến đường nhằm tìm tuyến tối ưu nhất để giảm chi phí nhiên liệu.

Dữ liệu luồng lạnh được lưu trong kho dữ liệu — cơ sở dữ liệu được thiết kế để lưu trữ lượng dữ liệu lớn không bao giờ thay đổi, đồng thời có thể được truy vấn nhanh chóng và dễ dàng. Thông thường, ứng dụng đám mây sẽ có một tác vụ định kỳ chạy vào một thời điểm nhất định mỗi ngày, tuần hoặc tháng để chuyển dữ liệu từ bộ lưu trữ luồng ấm vào kho dữ liệu.

✅ Hãy nghĩ về dữ liệu bạn đã thu thập trong các bài học này. Đó là dữ liệu luồng nóng, ấm hay lạnh?

## Xử lý sự kiện GPS bằng mã không máy chủ

Khi dữ liệu bắt đầu truyền vào IoT Hub, bạn có thể viết mã không máy chủ để lắng nghe các sự kiện được gửi đến điểm cuối tương thích với Event Hub. Đây là luồng ấm — dữ liệu này sẽ được lưu trữ và dùng trong bài học tiếp theo để lập báo cáo về hành trình.

![Gửi dữ liệu đo từ xa GPS từ thiết bị IoT đến IoT Hub, rồi đến Azure Functions thông qua trình kích hoạt Event Hub](../../../../../translated_images/vi/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Bài tập — xử lý sự kiện GPS bằng mã không máy chủ

1. Tạo ứng dụng Azure Functions bằng Azure Functions CLI. Dùng Python runtime và tạo ứng dụng trong thư mục có tên `gps-trigger`, đồng thời dùng tên đó làm tên dự án Functions App. Hãy nhớ tạo một môi trường ảo để sử dụng.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo dự án Azure Functions trong dự án 2, bài học 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) nếu cần.

1. Thêm trình kích hoạt sự kiện IoT Hub sử dụng điểm cuối tương thích với Event Hub của IoT Hub.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo trình kích hoạt sự kiện IoT Hub trong dự án 2, bài học 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) nếu cần.

1. Đặt chuỗi kết nối điểm cuối tương thích với Event Hub trong tệp `local.settings.json` và dùng khóa cho mục đó trong tệp `function.json` .

1. Dùng ứng dụng Azurite làm trình giả lập bộ lưu trữ cục bộ

1. Chạy ứng dụng Functions để đảm bảo ứng dụng nhận được sự kiện từ thiết bị GPS. Đảm bảo thiết bị IoT cũng đang chạy và gửi dữ liệu GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Tài khoản Azure Storage

![Logo Azure Storage](../../../../../translated_images/vi/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts là dịch vụ lưu trữ đa dụng, có thể lưu trữ dữ liệu theo nhiều cách khác nhau. Bạn có thể lưu dữ liệu dưới dạng blob, trong hàng đợi, bảng hoặc tệp, và sử dụng tất cả các cách này cùng lúc.

### Lưu trữ blob

Từ *Blob* có nghĩa là các đối tượng nhị phân lớn, nhưng đã trở thành thuật ngữ chỉ mọi loại dữ liệu phi cấu trúc. Bạn có thể lưu mọi loại dữ liệu trong dịch vụ lưu trữ blob, từ tài liệu JSON chứa dữ liệu IoT đến tệp hình ảnh và phim. Dịch vụ lưu trữ blob sử dụng khái niệm *vùng chứa*, là các nhóm được đặt tên để bạn lưu dữ liệu, tương tự như bảng trong cơ sở dữ liệu quan hệ. Những vùng chứa này có thể có một hoặc nhiều thư mục để lưu blob, và mỗi thư mục có thể chứa các thư mục khác, tương tự cách lưu tệp trên ổ cứng máy tính của bạn.

Trong bài học này, bạn sẽ dùng dịch vụ lưu trữ blob để lưu dữ liệu IoT.

✅ Tìm hiểu thêm: Đọc về [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Lưu trữ bảng

Dịch vụ lưu trữ bảng cho phép bạn lưu dữ liệu bán cấu trúc. Thực chất, Table Storage là một cơ sở dữ liệu NoSQL, vì vậy không yêu cầu định nghĩa trước một tập hợp bảng cụ thể, nhưng được thiết kế để lưu dữ liệu trong một hoặc nhiều bảng, với các khóa duy nhất để xác định từng hàng.

✅ Tìm hiểu thêm: Đọc về [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Lưu trữ hàng đợi

Dịch vụ lưu trữ hàng đợi cho phép bạn lưu các thông điệp có kích thước tối đa 64 KB trong một hàng đợi. Bạn có thể thêm thông điệp vào cuối hàng đợi và đọc chúng từ đầu hàng đợi. Hàng đợi lưu thông điệp vô thời hạn miễn là vẫn còn dung lượng lưu trữ, nhờ đó thông điệp có thể được lưu lâu dài rồi đọc khi cần. Ví dụ: nếu muốn chạy một tác vụ hàng tháng để xử lý dữ liệu GPS, bạn có thể thêm dữ liệu vào hàng đợi mỗi ngày trong một tháng, rồi cuối tháng xử lý tất cả thông điệp trong hàng đợi.

✅ Tìm hiểu thêm: Đọc về [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Lưu trữ tệp

Lưu trữ tệp là dịch vụ lưu tệp trên đám mây; mọi ứng dụng hoặc thiết bị đều có thể kết nối bằng các giao thức tiêu chuẩn trong ngành. Bạn có thể ghi tệp vào dịch vụ lưu trữ tệp, sau đó gắn dịch vụ này thành ổ đĩa trên PC hoặc Mac.

✅ Tìm hiểu thêm: Đọc về [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Kết nối mã không máy chủ với dịch vụ lưu trữ

Giờ đây, ứng dụng hàm của bạn cần kết nối với dịch vụ lưu trữ blob để lưu thông điệp từ IoT Hub. Có 2 cách để thực hiện việc này:

* Trong mã hàm, kết nối với dịch vụ lưu trữ blob bằng SDK Python của dịch vụ này và ghi dữ liệu dưới dạng blob
* Dùng liên kết đầu ra của hàm để liên kết giá trị trả về của hàm với dịch vụ lưu trữ blob và tự động lưu blob

Trong bài học này, bạn sẽ dùng SDK Python để tìm hiểu cách tương tác với dịch vụ lưu trữ blob.

![Gửi dữ liệu đo từ xa GPS từ thiết bị IoT đến IoT Hub, sau đó đến Azure Functions thông qua trình kích hoạt event hub, rồi lưu vào dịch vụ lưu trữ blob](../../../../../translated_images/vi/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Dữ liệu sẽ được lưu dưới dạng blob JSON với định dạng sau:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Bài tập - kết nối mã không máy chủ với dịch vụ lưu trữ

1. Tạo một tài khoản Azure Storage. Đặt tên tài khoản chẳng hạn như `gps<your name>`.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo tài khoản lưu trữ ở dự án 2, bài học 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  nếu cần.

    Nếu bạn vẫn còn tài khoản lưu trữ từ dự án trước, bạn có thể dùng lại tài khoản đó.

    > 💁 Bạn có thể dùng cùng một tài khoản lưu trữ để triển khai ứng dụng Azure Functions sau này trong bài học này.

1. Chạy lệnh sau để lấy chuỗi kết nối cho tài khoản lưu trữ:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Thay `<storage_name>` bằng tên tài khoản lưu trữ bạn đã tạo ở bước trước.

1. Thêm một mục mới vào tệp `local.settings.json` cho chuỗi kết nối tài khoản lưu trữ của bạn, dùng giá trị ở bước trước. Đặt tên mục là `STORAGE_CONNECTION_STRING`

1. Thêm nội dung sau vào tệp `requirements.txt` để cài đặt các gói Pip của Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Cài đặt các gói trong tệp này vào môi trường ảo của bạn.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Trong tệp `__init__.py` dành cho `iot-hub-trigger`, hãy thêm các câu lệnh import sau:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Mô-đun `json` hệ thống sẽ được dùng để đọc và ghi JSON, mô-đun `os` hệ thống sẽ được dùng để đọc chuỗi kết nối, mô-đun `uuid` hệ thống sẽ được dùng để tạo ID duy nhất cho lần đọc GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Trước phương thức `main` , hãy thêm hàm trợ giúp sau:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    SDK blob Python không có phương thức trợ giúp để tạo vùng chứa nếu vùng chứa đó chưa tồn tại. Mã này sẽ tải chuỗi kết nối từ tệp `local.settings.json` hoặc từ Application Settings sau khi được triển khai lên đám mây (, rồi tạo một lớp)để tương tác với tài khoản lưu trữ blob. Sau đó, mã lặp qua tất cả vùng chứa của tài khoản lưu trữ blob để tìm vùng chứa có tên được cung cấp. Nếu tìm thấy, mã sẽ trả về một lớp `BlobServiceClient` có thể tương tác với vùng chứa để tạo blob. Nếu không tìm thấy, vùng chứa sẽ được tạo và đối tượng máy khách cho vùng chứa mới sẽ được trả về. `ContainerClient` Khác với dữ liệu độ ẩm đất, với mã này chúng ta muốn lưu mọi sự kiện, vì vậy hãy thêm mã sau vào bên trong vòng lặp

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. trong hàm `for event in events:` , bên dưới câu lệnh `main` : `logging` Mã này lấy ID thiết bị từ siêu dữ liệu sự kiện, rồi dùng ID đó để tạo tên blob. Blob có thể được lưu trong các thư mục, và ID thiết bị sẽ được dùng làm tên thư mục, nhờ đó mỗi thiết bị có tất cả sự kiện GPS của mình trong một thư mục. Tên blob gồm thư mục này, theo sau là tên tài liệu, được phân cách bằng dấu gạch chéo xuôi, tương tự đường dẫn trên Linux và macOS

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    cũng tương tự Windows, nhưng Windows dùng dấu gạch chéo ngược (. Tên tài liệu là một ID duy nhất được tạo bằng mô-đun Python), với loại tệp là `uuid` . `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Thêm mã sau bên dưới đoạn này:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Mã này lấy máy khách vùng chứa bằng lớp trợ giúp `get_or_create_container` , rồi lấy đối tượng máy khách blob bằng tên blob. Những máy khách blob này có thể tham chiếu đến blob hiện có hoặc, như trong trường hợp này, đến blob mới.

1. Thêm mã sau đoạn này:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Đoạn mã này tạo nội dung của blob sẽ được ghi vào dịch vụ lưu trữ blob. Đây là tài liệu JSON chứa ID thiết bị, thời điểm dữ liệu đo từ xa được gửi đến IoT Hub và tọa độ GPS từ dữ liệu đo từ xa.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Thêm nội dung sau bên dưới đoạn mã này:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Mã này ghi nhật ký cho biết blob sắp được ghi cùng với thông tin chi tiết của nó, rồi tải phần thân blob lên làm nội dung của blob mới.

1. Chạy ứng dụng Functions. Bạn sẽ thấy các blob được ghi cho tất cả sự kiện GPS trong đầu ra:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Đảm bảo bạn không chạy trình theo dõi sự kiện IoT Hub cùng lúc.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Bài tập - xác minh các blob đã tải lên

1. Để xem các blob đã tạo, bạn có thể dùng [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), một công cụ miễn phí cho phép bạn xem và quản lý tài khoản lưu trữ, hoặc dùng CLI.

    1. Để dùng CLI, trước tiên bạn cần có khóa tài khoản. Chạy lệnh sau để lấy khóa này:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Thay `<storage_name>` bằng tên tài khoản lưu trữ.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Thay `<storage_name>` bằng tên tài khoản lưu trữ, và `<key1>` bằng giá trị của `key1` mà bạn đã sao chép ở bước trước.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Tải một trong các blob xuống bằng lệnh sau:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Thay `<storage_name>` bằng tên tài khoản lưu trữ, và `<key1>` bằng giá trị của `key1` mà bạn đã sao chép ở bước trước đó.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Bài tập - triển khai ứng dụng Functions lên đám mây

Giờ đây ứng dụng Function của bạn đã hoạt động, bạn có thể triển khai ứng dụng lên đám mây.

1. Tạo một ứng dụng Azure Functions mới bằng tài khoản lưu trữ bạn đã tạo trước đó. Đặt tên ứng dụng chẳng hạn như `gps-sensor-` và thêm một mã định danh duy nhất ở cuối, chẳng hạn vài từ ngẫu nhiên hoặc tên của bạn.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo ứng dụng Functions ở dự án 2, bài học 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) nếu cần.

1. Tải các giá trị `IOT_HUB_CONNECTION_STRING` và `STORAGE_CONNECTION_STRING` lên Application Settings

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tải Application Settings lên ở dự án 2, bài học 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) nếu cần.

1. Triển khai ứng dụng Functions trên máy cục bộ lên đám mây.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn triển khai ứng dụng Functions ở dự án 2, bài học 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) nếu cần.

---

## 🚀 Thử thách

Dữ liệu GPS không hoàn toàn chính xác, và vị trí được phát hiện có thể sai lệch vài mét, thậm chí nhiều hơn, đặc biệt là trong đường hầm và khu vực có các tòa nhà cao tầng.

Hãy nghĩ xem hệ thống định vị vệ tinh có thể khắc phục điều này như thế nào? Thiết bị định vị của bạn có dữ liệu gì để đưa ra dự đoán chính xác hơn về vị trí của bạn?

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Ôn tập và tự học

* Đọc về dữ liệu có cấu trúc trên [trang Mô hình dữ liệu trên Wikipedia](https://wikipedia.org/wiki/Data_model)
* Đọc về dữ liệu bán cấu trúc trên [trang Dữ liệu bán cấu trúc trên Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Đọc về dữ liệu phi cấu trúc trên [trang Dữ liệu phi cấu trúc trên Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Tìm hiểu thêm về Azure Storage và các loại lưu trữ khác nhau trong [tài liệu Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Bài tập

[Tìm hiểu về liên kết hàm](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->