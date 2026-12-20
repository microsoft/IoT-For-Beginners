# Theo dõi vị trí

![Tổng quan bài học dưới dạng sketchnote](../../../../../translated_images/vi/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Câu đố trước bài học

[Câu đố trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Giới thiệu

Quy trình chính để đưa thực phẩm từ nông dân đến người tiêu dùng bao gồm việc xếp các thùng nông sản lên xe tải, tàu thủy, máy bay hoặc các phương tiện vận tải thương mại khác, rồi giao thực phẩm đến một nơi nào đó — trực tiếp cho khách hàng hoặc đến một trung tâm hay nhà kho để xử lý. Toàn bộ quy trình từ đầu đến cuối, từ trang trại đến người tiêu dùng, là một phần của quy trình gọi là *chuỗi cung ứng*. Video dưới đây của Trường Kinh doanh W. P. Carey thuộc Đại học Bang Arizona giải thích chi tiết hơn về khái niệm chuỗi cung ứng và cách quản lý chuỗi cung ứng.

[![Quản lý chuỗi cung ứng là gì? Video của Trường Kinh doanh W. P. Carey thuộc Đại học Bang Arizona](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

Việc bổ sung các thiết bị IoT có thể cải thiện đáng kể chuỗi cung ứng, cho phép bạn quản lý vị trí của hàng hóa, lập kế hoạch vận chuyển và xử lý hàng hóa tốt hơn, đồng thời phản ứng nhanh hơn trước các vấn đề.

Khi quản lý đội xe như xe tải, việc biết vị trí của từng xe vào một thời điểm nhất định sẽ rất hữu ích. Xe có thể được trang bị cảm biến GPS gửi vị trí đến các hệ thống IoT, cho phép chủ xe xác định chính xác vị trí, xem tuyến đường xe đã đi và biết khi nào xe sẽ đến đích. Hầu hết xe hoạt động ngoài vùng phủ sóng Wi-Fi, nên chúng sử dụng mạng di động để gửi loại dữ liệu này. Đôi khi, cảm biến GPS được tích hợp trong các thiết bị IoT phức tạp hơn, chẳng hạn như nhật ký hành trình điện tử. Những thiết bị này theo dõi thời gian xe tải di chuyển để đảm bảo tài xế tuân thủ luật địa phương về giờ làm việc.

Trong bài học này, bạn sẽ tìm hiểu cách theo dõi vị trí của xe bằng Hệ thống Định vị Toàn cầu (GPS) cảm biến.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Xe được kết nối](#connected-vehicles)
* [Tọa độ địa không gian](#geospatial-coordinates)
* [Hệ thống Định vị Toàn cầu (GPS)](#global-positioning-systems-gps)
* [Đọc dữ liệu cảm biến GPS](#read-gps-sensor-data)
* [Dữ liệu GPS NMEA](#nmea-gps-data)
* [Giải mã dữ liệu cảm biến GPS](#decode-gps-sensor-data)

## Xe được kết nối

IoT đang làm thay đổi cách vận chuyển hàng hóa bằng cách tạo ra các đội xe gồm những *xe được kết nối*. Những xe này được kết nối với các hệ thống CNTT trung tâm, gửi thông tin về vị trí và dữ liệu từ các cảm biến khác. Đội xe được kết nối mang lại nhiều lợi ích:

* Theo dõi vị trí — bạn có thể xác định chính xác vị trí của xe bất cứ lúc nào, nhờ đó có thể:

  * Nhận cảnh báo khi xe sắp đến đích để chuẩn bị nhân lực dỡ hàng
  * Tìm các xe bị đánh cắp
  * Kết hợp dữ liệu vị trí và tuyến đường với thông tin giao thông để điều hướng lại xe giữa hành trình
  * Tuân thủ quy định về thuế. Một số quốc gia tính phí xe dựa trên số dặm xe đi trên đường công cộng (chẳng hạn như [phí sử dụng đường bộ RUC của New Zealand](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), vì vậy, biết khi nào xe chạy trên đường công cộng thay vì đường tư nhân giúp tính khoản thuế phải nộp dễ dàng hơn.
  * Biết nơi cần điều động đội bảo trì khi xe gặp sự cố

* Dữ liệu đo từ xa của tài xế — có thể đảm bảo tài xế tuân thủ giới hạn tốc độ, vào cua với tốc độ phù hợp, phanh sớm và hiệu quả, cũng như lái xe an toàn. Xe được kết nối cũng có thể có camera để ghi lại sự cố. Dữ liệu này có thể được liên kết với bảo hiểm, giúp tài xế tốt được hưởng mức phí thấp hơn.

* Tuân thủ giờ làm việc của tài xế — đảm bảo tài xế chỉ lái xe trong số giờ được pháp luật cho phép, dựa trên thời điểm họ bật và tắt động cơ.

Có thể kết hợp các lợi ích này — ví dụ, kết hợp việc tuân thủ giờ làm việc của tài xế với theo dõi vị trí để điều hướng lại nếu tài xế không thể đến đích trong số giờ lái xe được phép. Cũng có thể kết hợp những dữ liệu này với các dữ liệu đo từ xa khác dành riêng cho xe, chẳng hạn như dữ liệu nhiệt độ từ xe tải kiểm soát nhiệt độ, để điều hướng lại xe nếu tuyến đường hiện tại khiến hàng hóa không được duy trì ở nhiệt độ phù hợp.

> 🎓 Logistics là quá trình vận chuyển hàng hóa từ nơi này đến nơi khác, chẳng hạn như từ trang trại đến siêu thị thông qua một hoặc nhiều nhà kho. Nông dân đóng các thùng cà chua, xếp chúng lên xe tải để chở đến một nhà kho trung tâm, rồi chuyển lên chiếc xe tải thứ hai. Xe tải này có thể chở nhiều loại nông sản khác nhau để giao đến siêu thị.

Thành phần cốt lõi của việc theo dõi phương tiện là GPS — các cảm biến có thể xác định chính xác vị trí của chúng ở bất cứ đâu trên Trái Đất. Trong bài học này, bạn sẽ tìm hiểu cách sử dụng cảm biến GPS, bắt đầu với cách xác định một vị trí trên Trái Đất.

## Tọa độ địa không gian

Tọa độ địa không gian được dùng để xác định các điểm trên bề mặt Trái Đất, tương tự như cách tọa độ có thể dùng để vẽ một điểm ảnh trên màn hình máy tính hoặc xác định vị trí các mũi khâu trong tranh thêu chữ thập. Mỗi điểm được xác định bằng một cặp tọa độ. Ví dụ, Khuôn viên Microsoft ở Redmond, Washington, Hoa Kỳ nằm tại tọa độ 47.6423109, -122.1390293.

### Vĩ độ và kinh độ

Trái Đất là một hình cầu — một hình tròn ba chiều. Vì vậy, các điểm được xác định bằng cách chia hình cầu thành 360 độ, giống như hình học của các đường tròn. Vĩ độ đo số độ theo hướng bắc-nam, còn kinh độ đo số độ theo hướng đông-tây.

> 💁 Thực ra không ai biết rõ lý do ban đầu khiến các đường tròn được chia thành 360 độ. Trang Wikipedia về góc [độ (đơn vị) trên Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) đề cập đến một số lý do có thể có.

![Các đường vĩ tuyến từ 90° ở Bắc Cực, 45° ở giữa Bắc Cực và xích đạo, 0° tại xích đạo, -45° ở giữa xích đạo và Nam Cực, đến -90° ở Nam Cực](../../../../../translated_images/vi/latitude-lines.11d8d91dfb2014a5.webp)

Vĩ độ được đo bằng các đường vòng quanh Trái Đất và song song với xích đạo, chia Bắc bán cầu và Nam bán cầu thành mỗi phần 90°. Xích đạo ở 0°, Bắc Cực ở 90°, còn gọi là 90° Bắc, và Nam Cực ở -90°, hay 90° Nam.

Kinh độ được đo bằng số độ về phía đông và phía tây. Kinh tuyến gốc 0° được gọi là *Kinh tuyến gốc*, và được xác định vào năm 1884 là đường nối từ Bắc Cực đến Nam Cực, đi qua [Đài thiên văn Hoàng gia Anh ở Greenwich, Anh](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Các đường kinh tuyến kéo dài từ -180° ở phía tây Kinh tuyến gốc, qua 0° tại Kinh tuyến gốc, đến 180° ở phía đông Kinh tuyến gốc](../../../../../translated_images/vi/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Kinh tuyến là một đường thẳng tưởng tượng đi từ Bắc Cực đến Nam Cực, tạo thành một nửa đường tròn.

Để đo kinh độ của một điểm, bạn đo số độ dọc theo xích đạo từ Kinh tuyến gốc đến kinh tuyến đi qua điểm đó. Kinh độ trải từ -180°, hay 180° Tây, qua 0° tại Kinh tuyến gốc, đến 180°, hay 180° Đông. 180° và -180° chỉ cùng một điểm, gọi là kinh tuyến đối cực hay kinh tuyến thứ 180. Đây là kinh tuyến nằm ở phía đối diện Trái Đất so với Kinh tuyến gốc.

> 💁 Không nên nhầm kinh tuyến đối cực với Đường đổi ngày quốc tế. Hai đường nằm gần cùng một vị trí, nhưng Đường đổi ngày quốc tế không thẳng và uốn theo các ranh giới địa chính trị.

✅ Hãy tìm hiểu: Thử tìm vĩ độ và kinh độ của vị trí hiện tại của bạn.

### Độ, phút và giây so với độ thập phân

Theo truyền thống, số đo vĩ độ và kinh độ được biểu thị bằng hệ đếm lục thập phân, hay hệ cơ số 60. Đây là hệ thống số được người Babylon cổ đại sử dụng khi thực hiện những phép đo và ghi chép đầu tiên về thời gian và khoảng cách. Có lẽ bạn dùng hệ lục thập phân mỗi ngày mà không nhận ra — chia giờ thành 60 phút và phút thành 60 giây.

Kinh độ và vĩ độ được đo bằng độ, phút và giây; một phút bằng 1/60 độ, và một giây bằng 1/60 phút.

Ví dụ, tại xích đạo:

* 1° vĩ độ bằng **111.3 kilômét**
* 1 phút vĩ độ bằng 111.3/60 = **1.855 kilômét**
* 1 giây vĩ độ bằng 1.855/60 = **0.031 kilômét**

Ký hiệu phút là dấu nháy đơn, còn ký hiệu giây là dấu nháy kép. Ví dụ, 2 độ, 17 phút và 43 giây được viết là 2°17'43". Phần lẻ của giây được biểu thị bằng số thập phân; chẳng hạn, nửa giây là 0°0'0.5".

Máy tính không dùng hệ cơ số 60, vì vậy khi sử dụng dữ liệu GPS trong hầu hết các hệ thống máy tính, tọa độ được biểu thị bằng độ thập phân. Ví dụ, 2°17'43" là 2.295277. Thông thường, ký hiệu độ được lược bỏ.

Tọa độ của một điểm luôn được ghi theo thứ tự `latitude, longitude`, vì vậy ví dụ trước về Khuôn viên Microsoft tại 47.6423109,-122.117198 có:

* Vĩ độ là 47.6423109 (47.6423109 độ về phía bắc xích đạo)
* Kinh độ là -122.1390293 (122.1390293 độ về phía tây Kinh tuyến gốc).

![Khuôn viên Microsoft tại 47.6423109,-122.117198](../../../../../translated_images/vi/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Hệ thống Định vị Toàn cầu (GPS)

Các hệ thống GPS sử dụng nhiều vệ tinh quay quanh Trái Đất để xác định vị trí của bạn. Có lẽ bạn đã sử dụng GPS mà không nhận ra — để tìm vị trí của mình trên ứng dụng bản đồ điện thoại như Apple Maps hoặc Google Maps, xem vị trí chuyến xe trong ứng dụng gọi xe như Uber hoặc Lyft, hoặc khi sử dụng hệ thống định vị vệ tinh (sat-nav) trong ô tô.

> 🎓 Các vệ tinh trong hệ thống “định vị vệ tinh” là vệ tinh GPS!

Hệ thống GPS hoạt động bằng cách sử dụng một số vệ tinh gửi tín hiệu chứa vị trí hiện tại của từng vệ tinh cùng dấu thời gian chính xác. Các tín hiệu này được truyền qua sóng vô tuyến và được ăng-ten trong cảm biến GPS thu nhận. Cảm biến GPS phát hiện các tín hiệu này và dùng thời gian hiện tại để đo thời gian tín hiệu truyền từ vệ tinh đến cảm biến. Vì tốc độ sóng vô tuyến không đổi, cảm biến GPS có thể dùng dấu thời gian được gửi đi để tính khoảng cách từ cảm biến đến vệ tinh. Bằng cách kết hợp dữ liệu vị trí nhận được từ ít nhất 3 vệ tinh, cảm biến GPS có thể xác định chính xác vị trí của nó trên Trái Đất.

> 💁 Cảm biến GPS cần có ăng-ten để phát hiện sóng vô tuyến. Ăng-ten tích hợp trên xe tải và ô tô có GPS thường được đặt ở vị trí thu tín hiệu tốt, thường là trên kính chắn gió hoặc nóc xe. Nếu bạn dùng một hệ thống GPS riêng, chẳng hạn như điện thoại thông minh hoặc thiết bị IoT, hãy đảm bảo ăng-ten tích hợp trong hệ thống GPS hoặc điện thoại có thể nhìn rõ bầu trời, ví dụ như khi được gắn trên kính chắn gió.

![Khi biết khoảng cách từ cảm biến đến nhiều vệ tinh, có thể tính được vị trí](../../../../../translated_images/vi/gps-satellites.04acf1148fe25fbf.webp)

Vệ tinh GPS quay quanh Trái Đất chứ không cố định phía trên cảm biến, vì vậy dữ liệu vị trí bao gồm cả độ cao so với mực nước biển, bên cạnh vĩ độ và kinh độ.

Trước đây, quân đội Hoa Kỳ áp đặt giới hạn về độ chính xác của GPS, giới hạn độ chính xác ở khoảng 5 mét. Giới hạn này được gỡ bỏ vào năm 2000, cho phép đạt độ chính xác 30 centimet. Không phải lúc nào cũng đạt được độ chính xác này do tín hiệu có thể bị nhiễu.

✅ Nếu có điện thoại thông minh, hãy mở ứng dụng bản đồ và xem vị trí của bạn chính xác đến mức nào. Điện thoại có thể cần một chút thời gian để phát hiện nhiều vệ tinh và xác định vị trí chính xác hơn.

> 💁 Các vệ tinh có đồng hồ nguyên tử cực kỳ chính xác, nhưng chúng bị lệch 38 micro giây (0.0000038 giây) mỗi ngày so với đồng hồ nguyên tử trên Trái Đất, do thời gian chậm lại khi tốc độ tăng lên như các thuyết tương đối hẹp và tổng quát của Einstein dự đoán — các vệ tinh di chuyển nhanh hơn tốc độ quay của Trái Đất. Độ lệch này đã được dùng để chứng minh các dự đoán của thuyết tương đối hẹp và tổng quát, đồng thời phải được hiệu chỉnh trong thiết kế hệ thống GPS. Theo đúng nghĩa đen, thời gian trôi chậm hơn trên vệ tinh GPS.

Hệ thống GPS đã được nhiều quốc gia và liên minh chính trị phát triển và triển khai, bao gồm Hoa Kỳ, Nga, Nhật Bản, Ấn Độ, EU và Trung Quốc. Cảm biến GPS hiện đại có thể kết nối với hầu hết các hệ thống này để xác định vị trí nhanh và chính xác hơn.

> 🎓 Các nhóm vệ tinh trong mỗi hệ thống triển khai được gọi là chòm vệ tinh.

## Đọc dữ liệu cảm biến GPS

Hầu hết cảm biến GPS gửi dữ liệu GPS qua UART.

> ⚠️ UART đã được đề cập trong [dự án 2, bài học 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Nếu cần, hãy xem lại bài học đó.

Bạn có thể dùng cảm biến GPS trên thiết bị IoT để lấy dữ liệu GPS.

### Bài tập — kết nối cảm biến GPS và đọc dữ liệu GPS

Làm theo hướng dẫn phù hợp để đọc dữ liệu GPS bằng thiết bị IoT của bạn:

* [Arduino — Wio Terminal](wio-terminal-gps-sensor.md)
* [Máy tính một bo mạch — Raspberry Pi](pi-gps-sensor.md)
* [Máy tính một bo mạch — thiết bị ảo](virtual-device-gps-sensor.md)

## Dữ liệu GPS NMEA

Khi chạy mã, bạn có thể thấy đầu ra trông như những ký tự vô nghĩa. Thực ra đây là dữ liệu GPS tiêu chuẩn và tất cả đều có ý nghĩa.

Cảm biến GPS xuất dữ liệu bằng các thông điệp NMEA, theo tiêu chuẩn NMEA 0183. NMEA là từ viết tắt của [Hiệp hội Điện tử Hàng hải Quốc gia](https://www.nmea.org), một tổ chức thương mại có trụ sở tại Hoa Kỳ, đặt ra tiêu chuẩn giao tiếp giữa các thiết bị điện tử hàng hải.

> 💁 Tiêu chuẩn này thuộc sở hữu độc quyền và có giá ít nhất là$2.000 USD, nhưng có đủ thông tin về tiêu chuẩn này trong phạm vi công cộng để phần lớn tiêu chuẩn đã được thiết kế ngược và có thể được sử dụng trong mã nguồn mở cũng như các mã không mang tính thương mại khác.

Các thông điệp này dựa trên văn bản. Mỗi thông điệp gồm một *câu* bắt đầu bằng một `$` ký tự, theo sau là 2 ký tự cho biết nguồn của thông điệp (ví dụ GP cho hệ thống GPS của Hoa Kỳ, GN cho GLONASS, hệ thống GPS của Nga)và 3 ký tự cho biết loại thông điệp. Phần còn lại của thông điệp gồm các trường được phân tách bằng dấu phẩy và kết thúc bằng ký tự xuống dòng.

Một số loại thông điệp có thể nhận được là:

| Loại | Mô tả |
| ---- | ----------- |
| GGA | Dữ liệu định vị GPS, bao gồm vĩ độ, kinh độ và độ cao của cảm biến GPS, cùng với số vệ tinh trong tầm nhìn được dùng để tính toán vị trí này. |
| ZDA | Ngày và giờ hiện tại, bao gồm múi giờ địa phương |
| GSV | Thông tin chi tiết về các vệ tinh trong tầm nhìn — được định nghĩa là các vệ tinh mà cảm biến GPS có thể phát hiện tín hiệu |

> 💁 Dữ liệu GPS bao gồm dấu thời gian, vì vậy nếu cần, thiết bị IoT của bạn có thể lấy thời gian từ cảm biến GPS thay vì dựa vào máy chủ NTP hoặc đồng hồ thời gian thực bên trong.

Thông điệp GGA bao gồm vị trí hiện tại theo định dạng `(dd)dmm.mmmm` định dạng, cùng với một ký tự duy nhất để chỉ hướng. Trong `d` định dạng, phần `m` là độ, còn phần là phút; giây được biểu thị dưới dạng phần thập phân của phút. Ví dụ: 2°17'43" sẽ là 217.716666667 — 2 độ, 17.716666667 phút.

Ký tự chỉ hướng có thể là `N` hoặc `S` đối với vĩ độ để chỉ hướng bắc hoặc nam, và `E` hoặc `W` đối với kinh độ để chỉ hướng đông hoặc tây. Ví dụ, vĩ độ 2°17'43" sẽ có ký tự chỉ hướng là `N`, còn -2°17'43" sẽ có ký tự chỉ hướng là `S`.

Ví dụ — câu NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Phần vĩ độ là `4738.538654,N`, quy đổi thành 47.6423109 theo độ thập phân. `4738.538654` là 47.6423109, và hướng là `N` (bắc), vì vậy đây là vĩ độ dương.

* Phần kinh độ là `12208.341758,W`, quy đổi thành -122.1390293 theo độ thập phân. `12208.341758` là 122.1390293°, và hướng là `W` (tây), vì vậy đây là kinh độ âm.

## Giải mã dữ liệu cảm biến GPS

Thay vì sử dụng dữ liệu NMEA thô, tốt hơn hết là giải mã dữ liệu sang một định dạng hữu ích hơn. Có nhiều thư viện mã nguồn mở giúp bạn trích xuất dữ liệu hữu ích từ các thông điệp NMEA thô.

### Nhiệm vụ - giải mã dữ liệu cảm biến GPS

Thực hiện hướng dẫn phù hợp để giải mã dữ liệu cảm biến GPS bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-gps-decode.md)

---

## 🚀 Thử thách

Tự viết bộ giải mã NMEA! Thay vì dựa vào các thư viện của bên thứ ba để giải mã câu NMEA, bạn có thể tự viết bộ giải mã để trích xuất vĩ độ và kinh độ từ các câu NMEA không?

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Ôn tập và tự học

* Đọc thêm về Tọa độ địa lý trên [trang Hệ tọa độ địa lý trên Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Tìm hiểu về các kinh tuyến gốc trên những thiên thể khác ngoài Trái Đất tại [trang Kinh tuyến gốc trên Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Tìm hiểu về các hệ thống GPS khác nhau của nhiều chính phủ và liên minh chính trị trên thế giới, chẳng hạn như EU, Nhật Bản, Nga, Ấn Độ và Hoa Kỳ.

## Bài tập

[Tìm hiểu về các dữ liệu GPS khác](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->