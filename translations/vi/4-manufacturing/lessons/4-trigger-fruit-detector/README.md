# Kích hoạt phát hiện chất lượng trái cây từ cảm biến

![Tổng quan bài học bằng ghi chú phác họa](../../../../../translated_images/vi/lesson-18.92c32ed1d354caa5.webp)

> Ghi chú phác họa của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Giới thiệu

Một ứng dụng IoT không chỉ là một thiết bị đơn lẻ thu thập dữ liệu và gửi lên đám mây; thường thì đó là nhiều thiết bị cùng phối hợp để thu thập dữ liệu từ thế giới vật lý bằng cảm biến, đưa ra quyết định dựa trên dữ liệu đó và tương tác trở lại với thế giới vật lý thông qua bộ truyền động hoặc hình ảnh trực quan hóa.

Trong bài học này, bạn sẽ tìm hiểu thêm về cách thiết kế kiến trúc cho các ứng dụng IoT phức tạp, tích hợp nhiều cảm biến và nhiều dịch vụ đám mây để phân tích, lưu trữ dữ liệu, rồi đưa ra phản hồi thông qua bộ truyền động. Bạn sẽ học cách thiết kế kiến trúc cho nguyên mẫu hệ thống kiểm soát chất lượng trái cây, bao gồm cách sử dụng cảm biến tiệm cận để kích hoạt ứng dụng IoT và kiến trúc của nguyên mẫu này sẽ như thế nào.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Thiết kế kiến trúc cho các ứng dụng IoT phức tạp](#architect-complex-iot-applications)
* [Thiết kế hệ thống kiểm soát chất lượng trái cây](#design-a-fruit-quality-control-system)
* [Kích hoạt việc kiểm tra chất lượng trái cây bằng cảm biến](#trigger-fruit-quality-checking-from-a-sensor)
* [Dữ liệu dùng cho bộ phát hiện chất lượng trái cây](#data-used-for-a-fruit-quality-detector)
* [Sử dụng thiết bị dành cho nhà phát triển để mô phỏng nhiều thiết bị IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Chuyển sang môi trường sản xuất](#moving-to-production)

> 🗑 Đây là bài học cuối cùng trong dự án này, vì vậy sau khi hoàn thành bài học và bài tập, đừng quên dọn dẹp các dịch vụ đám mây của bạn. Bạn sẽ cần các dịch vụ này để hoàn thành bài tập, vì vậy hãy nhớ hoàn thành bài tập trước.
>
> Tham khảo [hướng dẫn dọn dẹp dự án](../../../clean-up.md) nếu cần hướng dẫn cách thực hiện việc này.

## Thiết kế kiến trúc cho các ứng dụng IoT phức tạp

Ứng dụng IoT bao gồm nhiều thành phần. Trong đó có nhiều loại thiết bị và nhiều dịch vụ internet khác nhau.

Có thể mô tả các ứng dụng IoT là *các thiết bị* (thiết bị) gửi dữ liệu tạo ra *thông tin chuyên sâu*. Những *thông tin chuyên sâu* tạo ra *hành động* để cải thiện một doanh nghiệp hoặc quy trình. Ví dụ như động cơ (thiết bị) gửi dữ liệu nhiệt độ. Dữ liệu này được dùng để đánh giá xem động cơ có hoạt động như mong đợi hay không (thông tin chuyên sâu). Thông tin chuyên sâu này được dùng để chủ động ưu tiên lịch bảo trì cho động cơ (hành động).

* Các thiết bị khác nhau thu thập những loại dữ liệu khác nhau.
* Các dịch vụ IoT rút ra thông tin chuyên sâu từ dữ liệu đó, đôi khi bổ sung dữ liệu từ các nguồn khác.
* Những thông tin chuyên sâu này thúc đẩy các hành động, bao gồm điều khiển bộ truyền động trong thiết bị hoặc trực quan hóa dữ liệu.

### Kiến trúc IoT tham chiếu

![Một kiến trúc IoT tham chiếu](../../../../../translated_images/vi/iot-reference-architecture.2278b98b55c6d4e8.webp)

Sơ đồ trên minh họa kiến trúc IoT tham chiếu.

> 🎓 Một *kiến trúc tham chiếu* là một kiến trúc mẫu mà bạn có thể dùng làm tài liệu tham khảo khi thiết kế hệ thống mới. Trong trường hợp này, nếu xây dựng một hệ thống IoT mới, bạn có thể làm theo kiến trúc tham chiếu và thay thế bằng thiết bị, dịch vụ của riêng mình ở những vị trí phù hợp.

* **Thiết bị** là những thiết bị thu thập dữ liệu từ cảm biến, có thể tương tác với các dịch vụ biên để diễn giải dữ liệu, chẳng hạn như bộ phân loại hình ảnh dùng để diễn giải dữ liệu hình ảnh. Dữ liệu từ các thiết bị được gửi đến một dịch vụ IoT.
* **Thông tin chuyên sâu** đến từ các ứng dụng phi máy chủ hoặc từ hoạt động phân tích dữ liệu đã lưu trữ.
* **Hành động** có thể là các lệnh gửi đến thiết bị hoặc hoạt động trực quan hóa dữ liệu để con người đưa ra quyết định.

![Một kiến trúc IoT tham chiếu](../../../../../translated_images/vi/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Sơ đồ trên cho thấy một số thành phần và dịch vụ đã được đề cập trong các bài học này, cũng như cách chúng liên kết với nhau trong một kiến trúc IoT tham chiếu.

* **Thiết bị** - bạn đã viết mã cho thiết bị để thu thập dữ liệu từ cảm biến và phân tích hình ảnh bằng Custom Vision chạy cả trên đám mây lẫn trên thiết bị biên. Dữ liệu này được gửi đến IoT Hub.
* **Thông tin chuyên sâu** - bạn đã dùng Azure Functions để phản hồi các thông báo gửi đến IoT Hub và lưu trữ dữ liệu trong Azure Storage để phân tích sau này.
* **Hành động** - bạn đã điều khiển bộ truyền động dựa trên các quyết định đưa ra trên đám mây và các lệnh gửi đến thiết bị, đồng thời trực quan hóa dữ liệu bằng Azure Maps.


✅ Hãy nghĩ về những thiết bị IoT khác mà bạn đã sử dụng, chẳng hạn như thiết bị gia dụng thông minh. Thiết bị đó và phần mềm của nó bao gồm những thiết bị, thông tin chuyên sâu và hành động nào?

Có thể mở rộng mô hình này đến quy mô lớn hay nhỏ tùy theo nhu cầu bằng cách thêm thiết bị và dịch vụ.

### Dữ liệu và bảo mật

Khi xác định kiến trúc hệ thống, bạn cần liên tục cân nhắc về dữ liệu và bảo mật.

* Thiết bị của bạn gửi và nhận dữ liệu nào?
* Dữ liệu đó cần được bảo mật và bảo vệ như thế nào?
* Cần kiểm soát quyền truy cập vào thiết bị và dịch vụ đám mây như thế nào?

✅ Hãy nghĩ về tính bảo mật dữ liệu của bất kỳ thiết bị IoT nào bạn sở hữu. Bao nhiêu dữ liệu trong số đó là dữ liệu cá nhân và cần được giữ riêng tư, cả khi truyền đi lẫn khi lưu trữ? Không nên lưu trữ dữ liệu nào?

## Thiết kế hệ thống kiểm soát chất lượng trái cây

Bây giờ, hãy áp dụng ý tưởng về thiết bị, thông tin chuyên sâu và hành động vào bộ phát hiện chất lượng trái cây để thiết kế một ứng dụng đầu cuối quy mô lớn hơn.

Hãy tưởng tượng bạn được giao nhiệm vụ xây dựng một bộ phát hiện chất lượng trái cây để sử dụng trong nhà máy chế biến. Trái cây di chuyển trên hệ thống băng chuyền; hiện tại, nhân viên dành thời gian kiểm tra trái cây bằng tay và loại bỏ những quả chưa chín khi chúng đi qua. Để giảm chi phí, chủ nhà máy muốn có một hệ thống tự động.

✅ Một trong những xu hướng khi IoT ngày càng phát triển (và công nghệ nói chung) là máy móc thay thế các công việc thủ công. Hãy tìm hiểu: Ước tính có bao nhiêu việc làm sẽ mất đi do IoT? Sẽ có bao nhiêu việc làm mới được tạo ra để xây dựng thiết bị IoT?

Bạn cần xây dựng một hệ thống phát hiện trái cây khi chúng đi đến băng chuyền, sau đó chụp ảnh và kiểm tra bằng mô hình AI chạy trên thiết bị biên. Kết quả được gửi lên đám mây để lưu trữ; nếu trái cây chưa chín, hệ thống sẽ gửi thông báo để có thể loại bỏ chúng.

|   |   |
| - | - |
| **Thiết bị** | Bộ phát hiện trái cây đi vào băng chuyền<br>Camera chụp ảnh và phân loại trái cây<br>Thiết bị biên chạy bộ phân loại<br>Thiết bị thông báo khi trái cây chưa chín |
| **Thông tin chuyên sâu** | Quyết định kiểm tra độ chín của trái cây<br>Lưu trữ kết quả phân loại độ chín<br>Xác định xem có cần cảnh báo về trái cây chưa chín hay không |
| **Hành động** | Gửi lệnh đến thiết bị để chụp ảnh trái cây và kiểm tra bằng bộ phân loại hình ảnh<br>Gửi lệnh đến thiết bị để cảnh báo rằng trái cây chưa chín |

### Tạo nguyên mẫu ứng dụng

![Kiến trúc IoT tham chiếu để kiểm tra chất lượng trái cây](../../../../../translated_images/vi/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Sơ đồ trên minh họa kiến trúc tham chiếu cho ứng dụng nguyên mẫu này.

* Một thiết bị IoT có cảm biến tiệm cận phát hiện trái cây đi đến. Thiết bị gửi thông báo lên đám mây cho biết đã phát hiện trái cây.
* Một ứng dụng phi máy chủ trên đám mây gửi lệnh đến thiết bị khác để chụp ảnh và phân loại hình ảnh.
* Một thiết bị IoT có camera chụp ảnh và gửi ảnh đến bộ phân loại hình ảnh chạy trên thiết bị biên. Sau đó, kết quả được gửi lên đám mây.
* Một ứng dụng phi máy chủ trên đám mây lưu trữ thông tin này để phân tích sau đó và xác định tỷ lệ trái cây chưa chín. Nếu trái cây chưa chín, ứng dụng sẽ gửi lệnh đến một thiết bị IoT khác để cảnh báo cho công nhân nhà máy qua đèn LED.

> 💁 Có thể triển khai toàn bộ ứng dụng IoT này trên một thiết bị duy nhất, tích hợp sẵn toàn bộ logic để bắt đầu phân loại hình ảnh và điều khiển đèn LED. Thiết bị có thể chỉ sử dụng IoT Hub để theo dõi số lượng trái cây chưa chín được phát hiện và cấu hình thiết bị. Trong bài học này, ứng dụng được mở rộng để minh họa các khái niệm dành cho ứng dụng IoT quy mô lớn.

Trong nguyên mẫu, bạn sẽ triển khai tất cả những chức năng này trên một thiết bị duy nhất. Nếu sử dụng vi điều khiển, bạn sẽ dùng một thiết bị biên riêng để chạy bộ phân loại hình ảnh. Bạn đã học hầu hết những kiến thức cần thiết để xây dựng hệ thống này.

## Kích hoạt việc kiểm tra chất lượng trái cây bằng cảm biến

Thiết bị IoT cần một dạng tín hiệu kích hoạt để cho biết khi nào trái cây sẵn sàng được phân loại. Một cách kích hoạt là đo khoảng cách đến cảm biến để xác định khi nào trái cây ở đúng vị trí trên băng chuyền.

![Cảm biến tiệm cận phát tia laser đến các vật thể như quả chuối và đo thời gian tia phản xạ trở lại](../../../../../translated_images/vi/proximity-sensor.f5cd752c77fb62fe.webp)

Có thể dùng cảm biến tiệm cận để đo khoảng cách từ cảm biến đến một vật thể. Cảm biến thường phát ra một chùm bức xạ điện từ, chẳng hạn như tia laser hoặc ánh sáng hồng ngoại, rồi phát hiện bức xạ phản xạ từ vật thể. Có thể dùng khoảng thời gian từ lúc phát tia laser đến khi tín hiệu phản xạ trở lại để tính khoảng cách đến cảm biến.

> 💁 Có thể bạn đã từng sử dụng cảm biến tiệm cận mà không hề biết. Hầu hết điện thoại thông minh sẽ tắt màn hình khi bạn áp điện thoại vào tai để tránh vô tình kết thúc cuộc gọi bằng dái tai. Tính năng này sử dụng cảm biến tiệm cận để phát hiện một vật thể ở gần màn hình trong khi gọi và vô hiệu hóa thao tác chạm cho đến khi điện thoại cách vật thể một khoảng nhất định.

### Bài tập - kích hoạt phát hiện chất lượng trái cây bằng cảm biến khoảng cách

Làm theo hướng dẫn phù hợp để sử dụng cảm biến tiệm cận phát hiện vật thể bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-proximity.md)
* [Máy tính bo mạch đơn - thiết bị ảo](virtual-device-proximity.md)

## Dữ liệu dùng cho bộ phát hiện chất lượng trái cây

Bộ phát hiện trái cây nguyên mẫu có nhiều thành phần giao tiếp với nhau.

![Các thành phần giao tiếp với nhau](../../../../../translated_images/vi/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Cảm biến tiệm cận đo khoảng cách đến một quả trái cây và gửi dữ liệu này đến IoT Hub
* Lệnh điều khiển camera được gửi từ IoT Hub đến thiết bị camera
* Kết quả phân loại hình ảnh được gửi đến IoT Hub
* Lệnh điều khiển đèn LED để cảnh báo khi trái cây chưa chín được gửi từ IoT Hub đến thiết bị có đèn LED

Nên xác định cấu trúc của các thông báo này từ trước, trước khi xây dựng ứng dụng.

> 💁 Hầu như nhà phát triển giàu kinh nghiệm nào cũng từng dành hàng giờ, hàng ngày, thậm chí hàng tuần trong sự nghiệp để truy tìm lỗi do dữ liệu được gửi đi khác với dữ liệu được mong đợi.

Ví dụ: nếu bạn gửi thông tin nhiệt độ, bạn sẽ định nghĩa JSON như thế nào? Bạn có thể đặt tên một trường là `temperature`, hoặc dùng dạng viết tắt phổ biến `temp`.

```json
{
    "temperature": 20.7
}
```

so với:

```json
{
    "temp": 20.7
}
```

Bạn cũng phải cân nhắc đơn vị đo - nhiệt độ là °C hay °F? Nếu bạn đo nhiệt độ bằng một thiết bị dân dụng và thay đổi đơn vị hiển thị, bạn cần đảm bảo đơn vị gửi lên đám mây vẫn nhất quán.

✅ Hãy tìm hiểu: Vấn đề về đơn vị đo đã khiến $tàu Mars Climate Orbiter trị giá 125 triệu đô la bị rơi như thế nào?

Hãy nghĩ về dữ liệu được gửi cho bộ phát hiện chất lượng trái cây. Bạn sẽ định nghĩa từng thông báo như thế nào? Bạn sẽ phân tích dữ liệu và đưa ra quyết định về dữ liệu cần gửi ở đâu?

Ví dụ: kích hoạt tính năng phân loại hình ảnh bằng cảm biến tiệm cận. Thiết bị IoT đo khoảng cách, nhưng quyết định được đưa ra ở đâu? Thiết bị có quyết định rằng trái cây đã đủ gần rồi gửi thông báo yêu cầu IoT Hub kích hoạt phân loại không? Hay thiết bị gửi các phép đo khoảng cách để IoT Hub quyết định?

Câu trả lời cho những câu hỏi như thế này là: tùy trường hợp. Mỗi trường hợp sử dụng đều khác nhau, đó là lý do nhà phát triển IoT cần hiểu hệ thống mình đang xây dựng, cách hệ thống được sử dụng và dữ liệu được phát hiện.

* Nếu IoT Hub đưa ra quyết định, bạn cần gửi nhiều phép đo khoảng cách.
* Nếu gửi quá nhiều thông báo, chi phí IoT Hub và lượng băng thông mà thiết bị IoT cần dùng sẽ tăng (đặc biệt là trong nhà máy có hàng triệu thiết bị). Điều này cũng có thể làm thiết bị của bạn chậm đi.
* Nếu thiết bị đưa ra quyết định, bạn cần cung cấp cách cấu hình thiết bị để tinh chỉnh máy móc.

## Sử dụng thiết bị dành cho nhà phát triển để mô phỏng nhiều thiết bị IoT

Để xây dựng nguyên mẫu, bạn cần dùng bộ công cụ phát triển IoT để hoạt động như nhiều thiết bị, gửi dữ liệu đo từ xa và phản hồi lệnh.

### Mô phỏng nhiều thiết bị IoT trên Raspberry Pi hoặc phần cứng IoT ảo

Khi sử dụng máy tính bo mạch đơn như Raspberry Pi, bạn có thể chạy nhiều ứng dụng cùng lúc. Điều này có nghĩa là bạn có thể mô phỏng nhiều thiết bị IoT bằng cách tạo nhiều ứng dụng, mỗi ứng dụng tương ứng với một 'thiết bị IoT'. Ví dụ: bạn có thể triển khai mỗi thiết bị dưới dạng một tệp Python riêng và chạy chúng trong các phiên terminal khác nhau.

> 💁 Lưu ý rằng một số phần cứng sẽ không hoạt động nếu nhiều ứng dụng chạy đồng thời cùng truy cập vào nó.

### Mô phỏng nhiều thiết bị trên vi điều khiển

Việc mô phỏng nhiều thiết bị bằng vi điều khiển phức tạp hơn. Khác với máy tính bo mạch đơn, bạn không thể chạy nhiều ứng dụng cùng lúc; thay vào đó, bạn phải đưa toàn bộ logic cho tất cả các thiết bị IoT riêng biệt vào một ứng dụng duy nhất.

Một số gợi ý giúp quá trình này dễ dàng hơn:

* Tạo một hoặc nhiều lớp cho mỗi thiết bị IoT - ví dụ như các lớp có tên `DistanceSensor`, `ClassifierCamera`, `LEDController`. Mỗi lớp có thể có riêng `setup` và `loop` được gọi bởi `setup` và `loop` hàm.
* Xử lý các lệnh tại một nơi duy nhất rồi chuyển chúng đến lớp thiết bị phù hợp khi cần.
* Trong hàm chính `loop` hàm, bạn cần cân nhắc thời gian xử lý cho từng thiết bị. Ví dụ: nếu có một lớp thiết bị cần xử lý mỗi 10 giây và một lớp khác cần xử lý mỗi 1 giây, thì trong hàm chính `loop` hãy dùng độ trễ 1 giây. Mỗi lần gọi `loop` sẽ kích hoạt mã tương ứng cho thiết bị cần xử lý mỗi giây; hãy dùng bộ đếm để đếm số vòng lặp và xử lý thiết bị còn lại khi bộ đếm đạt đến 10 (sau đó đặt lại bộ đếm).

## Chuyển sang sản xuất

Bản mẫu thử nghiệm sẽ là nền tảng cho hệ thống sản xuất hoàn chỉnh. Một số điểm khác biệt khi chuyển sang sản xuất là:

* Các linh kiện bền chắc hơn - sử dụng phần cứng được thiết kế để chịu được nhiễu, nhiệt, rung động và ứng suất trong nhà máy.
* Sử dụng liên lạc nội bộ - một số thành phần sẽ giao tiếp trực tiếp, tránh phải đi qua đám mây và chỉ gửi dữ liệu lên đám mây để lưu trữ. Cách thực hiện tùy thuộc vào cấu hình nhà máy, có thể là giao tiếp trực tiếp hoặc chạy một phần dịch vụ IoT ở biên bằng thiết bị cổng kết nối.
* Các tùy chọn cấu hình - mỗi nhà máy và trường hợp sử dụng đều khác nhau, vì vậy phần cứng cần có khả năng cấu hình. Ví dụ: cảm biến tiệm cận có thể cần phát hiện các loại trái cây khác nhau ở những khoảng cách khác nhau. Thay vì mã hóa cứng khoảng cách kích hoạt việc phân loại, bạn nên cho phép cấu hình khoảng cách này qua đám mây, chẳng hạn như bằng cách sử dụng bản sao thiết bị
* Tự động loại bỏ trái cây - thay vì dùng đèn LED để báo trái cây chưa chín, các thiết bị tự động sẽ loại bỏ chúng.

✅ Hãy tìm hiểu: Các thiết bị dùng trong sản xuất còn khác bộ công cụ dành cho nhà phát triển theo những cách nào khác?

---

## 🚀 Thử thách

Trong bài học này, bạn đã tìm hiểu một số khái niệm cần biết về cách thiết kế kiến trúc cho hệ thống IoT. Hãy nghĩ lại các dự án trước đó. Chúng phù hợp như thế nào với kiến trúc tham chiếu ở trên?

Chọn một dự án đã thực hiện và nghĩ về thiết kế của một giải pháp phức tạp hơn, kết hợp nhiều khả năng vượt ngoài phạm vi các dự án. Hãy vẽ kiến trúc và suy nghĩ về tất cả thiết bị cũng như dịch vụ bạn cần.

Ví dụ - thiết bị theo dõi phương tiện kết hợp GPS với các cảm biến để giám sát những yếu tố như nhiệt độ trong xe tải đông lạnh, thời điểm động cơ bật và tắt, cũng như danh tính của người lái. Những thiết bị nào tham gia? Những dịch vụ nào tham gia? Dữ liệu nào được truyền đi? Cần cân nhắc những vấn đề gì về bảo mật và quyền riêng tư?

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Ôn tập và tự học

* Tìm hiểu thêm về kiến trúc IoT trong [tài liệu kiến trúc tham chiếu Azure IoT trên Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Tìm hiểu thêm về bản sao thiết bị trong [tài liệu tìm hiểu và sử dụng bản sao thiết bị trong IoT Hub trên Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Tìm hiểu về OPC-UA, một giao thức giao tiếp giữa máy với máy được sử dụng trong tự động hóa công nghiệp, tại [trang OPC-UA trên Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Bài tập

[Xây dựng thiết bị phát hiện chất lượng trái cây](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->