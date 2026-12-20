# Tưới cây tự động

![Tổng quan bài học dưới dạng sketchnote](../../../../../translated_images/vi/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Bài học này được giảng trong khuôn khổ [Dự án IoT for Beginners 2 - Nông nghiệp số](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Tưới cây tự động ứng dụng IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Giới thiệu

Trong bài học trước, bạn đã học cách theo dõi độ ẩm của đất. Trong bài học này, bạn sẽ học cách xây dựng các thành phần cốt lõi của một hệ thống tưới nước tự động có khả năng phản hồi độ ẩm của đất. Bạn cũng sẽ tìm hiểu về thời gian — cách cảm biến có thể mất một lúc để phản hồi các thay đổi, và cách cơ cấu chấp hành có thể cần thời gian để thay đổi các đặc tính mà cảm biến đo được.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Điều khiển thiết bị công suất cao bằng thiết bị IoT công suất thấp](#control-high-power-devices-from-a-low-power-iot-device)
* [Điều khiển rơ-le](#control-a-relay)
* [Điều khiển cây của bạn qua MQTT](#control-a-relay)
* [Thời gian phản hồi của cảm biến và cơ cấu chấp hành](#sensor-and-actuator-timing)
* [Thêm xử lý thời gian vào máy chủ điều khiển cây](#add-timing-to-your-plant-control-server)

## Điều khiển thiết bị công suất cao bằng thiết bị IoT công suất thấp

Thiết bị IoT sử dụng điện áp thấp. Mức điện áp này đủ cho cảm biến và cơ cấu chấp hành công suất thấp như đèn LED, nhưng quá thấp để điều khiển phần cứng lớn hơn, chẳng hạn như máy bơm nước dùng để tưới tiêu. Ngay cả những máy bơm nhỏ dùng cho cây trồng trong nhà cũng tiêu thụ dòng điện quá lớn đối với bộ công cụ phát triển IoT và có thể làm cháy bo mạch.

> 🎓 Dòng điện, được đo bằng ampe (A), là lượng điện di chuyển qua một mạch điện. Điện áp tạo ra lực đẩy, còn dòng điện là lượng điện được đẩy đi. Bạn có thể đọc thêm về dòng điện trên [trang Wikipedia về dòng điện](https://wikipedia.org/wiki/Electric_current).

Giải pháp là kết nối máy bơm với một nguồn điện bên ngoài và dùng cơ cấu chấp hành để bật máy bơm, tương tự như cách bạn bật đèn. Để (dưới dạng năng lượng trong cơ thể bạn) dùng ngón tay gạt công tắc chỉ cần một lượng điện năng rất nhỏ, và thao tác này kết nối đèn với nguồn điện lưới có điện áp 110 V/240 V.

![Công tắc đèn bật nguồn điện cho đèn](../../../../../translated_images/vi/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Điện lưới](https://wikipedia.org/wiki/Mains_electricity) là điện được cung cấp cho các hộ gia đình và doanh nghiệp thông qua cơ sở hạ tầng quốc gia ở nhiều nơi trên thế giới.

✅ Thiết bị IoT thường có thể cung cấp 3,3 V hoặc 5 V, với dòng điện dưới 1 ampe (1 A) dòng điện. Hãy so sánh với điện lưới, thường ở mức 230 V (120 V ở Bắc Mỹ và 100 V ở Nhật Bản), và có thể cung cấp điện cho các thiết bị tiêu thụ dòng điện 30 A.

Có một số cơ cấu chấp hành có thể làm việc này, bao gồm các thiết bị cơ khí có thể gắn vào công tắc hiện có để mô phỏng ngón tay bật công tắc. Loại phổ biến nhất là rơ-le.

### Rơ-le

Rơ-le là một công tắc cơ điện chuyển đổi tín hiệu điện thành chuyển động cơ học để bật công tắc. Thành phần cốt lõi của rơ-le là một nam châm điện.

> 🎓 [Nam châm điện](https://wikipedia.org/wiki/Electromagnet) là nam châm được tạo ra bằng cách cho dòng điện chạy qua một cuộn dây. Khi bật điện, cuộn dây trở nên có từ tính. Khi tắt điện, cuộn dây mất từ tính.

![Khi bật, nam châm điện tạo ra từ trường, làm bật công tắc của mạch đầu ra](../../../../../translated_images/vi/relay-on.4db16a0fd6b66926.webp)

Trong rơ-le, mạch điều khiển cấp điện cho nam châm điện. Khi nam châm điện được bật, nó kéo một cần gạt làm dịch chuyển công tắc, đóng một cặp tiếp điểm và hoàn tất mạch đầu ra.

![Khi tắt, nam châm điện không tạo ra từ trường, làm tắt công tắc của mạch đầu ra](../../../../../translated_images/vi/relay-off.c34a178a2960fecd.webp)

Khi mạch điều khiển tắt, nam châm điện cũng tắt, nhả cần gạt và mở các tiếp điểm, khiến mạch đầu ra tắt. Rơ-le là cơ cấu chấp hành dạng số — tín hiệu mức cao bật rơ-le, còn tín hiệu mức thấp tắt rơ-le.

Mạch đầu ra có thể dùng để cấp điện cho phần cứng bổ sung, chẳng hạn như hệ thống tưới tiêu. Thiết bị IoT có thể bật rơ-le, hoàn tất mạch đầu ra cấp điện cho hệ thống tưới tiêu và tưới cây. Sau đó, thiết bị IoT có thể tắt rơ-le, ngắt nguồn điện của hệ thống tưới tiêu và tắt nước.

![Rơ-le bật, làm máy bơm bật và bơm nước cho cây](../../../../../images/strawberry-pump.gif)

Trong video phía trên, một rơ-le được bật. Đèn LED trên rơ-le sáng lên để báo hiệu rơ-le đang bật (một số bo mạch rơ-le có đèn LED báo rơ-le đang bật hay tắt), và điện được cấp cho máy bơm, khiến máy bơm bật và bơm nước vào cây.

> 💁 Rơ-le cũng có thể dùng để chuyển đổi giữa hai mạch đầu ra thay vì bật và tắt một mạch. Khi cần gạt di chuyển, nó chuyển công tắc từ trạng thái hoàn tất một mạch đầu ra sang hoàn tất một mạch đầu ra khác; hai mạch thường dùng chung kết nối nguồn điện hoặc kết nối đất.

✅ Hãy tìm hiểu: Có nhiều loại rơ-le khác nhau, chẳng hạn như loại mà mạch điều khiển bật hoặc tắt rơ-le khi được cấp điện, hoặc loại có nhiều mạch đầu ra. Hãy tìm hiểu về những loại khác nhau này.

Khi cần gạt di chuyển, bạn thường có thể nghe thấy nó tiếp xúc với nam châm điện bằng một tiếng tách rõ ràng.

> 💁 Có thể đấu dây rơ-le sao cho việc tạo kết nối thực sự ngắt nguồn điện cấp cho rơ-le, khiến rơ-le tắt; sau đó rơ-le lại cấp điện cho chính nó và bật lên, cứ thế tiếp diễn. Điều này khiến rơ-le phát ra tiếng tách cực nhanh, tạo thành tiếng vo ve. Đây là cách hoạt động của một số loại chuông báo đầu tiên dùng trong chuông cửa điện.

### Nguồn điện của rơ-le

Nam châm điện không cần nhiều điện năng để kích hoạt và kéo cần gạt; có thể điều khiển nó bằng đầu ra 3,3 V hoặc 5 V từ bộ công cụ phát triển IoT. Mạch đầu ra có thể mang công suất lớn hơn nhiều, tùy thuộc vào rơ-le, bao gồm điện áp lưới hoặc thậm chí mức công suất cao hơn dùng trong công nghiệp. Nhờ đó, bộ công cụ phát triển IoT có thể điều khiển hệ thống tưới tiêu, từ máy bơm nhỏ cho một cây đến hệ thống công nghiệp khổng lồ cho cả một trang trại thương mại.

![Rơ-le Grove có nhãn mạch điều khiển, mạch đầu ra và rơ-le](../../../../../translated_images/vi/grove-relay-labelled.293e068f5c3c2a19.webp)

Hình ảnh phía trên cho thấy một rơ-le Grove. Mạch điều khiển kết nối với thiết bị IoT và bật hoặc tắt rơ-le bằng điện áp 3,3 V hoặc 5 V. Mạch đầu ra có hai đầu nối, đầu nào cũng có thể là nguồn điện hoặc đất. Mạch đầu ra có thể chịu được tối đa 250 V ở 10 A, đủ cho nhiều loại thiết bị dùng điện lưới. Bạn có thể mua rơ-le chịu được mức công suất cao hơn nữa.

![Máy bơm được đấu nối qua rơ-le](../../../../../translated_images/vi/pump-wired-to-relay.66c5cfc0d8918990.webp)

Trong hình ảnh phía trên, máy bơm được cấp điện thông qua một rơ-le. Một dây màu đỏ nối đầu cực +5V của bộ nguồn USB với một đầu cực của mạch đầu ra rơ-le; một dây màu đỏ khác nối đầu cực còn lại của mạch đầu ra với máy bơm. Một dây màu đen nối máy bơm với đầu nối đất của bộ nguồn USB. Khi rơ-le bật, mạch điện được hoàn tất, cấp 5 V cho máy bơm, khiến máy bơm bật.

## Điều khiển rơ-le

Bạn có thể điều khiển rơ-le từ bộ công cụ phát triển IoT của mình.

### Bài tập - điều khiển rơ-le

Thực hiện hướng dẫn phù hợp để điều khiển rơ-le bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-relay.md)
* [Máy tính bo mạch đơn - thiết bị ảo](virtual-device-relay.md)

## Điều khiển cây của bạn qua MQTT

Cho đến nay, rơ-le của bạn được thiết bị IoT điều khiển trực tiếp dựa trên một lần đo độ ẩm đất. Trong hệ thống tưới tiêu thương mại, logic điều khiển sẽ được tập trung, cho phép đưa ra quyết định tưới nước dựa trên dữ liệu từ nhiều cảm biến và thay đổi mọi cấu hình tại một nơi duy nhất. Để mô phỏng điều này, bạn có thể điều khiển rơ-le qua MQTT.

### Bài tập - điều khiển rơ-le qua MQTT

1. Thêm các thư viện MQTT phù hợp/các gói pip và mã vào `soil-moisture-sensor` dự án của bạn để kết nối với MQTT. Đặt ID máy khách là `soilmoisturesensor_client` có tiền tố là ID của bạn.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn kết nối với MQTT trong dự án 1, bài học 4 nếu cần](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Thêm mã thiết bị phù hợp để gửi dữ liệu đo từ xa với các thiết lập độ ẩm đất. Đối với thông điệp dữ liệu đo từ xa, đặt tên thuộc tính là `soil_moisture`.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn gửi dữ liệu đo từ xa đến MQTT trong dự án 1, bài học 4 nếu cần](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Tạo một số mã máy chủ cục bộ để đăng ký nhận dữ liệu đo từ xa và gửi lệnh điều khiển rơ-le trong một thư mục có tên `soil-moisture-sensor-server`. Đặt tên thuộc tính trong thông điệp lệnh là `relay_on`, và đặt ID máy khách là `soilmoisturesensor_server` có tiền tố là ID của bạn. Giữ nguyên cấu trúc của mã máy chủ bạn đã viết cho dự án 1, bài học 4, vì bạn sẽ bổ sung vào mã này ở phần sau của bài học.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn gửi dữ liệu đo từ xa đến MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) và [gửi lệnh qua MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) trong dự án 1, bài học 4 nếu cần.

1. Thêm mã thiết bị phù hợp để điều khiển rơ-le từ các lệnh nhận được, dùng thuộc tính `relay_on` trong thông điệp. Gửi true cho `relay_on` nếu `soil_moisture` lớn hơn 450; nếu không thì gửi false, giống như logic bạn đã thêm cho thiết bị IoT trước đó.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn phản hồi các lệnh từ MQTT trong dự án 1, bài học 4 nếu cần](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Đảm bảo mã đang chạy trên thiết bị và máy chủ cục bộ của bạn, rồi thử nghiệm bằng cách thay đổi độ ẩm đất: bạn có thể thay đổi các giá trị do cảm biến ảo gửi đi, hoặc thay đổi độ ẩm của đất bằng cách tưới nước hay lấy cảm biến ra khỏi đất.

## Thời gian phản hồi của cảm biến và cơ cấu chấp hành

Trong bài học 3, bạn đã tạo một chiếc đèn ngủ — một đèn LED bật ngay khi cảm biến ánh sáng phát hiện mức sáng thấp. Cảm biến ánh sáng phát hiện thay đổi về mức sáng ngay lập tức và thiết bị có thể phản hồi nhanh chóng; yếu tố giới hạn duy nhất là thời lượng trì hoãn trong `loop` hàm hoặc `while True:` vòng lặp. Với vai trò là nhà phát triển IoT, bạn không phải lúc nào cũng có thể dựa vào vòng phản hồi nhanh như vậy.

### Thời gian phản hồi của độ ẩm đất

Nếu bạn đã học bài trước về độ ẩm đất bằng cảm biến thực, hẳn bạn nhận thấy phải mất vài giây thì số đo độ ẩm đất mới giảm sau khi tưới cây. Không phải do cảm biến chậm, mà vì nước cần thời gian để thấm qua đất.

> 💁 Nếu bạn tưới nước quá gần cảm biến, có thể bạn đã thấy số đo giảm nhanh rồi tăng trở lại — nguyên nhân là nước gần cảm biến lan ra khắp phần đất còn lại, làm giảm độ ẩm của đất gần cảm biến.

![Số đo độ ẩm đất 658 không thay đổi trong lúc tưới; chỉ giảm xuống 320 sau khi nước tưới đã thấm qua đất](../../../../../translated_images/vi/soil-moisture-travel.a0e31af222cf1438.webp)

Trong sơ đồ phía trên, số đo độ ẩm đất là 658. Cây được tưới nước, nhưng số đo này không thay đổi ngay lập tức vì nước chưa đến được cảm biến. Việc tưới nước thậm chí có thể kết thúc trước khi nước đến cảm biến và giá trị giảm xuống để phản ánh mức độ ẩm mới.

Nếu viết mã để điều khiển hệ thống tưới tiêu thông qua rơ-le dựa trên độ ẩm đất, bạn cần tính đến độ trễ này và lập trình xử lý thời gian thông minh hơn cho thiết bị IoT của mình.

✅ Hãy dành chút thời gian suy nghĩ xem bạn có thể thực hiện điều này như thế nào.

### Điều khiển thời gian phản hồi của cảm biến và cơ cấu chấp hành

Hãy tưởng tượng bạn được giao nhiệm vụ xây dựng hệ thống tưới tiêu cho một trang trại. Dựa trên loại đất, người ta xác định mức độ ẩm đất lý tưởng cho cây trồng tương ứng với số đo điện áp tương tự từ 400 đến 450.

Bạn có thể lập trình thiết bị giống như đèn ngủ — bất cứ khi nào cảm biến đọc được giá trị trên 450, bật rơ-le để bật máy bơm. Vấn đề là nước cần thời gian để đi từ máy bơm, qua đất rồi đến cảm biến. Cảm biến sẽ ngắt nước khi phát hiện mức 450, nhưng mức nước sẽ tiếp tục giảm khi lượng nước được bơm vẫn thấm qua đất. Kết quả là lãng phí nước và có nguy cơ làm hỏng rễ cây.

✅ Hãy nhớ — quá nhiều nước cũng có thể gây hại cho cây như quá ít nước, đồng thời làm lãng phí một nguồn tài nguyên quý giá.

Giải pháp tốt hơn là hiểu rằng có độ trễ giữa lúc bộ truyền động bật và lúc thuộc tính mà cảm biến đọc được thay đổi. Điều này có nghĩa là cảm biến không chỉ cần chờ một lúc rồi mới đo lại giá trị, mà bộ truyền động cũng cần tắt một lúc trước khi thực hiện phép đo cảm biến tiếp theo.

Mỗi lần nên bật rơ-le trong bao lâu? Tốt hơn là nên thận trọng, chỉ bật rơ-le trong thời gian ngắn, rồi chờ nước thấm xuống, sau đó kiểm tra lại độ ẩm. Suy cho cùng, bạn luôn có thể bật lại để thêm nước, nhưng không thể lấy nước ra khỏi đất.

> 💁 Cách điều khiển thời gian này phụ thuộc rất nhiều vào thiết bị IoT bạn đang xây dựng, thuộc tính bạn đo lường, cũng như các cảm biến và bộ truyền động được sử dụng.

![Cây dâu tây được nối với nguồn nước thông qua một máy bơm, máy bơm được nối với một rơ-le. Rơ-le và cảm biến độ ẩm đất đặt trong chậu cây đều được nối với Raspberry Pi](../../../../../translated_images/vi/strawberry-with-pump.b410fc72ac6aabad.webp)

Ví dụ, tôi có một cây dâu tây với cảm biến độ ẩm đất và máy bơm được điều khiển bằng rơ-le. Tôi nhận thấy rằng khi thêm nước, phải mất khoảng 20 giây để số đo độ ẩm đất ổn định. Điều này có nghĩa là tôi cần tắt rơ-le và chờ 20 giây trước khi kiểm tra độ ẩm. Tôi thà tưới thiếu nước còn hơn tưới quá nhiều — tôi luôn có thể bật lại máy bơm, nhưng không thể lấy nước ra khỏi cây.

![Bước 1, đo lường. Bước 2, thêm nước. Bước 3, chờ nước thấm qua đất. Bước 4, đo lại](../../../../../translated_images/vi/soil-moisture-delay.865f3fae206db01d.webp)

Điều này có nghĩa là quy trình tốt nhất sẽ là một chu kỳ tưới nước tương tự như sau:

* Bật máy bơm trong 5 giây
* Chờ 20 giây
* Kiểm tra độ ẩm đất
* Nếu độ ẩm vẫn cao hơn mức cần thiết, hãy lặp lại các bước trên

5 giây có thể là quá lâu đối với máy bơm, đặc biệt nếu độ ẩm chỉ cao hơn một chút so với mức cần thiết. Cách tốt nhất để biết nên dùng khoảng thời gian nào là thử trước, rồi điều chỉnh khi có dữ liệu cảm biến, với một vòng phản hồi liên tục. Cách này thậm chí có thể cho phép điều chỉnh thời gian chi tiết hơn, chẳng hạn bật máy bơm trong 1 giây cho mỗi 100 đơn vị độ ẩm đất vượt mức yêu cầu, thay vì cố định 5 giây.

✅ Hãy tìm hiểu: Còn có yếu tố nào khác cần cân nhắc về thời gian không? Có thể tưới cây bất cứ lúc nào độ ẩm đất quá thấp, hay có những thời điểm trong ngày thích hợp và không thích hợp để tưới cây?

> 💁 Bạn cũng có thể cân nhắc dự báo thời tiết khi điều khiển hệ thống tưới nước tự động cho cây trồng ngoài trời. Nếu dự báo có mưa, có thể tạm dừng tưới cho đến khi mưa tạnh. Khi đó, đất có thể đã đủ ẩm và không cần tưới nữa; như vậy hiệu quả hơn nhiều so với việc lãng phí nước vì tưới ngay trước khi trời mưa.

## Thêm tính năng điều khiển thời gian vào máy chủ điều khiển cây trồng

Có thể chỉnh sửa mã máy chủ để thêm phần điều khiển thời gian của chu kỳ tưới nước và chờ độ ẩm đất thay đổi. Logic máy chủ để điều khiển thời gian hoạt động của rơ-le như sau:

1. Nhận được thông điệp telemetry
1. Kiểm tra độ ẩm đất
1. Nếu ổn thì không làm gì. Nếu số đo quá cao (nghĩa là độ ẩm đất quá thấp) thì:
    1. Gửi lệnh bật rơ-le
    1. Chờ 5 giây
    1. Gửi lệnh tắt rơ-le
    1. Chờ 20 giây để độ ẩm đất ổn định

Chu kỳ tưới nước, tức quá trình từ lúc nhận thông điệp telemetry đến khi sẵn sàng xử lý lại độ ẩm đất, mất khoảng 25 giây. Chúng ta gửi độ ẩm đất mỗi 10 giây, vì vậy sẽ có lúc một thông điệp được nhận trong khi máy chủ đang chờ độ ẩm đất ổn định, việc này có thể khởi động một chu kỳ tưới nước khác.

Có hai cách để xử lý vấn đề này:

* Thay đổi mã của thiết bị IoT để chỉ gửi telemetry mỗi phút; như vậy chu kỳ tưới nước sẽ hoàn tất trước khi thông điệp tiếp theo được gửi
* Hủy đăng ký nhận telemetry trong chu kỳ tưới nước

Lựa chọn thứ nhất không phải lúc nào cũng là giải pháp tốt cho các trang trại lớn. Người nông dân có thể muốn ghi lại độ ẩm đất trong khi đất đang được tưới để phân tích sau này, chẳng hạn để biết dòng nước ở các khu vực khác nhau trong trang trại, từ đó hướng dẫn việc tưới tiêu có mục tiêu hơn. Lựa chọn thứ hai tốt hơn — mã chỉ bỏ qua telemetry khi không thể sử dụng, nhưng telemetry vẫn có sẵn cho các dịch vụ khác có thể đăng ký nhận.

> 💁 Dữ liệu IoT không chỉ được gửi từ một thiết bị đến một dịch vụ; thay vào đó, nhiều thiết bị có thể gửi dữ liệu đến một bộ trung gian và nhiều dịch vụ có thể nhận dữ liệu từ bộ trung gian đó. Ví dụ, một dịch vụ có thể nhận dữ liệu độ ẩm đất và lưu trữ trong cơ sở dữ liệu để phân tích sau này. Một dịch vụ khác cũng có thể nhận cùng dữ liệu telemetry đó để điều khiển hệ thống tưới tiêu.

### Bài tập - thêm tính năng điều khiển thời gian vào máy chủ điều khiển cây trồng

Cập nhật mã máy chủ để chạy rơ-le trong 5 giây, rồi chờ 20 giây.

1. Mở `soil-moisture-sensor-server` thư mục trong VS Code nếu thư mục chưa được mở. Đảm bảo môi trường ảo đã được kích hoạt.

1. Mở `app.py` tệp

1. Thêm đoạn mã sau vào `app.py` tệp, bên dưới các lệnh import hiện có:

    ```python
    import threading
    ```

    Câu lệnh này nhập `threading` từ các thư viện Python; threading cho phép Python thực thi mã khác trong lúc chờ.

1. Thêm đoạn mã sau trước hàm `handle_telemetry` xử lý các thông điệp telemetry mà mã máy chủ nhận được:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Phần này xác định thời gian chạy rơ-le (`water_time`), và thời gian chờ sau đó trước khi kiểm tra độ ẩm đất (`wait_time`).

1. Bên dưới đoạn mã này, thêm đoạn sau:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Đoạn mã này định nghĩa một hàm có tên `send_relay_command` gửi lệnh qua MQTT để điều khiển rơ-le. Telemetry được tạo thành một từ điển, sau đó chuyển đổi thành chuỗi JSON. Giá trị truyền vào `state` xác định rơ-le nên bật hay tắt.

1. Sau hàm `send_relay_code` thêm đoạn mã sau:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Phần này định nghĩa một hàm điều khiển rơ-le dựa trên khoảng thời gian yêu cầu. Đầu tiên, hàm hủy đăng ký nhận telemetry để các thông điệp về độ ẩm đất không được xử lý trong lúc đang tưới. Tiếp theo, hàm gửi lệnh bật rơ-le. Sau đó, hàm chờ `water_time` trước khi gửi lệnh tắt rơ-le. Cuối cùng, hàm chờ độ ẩm đất ổn định trong `wait_time` giây. Sau đó, hàm đăng ký nhận telemetry trở lại.

1. Thay đổi hàm `handle_telemetry` thành đoạn mã sau:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Đoạn mã này kiểm tra độ ẩm đất. Nếu giá trị lớn hơn 450, đất cần được tưới, vì vậy hàm sẽ gọi `control_relay` hàm. Hàm này chạy trên một luồng riêng ở chế độ nền.

1. Đảm bảo thiết bị IoT đang chạy, rồi chạy đoạn mã này. Thay đổi độ ẩm đất và quan sát điều gì xảy ra với rơ-le — rơ-le sẽ bật trong 5 giây, sau đó tắt ít nhất 20 giây và chỉ bật lại nếu độ ẩm đất chưa đủ.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Một cách hay để kiểm tra điều này trong hệ thống tưới tiêu mô phỏng là dùng đất khô, rồi đổ nước vào thủ công khi rơ-le đang bật và ngừng đổ khi rơ-le tắt.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Nếu muốn dùng máy bơm để xây dựng một hệ thống tưới tiêu thực tế, bạn có thể dùng một [máy bơm nước 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) cùng với một [bộ cấp nguồn đầu nối USB](https://www.adafruit.com/product/3628). Đảm bảo nguồn điện cấp cho hoặc lấy từ máy bơm được nối qua rơ-le.

---

## 🚀 Thử thách

Bạn có nghĩ ra thiết bị IoT hoặc thiết bị điện nào khác gặp vấn đề tương tự, trong đó phải mất một lúc thì kết quả từ bộ truyền động mới đến được cảm biến không? Có lẽ trong nhà hoặc trường học của bạn có một vài thiết bị như vậy.

* Chúng đo lường những thuộc tính nào?
* Thuộc tính thay đổi sau bao lâu kể từ khi sử dụng bộ truyền động?
* Có sao không nếu thuộc tính thay đổi vượt quá giá trị yêu cầu?
* Nếu cần, làm thế nào để đưa thuộc tính trở lại giá trị yêu cầu?

## Câu hỏi trắc nghiệm sau bài học

[Câu hỏi trắc nghiệm sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Ôn tập & Tự học

* Đọc thêm về rơ-le, bao gồm cả cách sử dụng rơ-le trong lịch sử tại các tổng đài điện thoại, trên [trang Wikipedia về rơ-le](https://wikipedia.org/wiki/Relay).

## Bài tập

[Xây dựng chu kỳ tưới nước hiệu quả hơn](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->