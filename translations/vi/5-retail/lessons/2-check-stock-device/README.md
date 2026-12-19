# Kiểm tra hàng tồn kho từ thiết bị IoT

![Tổng quan bài học bằng hình minh họa](../../../../../translated_images/vi/lesson-20.0211df9551a8abb3.webp)

> Hình minh họa của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Giới thiệu

Trong bài học trước, bạn đã tìm hiểu về những cách sử dụng khác nhau của tính năng phát hiện đối tượng trong lĩnh vực bán lẻ. Bạn cũng đã học cách huấn luyện bộ phát hiện đối tượng để nhận diện hàng tồn kho. Trong bài học này, bạn sẽ tìm hiểu cách sử dụng bộ phát hiện đối tượng từ thiết bị IoT để đếm hàng tồn kho.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Đếm hàng tồn kho](#stock-counting)
* [Gọi bộ phát hiện đối tượng từ thiết bị IoT](#call-your-object-detector-from-your-iot-device)
* [Hộp giới hạn](#bounding-boxes)
* [Huấn luyện lại mô hình](#retrain-the-model)
* [Đếm hàng tồn kho](#count-stock)

> 🗑 Đây là bài học cuối cùng trong dự án này. Vì vậy, sau khi hoàn thành bài học và bài tập, đừng quên dọn dẹp các dịch vụ đám mây của bạn. Bạn sẽ cần những dịch vụ này để hoàn thành bài tập, vì vậy hãy nhớ hoàn thành bài tập trước.
>
> Nếu cần hướng dẫn cách thực hiện, hãy tham khảo [hướng dẫn dọn dẹp dự án](../../../clean-up.md) .

## Đếm hàng tồn kho

Bộ phát hiện đối tượng có thể được dùng để kiểm tra hàng tồn kho, bằng cách đếm số lượng hoặc đảm bảo hàng hóa nằm đúng vị trí. Có thể triển khai các thiết bị IoT có camera khắp cửa hàng để theo dõi hàng tồn kho, bắt đầu từ những khu vực trọng điểm cần bổ sung hàng, chẳng hạn như nơi trưng bày số lượng nhỏ các mặt hàng giá trị cao.

Ví dụ: nếu camera hướng vào một bộ kệ có thể chứa 8 lon tương cà, nhưng bộ phát hiện đối tượng chỉ phát hiện được 7 lon, nghĩa là còn thiếu một lon và cần bổ sung.

![7 lon tương cà trên kệ, 4 lon ở hàng trên cùng, 3 lon ở trên](../../../../../translated_images/vi/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Trong hình trên, bộ phát hiện đối tượng đã phát hiện 7 lon tương cà trên chiếc kệ có thể chứa 8 lon. Thiết bị IoT không chỉ có thể gửi thông báo cần bổ sung hàng mà còn có thể cho biết vị trí của món hàng bị thiếu — thông tin quan trọng nếu bạn dùng robot để bổ sung hàng lên kệ.

> 💁 Tùy vào cửa hàng và mức độ phổ biến của mặt hàng, có lẽ sẽ không cần bổ sung hàng nếu chỉ thiếu 1 lon. Bạn cần xây dựng một thuật toán xác định thời điểm bổ sung hàng dựa trên sản phẩm, khách hàng và các tiêu chí khác.

✅ Bạn có thể kết hợp tính năng phát hiện đối tượng và robot trong những tình huống nào khác?

Đôi khi hàng hóa không phù hợp lại nằm trên kệ. Điều này có thể do nhân viên xếp hàng nhầm, hoặc khách hàng đổi ý sau khi mua và đặt món hàng trở lại chỗ trống đầu tiên tìm thấy. Với mặt hàng không dễ hỏng như đồ hộp, đây chỉ là điều bất tiện. Nhưng nếu là mặt hàng dễ hỏng như thực phẩm đông lạnh hoặc ướp lạnh, sản phẩm có thể không còn bán được vì không thể biết món hàng đã ở ngoài tủ đông bao lâu.

Có thể dùng tính năng phát hiện đối tượng để phát hiện những món hàng không đúng vị trí, rồi cảnh báo cho người hoặc robot đưa món hàng về đúng chỗ ngay khi phát hiện.

![Một lon ngô non bị đặt nhầm trên kệ tương cà](../../../../../translated_images/vi/stock-rogue-corn.be1f3ada8c457854.webp)

Trong hình trên, một lon ngô non đã được đặt trên kệ cạnh các lon tương cà. Bộ phát hiện đối tượng đã phát hiện lon này, cho phép thiết bị IoT thông báo cho người hoặc robot đưa lon về đúng vị trí.

## Gọi bộ phát hiện đối tượng từ thiết bị IoT

Bạn có thể gọi bộ phát hiện đối tượng đã huấn luyện trong bài học trước từ thiết bị IoT.

### Bài tập - phát hành một lần lặp của bộ phát hiện đối tượng

Các lần lặp được phát hành từ cổng thông tin Custom Vision.

1. Mở cổng thông tin Custom Vision tại [CustomVision.ai](https://customvision.ai) và đăng nhập nếu bạn chưa mở trang này. Sau đó mở `stock-detector` dự án của bạn.

1. Chọn thẻ **Hiệu suất** trong các tùy chọn ở phía trên

1. Chọn lần lặp mới nhất trong danh sách *Lần lặp* ở bên cạnh

1. Chọn nút **Phát hành** cho lần lặp đó

    ![Nút Phát hành](../../../../../translated_images/vi/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Trong hộp thoại *Phát hành mô hình* , đặt *tài nguyên dự đoán* thành `stock-detector-prediction` tài nguyên bạn đã tạo trong bài học trước. Giữ nguyên tên `Iteration2`, rồi chọn nút **Phát hành** .

1. Sau khi phát hành, chọn nút **URL dự đoán** . Thao tác này sẽ hiển thị thông tin chi tiết về API dự đoán; bạn sẽ cần thông tin này để gọi mô hình từ thiết bị IoT. Phần bên dưới có nhãn *Nếu bạn có tệp hình ảnh*, và đây là thông tin chi tiết bạn cần. Hãy sao chép URL được hiển thị; URL sẽ có dạng như sau:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Trong đó `<location>` là vị trí bạn đã dùng khi tạo tài nguyên Custom Vision, còn `<id>` là một ID dài gồm các chữ cái và chữ số.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/vi/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Khi phát hành một lần lặp mới, lần lặp đó sẽ có tên khác. Bạn nghĩ mình sẽ thay đổi lần lặp mà thiết bị IoT đang sử dụng như thế nào?

### Bài tập - gọi bộ phát hiện đối tượng từ thiết bị IoT

Làm theo hướng dẫn phù hợp bên dưới để sử dụng bộ phát hiện đối tượng từ thiết bị IoT:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị ảo](single-board-computer-object-detector.md)

## Hộp giới hạn

Khi sử dụng bộ phát hiện đối tượng, bạn không chỉ nhận được các đối tượng được phát hiện cùng với thẻ và xác suất của chúng, mà còn nhận được các hộp giới hạn của đối tượng. Những hộp này xác định vị trí mà bộ phát hiện đối tượng đã phát hiện đối tượng với xác suất tương ứng.

> 💁 Hộp giới hạn là một khung xác định vùng chứa đối tượng được phát hiện, tức khung xác định ranh giới của đối tượng.

Kết quả dự đoán trong thẻ **Dự đoán** của Custom Vision có các hộp giới hạn được vẽ trên hình ảnh đã gửi để dự đoán.

![4 lon tương cà trên kệ cùng dự đoán cho 4 đối tượng được phát hiện với tỷ lệ 35,8%, 33,5%, 25,7% và 16,6%](../../../../../translated_images/vi/custom-vision-stock-prediction.942266ab1bcca341.webp)

Trong hình trên, đã phát hiện 4 lon tương cà. Trong kết quả, một hình vuông màu đỏ được phủ lên mỗi đối tượng được phát hiện trong hình ảnh, biểu thị hộp giới hạn của đối tượng đó.

✅ Mở phần dự đoán trong Custom Vision và xem các hộp giới hạn.

Hộp giới hạn được xác định bằng 4 giá trị: top, left, height và width. Các giá trị này nằm trong thang từ 0 đến 1, biểu thị vị trí dưới dạng tỷ lệ phần trăm so với kích thước hình ảnh. Điểm gốc (vị trí 0,0) nằm ở góc trên bên trái hình ảnh. Vì vậy, giá trị top là khoảng cách tính từ mép trên, còn mép dưới của hộp giới hạn bằng giá trị top cộng với height.

![Hộp giới hạn quanh một lon tương cà](../../../../../translated_images/vi/bounding-box.1420a7ea0d3d15f7.webp)

Hình trên rộng 600 pixel và cao 800 pixel. Hộp giới hạn bắt đầu cách mép trên 320 pixel, tương ứng với tọa độ top là 0,4 (800 x 0.4 = 320). Tính từ mép trái, hộp giới hạn bắt đầu cách mép trái 240 pixel, tương ứng với tọa độ left là 0,4 (600 x 0.4 = 240). Hộp giới hạn cao 240 pixel, tương ứng với giá trị height là 0,3 (800 x 0.3 = 240). Hộp giới hạn rộng 120 pixel, tương ứng với giá trị width là 0,2 (600 x 0.2 = 120).

| Tọa độ | Giá trị |
| ---------- | ----: |
| Trên        | 0.4   |
| Trái       | 0.4   |
| Chiều cao     | 0.3   |
| Chiều rộng      | 0.2   |

Việc sử dụng các giá trị tỷ lệ phần trăm từ 0 đến 1 có nghĩa là dù hình ảnh được đổi kích thước thế nào, hộp giới hạn vẫn bắt đầu tại vị trí cách mép trái và mép trên 0,4 chiều dài tương ứng, đồng thời có chiều cao bằng 0,3 và chiều rộng bằng 0,2 kích thước hình ảnh.

Bạn có thể kết hợp hộp giới hạn với xác suất để đánh giá độ chính xác của một lần phát hiện. Ví dụ: bộ phát hiện đối tượng có thể phát hiện nhiều đối tượng chồng lấp lên nhau, chẳng hạn như phát hiện một lon nằm bên trong một lon khác. Mã của bạn có thể kiểm tra các hộp giới hạn, nhận ra điều này là không thể và bỏ qua mọi đối tượng chồng lấp đáng kể với đối tượng khác.

![Hai hộp giới hạn chồng lấp quanh một lon tương cà](../../../../../translated_images/vi/overlap-object-detection.d431e03cae75072a.webp)

Trong ví dụ trên, một hộp giới hạn biểu thị lon tương cà được dự đoán với xác suất 78,3%. Hộp giới hạn thứ hai nhỏ hơn một chút và nằm bên trong hộp đầu tiên, với xác suất 64,3%. Mã của bạn có thể kiểm tra các hộp giới hạn, nhận thấy chúng chồng lấp hoàn toàn và bỏ qua kết quả có xác suất thấp hơn vì không thể có một lon nằm bên trong một lon khác.

✅ Bạn có nghĩ ra tình huống nào mà việc phát hiện một đối tượng bên trong đối tượng khác là hợp lý không?

## Huấn luyện lại mô hình

Cũng như với bộ phân loại hình ảnh, bạn có thể huấn luyện lại mô hình bằng dữ liệu được thiết bị IoT ghi lại. Việc sử dụng dữ liệu thực tế này sẽ đảm bảo mô hình hoạt động tốt khi dùng từ thiết bị IoT.

Khác với bộ phân loại hình ảnh, bạn không thể chỉ gắn thẻ cho hình ảnh. Thay vào đó, bạn cần xem lại từng hộp giới hạn do mô hình phát hiện. Nếu hộp nằm quanh nhầm đối tượng thì cần xóa hộp; nếu hộp ở sai vị trí thì cần điều chỉnh.

### Bài tập - huấn luyện lại mô hình

1. Đảm bảo bạn đã chụp nhiều hình ảnh khác nhau bằng thiết bị IoT.

1. Trong thẻ **Dự đoán** , hãy chọn một hình ảnh. Bạn sẽ thấy các hộp màu đỏ biểu thị hộp giới hạn của những đối tượng được phát hiện.

1. Xem lần lượt từng hộp giới hạn. Trước tiên, hãy chọn hộp; một cửa sổ bật lên sẽ hiển thị thẻ. Dùng các nút điều khiển ở góc hộp giới hạn để điều chỉnh kích thước nếu cần. Nếu thẻ sai, hãy xóa thẻ bằng nút **X** rồi thêm thẻ chính xác. Nếu hộp giới hạn không chứa đối tượng nào, hãy xóa hộp bằng nút thùng rác.

1. Khi hoàn tất, đóng trình chỉnh sửa; hình ảnh sẽ chuyển từ thẻ **Dự đoán** sang thẻ **Hình ảnh huấn luyện** . Lặp lại quy trình này cho tất cả các dự đoán.

1. Dùng nút **Huấn luyện** để huấn luyện lại mô hình. Sau khi huấn luyện xong, hãy phát hành lần lặp và cập nhật thiết bị IoT để sử dụng URL của lần lặp mới.

1. Triển khai lại mã của bạn và kiểm tra thiết bị IoT.

## Đếm hàng tồn kho

Bằng cách kết hợp số lượng đối tượng được phát hiện với các hộp giới hạn, bạn có thể đếm hàng tồn kho trên kệ.

### Bài tập - đếm hàng tồn kho

Làm theo hướng dẫn phù hợp bên dưới để đếm hàng tồn kho bằng kết quả từ bộ phát hiện đối tượng trên thiết bị IoT:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị ảo](single-board-computer-count-stock.md)

---

## 🚀 Thử thách

Bạn có thể phát hiện hàng hóa không đúng vị trí không? Hãy huấn luyện mô hình trên nhiều đối tượng, sau đó cập nhật ứng dụng để cảnh báo nếu phát hiện hàng hóa không đúng vị trí.

Bạn thậm chí có thể tiến xa hơn: phát hiện hàng hóa nằm cạnh nhau trên cùng một kệ và xem liệu có món nào bị đặt nhầm chỗ hay không bằng cách xác định giới hạn cho các hộp giới hạn.

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Ôn tập & Tự học

* Tìm hiểu thêm về cách thiết kế hệ thống phát hiện hàng tồn kho đầu cuối trong [hướng dẫn mẫu phát hiện hết hàng tại biên trên Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Tìm hiểu các cách khác để xây dựng giải pháp bán lẻ đầu cuối kết hợp nhiều dịch vụ IoT và đám mây bằng cách xem [Hậu trường của một giải pháp bán lẻ - Thực hành trực tiếp! video trên YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Bài tập

[Sử dụng bộ phát hiện đối tượng tại biên](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->