# Phát hiện độ ẩm của đất

![Tổng quan bài học dưới dạng ghi chú minh họa](../../../../../translated_images/vi/lesson-6.3e493b60eee85adc.webp)

> Ghi chú minh họa của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Bài học này được giảng dạy trong khuôn khổ [Chuỗi Dự án IoT cho người mới bắt đầu 2 - Nông nghiệp số](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Cảm biến độ ẩm đất và nông nghiệp số](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Giới thiệu

Trong bài học trước, chúng ta đã tìm hiểu cách đo một đặc tính môi trường và sử dụng nó để dự đoán sự phát triển của cây trồng. Có thể kiểm soát nhiệt độ, nhưng việc này tốn kém vì đòi hỏi môi trường được kiểm soát. Đặc tính môi trường dễ kiểm soát nhất đối với cây trồng là nước - thứ được kiểm soát hằng ngày, từ các hệ thống tưới tiêu quy mô lớn đến những em nhỏ dùng bình tưới để tưới vườn.

![Một em nhỏ đang tưới vườn](../../../../../translated_images/vi/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Trong bài học này, bạn sẽ tìm hiểu cách đo độ ẩm của đất; ở bài học tiếp theo, bạn sẽ học cách điều khiển một hệ thống tưới tự động. Bài học này giới thiệu cảm biến thứ ba; bạn đã sử dụng cảm biến ánh sáng và cảm biến nhiệt độ, vì vậy trong bài học này, bạn cũng sẽ tìm hiểu thêm về cách cảm biến và bộ truyền động giao tiếp với thiết bị IoT, để hiểu rõ hơn cách cảm biến độ ẩm đất có thể gửi dữ liệu đến thiết bị IoT.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Độ ẩm của đất](#soil-moisture)
* [Cách cảm biến giao tiếp với thiết bị IoT](#how-sensors-communicate-with-iot-devices)
* [Đo mức độ ẩm trong đất](#measure-the-moisture-levels-in-soil)
* [Hiệu chuẩn cảm biến](#sensor-calibration)

## Độ ẩm của đất

Cây cần nước để phát triển. Chúng hấp thụ nước qua toàn bộ cây, phần lớn được hấp thụ qua hệ thống rễ. Cây sử dụng nước cho ba mục đích:

* [Quang hợp](https://wikipedia.org/wiki/Photosynthesis) - cây tạo ra phản ứng hóa học giữa nước, carbon dioxide và ánh sáng để tạo ra carbohydrate và oxygen.
* [Thoát hơi nước](https://wikipedia.org/wiki/Transpiration) - cây sử dụng nước để khuếch tán carbon dioxide từ không khí vào cây thông qua các lỗ trên lá. Quá trình này cũng vận chuyển chất dinh dưỡng khắp cây và làm mát cây, tương tự như cách con người đổ mồ hôi.
* Cấu trúc - cây cũng cần nước để duy trì cấu trúc - chúng chứa 90% nước (so với con người chỉ chứa 60%), và lượng nước này giúp các tế bào giữ được độ cứng. Nếu cây không có đủ nước, nó sẽ héo rồi cuối cùng chết.

![Nước được rễ cây hấp thụ rồi vận chuyển khắp cây, được sử dụng cho quá trình quang hợp và cấu trúc của cây](../../../../../translated_images/vi/transpiration.b735aa34e4372e65.webp)

✅ Hãy tìm hiểu: lượng nước mất đi qua quá trình thoát hơi nước là bao nhiêu?

Hệ thống rễ lấy nước từ độ ẩm trong đất nơi cây phát triển. Nếu đất có quá ít nước, cây không thể hấp thụ đủ nước để phát triển; nếu có quá nhiều nước, rễ không thể hấp thụ đủ oxygen cần thiết để hoạt động. Điều này khiến rễ chết và cây không thể nhận đủ chất dinh dưỡng để sống.

Để cây trồng phát triển tốt nhất, người nông dân cần giữ cho đất không quá ướt cũng không quá khô. Thiết bị IoT có thể giúp thực hiện điều này bằng cách đo độ ẩm của đất, cho phép người nông dân chỉ tưới nước khi cần.

### Các cách đo độ ẩm của đất

Có nhiều loại cảm biến khác nhau mà bạn có thể sử dụng để đo độ ẩm của đất:

* Điện trở - cảm biến điện trở có 2 đầu dò cắm vào đất. Dòng điện được đưa vào một đầu dò và nhận ở đầu dò còn lại. Sau đó, cảm biến đo điện trở của đất - tức là đo mức độ suy giảm của dòng điện tại đầu dò thứ hai. Nước dẫn điện tốt, vì vậy hàm lượng nước trong đất càng cao thì điện trở càng thấp.

    ![Cảm biến độ ẩm đất điện trở](../../../../../translated_images/vi/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Bạn có thể chế tạo cảm biến độ ẩm đất điện trở bằng cách dùng hai miếng kim loại, chẳng hạn như đinh, đặt cách nhau vài centimét, rồi đo điện trở giữa chúng bằng đồng hồ vạn năng.

* Điện dung - cảm biến độ ẩm điện dung đo lượng điện tích có thể được lưu trữ giữa một bản điện cực dương và một bản điện cực âm, hay [điện dung](https://wikipedia.org/wiki/Capacitance). Điện dung của đất thay đổi theo mức độ ẩm, và có thể chuyển đổi thành điện áp để thiết bị IoT đo được. Đất càng ướt thì điện áp đầu ra càng thấp.

    ![Cảm biến độ ẩm đất điện dung](../../../../../translated_images/vi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Cả hai đều là cảm biến analog, trả về điện áp để biểu thị độ ẩm của đất. Vậy điện áp này được truyền đến mã của bạn như thế nào? Trước khi tìm hiểu sâu hơn về các cảm biến này, hãy cùng xem cách cảm biến và bộ truyền động giao tiếp với thiết bị IoT.

## Cách cảm biến giao tiếp với thiết bị IoT

Đến nay trong các bài học này, bạn đã tìm hiểu về một số cảm biến và bộ truyền động; nếu đã thực hiện các bài thực hành phần cứng thực tế, bạn cũng đã thấy chúng giao tiếp với bộ công cụ phát triển IoT của mình. Nhưng giao tiếp này hoạt động như thế nào? Làm thế nào phép đo điện trở từ cảm biến độ ẩm đất lại trở thành một con số mà bạn có thể sử dụng trong mã?

Để giao tiếp với hầu hết cảm biến và bộ truyền động, bạn cần một phần cứng và một giao thức truyền thông - tức là một phương thức được xác định rõ để gửi và nhận dữ liệu. Hãy lấy cảm biến độ ẩm đất điện dung làm ví dụ:

* Cảm biến này kết nối với thiết bị IoT như thế nào?
* Nếu cảm biến đo điện áp và đó là tín hiệu analog, nó sẽ cần một ADC để tạo biểu diễn số của giá trị đó; giá trị này được gửi dưới dạng điện áp luân phiên để truyền các số 0 và 1 - nhưng mỗi bit được gửi trong bao lâu?
* Nếu cảm biến trả về một giá trị số, đó sẽ là một luồng gồm các số 0 và 1; một lần nữa, mỗi bit được gửi trong bao lâu?
* Nếu điện áp ở mức cao trong 0.1 giây, đó là một bit 1 đơn lẻ, hay 2 bit 1 liên tiếp, hay 10 bit?
* Số bắt đầu ở thời điểm nào? `00001101` là 25, hay 5 bit đầu tiên là phần cuối của giá trị trước đó?

Phần cứng cung cấp kết nối vật lý để truyền dữ liệu; các giao thức truyền thông khác nhau đảm bảo dữ liệu được gửi hoặc nhận đúng cách để có thể diễn giải.

### Chân Đầu vào/Đầu ra Đa dụng (GPIO)

GPIO là một tập hợp các chân mà bạn có thể dùng để kết nối phần cứng với thiết bị IoT, và thường có sẵn trên các bộ công cụ phát triển IoT như Raspberry Pi hoặc Wio Terminal. Bạn có thể sử dụng nhiều giao thức truyền thông được đề cập trong phần này thông qua các chân GPIO. Một số chân GPIO cung cấp điện áp, thường là 3.3V hoặc 5V; một số chân là nối đất; còn những chân khác có thể được lập trình để gửi điện áp (đầu ra) hoặc nhận điện áp (đầu vào).

> 💁 Mạch điện cần nối điện áp với đất thông qua bất kỳ mạch nào bạn đang sử dụng. Bạn có thể hình dung điện áp là cực dương (+ve) của pin và đất là cực âm (-ve).

Bạn có thể sử dụng trực tiếp các chân GPIO với một số cảm biến và bộ truyền động kỹ thuật số khi chỉ cần quan tâm đến các giá trị bật hoặc tắt - trạng thái bật được gọi là mức cao, trạng thái tắt là mức thấp. Một số ví dụ:

* Nút bấm. Bạn có thể nối một nút bấm giữa chân 5V và một chân được đặt làm đầu vào. Khi nhấn nút, nó tạo thành mạch nối giữa chân 5V, qua nút bấm đến chân đầu vào. Trong mã, bạn có thể đọc điện áp tại chân đầu vào; nếu điện áp ở mức cao (5V), nút đang được nhấn; nếu ở mức thấp (0v), nút chưa được nhấn. Hãy nhớ rằng bản thân điện áp thực tế không được đọc; thay vào đó, bạn nhận được tín hiệu số 1 hoặc 0 tùy thuộc vào việc điện áp có vượt ngưỡng hay không.

    ![Nút bấm nhận 5 volt. Khi không được nhấn, nó trả về 0 volt, hay 0; khi được nhấn, nó trả về 5 volt, hay 1](../../../../../translated_images/vi/button-with-digital.3749edea8eb885af.webp)

* Đèn LED. Bạn có thể nối một đèn LED giữa chân đầu ra và chân nối đất (dùng điện trở, nếu không bạn sẽ làm cháy đèn LED). Trong mã, bạn có thể đặt chân đầu ra ở mức cao để chân này gửi 3.3V, tạo thành mạch từ chân 3.3V, qua đèn LED đến chân nối đất. Đèn LED sẽ sáng.

    ![Đèn LED nhận tín hiệu 0 (3.3V), làm đèn LED sáng. Nếu nhận tín hiệu 0 (0v), đèn LED sẽ không sáng.](../../../../../translated_images/vi/led-digital-control.13b9be14077ea49f.webp)

Với các cảm biến tiên tiến hơn, bạn có thể sử dụng chân GPIO để gửi và nhận dữ liệu số trực tiếp với cảm biến và bộ truyền động kỹ thuật số, hoặc thông qua các bo mạch điều khiển có ADC và DAC để giao tiếp với cảm biến và bộ truyền động analog.

> 💁 Nếu bạn đang dùng Raspberry Pi cho các bài thực hành này, Grove Base Hat có phần cứng chuyển đổi tín hiệu cảm biến analog thành tín hiệu số để gửi qua GPIO.

✅ Nếu thiết bị IoT của bạn có chân GPIO, hãy xác định vị trí các chân này và tìm sơ đồ cho biết chân nào là chân điện áp, chân nối đất hoặc chân có thể lập trình.

### Chân analog

Một số thiết bị, chẳng hạn như thiết bị Arduino, có các chân analog. Các chân này giống như chân GPIO, nhưng thay vì chỉ hỗ trợ tín hiệu số, chúng có ADC để chuyển đổi dải điện áp thành giá trị số. Thông thường, ADC có độ phân giải 10-bit, nghĩa là nó chuyển đổi điện áp thành giá trị trong khoảng 0-1,023.

Ví dụ, trên bo mạch 3.3V, nếu cảm biến trả về 3.3V thì giá trị trả về sẽ là 1,023. Nếu điện áp trả về là 1.65v thì giá trị trả về sẽ là 511.

![Cảm biến độ ẩm đất nhận 3.3V và trả về 1.65v, tương ứng với số đo 511](../../../../../translated_images/vi/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Trong bài đèn ngủ - bài 3, cảm biến ánh sáng trả về giá trị trong khoảng 0-1,023. Nếu dùng Wio Terminal, cảm biến được kết nối với một chân analog. Nếu dùng Raspberry Pi, cảm biến được kết nối với một chân analog trên base hat có ADC tích hợp để giao tiếp thông qua các chân GPIO. Thiết bị ảo được thiết lập để gửi giá trị trong khoảng 0-1,023 nhằm mô phỏng một chân analog.

Cảm biến độ ẩm đất dựa vào điện áp nên sẽ sử dụng các chân analog và trả về giá trị trong khoảng 0-1,023.

### Mạch tích hợp liên kết (I<sup>2</sup>C)

I<sup>2</sup>C, phát âm là *I-squared-C*, là một giao thức đa bộ điều khiển, đa thiết bị ngoại vi, trong đó mọi thiết bị được kết nối đều có thể hoạt động như bộ điều khiển hoặc thiết bị ngoại vi giao tiếp qua bus I<sup>2</sup>C (tên gọi của hệ thống truyền thông truyền dữ liệu). Dữ liệu được gửi dưới dạng các gói có địa chỉ, mỗi gói chứa địa chỉ của thiết bị được kết nối mà gói đó được gửi đến.

> 💁 Mô hình này từng được gọi là master/slave, nhưng cách gọi này đang bị loại bỏ do gắn liền với chế độ nô lệ. [Hiệp hội Phần cứng Nguồn mở đã chấp nhận cách gọi bộ điều khiển/thiết bị ngoại vi](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), nhưng bạn vẫn có thể thấy cách gọi cũ được nhắc đến.

Các thiết bị có một địa chỉ được sử dụng khi chúng kết nối với bus I<sup>2</sup>C, địa chỉ này thường được mã hóa cố định trên thiết bị. Ví dụ, mỗi loại cảm biến Grove của Seeed có cùng một địa chỉ, vì vậy tất cả cảm biến ánh sáng có cùng địa chỉ, tất cả nút bấm có cùng một địa chỉ khác với địa chỉ của cảm biến ánh sáng. Một số thiết bị có cách thay đổi địa chỉ bằng cách thay đổi cài đặt jumper hoặc hàn các chân lại với nhau.

I<sup>2</sup>C có một bus gồm 2 dây chính cùng với 2 dây nguồn:

| Dây | Tên | Mô tả |
| ---- | --------- | ----------- |
| SDA | Dữ liệu nối tiếp | Dây này dùng để gửi dữ liệu giữa các thiết bị. |
| SCL | Xung nhịp nối tiếp | Dây này gửi tín hiệu xung nhịp với tốc độ do bộ điều khiển đặt. |
| VCC | Bộ góp điện áp chung | Nguồn điện cho các thiết bị. Dây này được nối với các dây SDA và SCL để cấp nguồn cho chúng thông qua một điện trở kéo lên, điện trở này sẽ tắt tín hiệu khi không có thiết bị nào làm bộ điều khiển. |
| GND | Đất | Dây này tạo điểm nối đất chung cho mạch điện. |

![Bus I2C với 3 thiết bị được nối vào các dây SDA và SCL, dùng chung một dây nối đất](../../../../../translated_images/vi/i2c.83da845dde02256b.webp)

Để gửi dữ liệu, một thiết bị sẽ phát điều kiện bắt đầu để cho biết nó đã sẵn sàng gửi dữ liệu. Sau đó, thiết bị đó trở thành bộ điều khiển. Bộ điều khiển tiếp theo gửi địa chỉ của thiết bị mà nó muốn giao tiếp, cùng với thông tin cho biết nó muốn đọc hay ghi dữ liệu. Sau khi dữ liệu được truyền đi, bộ điều khiển gửi điều kiện dừng để báo hiệu rằng nó đã hoàn tất. Sau đó, một thiết bị khác có thể trở thành bộ điều khiển và gửi hoặc nhận dữ liệu.

I<sup>2</sup>C có các giới hạn tốc độ, với 3 chế độ khác nhau hoạt động ở tốc độ cố định. Nhanh nhất là chế độ Tốc độ cao với tốc độ tối đa 3.4Mbps (megabit mỗi giây), mặc dù rất ít thiết bị hỗ trợ tốc độ đó. Ví dụ, Raspberry Pi bị giới hạn ở chế độ nhanh với tốc độ 400Kbps (kilobit mỗi giây). Chế độ tiêu chuẩn hoạt động ở tốc độ 100Kbps.

> 💁 Nếu bạn đang sử dụng Raspberry Pi với Grove Base hat làm phần cứng IoT, bạn sẽ thấy một số ổ cắm I<sup>2</sup>C trên bo mạch mà bạn có thể dùng để giao tiếp với các cảm biến I<sup>2</sup>C. Các cảm biến Grove analog cũng sử dụng I<sup>2</sup>C với một ADC để gửi các giá trị analog dưới dạng dữ liệu số, vì vậy cảm biến ánh sáng bạn đã dùng mô phỏng một chân analog, với giá trị được gửi qua I<sup>2</sup>C do Raspberry Pi chỉ hỗ trợ các chân kỹ thuật số.

### Bộ thu-phát không đồng bộ đa năng (UART)

UART bao gồm các mạch vật lý cho phép hai thiết bị giao tiếp với nhau. Mỗi thiết bị có 2 chân giao tiếp - truyền (Tx) và nhận (Rx), trong đó chân Tx của thiết bị thứ nhất được kết nối với chân Rx của thiết bị thứ hai, và chân Tx của thiết bị thứ hai được kết nối với chân Rx của thiết bị thứ nhất. Điều này cho phép gửi dữ liệu theo cả hai hướng.

* Thiết bị 1 truyền dữ liệu từ chân Tx của nó, thiết bị 2 nhận dữ liệu đó tại chân Rx của nó
* Thiết bị 1 nhận dữ liệu tại chân Rx của nó, được thiết bị 2 truyền từ chân Tx của nó

![UART với chân Tx trên một chip được kết nối với chân Rx trên chip khác và ngược lại](../../../../../translated_images/vi/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Dữ liệu được gửi từng bit một, đây được gọi là giao tiếp *nối tiếp*. Hầu hết các hệ điều hành và vi điều khiển đều có *cổng nối tiếp*, tức là các kết nối có thể gửi và nhận dữ liệu nối tiếp, sẵn có để mã của bạn sử dụng.

Các thiết bị UART có [tốc độ baud](https://wikipedia.org/wiki/Symbol_rate) (còn gọi là tốc độ ký hiệu), là tốc độ dữ liệu được gửi và nhận, tính bằng bit trên giây. Một tốc độ baud phổ biến là 9,600, nghĩa là 9,600 bit dữ liệu (0 và 1) được gửi mỗi giây.

UART sử dụng các bit bắt đầu và kết thúc - tức là nó gửi một bit bắt đầu để báo hiệu rằng nó sắp gửi một byte (8 bit) dữ liệu, sau đó gửi một bit kết thúc khi đã gửi xong 8 bit.

Tốc độ UART phụ thuộc vào phần cứng, nhưng ngay cả những phiên bản triển khai nhanh nhất cũng không vượt quá 6.5 Mbps (megabit trên giây, hay hàng triệu bit 0 hoặc 1 được gửi mỗi giây).

Bạn có thể sử dụng UART qua các chân GPIO - bạn có thể đặt một chân làm Tx và một chân khác làm Rx, rồi kết nối chúng với một thiết bị khác.

> 💁 Nếu bạn đang sử dụng Raspberry Pi với Grove Base hat làm phần cứng IoT, bạn sẽ thấy một ổ cắm UART trên bo mạch mà bạn có thể dùng để giao tiếp với các cảm biến sử dụng giao thức UART.

### Giao diện ngoại vi nối tiếp (SPI)

SPI được thiết kế để giao tiếp trong khoảng cách ngắn, chẳng hạn như khi vi điều khiển giao tiếp với một thiết bị lưu trữ như bộ nhớ flash. SPI dựa trên mô hình bộ điều khiển/thiết bị ngoại vi, trong đó một bộ điều khiển duy nhất (thường là bộ xử lý của thiết bị IoT) tương tác với nhiều thiết bị ngoại vi. Bộ điều khiển điều khiển mọi thứ bằng cách chọn một thiết bị ngoại vi và gửi hoặc yêu cầu dữ liệu.

> 💁 Giống như I<sup>2</sup>C, các thuật ngữ bộ điều khiển và thiết bị ngoại vi là những thay đổi gần đây, vì vậy bạn có thể vẫn thấy các thuật ngữ cũ được sử dụng.

Bộ điều khiển SPI sử dụng 3 dây, cùng với 1 dây bổ sung cho mỗi thiết bị ngoại vi. Thiết bị ngoại vi sử dụng 4 dây. Các dây này là:

| Dây | Tên | Mô tả |
| ---- | --------- | ----------- |
| COPI | Bộ điều khiển xuất, thiết bị ngoại vi nhập | Dây này dùng để gửi dữ liệu từ bộ điều khiển đến thiết bị ngoại vi. |
| CIPO | Bộ điều khiển nhập, thiết bị ngoại vi xuất | Dây này dùng để gửi dữ liệu từ thiết bị ngoại vi đến bộ điều khiển. |
| SCLK | Đồng hồ nối tiếp | Dây này gửi tín hiệu đồng hồ ở tốc độ do bộ điều khiển thiết lập. |
| CS   | Chọn chip | Bộ điều khiển có nhiều dây, mỗi dây dành cho một thiết bị ngoại vi, và mỗi dây kết nối với dây CS trên thiết bị ngoại vi tương ứng. |

![SPI với một bộ điều khiển và hai thiết bị ngoại vi](../../../../../translated_images/vi/spi.297431d6f98b386b.webp)

Dây CS được dùng để kích hoạt từng thiết bị ngoại vi một, giao tiếp qua các dây COPI và CIPO. Khi bộ điều khiển cần chuyển sang thiết bị ngoại vi khác, nó vô hiệu hóa dây CS được kết nối với thiết bị ngoại vi hiện đang hoạt động, sau đó kích hoạt dây được kết nối với thiết bị ngoại vi mà nó muốn giao tiếp tiếp theo.

SPI là phương thức *song công toàn phần*, nghĩa là bộ điều khiển có thể gửi và nhận dữ liệu cùng lúc từ cùng một thiết bị ngoại vi bằng các dây COPI và CIPO. SPI sử dụng tín hiệu đồng hồ trên dây SCLK để giữ các thiết bị đồng bộ, vì vậy không giống như khi gửi trực tiếp qua UART, nó không cần các bit bắt đầu và kết thúc.

SPI không có giới hạn tốc độ được quy định; các phiên bản triển khai thường có thể truyền nhiều megabyte dữ liệu mỗi giây.

Các bộ kit phát triển IoT thường hỗ trợ SPI qua một số chân GPIO. Ví dụ, trên Raspberry Pi, bạn có thể dùng các chân GPIO 19, 21, 23, 24 và 26 cho SPI.

### Không dây

Một số cảm biến có thể giao tiếp qua các giao thức không dây tiêu chuẩn, chẳng hạn như Bluetooth (chủ yếu là Bluetooth Low Energy, hay BLE), LoRaWAN (giao thức mạng công suất thấp, tầm xa), hoặc WiFi. Các giao thức này cho phép sử dụng các cảm biến từ xa không được kết nối vật lý với thiết bị IoT.

Một ví dụ là các cảm biến độ ẩm đất thương mại. Chúng đo độ ẩm đất trên một cánh đồng, sau đó gửi dữ liệu qua LoRaWan đến một thiết bị trung tâm, nơi xử lý dữ liệu hoặc gửi dữ liệu qua Internet. Nhờ vậy, cảm biến có thể ở xa thiết bị IoT quản lý dữ liệu, giúp giảm mức tiêu thụ điện năng và nhu cầu sử dụng mạng WiFi lớn hoặc cáp dài.

BLE phổ biến trong các cảm biến tiên tiến như thiết bị theo dõi thể chất đeo ở cổ tay. Những thiết bị này kết hợp nhiều cảm biến và gửi dữ liệu cảm biến đến một thiết bị IoT, chẳng hạn như điện thoại của bạn, qua BLE.

✅ Bạn có cảm biến Bluetooth nào trên người, trong nhà hoặc ở trường không? Đó có thể là cảm biến nhiệt độ, cảm biến hiện diện, thiết bị theo dõi thiết bị hoặc thiết bị theo dõi thể chất.

Zigbee là một cách kết nối phổ biến của các thiết bị thương mại. Zigbee sử dụng WiFi để tạo mạng lưới giữa các thiết bị, trong đó mỗi thiết bị kết nối với càng nhiều thiết bị gần đó càng tốt, tạo thành một số lượng lớn kết nối như mạng nhện. Khi một thiết bị muốn gửi thông điệp đến Internet, nó có thể gửi thông điệp đến các thiết bị gần nhất, rồi các thiết bị này chuyển tiếp đến những thiết bị gần đó khác, cứ thế tiếp tục cho đến khi thông điệp đến bộ điều phối và được gửi lên Internet.

> 🐝 Tên Zigbee bắt nguồn từ điệu nhảy lắc lư của ong mật sau khi chúng quay về tổ.

## Đo độ ẩm trong đất

Bạn có thể đo độ ẩm trong đất bằng cảm biến độ ẩm đất, một thiết bị IoT và một chậu cây trong nhà hoặc một khoảnh đất gần đó.

### Nhiệm vụ - đo độ ẩm đất

Làm theo hướng dẫn phù hợp để đo độ ẩm đất bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-soil-moisture.md)
* [Máy tính bo mạch đơn - Thiết bị ảo](virtual-device-soil-moisture.md)

## Hiệu chuẩn cảm biến

Cảm biến dựa vào việc đo các đặc tính điện như điện trở hoặc điện dung.

> 🎓 Điện trở, được đo bằng ohm (Ω), là mức độ cản trở dòng điện khi dòng điện chạy qua một vật. Khi đặt điện áp lên một vật liệu, lượng dòng điện đi qua vật liệu đó phụ thuộc vào điện trở của vật liệu. Bạn có thể đọc thêm tại [trang về điện trở trên Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Điện dung, được đo bằng farad (F), là khả năng tích tụ và lưu trữ năng lượng điện của một linh kiện hoặc mạch điện. Bạn có thể đọc thêm về điện dung tại [trang về điện dung trên Wikipedia](https://wikipedia.org/wiki/Capacitance).

Những phép đo này không phải lúc nào cũng hữu ích - hãy tưởng tượng một cảm biến nhiệt độ trả về số đo 22.5KΩ! Thay vào đó, giá trị đo được cần được chuyển đổi sang một đơn vị hữu ích bằng cách hiệu chuẩn - tức là đối chiếu các giá trị đo được với đại lượng cần đo để có thể chuyển đổi các phép đo mới sang đúng đơn vị.

Một số cảm biến được hiệu chuẩn sẵn. Ví dụ, cảm biến nhiệt độ bạn đã dùng trong bài học trước đã được hiệu chuẩn để có thể trả về số đo nhiệt độ theo °C. Tại nhà máy, cảm biến đầu tiên được tạo ra sẽ được đặt trong nhiều mức nhiệt độ đã biết, rồi điện trở được đo. Sau đó, phép đo này được dùng để xây dựng một phép tính có thể chuyển đổi giá trị đo được theo Ω (đơn vị điện trở) sang °C.

> 💁 Công thức tính điện trở từ nhiệt độ được gọi là [phương trình Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Hiệu chuẩn cảm biến độ ẩm đất

Độ ẩm đất được đo bằng hàm lượng nước theo khối lượng hoặc theo thể tích.

* Theo khối lượng là khối lượng nước trong một đơn vị khối lượng đất được đo, tính bằng số kilôgam nước trên mỗi kilôgam đất khô
* Theo thể tích là thể tích nước trong một đơn vị thể tích đất được đo, tính bằng số mét khối nước trên mỗi mét khối đất khô

> 🇺🇸 Đối với người Mỹ, do tính nhất quán của các đơn vị, các đại lượng này có thể được đo bằng pound thay vì kilôgam hoặc bằng foot khối thay vì mét khối.

Cảm biến độ ẩm đất đo điện trở hoặc điện dung - các giá trị này không chỉ thay đổi theo độ ẩm của đất mà còn theo loại đất, vì các thành phần trong đất có thể làm thay đổi đặc tính điện của đất. Lý tưởng nhất là cảm biến cần được hiệu chuẩn - tức là lấy số đọc từ cảm biến và so sánh chúng với các phép đo thu được bằng phương pháp khoa học hơn. Ví dụ, phòng thí nghiệm có thể tính độ ẩm đất theo khối lượng bằng các mẫu đất lấy từ một cánh đồng cụ thể vài lần mỗi năm, rồi dùng những con số này để hiệu chuẩn cảm biến, đối chiếu số đọc của cảm biến với độ ẩm đất theo khối lượng.

![Biểu đồ điện áp so với độ ẩm đất](../../../../../translated_images/vi/soil-moisture-to-voltage.df86d80cda158700.webp)

Biểu đồ trên cho thấy cách hiệu chuẩn cảm biến. Điện áp được ghi nhận từ một mẫu đất, sau đó mẫu đất được đo trong phòng thí nghiệm bằng cách so sánh khối lượng ẩm với khối lượng khô (bằng cách cân khi còn ướt, sau đó sấy trong lò và cân khi đã khô). Sau khi lấy được một vài số đo, có thể biểu diễn chúng trên biểu đồ và vẽ một đường thẳng khớp với các điểm. Đường thẳng này có thể được dùng để chuyển đổi số đọc từ cảm biến độ ẩm đất của thiết bị IoT thành các phép đo độ ẩm đất thực tế.

💁 Với cảm biến độ ẩm đất điện trở, điện áp tăng khi độ ẩm đất tăng. Với cảm biến độ ẩm đất điện dung, điện áp giảm khi độ ẩm đất tăng, vì vậy các biểu đồ của những cảm biến này sẽ dốc xuống thay vì dốc lên.

![Giá trị độ ẩm đất được nội suy từ biểu đồ](../../../../../translated_images/vi/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Biểu đồ trên cho thấy số đọc điện áp từ cảm biến độ ẩm đất; bằng cách lần theo số đọc đó đến đường trên biểu đồ, có thể tính được độ ẩm đất thực tế.

Cách tiếp cận này có nghĩa là người nông dân chỉ cần lấy một vài số đo trong phòng thí nghiệm cho một cánh đồng, sau đó có thể dùng các thiết bị IoT để đo độ ẩm đất - giúp rút ngắn đáng kể thời gian đo đạc.

---

## 🚀 Thử thách

Cảm biến độ ẩm đất điện trở và điện dung có một số điểm khác biệt. Những khác biệt đó là gì, và loại nào (nếu có) phù hợp nhất để nông dân sử dụng? Câu trả lời này có thay đổi giữa các nước đang phát triển và các nước phát triển không?

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Ôn tập & Tự học

Tìm hiểu về phần cứng và các giao thức được cảm biến và bộ truyền động sử dụng:

* [Trang GPIO trên Wikipedia](https://wikipedia.org/wiki/General-purpose_input/output)
* [Trang UART trên Wikipedia](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Trang SPI trên Wikipedia](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Trang I<sup>2</sup>C trên Wikipedia](https://wikipedia.org/wiki/I²C)
* [Trang Zigbee trên Wikipedia](https://wikipedia.org/wiki/Zigbee)

## Bài tập

[Hiệu chuẩn cảm biến của bạn](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->