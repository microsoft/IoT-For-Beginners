# Tương tác với thế giới vật lý bằng cảm biến và bộ truyền động

![Tổng quan bài học dưới dạng sketchnote](../../../../../translated_images/vi/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote do [Nitya Narasimhan](https://github.com/nitya)thực hiện. Nhấp vào hình để xem phiên bản lớn hơn.

Bài học này được giảng trong khuôn khổ [loạt bài Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Bài học được chia thành 2 video: một bài học dài 1 giờ và một buổi hỏi đáp kéo dài 1 giờ, đi sâu hơn vào một số phần của bài học và trả lời câu hỏi.

[![Bài 3: Tương tác với thế giới vật lý bằng cảm biến và bộ truyền động](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Bài 3: Tương tác với thế giới vật lý bằng cảm biến và bộ truyền động - Giờ hỏi đáp](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Nhấp vào các hình phía trên để xem video

## Bài trắc nghiệm trước bài học

[Bài trắc nghiệm trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Giới thiệu

Bài học này giới thiệu hai khái niệm quan trọng đối với thiết bị IoT của bạn: cảm biến và bộ truyền động. Bạn cũng sẽ thực hành với cả hai, thêm cảm biến ánh sáng vào dự án IoT của mình, sau đó thêm một đèn LED được điều khiển theo mức ánh sáng để tạo ra một chiếc đèn ngủ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Cảm biến là gì?](#what-are-sensors)
* [Sử dụng cảm biến](#use-a-sensor)
* [Các loại cảm biến](#sensor-types)
* [Bộ truyền động là gì?](#what-are-actuators)
* [Sử dụng bộ truyền động](#use-an-actuator)
* [Các loại bộ truyền động](#actuator-types)

## Cảm biến là gì?

Cảm biến là thiết bị phần cứng cảm nhận thế giới vật lý — tức là chúng đo một hoặc nhiều thuộc tính xung quanh rồi gửi thông tin đến thiết bị IoT. Có rất nhiều loại cảm biến vì có vô số thứ có thể đo được, từ các thuộc tính tự nhiên như nhiệt độ không khí đến các tương tác vật lý như chuyển động.

Một số cảm biến phổ biến gồm:

* Cảm biến nhiệt độ — cảm nhận nhiệt độ không khí hoặc nhiệt độ của môi trường mà chúng được nhúng vào. Với người chơi nghiệp dư và nhà phát triển, các cảm biến này thường được kết hợp với cảm biến áp suất không khí và độ ẩm trong cùng một thiết bị.
* Nút bấm — phát hiện khi được nhấn.
* Cảm biến ánh sáng — phát hiện mức ánh sáng, có thể chuyên dùng cho một số màu nhất định, tia UV, tia hồng ngoại hoặc ánh sáng nhìn thấy nói chung.
* Máy ảnh — ghi nhận hình ảnh trực quan của thế giới bằng cách chụp ảnh hoặc truyền phát video.
* Gia tốc kế — cảm nhận chuyển động theo nhiều hướng.
* Micrô — cảm nhận âm thanh, từ mức âm thanh nói chung đến âm thanh định hướng.

✅ Hãy tìm hiểu thêm. Điện thoại của bạn có những cảm biến nào?

Tất cả cảm biến đều có một điểm chung: chúng chuyển đổi những gì cảm nhận được thành tín hiệu điện mà thiết bị IoT có thể diễn giải. Cách diễn giải tín hiệu điện này tùy thuộc vào cảm biến cũng như giao thức truyền thông được dùng để giao tiếp với thiết bị IoT.

## Sử dụng cảm biến

Làm theo hướng dẫn phù hợp bên dưới để thêm cảm biến vào thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-sensor.md)
* [Máy tính bo mạch đơn - Thiết bị ảo](virtual-device-sensor.md)

## Các loại cảm biến

Cảm biến có thể là cảm biến tương tự hoặc cảm biến số.

### Cảm biến tương tự

Một số cảm biến cơ bản nhất là cảm biến tương tự. Các cảm biến này nhận điện áp từ thiết bị IoT, các thành phần của cảm biến điều chỉnh điện áp đó, rồi điện áp đầu ra từ cảm biến được đo để xác định giá trị cảm biến.

> 🎓 Điện áp là đại lượng đo lực đẩy dòng điện từ nơi này đến nơi khác, chẳng hạn từ cực dương của pin đến cực âm. Ví dụ, một viên pin AA tiêu chuẩn có điện áp 1.5V (V là ký hiệu của vôn) và có thể đẩy dòng điện với điện áp 1.5V từ cực dương sang cực âm. Các thiết bị phần cứng điện khác nhau cần mức điện áp khác nhau để hoạt động. Ví dụ, đèn LED có thể phát sáng ở mức 2–3V, nhưng bóng đèn sợi đốt 100W cần 240V. Bạn có thể đọc thêm về điện áp trên [trang Điện áp trên Wikipedia](https://wikipedia.org/wiki/Voltage).

Một ví dụ về loại này là chiết áp. Đây là một núm xoay có thể xoay giữa hai vị trí, và cảm biến đo góc xoay.

![Chiết áp đặt ở vị trí giữa, nhận 5 vôn và cho điện áp đầu ra 3.8 vôn](../../../../../translated_images/vi/potentiometer.35a348b9ce22f6ec.webp)

Thiết bị IoT sẽ gửi tín hiệu điện có điện áp nhất định đến chiết áp, chẳng hạn như 5 vôn (5V). Khi điều chỉnh chiết áp, điện áp đầu ra ở phía bên kia sẽ thay đổi. Hãy hình dung một chiết áp có núm được đánh dấu từ 0 đến [11](https://wikipedia.org/wiki/Up_to_eleven), chẳng hạn như núm âm lượng trên bộ khuếch đại. Khi chiết áp ở vị trí tắt hoàn toàn (0) thì đầu ra là 0V (0 vôn) sẽ được cấp ra. Khi nó ở vị trí bật hoàn toàn (11), 5V (5 vôn) sẽ được cấp ra.

> 🎓 Đây là cách giải thích đơn giản hóa; bạn có thể đọc thêm về chiết áp và điện trở biến đổi trên [trang Wikipedia về chiết áp](https://wikipedia.org/wiki/Potentiometer).

Sau đó, thiết bị IoT đọc điện áp đầu ra từ cảm biến và có thể phản hồi theo giá trị đó. Tùy thuộc vào cảm biến, điện áp này có thể là một giá trị tùy ý hoặc tương ứng với một đơn vị tiêu chuẩn. Ví dụ, cảm biến nhiệt độ tương tự dựa trên một [điện trở nhiệt](https://wikipedia.org/wiki/Thermistor) sẽ thay đổi điện trở theo nhiệt độ. Sau đó, điện áp đầu ra có thể được chuyển đổi thành nhiệt độ theo Kelvin, rồi tương ứng thành °C hoặc °F bằng các phép tính trong mã.

✅ Theo bạn, điều gì sẽ xảy ra nếu cảm biến trả về điện áp cao hơn điện áp đã được cấp vào (ví dụ như điện áp từ nguồn điện bên ngoài)? ⛔️ ĐỪNG thử điều này.

#### Chuyển đổi tương tự sang số

Thiết bị IoT là thiết bị số — chúng không thể làm việc với giá trị tương tự, mà chỉ làm việc với số 0 và 1. Vì vậy, giá trị từ cảm biến tương tự cần được chuyển đổi thành tín hiệu số trước khi xử lý. Nhiều thiết bị IoT có bộ chuyển đổi tương tự sang số (ADC) để chuyển đổi đầu vào tương tự thành biểu diễn số của giá trị đó. Cảm biến cũng có thể sử dụng ADC thông qua một bo mạch kết nối. Ví dụ, trong hệ sinh thái Seeed Grove dùng với Raspberry Pi, cảm biến tương tự được kết nối với các cổng cụ thể trên một bo mạch mở rộng (hat) gắn trên Pi và nối với các chân GPIO của Pi. Bo mạch mở rộng này có ADC để chuyển điện áp thành tín hiệu số, rồi gửi tín hiệu ra các chân GPIO của Pi.

Hãy tưởng tượng bạn có một cảm biến ánh sáng tương tự được nối với thiết bị IoT sử dụng 3.3V và cho giá trị 1V. Giá trị 1V này chẳng có ý nghĩa gì trong thế giới số, nên cần được chuyển đổi. Điện áp sẽ được chuyển thành giá trị tương tự theo thang đo tùy thuộc vào thiết bị và cảm biến. Một ví dụ là cảm biến ánh sáng Seeed Grove, có đầu ra từ 0 đến 1,023. Với cảm biến này chạy ở mức 3.3V, điện áp đầu ra 1V tương ứng với giá trị 300. Thiết bị IoT không thể xử lý 300 dưới dạng giá trị tương tự, vì vậy giá trị này sẽ được chuyển đổi thành `0000000100101100`, biểu diễn nhị phân của 300 bởi bo mạch mở rộng Grove. Sau đó, thiết bị IoT sẽ xử lý giá trị này.

✅ Nếu bạn chưa biết về hệ nhị phân, hãy tìm hiểu một chút về cách biểu diễn số bằng các số 0 và 1. Bài học giới thiệu về hệ nhị phân của [BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) là một điểm khởi đầu tuyệt vời.

Xét về lập trình, tất cả việc này thường được xử lý bởi các thư viện đi kèm với cảm biến, vì vậy bạn không cần tự lo việc chuyển đổi. Với cảm biến ánh sáng Grove, bạn sẽ dùng thư viện Python và gọi `light` thuộc tính, hoặc dùng thư viện Arduino và gọi `analogRead` để nhận giá trị 300.

### Cảm biến số

Giống như cảm biến tương tự, cảm biến số phát hiện thế giới xung quanh thông qua những thay đổi về điện áp. Điểm khác biệt là chúng xuất ra tín hiệu số, bằng cách chỉ đo hai trạng thái hoặc sử dụng ADC tích hợp. Cảm biến số ngày càng phổ biến, giúp tránh phải dùng ADC trên bo mạch kết nối hoặc ngay trên thiết bị IoT.

Cảm biến số đơn giản nhất là nút bấm hoặc công tắc. Cảm biến này có hai trạng thái: bật hoặc tắt.

![Nút bấm được cấp 5 vôn. Khi không được nhấn, nó trả về 0 vôn; khi được nhấn, nó trả về 5 vôn](../../../../../translated_images/vi/button.eadb560b77ac45e5.webp)

Các chân trên thiết bị IoT, chẳng hạn như chân GPIO, có thể đo trực tiếp tín hiệu này dưới dạng 0 hoặc 1. Nếu điện áp được cấp vào bằng điện áp đầu ra, giá trị đọc được là 1; nếu không, giá trị đọc được là 0. Không cần chuyển đổi tín hiệu vì giá trị chỉ có thể là 1 hoặc 0.

> 💁 Điện áp không bao giờ chính xác tuyệt đối, đặc biệt vì các thành phần trong cảm biến có một mức điện trở nhất định, nên thường có dung sai. Ví dụ, các chân GPIO trên Raspberry Pi hoạt động ở mức 3.3V và đọc tín hiệu đầu ra trên 1.8V là 1, dưới 1.8V là 0.

* Điện áp 3.3V được cấp vào nút bấm. Nút đang tắt nên đầu ra là 0V, cho giá trị 0
* Điện áp 3.3V được cấp vào nút bấm. Nút đang bật nên đầu ra là 3.3V, cho giá trị 1

Các cảm biến số phức tạp hơn sẽ đọc giá trị tương tự, rồi chuyển đổi chúng thành tín hiệu số bằng ADC tích hợp. Ví dụ, cảm biến nhiệt độ số vẫn sử dụng cặp nhiệt điện giống như cảm biến tương tự và vẫn đo sự thay đổi điện áp do điện trở của cặp nhiệt điện ở nhiệt độ hiện tại gây ra. Thay vì trả về giá trị tương tự và phụ thuộc vào thiết bị hoặc bo mạch kết nối để chuyển đổi thành tín hiệu số, ADC tích hợp trong cảm biến sẽ chuyển đổi giá trị đó rồi gửi đến thiết bị IoT dưới dạng một chuỗi số 0 và 1. Các số 0 và 1 này được gửi theo cách giống như tín hiệu số của nút bấm, trong đó 1 tương ứng với toàn bộ điện áp và 0 tương ứng với 0V.

![Cảm biến nhiệt độ số chuyển đổi số đo tương tự thành dữ liệu nhị phân, với 0 là 0 vôn và 1 là 5 vôn, trước khi gửi đến thiết bị IoT](../../../../../translated_images/vi/temperature-as-digital.85004491b977bae1.webp)

Việc gửi dữ liệu số cho phép cảm biến trở nên phức tạp hơn và gửi dữ liệu chi tiết hơn, thậm chí cả dữ liệu được mã hóa đối với các cảm biến cần bảo mật. Một ví dụ là máy ảnh. Đây là cảm biến ghi lại hình ảnh rồi gửi hình ảnh đó dưới dạng dữ liệu số, thường ở định dạng nén như JPEG, để thiết bị IoT đọc. Máy ảnh thậm chí có thể truyền phát video bằng cách ghi lại hình ảnh rồi gửi từng khung hình hoàn chỉnh hoặc một luồng video đã nén.

## Bộ truyền động là gì?

Bộ truyền động trái ngược với cảm biến — chúng chuyển đổi tín hiệu điện từ thiết bị IoT thành tương tác với thế giới vật lý, chẳng hạn như phát sáng, phát âm thanh hoặc làm động cơ chuyển động.

Một số bộ truyền động phổ biến gồm:

* Đèn LED — phát sáng khi được bật
* Loa — phát ra âm thanh dựa trên tín hiệu nhận được, từ còi báo đơn giản đến loa có thể phát nhạc
* Động cơ bước — chuyển đổi tín hiệu thành một góc quay xác định, chẳng hạn như xoay núm 90°
* Rơ-le — công tắc có thể được bật hoặc tắt bằng tín hiệu điện. Chúng cho phép điện áp thấp từ thiết bị IoT bật các mức điện áp cao hơn.
* Màn hình — đây là những bộ truyền động phức tạp hơn, hiển thị thông tin trên màn hình gồm nhiều đoạn. Màn hình có đủ loại, từ màn hình LED đơn giản đến màn hình video độ phân giải cao.

✅ Hãy tìm hiểu thêm. Điện thoại của bạn có những bộ truyền động nào?

## Sử dụng bộ truyền động

Làm theo hướng dẫn phù hợp bên dưới để thêm một bộ truyền động được điều khiển bằng cảm biến vào thiết bị IoT của bạn, qua đó tạo ra một chiếc đèn ngủ IoT. Thiết bị sẽ thu thập mức ánh sáng từ cảm biến ánh sáng và sử dụng đèn LED làm bộ truyền động để phát sáng khi mức ánh sáng được phát hiện quá thấp.

![Sơ đồ lưu đồ của bài tập cho thấy mức ánh sáng được đọc và kiểm tra, sau đó đèn LED được điều khiển](../../../../../translated_images/vi/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-actuator.md)
* [Máy tính bo mạch đơn - Thiết bị ảo](virtual-device-actuator.md)

## Các loại bộ truyền động

Giống như cảm biến, bộ truyền động có thể là loại tương tự hoặc loại số.

### Bộ truyền động tương tự

Bộ truyền động tương tự nhận tín hiệu tương tự và chuyển đổi tín hiệu đó thành một dạng tương tác nào đó, trong đó tương tác thay đổi tùy theo điện áp được cấp.

Một ví dụ là đèn có thể điều chỉnh độ sáng, chẳng hạn như loại đèn bạn có thể dùng trong nhà. Điện áp cấp cho đèn sẽ quyết định độ sáng của đèn.

![Đèn được điều chỉnh sáng yếu ở điện áp thấp và sáng hơn ở điện áp cao](../../../../../translated_images/vi/dimmable-light.9ceffeb195dec1a8.webp)

Cũng như với cảm biến, thiết bị IoT thực tế hoạt động bằng tín hiệu số, không phải tín hiệu tương tự. Điều này có nghĩa là để gửi tín hiệu tương tự, thiết bị IoT cần một bộ chuyển đổi số sang tương tự (DAC), đặt trực tiếp trên thiết bị IoT hoặc trên bo mạch kết nối. Bộ chuyển đổi này sẽ chuyển các số 0 và 1 từ thiết bị IoT thành điện áp tương tự mà bộ truyền động có thể sử dụng.

✅ Bạn nghĩ điều gì sẽ xảy ra nếu thiết bị IoT gửi điện áp cao hơn mức bộ truyền động có thể chịu được?
⛔️ ĐỪNG thử điều này.

#### Điều chế độ rộng xung

Một cách khác để chuyển đổi tín hiệu số từ thiết bị IoT thành tín hiệu tương tự là điều chế độ rộng xung. Cách này bao gồm việc gửi nhiều xung số ngắn, hoạt động như thể chúng là tín hiệu tương tự.

Ví dụ, bạn có thể dùng PWM để điều khiển tốc độ của động cơ.

Hãy tưởng tượng bạn đang điều khiển một động cơ dùng nguồn 5V. Bạn gửi một xung ngắn đến động cơ, chuyển điện áp lên mức cao (5V) trong hai phần trăm giây (0.02s). Trong khoảng thời gian đó, động cơ có thể quay một phần mười vòng, hay 36°. Sau đó, tín hiệu tạm dừng trong hai phần trăm giây (0.02s), gửi tín hiệu mức thấp (0V). Mỗi chu kỳ bật rồi tắt kéo dài 0.04s. Sau đó chu kỳ lặp lại.

![Điều chế độ rộng xung làm động cơ quay ở tốc độ 150 RPM](../../../../../translated_images/vi/pwm-motor-150rpm.83347ac04ca38482.webp)

Điều này có nghĩa là trong một giây, bạn có 25 xung 5V kéo dài 0.02s làm động cơ quay, mỗi xung được tiếp nối bằng khoảng dừng 0.02s ở mức 0V, khi động cơ không quay. Mỗi xung làm động cơ quay một phần mười vòng, nghĩa là động cơ hoàn thành 2.5 vòng mỗi giây. Bạn đã dùng tín hiệu số để làm động cơ quay 2.5 vòng mỗi giây, hay 150 [vòng mỗi phút](https://wikipedia.org/wiki/Revolutions_per_minute) (một đơn vị đo vận tốc quay không theo tiêu chuẩn).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Khi tín hiệu PWM ở trạng thái bật một nửa thời gian và tắt một nửa thời gian, nó được gọi là [chu kỳ công tác 50%](https://wikipedia.org/wiki/Duty_cycle). Chu kỳ công tác được đo bằng tỷ lệ phần trăm thời gian tín hiệu ở trạng thái bật so với trạng thái tắt.

![Điều chế độ rộng xung làm động cơ quay ở tốc độ 75 RPM](../../../../../translated_images/vi/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Bạn có thể thay đổi tốc độ động cơ bằng cách thay đổi độ dài của các xung. Ví dụ, với cùng động cơ, bạn có thể giữ nguyên thời gian chu kỳ là 0.04s, giảm một nửa xung bật xuống còn 0.01s và tăng xung tắt lên 0.03s. Bạn vẫn có cùng số xung mỗi giây (25), nhưng mỗi xung bật chỉ dài bằng một nửa. Một xung dài bằng một nửa chỉ làm động cơ quay một phần hai mươi vòng; với 25 xung mỗi giây, động cơ sẽ hoàn thành 1.25 vòng mỗi giây, hay 75rpm. Bằng cách thay đổi tốc độ xung của tín hiệu số, bạn đã giảm một nửa tốc độ của động cơ tương tự.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Làm thế nào để động cơ quay trơn tru, đặc biệt là ở tốc độ thấp? Bạn sẽ dùng một số ít xung dài với khoảng dừng dài hay nhiều xung rất ngắn với khoảng dừng rất ngắn?

> 💁 Một số cảm biến cũng dùng PWM để chuyển đổi tín hiệu tương tự thành tín hiệu số.

> 🎓 Bạn có thể đọc thêm về điều chế độ rộng xung trên [trang Wikipedia về điều chế độ rộng xung](https://wikipedia.org/wiki/Pulse-width_modulation).

### Bộ truyền động số

Giống như cảm biến số, bộ truyền động số có hai trạng thái được điều khiển bằng điện áp cao hoặc thấp, hoặc được tích hợp DAC để có thể chuyển đổi tín hiệu số thành tín hiệu tương tự.

Một bộ truyền động số đơn giản là đèn LED. Khi thiết bị gửi tín hiệu số 1, điện áp cao được gửi đến và làm đèn LED sáng. Khi tín hiệu số 0 được gửi đi, điện áp giảm xuống 0V và đèn LED tắt.

![Đèn LED tắt ở mức 0 volt và bật ở mức 5V](../../../../../translated_images/vi/led.ec6d94f66676a174.webp)

✅ Bạn có thể nghĩ ra bộ truyền động hai trạng thái đơn giản nào khác? Một ví dụ là cuộn dây điện từ, một nam châm điện có thể được kích hoạt để làm những việc như di chuyển chốt cửa để khóa/hoặc mở khóa cửa.

Các bộ truyền động số tiên tiến hơn, chẳng hạn như màn hình, yêu cầu dữ liệu số phải được gửi theo những định dạng nhất định. Chúng thường đi kèm với các thư viện giúp việc gửi đúng dữ liệu để điều khiển chúng dễ dàng hơn.

---

## 🚀 Thử thách

Thử thách trong hai bài học trước là liệt kê càng nhiều thiết bị IoT trong nhà, trường học hoặc nơi làm việc của bạn càng tốt, rồi xác định xem chúng được xây dựng dựa trên vi điều khiển, máy tính bo mạch đơn hay kết hợp cả hai.

Với mỗi thiết bị bạn đã liệt kê, chúng được kết nối với những cảm biến và bộ truyền động nào? Mục đích của từng cảm biến và bộ truyền động kết nối với các thiết bị này là gì?

## Bài trắc nghiệm sau bài giảng

[Bài trắc nghiệm sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Ôn tập & Tự học

* Đọc về điện và mạch điện trên [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Đọc về các loại cảm biến nhiệt độ khác nhau trong [hướng dẫn về cảm biến nhiệt độ của Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Đọc về đèn LED trên [trang Wikipedia về đèn LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Bài tập

[Tìm hiểu về cảm biến và bộ truyền động](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->