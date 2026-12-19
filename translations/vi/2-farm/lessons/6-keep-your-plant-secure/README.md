# Bảo mật cây trồng của bạn

![Tổng quan bài học dưới dạng ghi chú phác thảo](../../../../../translated_images/vi/lesson-10.829c86b80b9403bb.webp)

> Ghi chú phác thảo của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Giới thiệu

Trong vài bài học vừa qua, bạn đã tạo một thiết bị IoT giám sát đất và kết nối thiết bị đó với đám mây. Nhưng nếu tin tặc làm việc cho một nông dân đối thủ chiếm quyền kiểm soát các thiết bị IoT của bạn thì sao? Nếu họ gửi các chỉ số độ ẩm đất cao để cây không bao giờ được tưới nước, hoặc bật hệ thống tưới chạy liên tục khiến cây chết vì thừa nước và làm bạn tốn cả một khoản lớn cho tiền nước thì sao?

Trong bài học này, bạn sẽ tìm hiểu cách bảo mật thiết bị IoT. Vì đây là bài học cuối cùng của dự án này, bạn cũng sẽ tìm hiểu cách dọn dẹp tài nguyên đám mây, giảm mọi chi phí có thể phát sinh.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Tại sao cần bảo mật thiết bị IoT?](#why-do-you-need-to-secure-iot-devices)
* [Mật mã học](#cryptography)
* [Bảo mật thiết bị IoT](#secure-your-iot-devices)
* [Tạo và sử dụng chứng chỉ X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Đây là bài học cuối cùng trong dự án này, vì vậy sau khi hoàn thành bài học và bài tập, đừng quên dọn dẹp các dịch vụ đám mây. Bạn sẽ cần các dịch vụ này để hoàn thành bài tập, vì vậy hãy nhớ làm bài tập trước.
>
> Tham khảo [hướng dẫn dọn dẹp dự án](../../../clean-up.md) nếu cần để biết cách thực hiện việc này.

## Tại sao cần bảo mật thiết bị IoT?

Bảo mật IoT bao gồm việc đảm bảo chỉ những thiết bị dự kiến mới có thể kết nối với dịch vụ IoT trên đám mây và gửi dữ liệu đo từ xa đến dịch vụ đó, đồng thời chỉ dịch vụ đám mây của bạn mới có thể gửi lệnh đến các thiết bị. Dữ liệu IoT cũng có thể là dữ liệu cá nhân, bao gồm dữ liệu y tế hoặc riêng tư, vì vậy toàn bộ ứng dụng của bạn cần chú trọng đến bảo mật để ngăn dữ liệu này bị rò rỉ.

Nếu ứng dụng IoT của bạn không an toàn, có thể phát sinh một số rủi ro:

* Một thiết bị giả mạo có thể gửi dữ liệu không chính xác, khiến ứng dụng phản hồi sai. Ví dụ: thiết bị đó có thể liên tục gửi các chỉ số độ ẩm đất cao, khiến hệ thống tưới không bao giờ bật và cây chết vì thiếu nước
* Người dùng trái phép có thể đọc dữ liệu từ thiết bị IoT, bao gồm dữ liệu cá nhân hoặc dữ liệu quan trọng đối với doanh nghiệp
* Tin tặc có thể gửi lệnh điều khiển thiết bị theo cách gây hư hại cho thiết bị hoặc phần cứng được kết nối
* Bằng cách kết nối với thiết bị IoT, tin tặc có thể dùng thiết bị này để truy cập thêm các mạng khác và xâm nhập hệ thống riêng tư
* Người dùng có ý đồ xấu có thể truy cập dữ liệu cá nhân và dùng dữ liệu đó để tống tiền

Đây là những tình huống có thật và xảy ra thường xuyên. Một số ví dụ đã được nêu trong các bài học trước, nhưng dưới đây là thêm một vài ví dụ:

* Năm 2018, tin tặc đã dùng một điểm truy cập WiFi mở trên bộ điều nhiệt bể cá để xâm nhập mạng của một sòng bạc và đánh cắp dữ liệu. [The Hacker News - Sòng bạc bị tin tặc xâm nhập thông qua nhiệt kế bể cá kết nối Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Năm 2016, mạng botnet Mirai đã tiến hành một cuộc tấn công từ chối dịch vụ nhằm vào Dyn, một nhà cung cấp dịch vụ Internet, khiến nhiều khu vực rộng lớn của Internet ngừng hoạt động. Mạng botnet này dùng phần mềm độc hại để kết nối với các thiết bị IoT như DVR và camera sử dụng tên người dùng cùng mật khẩu mặc định, rồi từ đó phát động cuộc tấn công. [The Guardian - Các chuyên gia cho biết cuộc tấn công DDoS làm gián đoạn Internet là cuộc tấn công lớn nhất từ trước đến nay](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys đã công khai trên Internet cơ sở dữ liệu người dùng các món đồ chơi kết nối CloudPets của họ. [Troy Hunt - Dữ liệu từ gấu bông CloudPets kết nối bị rò rỉ và tống tiền, làm lộ tin nhắn thoại của trẻ em](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava đánh dấu những người chạy bộ mà bạn chạy ngang qua và hiển thị lộ trình của họ, khiến người lạ có thể biết chính xác nơi bạn sống. [Kim Komando - Ứng dụng thể dục có thể dẫn người lạ đến tận nhà bạn — hãy thay đổi cài đặt này](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Hãy tìm hiểu thêm: Tìm kiếm các ví dụ khác về những vụ tấn công và xâm phạm dữ liệu IoT, đặc biệt là với các vật dụng cá nhân như bàn chải đánh răng hoặc cân kết nối Internet. Hãy nghĩ về tác động mà những vụ tấn công này có thể gây ra cho nạn nhân hoặc khách hàng.

> 💁 Bảo mật là một chủ đề rất rộng, và bài học này chỉ đề cập đến một số kiến thức cơ bản về kết nối thiết bị với đám mây. Các chủ đề sẽ không được đề cập bao gồm giám sát việc thay đổi dữ liệu khi truyền, trực tiếp xâm nhập thiết bị hoặc thay đổi cấu hình thiết bị. Tấn công IoT là mối đe dọa lớn đến mức các công cụ như [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) đã được phát triển. Những công cụ này tương tự như các công cụ chống vi-rút và bảo mật mà bạn có thể có trên máy tính, nhưng được thiết kế dành riêng cho các thiết bị IoT nhỏ, công suất thấp.

## Mật mã học

Khi một thiết bị kết nối với dịch vụ IoT, thiết bị dùng một ID để nhận dạng chính nó. Vấn đề là ID này có thể bị sao chép — tin tặc có thể thiết lập một thiết bị độc hại dùng cùng ID với thiết bị thật nhưng gửi dữ liệu giả.

![Cả thiết bị hợp lệ lẫn thiết bị độc hại đều có thể dùng cùng một ID để gửi dữ liệu đo từ xa](../../../../../translated_images/vi/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Cách khắc phục là chuyển đổi dữ liệu được gửi sang định dạng đã được làm xáo trộn, bằng cách sử dụng một giá trị chỉ thiết bị và đám mây biết để làm xáo trộn dữ liệu. Quá trình này được gọi là *mã hóa*, và giá trị dùng để mã hóa dữ liệu được gọi là *khóa mã hóa*.

![Nếu sử dụng mã hóa, chỉ các thông điệp đã mã hóa mới được chấp nhận; những thông điệp khác sẽ bị từ chối](../../../../../translated_images/vi/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Sau đó, dịch vụ đám mây có thể chuyển đổi dữ liệu trở lại định dạng có thể đọc được bằng một quy trình gọi là *giải mã*, sử dụng cùng một khóa mã hóa hoặc một *khóa giải mã*. Nếu không thể giải mã thông điệp đã mã hóa bằng khóa, thiết bị đã bị xâm nhập và thông điệp sẽ bị từ chối.

Kỹ thuật thực hiện mã hóa và giải mã được gọi là *mật mã học*.

### Mật mã học thời kỳ đầu

Những dạng mật mã học sớm nhất là mật mã thay thế, có từ 3.500 năm trước. Mật mã thay thế thay một chữ cái bằng một chữ cái khác. Ví dụ, [mật mã Caesar](https://wikipedia.org/wiki/Caesar_cipher) dịch chuyển bảng chữ cái một số vị trí nhất định; chỉ người gửi thông điệp đã mã hóa và người nhận dự kiến mới biết cần dịch chuyển bao nhiêu chữ cái.

Mật mã [Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) phát triển kỹ thuật này hơn nữa bằng cách dùng các từ để mã hóa văn bản, sao cho mỗi chữ cái trong văn bản gốc được dịch chuyển một số vị trí khác nhau, thay vì luôn dịch chuyển cùng một số chữ cái.

Mật mã học được sử dụng cho nhiều mục đích, chẳng hạn như bảo vệ công thức men gốm ở Mesopotamia cổ đại, viết thư tình bí mật ở Ấn Độ hoặc giữ bí mật các câu thần chú của người Ai Cập cổ đại.

### Mật mã học hiện đại

Mật mã học hiện đại tiên tiến hơn nhiều, khiến việc phá giải khó hơn các phương pháp thời kỳ đầu. Mật mã học hiện đại sử dụng toán học phức tạp để mã hóa dữ liệu với số lượng khóa khả dĩ quá lớn, khiến các cuộc tấn công vét cạn không khả thi.

Mật mã học được sử dụng theo nhiều cách khác nhau để đảm bảo liên lạc an toàn. Nếu bạn đang đọc trang này trên GitHub, có thể bạn sẽ nhận thấy địa chỉ trang web bắt đầu bằng *HTTPS*, nghĩa là giao tiếp giữa trình duyệt của bạn và máy chủ web của GitHub được mã hóa. Nếu ai đó có thể đọc lưu lượng Internet truyền giữa trình duyệt của bạn và GitHub, họ cũng sẽ không đọc được dữ liệu vì dữ liệu đã được mã hóa. Máy tính của bạn thậm chí có thể mã hóa toàn bộ dữ liệu trên ổ cứng, để nếu ai đó đánh cắp ổ cứng, họ cũng không thể đọc dữ liệu của bạn nếu không có mật khẩu.

> 🎓 HTTPS là viết tắt của HyperText Transfer Protocol **Secure**

Đáng tiếc là không phải mọi thứ đều an toàn. Một số thiết bị không có bảo mật, một số khác được bảo vệ bằng khóa dễ bị phá, đôi khi tất cả thiết bị cùng loại còn dùng chung một khóa. Đã có trường hợp các thiết bị IoT rất riêng tư đều dùng cùng một mật khẩu để kết nối qua WiFi hoặc Bluetooth. Nếu bạn có thể kết nối với thiết bị của mình, bạn cũng có thể kết nối với thiết bị của người khác. Khi đã kết nối, bạn có thể truy cập một số dữ liệu rất riêng tư hoặc kiểm soát thiết bị của họ.

> 💁 Bất chấp sự phức tạp của mật mã học hiện đại và những tuyên bố rằng việc phá mã hóa có thể mất hàng tỷ năm, sự phát triển của máy tính lượng tử đã làm nảy sinh khả năng phá vỡ mọi phương pháp mã hóa đã biết chỉ trong một khoảng thời gian rất ngắn!

### Khóa đối xứng và bất đối xứng

Có hai loại mã hóa — đối xứng và bất đối xứng.

**Mã hóa đối xứng** sử dụng cùng một khóa để mã hóa và giải mã dữ liệu. Cả người gửi lẫn người nhận đều cần biết cùng một khóa. Đây là loại kém an toàn nhất vì cần phải chia sẻ khóa bằng cách nào đó. Để gửi một thông điệp đã mã hóa cho người nhận, trước tiên người gửi có thể phải gửi khóa cho người nhận.

![Mã hóa bằng khóa đối xứng sử dụng cùng một khóa để mã hóa và giải mã thông điệp](../../../../../translated_images/vi/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Nếu khóa bị đánh cắp khi đang được truyền đi, hoặc người gửi hay người nhận bị xâm nhập và khóa bị lộ, mã hóa có thể bị phá.

![Mã hóa bằng khóa đối xứng chỉ an toàn khi tin tặc không lấy được khóa — nếu lấy được, họ có thể chặn và giải mã thông điệp](../../../../../translated_images/vi/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Mã hóa bất đối xứng** sử dụng 2 khóa — khóa mã hóa và khóa giải mã, được gọi lần lượt là khóa công khai và/khóa riêng tư. Khóa công khai được dùng để mã hóa thông điệp nhưng không thể dùng để giải mã thông điệp; khóa riêng tư được dùng để giải mã thông điệp nhưng không thể dùng để mã hóa thông điệp.

![Mã hóa bất đối xứng sử dụng các khóa khác nhau để mã hóa và giải mã. Khóa mã hóa được gửi cho mọi người gửi thông điệp để họ có thể mã hóa thông điệp trước khi gửi cho người nhận sở hữu các khóa](../../../../../translated_images/vi/send-message-asymmetric.7abe327c62615b8c.webp)

Người nhận chia sẻ khóa công khai của họ, và người gửi dùng khóa này để mã hóa thông điệp. Sau khi thông điệp được gửi, người nhận giải mã thông điệp bằng khóa riêng tư của họ. Mã hóa bất đối xứng an toàn hơn vì khóa riêng tư do người nhận giữ kín và không bao giờ được chia sẻ. Bất kỳ ai cũng có thể có khóa công khai vì khóa này chỉ dùng để mã hóa thông điệp.

Mã hóa đối xứng nhanh hơn mã hóa bất đối xứng, còn mã hóa bất đối xứng an toàn hơn. Một số hệ thống sử dụng cả hai — dùng mã hóa bất đối xứng để mã hóa và chia sẻ khóa đối xứng, rồi dùng khóa đối xứng để mã hóa toàn bộ dữ liệu. Cách này giúp việc chia sẻ khóa đối xứng giữa người gửi và người nhận an toàn hơn, đồng thời mã hóa và giải mã dữ liệu nhanh hơn.

## Bảo mật thiết bị IoT

Có thể bảo mật thiết bị IoT bằng mã hóa đối xứng hoặc bất đối xứng. Mã hóa đối xứng đơn giản hơn nhưng kém an toàn hơn.

### Khóa đối xứng

Khi thiết lập thiết bị IoT để tương tác với IoT Hub, bạn đã sử dụng chuỗi kết nối. Ví dụ về chuỗi kết nối:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Chuỗi kết nối này gồm ba phần được phân tách bằng dấu chấm phẩy; mỗi phần gồm một khóa và một giá trị:

| Khóa | Giá trị | Mô tả |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL của IoT Hub |
| DeviceId | `soil-moisture-sensor` | ID duy nhất của thiết bị |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Khóa đối xứng mà thiết bị và IoT Hub cùng biết |

Phần cuối cùng của chuỗi kết nối này, `SharedAccessKey`, là khóa đối xứng mà cả thiết bị lẫn IoT Hub đều biết. Khóa này không bao giờ được gửi từ thiết bị lên đám mây hay từ đám mây đến thiết bị. Thay vào đó, khóa được dùng để mã hóa dữ liệu được gửi hoặc nhận.

✅ Hãy thử nghiệm. Bạn nghĩ điều gì sẽ xảy ra nếu thay đổi phần `SharedAccessKey` trong chuỗi kết nối khi kết nối thiết bị IoT? Hãy thử xem.

Khi thiết bị lần đầu cố gắng kết nối, thiết bị sẽ gửi chữ ký truy cập dùng chung (SAS) một mã thông báo gồm URL của IoT Hub, dấu thời gian cho biết thời điểm chữ ký truy cập hết hạn (thường là 1 ngày kể từ thời điểm hiện tại)và chữ ký. Chữ ký này gồm URL và thời điểm hết hạn được mã hóa bằng khóa truy cập dùng chung trong chuỗi kết nối.

IoT Hub giải mã chữ ký này bằng khóa truy cập dùng chung; nếu giá trị sau khi giải mã khớp với URL và thời điểm hết hạn, thiết bị được phép kết nối. IoT Hub cũng xác minh rằng thời gian hiện tại chưa vượt quá thời điểm hết hạn, để ngăn thiết bị độc hại chặn lấy mã thông báo SAS của thiết bị thật rồi sử dụng mã đó.

Đây là một cách hiệu quả để xác minh người gửi có phải thiết bị chính xác hay không. Bằng cách gửi một số dữ liệu đã biết ở cả dạng giải mã lẫn dạng mã hóa, máy chủ có thể xác minh thiết bị bằng cách đảm bảo rằng khi giải mã dữ liệu đã mã hóa, kết quả khớp với phiên bản đã giải mã được gửi đi. Nếu khớp, cả người gửi lẫn người nhận đều có cùng khóa mã hóa đối xứng.

> 💁 Do có thời điểm hết hạn, thiết bị IoT của bạn cần biết thời gian chính xác, thường được lấy từ máy chủ [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Nếu thời gian không chính xác, kết nối sẽ thất bại.

Sau khi kết nối, mọi dữ liệu được gửi từ thiết bị đến IoT Hub hoặc từ IoT Hub đến thiết bị đều sẽ được mã hóa bằng khóa truy cập dùng chung.

✅ Bạn nghĩ điều gì sẽ xảy ra nếu nhiều thiết bị dùng chung một chuỗi kết nối?

> 💁 Lưu trữ khóa này trong mã là một thực hành bảo mật không tốt. Nếu tin tặc lấy được mã nguồn của bạn, họ có thể lấy được khóa. Việc phát hành mã cũng khó khăn hơn vì bạn sẽ cần biên dịch lại với khóa đã cập nhật cho từng thiết bị. Tốt hơn là tải khóa này từ mô-đun bảo mật phần cứng — một chip trên thiết bị IoT lưu trữ các giá trị đã mã hóa mà mã của bạn có thể đọc được.
>
> Khi tìm hiểu về IoT, việc đưa khóa vào mã thường dễ hơn, như bạn đã làm trong bài học trước, nhưng bạn phải đảm bảo khóa này không được đưa vào hệ thống quản lý mã nguồn công khai.

Thiết bị có 2 khóa và 2 chuỗi kết nối tương ứng. Nhờ vậy, bạn có thể luân phiên các khóa — tức là chuyển từ khóa này sang khóa khác nếu khóa đầu tiên bị xâm phạm, rồi tạo lại khóa đầu tiên.

### Chứng chỉ X.509

Khi sử dụng mã hóa bất đối xứng với khóa công khai/khóa riêng, bạn cần cung cấp khóa công khai cho bất kỳ ai muốn gửi dữ liệu cho bạn. Vấn đề là làm thế nào người nhận khóa có thể chắc chắn đó thực sự là khóa công khai của bạn, chứ không phải của người khác đang giả danh bạn? Thay vì cung cấp khóa, bạn có thể cung cấp khóa công khai bên trong một chứng chỉ đã được bên thứ ba đáng tin cậy xác minh, gọi là chứng chỉ X.509.

Chứng chỉ X.509 là tài liệu kỹ thuật số chứa phần khóa công khai của cặp khóa/công khai/riêng tư. Chúng thường được cấp bởi một trong số các tổ chức đáng tin cậy gọi là [cơ quan cấp chứng chỉ](https://wikipedia.org/wiki/Certificate_authority) (CA), và được CA ký điện tử để xác nhận khóa hợp lệ và thuộc về bạn. Bạn tin cậy chứng chỉ và tin rằng khóa công khai thuộc về người mà chứng chỉ ghi, vì bạn tin cậy CA, tương tự như cách bạn tin vào hộ chiếu hoặc bằng lái xe vì tin tưởng quốc gia cấp chúng. Chứng chỉ có tính phí, vì vậy bạn cũng có thể 'tự ký', tức là tự tạo một chứng chỉ do chính bạn ký, để phục vụ mục đích thử nghiệm.

> 💁 Bạn tuyệt đối không nên sử dụng chứng chỉ tự ký cho bản phát hành chính thức.

Các chứng chỉ này có một số trường, bao gồm chủ thể sở hữu khóa công khai, thông tin về CA đã cấp chứng chỉ, thời hạn hiệu lực và chính khóa công khai đó. Trước khi sử dụng chứng chỉ, bạn nên xác minh chứng chỉ bằng cách kiểm tra xem chứng chỉ có được CA ban đầu ký hay không.

✅ Bạn có thể xem danh sách đầy đủ các trường trong chứng chỉ trong [hướng dẫn Tìm hiểu về chứng chỉ khóa công khai X.509 của Microsoft](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Khi sử dụng chứng chỉ X.509, cả người gửi và người nhận đều có khóa công khai và khóa riêng của riêng mình, đồng thời đều có chứng chỉ X.509 chứa khóa công khai. Sau đó, họ trao đổi chứng chỉ X.509 bằng một cách nào đó, dùng khóa công khai của nhau để mã hóa dữ liệu gửi đi và khóa riêng của mình để giải mã dữ liệu nhận được.

![Thay vì chia sẻ khóa công khai, bạn có thể chia sẻ chứng chỉ. Người sử dụng chứng chỉ có thể xác minh chứng chỉ đến từ bạn bằng cách kiểm tra với cơ quan cấp chứng chỉ đã ký chứng chỉ đó.](../../../../../translated_images/vi/send-message-certificate.9cc576ac1e46b76e.webp)

Một ưu điểm lớn của việc sử dụng chứng chỉ X.509 là chúng có thể được chia sẻ giữa các thiết bị. Bạn có thể tạo một chứng chỉ, tải chứng chỉ đó lên IoT Hub và dùng cho tất cả thiết bị. Khi đó, mỗi thiết bị chỉ cần biết khóa riêng để giải mã các thông điệp nhận được từ IoT Hub.

Chứng chỉ mà thiết bị của bạn dùng để mã hóa các thông điệp gửi đến IoT Hub được Microsoft phát hành. Đây cũng là chứng chỉ được nhiều dịch vụ Azure sử dụng và đôi khi được tích hợp sẵn trong các SDK

> 💁 Hãy nhớ rằng khóa công khai đúng như tên gọi — nó là công khai. Khóa công khai Azure chỉ có thể dùng để mã hóa dữ liệu gửi đến Azure, chứ không thể dùng để giải mã dữ liệu, vì vậy bạn có thể chia sẻ khóa này ở mọi nơi, kể cả trong mã nguồn. Ví dụ: bạn có thể xem khóa này trong [mã nguồn Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Chứng chỉ X.509 có rất nhiều thuật ngữ chuyên môn. Bạn có thể đọc định nghĩa của một số thuật ngữ thường gặp trong [hướng dẫn đơn giản về thuật ngữ chứng chỉ X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Tạo và sử dụng chứng chỉ X.509

Các bước tạo chứng chỉ X.509 là:

1. Tạo một cặp khóa công khai/và khóa riêng. Một trong những thuật toán được sử dụng rộng rãi nhất để tạo cặp khóa công khai/và khóa riêng được gọi là [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Gửi khóa công khai cùng dữ liệu liên quan để được ký, bởi CA hoặc bằng cách tự ký

Azure CLI có các lệnh để tạo danh tính thiết bị mới trong IoT Hub, đồng thời tự động tạo cặp khóa công khai/và khóa riêng cũng như tạo chứng chỉ tự ký.

> 💁 Nếu bạn muốn xem chi tiết các bước thay vì sử dụng Azure CLI, bạn có thể tìm thấy hướng dẫn trong [hướng dẫn Sử dụng OpenSSL để tạo chứng chỉ tự ký trong tài liệu Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Nhiệm vụ — tạo danh tính thiết bị bằng chứng chỉ X.509

1. Chạy lệnh sau để đăng ký danh tính thiết bị mới, đồng thời tự động tạo các khóa và chứng chỉ:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Thay `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Nhiệm vụ — sử dụng chứng chỉ X.509 trong mã thiết bị

Thực hiện theo hướng dẫn phù hợp để kết nối thiết bị IoT với đám mây bằng chứng chỉ X.509:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-x509.md)

---

## 🚀 Thử thách

Có nhiều cách để tạo, quản lý và xóa các dịch vụ Azure như Nhóm tài nguyên và IoT Hub. Một cách là sử dụng [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) — giao diện dựa trên web cung cấp GUI để bạn quản lý các dịch vụ Azure.

Truy cập [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) và khám phá cổng thông tin. Hãy thử tạo một IoT Hub bằng cổng thông tin rồi xóa nó.

**Gợi ý** — khi tạo dịch vụ thông qua cổng thông tin, bạn không cần tạo Nhóm tài nguyên trước; bạn có thể tạo nhóm này trong quá trình tạo dịch vụ. Hãy nhớ xóa nhóm khi hoàn tất!

Bạn có thể tìm thấy nhiều tài liệu, bài hướng dẫn và hướng dẫn sử dụng Azure Portal trong [tài liệu Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Ôn tập và tự học

* Tìm hiểu lịch sử mật mã học trên [trang Lịch sử mật mã học trên Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Tìm hiểu về chứng chỉ X.509 trên [trang X.509 trên Wikipedia](https://wikipedia.org/wiki/X.509).

## Bài tập

[Xây dựng một thiết bị IoT mới](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->