# Dự đoán sự phát triển của cây trồng bằng IoT

![Tổng quan bài học bằng hình vẽ ghi chú](../../../../../translated_images/vi/lesson-5.42b234299279d263.webp)

> Hình vẽ ghi chú của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Giới thiệu

Cây cần một số yếu tố nhất định để phát triển - nước, carbon dioxide, chất dinh dưỡng, ánh sáng và nhiệt. Trong bài học này, bạn sẽ tìm hiểu cách tính tốc độ sinh trưởng và trưởng thành của cây bằng cách đo nhiệt độ không khí.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Nông nghiệp số](#digital-agriculture)
* [Tại sao nhiệt độ lại quan trọng trong canh tác?](#why-is-temperature-important-when-farming)
* [Đo nhiệt độ môi trường](#measure-ambient-temperature)
* [Tổng nhiệt độ hữu hiệu (GDD)](#growing-degree-days)
* [Tính GDD bằng dữ liệu từ cảm biến nhiệt độ](#calculate-gdd-using-temperature-sensor-data)

## Nông nghiệp số

Nông nghiệp số đang làm thay đổi cách chúng ta canh tác bằng việc sử dụng các công cụ để thu thập, lưu trữ và phân tích dữ liệu nông nghiệp. Hiện nay, chúng ta đang ở giai đoạn được Diễn đàn Kinh tế Thế giới mô tả là “Cuộc cách mạng công nghiệp lần thứ tư”; sự phát triển của nông nghiệp số được gọi là “Cuộc cách mạng nông nghiệp lần thứ tư”, hay “Nông nghiệp 4.0”.

> 🎓 Thuật ngữ Nông nghiệp số còn bao gồm toàn bộ “chuỗi giá trị nông nghiệp”, tức toàn bộ hành trình từ trang trại đến bàn ăn. Chuỗi này bao gồm theo dõi chất lượng nông sản trong quá trình vận chuyển và chế biến thực phẩm, các hệ thống kho bãi và thương mại điện tử, thậm chí cả ứng dụng cho thuê máy kéo!

Những thay đổi này giúp nông dân tăng năng suất, sử dụng ít phân bón và thuốc trừ sâu hơn, đồng thời sử dụng nước hiệu quả hơn. Dù chủ yếu được ứng dụng ở các quốc gia giàu có, cảm biến và các thiết bị khác đang dần giảm giá, giúp chúng dễ tiếp cận hơn ở các quốc gia đang phát triển.

Một số kỹ thuật được nông nghiệp số hỗ trợ gồm:

* Đo nhiệt độ - việc đo nhiệt độ giúp nông dân dự đoán tốc độ sinh trưởng và độ trưởng thành của cây.
* Tưới nước tự động - đo độ ẩm đất và bật hệ thống tưới khi đất quá khô, thay vì tưới theo lịch định sẵn. Tưới theo lịch có thể khiến cây trồng thiếu nước trong đợt nắng nóng, khô hạn hoặc bị tưới quá nhiều khi trời mưa. Chỉ tưới khi đất cần nước giúp nông dân tối ưu hóa việc sử dụng nước.
* Kiểm soát sâu bệnh - nông dân có thể dùng camera trên rô-bốt tự động hoặc máy bay không người lái để kiểm tra sâu bệnh, sau đó chỉ phun thuốc trừ sâu ở những nơi cần thiết, giảm lượng thuốc sử dụng và lượng thuốc trôi vào nguồn nước địa phương.

✅ Hãy tìm hiểu. Những kỹ thuật nào khác được sử dụng để cải thiện năng suất nông nghiệp?

> 🎓 Thuật ngữ “Nông nghiệp chính xác” dùng để chỉ việc quan sát, đo lường và chăm sóc cây trồng theo từng cánh đồng, thậm chí từng khu vực trong một cánh đồng. Việc này bao gồm đo lượng nước, chất dinh dưỡng và mức độ sâu bệnh, rồi đưa ra phản ứng chính xác, chẳng hạn chỉ tưới nước cho một khu vực nhỏ trong cánh đồng.

## Tại sao nhiệt độ lại quan trọng trong canh tác?

Khi tìm hiểu về thực vật, hầu hết học sinh đều được dạy về sự cần thiết của nước, ánh sáng, carbon dioxide (CO<sub>2</sub>) và chất dinh dưỡng. Cây cũng cần hơi ấm để phát triển - đó là lý do cây nở hoa vào mùa xuân khi nhiệt độ tăng, vì sao hoa tuyết điểm hoặc thủy tiên có thể nảy mầm sớm sau một đợt ấm ngắn, và vì sao nhà kính có hệ thống sưởi và nhà kính thông thường rất hiệu quả trong việc giúp cây phát triển.

> 🎓 Nhà kính có hệ thống sưởi và nhà kính thông thường có chức năng tương tự, nhưng khác nhau ở một điểm quan trọng. Nhà kính có hệ thống sưởi được sưởi nhân tạo, cho phép nông dân kiểm soát nhiệt độ chính xác hơn; nhà kính thông thường dựa vào ánh nắng để giữ ấm và thường chỉ có thể điều chỉnh nhiệt độ bằng cửa sổ hoặc các lỗ thông gió khác để thoát nhiệt.

Cây có nhiệt độ cơ sở hay nhiệt độ tối thiểu, nhiệt độ tối ưu và nhiệt độ tối đa, tất cả đều dựa trên nhiệt độ trung bình hằng ngày.

* Nhiệt độ cơ sở - đây là nhiệt độ trung bình hằng ngày tối thiểu cần thiết để cây phát triển.
* Nhiệt độ tối ưu - đây là nhiệt độ trung bình hằng ngày tốt nhất để cây phát triển nhiều nhất.
* Nhiệt độ tối đa - đây là nhiệt độ cao nhất mà cây có thể chịu được. Trên mức này, cây sẽ ngừng phát triển để cố gắng giữ nước và duy trì sự sống.

> 💁 Đây là các nhiệt độ trung bình, được tính từ nhiệt độ ban ngày và ban đêm. Cây cũng cần nhiệt độ khác nhau giữa ngày và đêm để quang hợp hiệu quả hơn và tiết kiệm năng lượng vào ban đêm.

Mỗi loài cây có các giá trị nhiệt độ cơ sở, tối ưu và tối đa khác nhau. Vì vậy, có loài phát triển tốt ở các nước nóng, trong khi những loài khác lại phù hợp với các nước lạnh hơn.

✅ Hãy tìm hiểu. Với bất kỳ cây nào trong vườn, trường học hoặc công viên gần nhà, hãy xem bạn có thể tìm được nhiệt độ cơ sở của chúng không.

![Biểu đồ cho thấy tốc độ sinh trưởng tăng khi nhiệt độ tăng, rồi giảm khi nhiệt độ quá cao](../../../../../translated_images/vi/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Biểu đồ trên minh họa mối quan hệ giữa tốc độ sinh trưởng và nhiệt độ. Dưới nhiệt độ cơ sở, cây không phát triển. Tốc độ sinh trưởng tăng đến nhiệt độ tối ưu, rồi giảm sau khi đạt đỉnh. Ở nhiệt độ tối đa, cây ngừng phát triển.

Hình dạng biểu đồ này khác nhau tùy loài cây. Với một số loài, tốc độ sinh trưởng giảm mạnh hơn khi vượt quá nhiệt độ tối ưu; với những loài khác, tốc độ tăng từ nhiệt độ cơ sở đến nhiệt độ tối ưu chậm hơn.

> 💁 Để cây phát triển tốt nhất, nông dân cần biết ba giá trị nhiệt độ này và hiểu hình dạng biểu đồ của những loại cây họ trồng.

Nếu có thể kiểm soát nhiệt độ, chẳng hạn trong nhà kính thương mại có hệ thống sưởi, nông dân có thể điều chỉnh điều kiện tối ưu cho cây. Ví dụ, nhà kính thương mại trồng cà chua sẽ duy trì nhiệt độ khoảng 25°C vào ban ngày và 20°C vào ban đêm để cây phát triển nhanh nhất.

> 🍅 Kết hợp các mức nhiệt độ này với ánh sáng nhân tạo, phân bón và mức CO<sub>2</sub> giúp các nhà trồng trọt thương mại có thể trồng và thu hoạch quanh năm.

## Đo nhiệt độ môi trường

Có thể sử dụng cảm biến nhiệt độ cùng các thiết bị IoT để đo nhiệt độ môi trường.

### Bài tập - đo nhiệt độ

Thực hiện hướng dẫn phù hợp để theo dõi nhiệt độ bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-temp.md)
* [Máy tính bo mạch đơn - thiết bị ảo](virtual-device-temp.md)

## Tổng nhiệt độ hữu hiệu

Tổng nhiệt độ hữu hiệu (còn được gọi là đơn vị nhiệt hữu hiệu) là cách đo sự phát triển của cây dựa trên nhiệt độ. Giả sử cây có đủ nước, chất dinh dưỡng và CO<sub>2</sub>, nhiệt độ sẽ quyết định tốc độ sinh trưởng.

Tổng nhiệt độ hữu hiệu, hay GDD, được tính mỗi ngày bằng nhiệt độ trung bình theo độ C của ngày đó trừ đi nhiệt độ cơ sở của cây, nếu nhiệt độ trung bình cao hơn nhiệt độ cơ sở. Mỗi cây cần một số GDD nhất định để sinh trưởng, ra hoa hoặc tạo quả và cho thu hoạch. GDD mỗi ngày càng cao thì cây càng phát triển nhanh.

> 🇺🇸 Người Mỹ cũng có thể tính tổng nhiệt độ hữu hiệu bằng độ Fahrenheit. 5 GDD<sup>C</sup> (tổng nhiệt độ hữu hiệu tính theo độ C) tương đương với 9 GDD<sup>F</sup> (tổng nhiệt độ hữu hiệu tính theo độ Fahrenheit).

Công thức đầy đủ để tính GDD hơi phức tạp, nhưng có một phương trình đơn giản hóa thường được dùng để tính gần đúng:

![GDD = T max cộng T min rồi chia 2, sau đó trừ T base](../../../../../translated_images/vi/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - đây là số ngày độ sinh trưởng
* **T<sub>max</sub>** - đây là nhiệt độ tối đa hằng ngày tính theo độ C
* **T<sub>min</sub>** - đây là nhiệt độ tối thiểu hằng ngày tính theo độ C
* **T<sub>base</sub>** - đây là nhiệt độ cơ sở của cây tính theo độ C

> 💁 Có một số biến thể xử lý trường hợp T<sub>max</sub> trên 30°C hoặc T<sub>min</sub> dưới T<sub>base</sub>, nhưng hiện tại chúng ta sẽ bỏ qua các trường hợp này.

### Ví dụ - ngô/Ngô 🌽

Tùy theo giống, ngô (hay bắp) cần từ 800 đến 2.700 GDD để trưởng thành, với nhiệt độ cơ sở là 10°C.

Vào ngày đầu tiên có nhiệt độ cao hơn nhiệt độ cơ sở, các nhiệt độ sau đây được ghi nhận:

| Số đo | Nhiệt độ °C |
| :---------- | :-----: |
| Tối đa     | 16      |
| Tối thiểu     | 12      |

Thay các số này vào phép tính:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Ta có phép tính:

![GDD = 16 cộng 12 rồi chia 2, sau đó trừ 10, cho kết quả là 4](../../../../../translated_images/vi/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Ngày đó, cây ngô nhận được 4 GDD. Giả sử giống ngô cần 800 ngày GDD để trưởng thành, cây sẽ cần thêm 796 GDD nữa để đạt độ trưởng thành.

✅ Hãy tìm hiểu. Với bất kỳ cây nào trong vườn, trường học hoặc công viên gần nhà, hãy xem bạn có thể tìm được số GDD cần thiết để cây trưởng thành hoặc cho thu hoạch không.

## Tính GDD bằng dữ liệu từ cảm biến nhiệt độ

Cây không phát triển theo những ngày cố định - chẳng hạn, bạn không thể gieo hạt rồi biết chắc cây sẽ cho quả đúng 100 ngày sau. Thay vào đó, người nông dân có thể ước tính khoảng thời gian cây cần để phát triển, rồi kiểm tra hằng ngày để biết khi nào có thể thu hoạch.

Điều này ảnh hưởng đáng kể đến nhân công tại các trang trại lớn và khiến nông dân có nguy cơ bỏ lỡ những vụ mùa bất ngờ chín sớm. Bằng cách đo nhiệt độ, nông dân có thể tính GDD mà cây đã tích lũy, nhờ đó chỉ cần kiểm tra khi gần đến thời điểm dự kiến cây trưởng thành.

Bằng cách thu thập dữ liệu nhiệt độ bằng thiết bị IoT, nông dân có thể tự động nhận thông báo khi cây gần trưởng thành. Một kiến trúc điển hình cho hệ thống này là để các thiết bị IoT đo nhiệt độ, sau đó gửi dữ liệu đo từ xa qua Internet bằng một giao thức như MQTT. Mã trên máy chủ sẽ nhận dữ liệu này và lưu ở một nơi nào đó, chẳng hạn như cơ sở dữ liệu. Nhờ đó, dữ liệu có thể được phân tích sau này, chẳng hạn bằng một tác vụ chạy hằng đêm để tính GDD trong ngày, cộng tổng GDD của từng loại cây trồng đến thời điểm đó và gửi cảnh báo nếu cây sắp trưởng thành.

![Dữ liệu đo từ xa được gửi đến máy chủ rồi lưu vào cơ sở dữ liệu](../../../../../translated_images/vi/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Mã trên máy chủ cũng có thể bổ sung thông tin cho dữ liệu. Ví dụ, thiết bị IoT có thể gửi một mã nhận dạng để cho biết đó là thiết bị nào; mã trên máy chủ có thể dùng mã này để tra cứu vị trí của thiết bị và loại cây trồng mà thiết bị đang theo dõi. Mã này cũng có thể bổ sung dữ liệu cơ bản như thời điểm hiện tại, vì một số thiết bị IoT không có phần cứng cần thiết để theo dõi thời gian chính xác hoặc cần thêm mã để đọc thời gian hiện tại qua Internet.

✅ Bạn nghĩ vì sao nhiệt độ ở các cánh đồng khác nhau có thể khác nhau?

### Bài tập - gửi thông tin nhiệt độ

Thực hiện hướng dẫn phù hợp để gửi dữ liệu nhiệt độ qua MQTT bằng thiết bị IoT của bạn, để dữ liệu có thể được phân tích sau này:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-temp-publish.md)

### Bài tập - thu thập và lưu trữ thông tin nhiệt độ

Sau khi thiết bị IoT gửi dữ liệu đo từ xa, có thể viết mã trên máy chủ để đăng ký nhận dữ liệu này và lưu trữ. Thay vì lưu vào cơ sở dữ liệu, mã trên máy chủ sẽ lưu vào một tệp Giá trị được phân tách bằng dấu phẩy (CSV) . Tệp CSV lưu dữ liệu dưới dạng các hàng giá trị văn bản, mỗi giá trị được phân tách bằng dấu phẩy và mỗi bản ghi nằm trên một dòng mới. Đây là cách lưu dữ liệu vào tệp thuận tiện, dễ đọc và được hỗ trợ rộng rãi.

Tệp CSV sẽ có hai cột - *ngày* và *nhiệt độ*. Cột *ngày* được đặt thành ngày giờ hiện tại khi máy chủ nhận được thông báo; cột *nhiệt độ* lấy dữ liệu từ thông báo đo từ xa.

1. Lặp lại các bước trong bài học 4 để tạo mã máy chủ đăng ký nhận dữ liệu đo từ xa. Bạn không cần thêm mã để gửi lệnh.

    Các bước thực hiện như sau:

    * Cấu hình và kích hoạt môi trường ảo Python

    * Cài đặt gói pip paho-mqtt

    * Viết mã để lắng nghe các thông báo MQTT được gửi trên chủ đề đo từ xa

      > ⚠️ Bạn có thể tham khảo [hướng dẫn trong bài học 4 về cách tạo ứng dụng Python để nhận dữ liệu đo từ xa nếu cần](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Đặt tên thư mục cho dự án này `temperature-sensor-server`.

1. Đảm bảo `client_name` phản ánh đúng dự án này:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Thêm các lệnh import sau vào đầu tệp, bên dưới những lệnh import hiện có:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Đoạn mã này nhập một thư viện để đọc tệp, một thư viện để làm việc với tệp CSV và một thư viện hỗ trợ ngày giờ.

1. Thêm đoạn mã sau trước `handle_telemetry` hàm:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Đoạn mã này khai báo một số hằng số cho tên tệp cần ghi và tên các tiêu đề cột trong tệp CSV. Theo quy ước, hàng đầu tiên của tệp CSV chứa các tiêu đề cột được phân tách bằng dấu phẩy.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Thêm đoạn mã sau vào cuối `handle_telemetry` hàm:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Đoạn mã này mở tệp CSV, sau đó thêm một hàng mới vào cuối. Hàng này chứa ngày và giờ hiện tại được định dạng theo cách con người dễ đọc, theo sau là nhiệt độ nhận được từ thiết bị IoT. Dữ liệu được lưu ở định dạng [ISO 8601](https://wikipedia.org/wiki/ISO_8601) có múi giờ nhưng không có phần micro giây.

1. Chạy đoạn mã này theo cách tương tự như trước, đồng thời đảm bảo thiết bị IoT của bạn đang gửi dữ liệu. Một tệp CSV có tên `temperature.csv` sẽ được tạo trong cùng thư mục. Nếu mở tệp, bạn sẽ thấy ngày/giờ và các phép đo nhiệt độ:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Chạy đoạn mã này một lúc để thu thập dữ liệu. Tốt nhất bạn nên chạy trong cả ngày để thu thập đủ dữ liệu cho các phép tính GDD.

    > 💁 Nếu bạn đang sử dụng Virtual IoT Device, hãy chọn hộp kiểm ngẫu nhiên và đặt một phạm vi để tránh nhận được cùng một nhiệt độ mỗi lần giá trị nhiệt độ được trả về.
    ![Chọn hộp kiểm ngẫu nhiên và đặt một phạm vi](../../../../../translated_images/vi/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Nếu bạn muốn chạy đoạn mã này trong cả ngày, hãy đảm bảo máy tính đang chạy mã máy chủ của bạn không chuyển sang chế độ ngủ, bằng cách thay đổi cài đặt nguồn hoặc chạy một thứ gì đó như [tập lệnh Python giữ hệ thống luôn hoạt động này](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Bài tập - tính GDD bằng dữ liệu đã lưu

Sau khi máy chủ thu thập dữ liệu nhiệt độ, có thể tính GDD cho cây trồng.

Các bước thực hiện thủ công như sau:

1. Tìm nhiệt độ cơ sở của cây trồng. Ví dụ, nhiệt độ cơ sở của dâu tây là 10°C.

1. Từ `temperature.csv`, tìm nhiệt độ cao nhất và thấp nhất trong ngày

1. Dùng công thức tính GDD đã nêu trước đó để tính GDD

Ví dụ, nếu nhiệt độ cao nhất trong ngày là 25°C và nhiệt độ thấp nhất là 12°C:

![GDD = lấy 25 + 12 chia cho 2, rồi trừ 10 khỏi kết quả, được 8.5](../../../../../translated_images/vi/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Do đó, dâu tây đã nhận được **8.5** GDD. Dâu tây cần khoảng 250 GDD để ra quả, vậy nên vẫn còn phải chờ một thời gian nữa.

---

## 🚀 Thử thách

Cây cần nhiều thứ hơn là nhiệt độ để phát triển. Chúng cần những gì khác?

Với những yếu tố này, hãy tìm xem có cảm biến nào đo được chúng không. Còn bộ truyền động để kiểm soát các mức này thì sao? Bạn sẽ kết hợp một hay nhiều thiết bị IoT như thế nào để tối ưu hóa sự phát triển của cây trồng?

## Câu hỏi kiểm tra sau bài học

[Câu hỏi kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Ôn tập và tự học

* Đọc thêm về nông nghiệp số trên [trang Wikipedia về Nông nghiệp số](https://wikipedia.org/wiki/Digital_agriculture). Ngoài ra, hãy đọc thêm về nông nghiệp chính xác trên [trang Wikipedia về Nông nghiệp chính xác](https://wikipedia.org/wiki/Precision_agriculture).
* Phép tính tổng nhiệt độ hữu hiệu đầy đủ phức tạp hơn phép tính đơn giản được trình bày ở đây. Hãy đọc thêm về phương trình phức tạp hơn và cách xử lý nhiệt độ thấp hơn mức cơ sở trên [trang Wikipedia về Tổng nhiệt độ hữu hiệu](https://wikipedia.org/wiki/Growing_degree-day).
* Thực phẩm có thể khan hiếm trong tương lai ngay cả khi chúng ta vẫn sử dụng các phương pháp canh tác hiện nay. Tìm hiểu thêm về các kỹ thuật canh tác công nghệ cao trong video này [Các trang trại công nghệ cao của tương lai trên YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Bài tập

[Trực quan hóa dữ liệu GDD bằng Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->