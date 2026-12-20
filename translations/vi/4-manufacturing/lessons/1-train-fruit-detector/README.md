# Huấn luyện bộ phát hiện chất lượng trái cây

![Tổng quan bài học bằng sketchnote](../../../../../translated_images/vi/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Video này giới thiệu tổng quan về dịch vụ Azure Custom Vision, một dịch vụ sẽ được đề cập trong bài học này.

[![Custom Vision – Học máy dễ dàng | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Giới thiệu

Sự phát triển gần đây của Trí tuệ nhân tạo (AI) và Học máy (ML) đang mang đến nhiều khả năng cho các nhà phát triển ngày nay. Có thể huấn luyện các mô hình ML để nhận biết nhiều thứ khác nhau trong ảnh, bao gồm cả trái cây chưa chín; khả năng này có thể được ứng dụng trong các thiết bị IoT để giúp phân loại nông sản ngay khi thu hoạch hoặc trong quá trình chế biến tại nhà máy hay nhà kho.

Trong bài học này, bạn sẽ tìm hiểu về phân loại hình ảnh — sử dụng mô hình ML để phân biệt hình ảnh của những vật thể khác nhau. Bạn sẽ học cách huấn luyện bộ phân loại hình ảnh để phân biệt trái cây đạt chất lượng với trái cây không đạt chất lượng, dù còn xanh, quá chín, bị dập hay thối.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Sử dụng AI và ML để phân loại thực phẩm](#using-ai-and-ml-to-sort-food)
* [Phân loại hình ảnh bằng Học máy](#image-classification-via-machine-learning)
* [Huấn luyện bộ phân loại hình ảnh](#train-an-image-classifier)
* [Kiểm tra bộ phân loại hình ảnh](#test-your-image-classifier)
* [Huấn luyện lại bộ phân loại hình ảnh](#retrain-your-image-classifier)

## Sử dụng AI và ML để phân loại thực phẩm

Việc cung cấp thực phẩm cho dân số toàn cầu thật khó khăn, nhất là khi cần giữ giá ở mức mà mọi người đều có thể mua được. Chi phí lớn nhất là nhân công, vì vậy nông dân ngày càng chuyển sang tự động hóa và các công cụ như IoT để giảm chi phí lao động. Thu hoạch thủ công đòi hỏi nhiều nhân công (và thường là công việc nặng nhọc), nên đang được thay thế bằng máy móc, đặc biệt ở các quốc gia giàu có hơn. Dù sử dụng máy móc để thu hoạch giúp tiết kiệm chi phí, nhưng cũng có một nhược điểm: không thể phân loại thực phẩm ngay trong lúc thu hoạch.

Không phải tất cả cây trồng đều chín đồng đều. Ví dụ, trên cây cà chua vẫn có thể còn một số quả xanh khi phần lớn đã sẵn sàng thu hoạch. Dù việc thu hoạch những quả này khi còn xanh là lãng phí, nông dân sẽ dễ dàng và ít tốn kém hơn nếu thu hoạch tất cả bằng máy móc rồi loại bỏ nông sản chưa chín sau đó.

✅ Hãy quan sát các loại trái cây hoặc rau củ khác nhau đang được trồng ở nông trại gần nơi bạn sống hoặc trong vườn nhà, hay trong các cửa hàng. Chúng có cùng độ chín không, hay bạn thấy có sự khác biệt?

Sự phát triển của máy móc thu hoạch tự động đã chuyển công đoạn phân loại nông sản từ nơi thu hoạch về nhà máy. Thực phẩm được đưa trên những băng chuyền dài, nơi các nhóm công nhân kiểm tra nông sản và loại bỏ mọi thứ không đạt tiêu chuẩn chất lượng yêu cầu. Máy móc giúp giảm chi phí thu hoạch, nhưng việc phân loại thực phẩm thủ công vẫn tốn kém.

![Nếu phát hiện cà chua đỏ, quả sẽ tiếp tục di chuyển mà không bị gián đoạn. Nếu phát hiện cà chua xanh, một cần gạt sẽ hất quả vào thùng rác](../../../../../translated_images/vi/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Bước phát triển tiếp theo là sử dụng máy móc để phân loại, được lắp vào máy thu hoạch hoặc đặt trong nhà máy chế biến. Thế hệ máy móc đầu tiên sử dụng cảm biến quang học để nhận biết màu sắc, điều khiển bộ truyền động đẩy cà chua xanh vào thùng rác bằng cần gạt hoặc luồng khí, để cà chua đỏ tiếp tục đi trên hệ thống băng chuyền.

Trong video này, khi cà chua rơi từ băng chuyền này sang băng chuyền khác, những quả cà chua xanh được phát hiện và hất vào thùng bằng cần gạt.

✅ Cần có những điều kiện nào trong nhà máy hoặc ngoài đồng để các cảm biến quang học này hoạt động chính xác?

Những thế hệ máy phân loại mới nhất tận dụng AI và ML, sử dụng các mô hình được huấn luyện để phân biệt nông sản tốt với nông sản kém chất lượng, không chỉ dựa trên khác biệt màu sắc rõ ràng như cà chua xanh và cà chua đỏ mà còn dựa trên những khác biệt tinh tế hơn về hình dáng, có thể cho thấy nông sản bị bệnh hoặc dập.

## Phân loại hình ảnh bằng Học máy

Lập trình truyền thống là khi bạn lấy dữ liệu, áp dụng thuật toán lên dữ liệu đó và nhận được kết quả. Ví dụ, trong dự án trước, bạn lấy tọa độ GPS và một vùng địa lý hàng rào, áp dụng thuật toán do Azure Maps cung cấp và nhận được kết quả cho biết điểm đó nằm bên trong hay bên ngoài vùng hàng rào. Bạn nhập thêm dữ liệu thì sẽ nhận được thêm kết quả.

![Phát triển theo cách truyền thống sử dụng dữ liệu đầu vào và thuật toán để tạo ra kết quả. Học máy sử dụng dữ liệu đầu vào và đầu ra để huấn luyện mô hình; mô hình này có thể nhận dữ liệu đầu vào mới và tạo ra kết quả đầu ra mới](../../../../../translated_images/vi/traditional-vs-ml.5c20c169621fa539.webp)

Học máy đảo ngược quy trình này — bạn bắt đầu với dữ liệu và kết quả đã biết, rồi thuật toán học máy học từ dữ liệu đó. Sau đó, bạn có thể sử dụng thuật toán đã huấn luyện này, gọi là *mô hình học máy* hoặc *mô hình*, để nhập dữ liệu mới và nhận kết quả mới.

> 🎓 Quá trình thuật toán học máy học từ dữ liệu được gọi là *huấn luyện*. Các dữ liệu đầu vào và kết quả đã biết được gọi là *dữ liệu huấn luyện*.

Ví dụ, bạn có thể cung cấp cho mô hình hàng triệu ảnh chuối xanh làm dữ liệu đầu vào huấn luyện, với kết quả huấn luyện được đặt là `unripe`, và hàng triệu ảnh chuối chín làm dữ liệu huấn luyện với kết quả được đặt là `ripe`. Sau đó, thuật toán ML sẽ tạo ra một mô hình dựa trên dữ liệu này. Tiếp theo, bạn đưa cho mô hình một ảnh chuối mới và mô hình sẽ dự đoán quả chuối trong ảnh mới đã chín hay còn xanh.

> 🎓 Kết quả của các mô hình ML được gọi là *dự đoán*

![Hai quả chuối: một quả chín với dự đoán chín 99,7%, chưa chín 0,3%; một quả chưa chín với dự đoán chín 1,4%, chưa chín 98,6%](../../../../../translated_images/vi/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Các mô hình ML không đưa ra câu trả lời nhị phân mà đưa ra xác suất. Ví dụ, mô hình có thể nhận một ảnh chuối và dự đoán rằng quả chuối `ripe` chín với xác suất 99,7% và `unripe` chưa chín với xác suất 0,3%. Sau đó, mã của bạn sẽ chọn dự đoán có xác suất cao nhất và kết luận rằng chuối đã chín.

Mô hình ML dùng để nhận diện hình ảnh như thế này được gọi là *bộ phân loại hình ảnh* — mô hình được cung cấp các hình ảnh đã gắn nhãn, rồi phân loại hình ảnh mới dựa trên những nhãn này.

> 💁 Đây là cách giải thích đơn giản hóa; có nhiều cách huấn luyện mô hình khác không phải lúc nào cũng cần đầu ra được gắn nhãn, chẳng hạn như học không giám sát. Nếu muốn tìm hiểu thêm về ML, hãy xem [ML cho người mới bắt đầu, chương trình học máy gồm 24 bài học](https://aka.ms/ML-beginners).

## Huấn luyện bộ phân loại hình ảnh

Để huấn luyện thành công một bộ phân loại hình ảnh, bạn cần hàng triệu hình ảnh. Hóa ra, khi đã có bộ phân loại hình ảnh được huấn luyện bằng hàng triệu hoặc hàng tỷ hình ảnh đa dạng, bạn có thể sử dụng lại và huấn luyện lại bằng một tập hợp nhỏ hình ảnh mà vẫn đạt kết quả tốt, nhờ quy trình gọi là *học chuyển giao*.

> 🎓 Học chuyển giao là việc chuyển kiến thức từ một mô hình ML hiện có sang mô hình mới dựa trên dữ liệu mới.

Sau khi được huấn luyện với nhiều loại hình ảnh khác nhau, bộ phân loại hình ảnh sẽ nhận biết hình dạng, màu sắc và hoa văn rất tốt. Học chuyển giao cho phép mô hình tận dụng những gì đã học về cách nhận biết các thành phần của hình ảnh để nhận biết những hình ảnh mới.

![Khi đã nhận biết được các hình dạng, bạn có thể kết hợp chúng theo nhiều cách khác nhau để tạo thành một chiếc thuyền hoặc một con mèo](../../../../../translated_images/vi/shapes-to-images.1a309f0ea88dd66f.webp)

Bạn có thể hình dung việc này giống như sách hình khối dành cho trẻ em: khi đã nhận biết được hình bán nguyệt, hình chữ nhật và hình tam giác, bạn có thể nhận ra một chiếc thuyền buồm hoặc một con mèo tùy theo cách sắp xếp các hình này. Bộ phân loại hình ảnh có thể nhận biết các hình dạng, còn học chuyển giao dạy mô hình biết tổ hợp nào tạo thành chiếc thuyền, con mèo — hoặc quả chuối chín.

Có nhiều công cụ có thể giúp bạn thực hiện việc này, bao gồm các dịch vụ trên đám mây có thể giúp huấn luyện mô hình rồi sử dụng mô hình thông qua các API web.

> 💁 Việc huấn luyện các mô hình này đòi hỏi rất nhiều năng lực tính toán, thường nhờ Bộ xử lý đồ họa (GPU). Phần cứng chuyên dụng giúp trò chơi trên Xbox của bạn trông tuyệt đẹp cũng có thể được dùng để huấn luyện mô hình học máy. Nhờ đám mây, bạn có thể thuê thời gian sử dụng các máy tính mạnh có GPU để huấn luyện mô hình, tiếp cận năng lực tính toán cần thiết trong đúng khoảng thời gian bạn cần.

## Custom Vision

Custom Vision là công cụ trên đám mây để huấn luyện bộ phân loại hình ảnh. Công cụ này cho phép bạn huấn luyện bộ phân loại chỉ bằng một số lượng nhỏ hình ảnh. Bạn có thể tải hình ảnh lên qua cổng thông tin web, API web hoặc SDK, đồng thời gán cho mỗi hình ảnh một *thẻ* thể hiện phân loại của hình ảnh đó. Sau đó, bạn huấn luyện mô hình và kiểm tra hiệu quả hoạt động. Khi đã hài lòng với mô hình, bạn có thể phát hành các phiên bản để truy cập qua API web hoặc SDK.

![Logo Azure Custom Vision](../../../../../translated_images/vi/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Bạn có thể huấn luyện mô hình Custom Vision chỉ với 5 hình ảnh cho mỗi loại phân loại, nhưng càng có nhiều hình ảnh thì càng tốt. Bạn có thể đạt kết quả tốt hơn khi có ít nhất 30 hình ảnh.

Custom Vision là một phần trong bộ công cụ AI của Microsoft có tên là Cognitive Services. Đây là các công cụ AI có thể sử dụng mà không cần huấn luyện hoặc chỉ cần huấn luyện một lượng nhỏ. Các công cụ này bao gồm nhận dạng và dịch giọng nói, hiểu ngôn ngữ và phân tích hình ảnh. Chúng có sẵn dưới dạng dịch vụ trên Azure với gói miễn phí.

> 💁 Gói miễn phí là quá đủ để tạo mô hình, huấn luyện mô hình rồi sử dụng trong quá trình phát triển. Bạn có thể đọc về các giới hạn của gói miễn phí trên [trang Giới hạn và hạn ngạch của Custom Vision trong tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Bài tập - tạo tài nguyên dịch vụ nhận thức

Để sử dụng Custom Vision, trước tiên bạn cần tạo hai tài nguyên dịch vụ nhận thức trong Azure bằng Azure CLI: một tài nguyên để huấn luyện Custom Vision và một tài nguyên để dự đoán bằng Custom Vision.

1. Tạo một Nhóm tài nguyên cho dự án này với tên `fruit-quality-detector`

1. Sử dụng lệnh sau để tạo tài nguyên huấn luyện Custom Vision miễn phí:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Thay thế `<location>` bằng vị trí bạn đã dùng khi tạo Nhóm tài nguyên.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Sử dụng `S0` sku nếu bạn đã có tài khoản miễn phí sử dụng bất kỳ dịch vụ Cognitive Services nào.

1. Sử dụng lệnh sau để tạo tài nguyên dự đoán Custom Vision miễn phí:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Thay thế `<location>` bằng vị trí bạn đã dùng khi tạo Nhóm tài nguyên.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Bài tập - tạo dự án bộ phân loại hình ảnh

1. Mở cổng thông tin Custom Vision tại [CustomVision.ai](https://customvision.ai), rồi đăng nhập bằng tài khoản Microsoft mà bạn đã dùng cho tài khoản Azure.

1. Làm theo phần [tạo dự án mới trong hướng dẫn nhanh xây dựng bộ phân loại trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) để tạo một dự án Custom Vision mới. Giao diện người dùng có thể thay đổi và tài liệu này luôn là nguồn tham khảo cập nhật nhất.

    Đặt tên dự án của bạn là `fruit-quality-detector`.

    Khi tạo dự án, hãy nhớ sử dụng `fruit-quality-detector-training` tài nguyên bạn đã tạo trước đó. Chọn loại dự án *Phân loại* , loại phân loại *Đa lớp* và miền *Thực phẩm* .

    ![Cài đặt dự án Custom Vision với tên fruit-quality-detector, không có mô tả, tài nguyên được đặt là fruit-quality-detector-training, loại dự án là phân loại, loại phân loại là đa lớp và miền được đặt là thực phẩm](../../../../../translated_images/vi/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Hãy dành chút thời gian khám phá giao diện người dùng Custom Vision dành cho bộ phân loại hình ảnh của bạn.

### Bài tập - huấn luyện dự án bộ phân loại hình ảnh

Để huấn luyện bộ phân loại hình ảnh, bạn sẽ cần nhiều ảnh trái cây đạt và không đạt chất lượng để gắn nhãn tương ứng, chẳng hạn như chuối vừa chín và chuối quá chín.

> 💁 Các bộ phân loại này có thể phân loại hình ảnh bất kỳ, vì vậy nếu bạn không có sẵn trái cây với chất lượng khác nhau, bạn có thể dùng hai loại trái cây khác nhau, hoặc ảnh mèo và chó!

Tốt nhất, mỗi ảnh chỉ nên có trái cây, với phông nền nhất quán hoặc nhiều phông nền đa dạng. Đảm bảo phông nền không có yếu tố nào đặc trưng cho trái cây chín hay chưa chín.

> 💁 Điều quan trọng là không sử dụng phông nền cụ thể hoặc các vật thể cụ thể không liên quan đến đối tượng được phân loại cho từng nhãn; nếu không, bộ phân loại có thể chỉ dựa vào phông nền để phân loại. Có một bộ phân loại ung thư da được huấn luyện bằng ảnh nốt ruồi bình thường và nốt ruồi ung thư; tất cả ảnh nốt ruồi ung thư đều có thước đặt bên cạnh để đo kích thước. Hóa ra bộ phân loại này có độ chính xác gần 100% trong việc nhận diện thước trong ảnh, chứ không phải nốt ruồi ung thư.

Bộ phân loại hình ảnh hoạt động ở độ phân giải rất thấp. Ví dụ: Custom Vision có thể nhận ảnh huấn luyện và dự đoán có kích thước lên đến 10240x10240, nhưng huấn luyện và chạy mô hình trên ảnh 227x227. Ảnh lớn hơn sẽ được thu nhỏ xuống kích thước này, vì vậy hãy đảm bảo vật thể bạn đang phân loại chiếm phần lớn diện tích ảnh; nếu không, vật thể có thể quá nhỏ trong ảnh nhỏ hơn mà bộ phân loại sử dụng.

1. Thu thập ảnh cho bộ phân loại của bạn. Bạn cần ít nhất 5 ảnh cho mỗi nhãn để huấn luyện bộ phân loại, nhưng càng nhiều càng tốt. Bạn cũng cần thêm một vài ảnh để kiểm tra bộ phân loại. Tất cả ảnh này phải là các ảnh khác nhau của cùng một vật thể. Ví dụ:

    * Chụp ít nhất 7 ảnh của 2 quả chuối chín, mỗi quả từ một vài góc khác nhau (5 ảnh để huấn luyện, 2 ảnh để kiểm tra), nhưng lý tưởng nhất là nhiều hơn.

        ![Ảnh chụp 2 quả chuối khác nhau](../../../../../translated_images/vi/banana-training-images.530eb203346d73bc.webp)

    * Lặp lại quy trình tương tự với 2 quả chuối xanh

    Bạn nên có ít nhất 10 ảnh huấn luyện, trong đó có ít nhất 5 ảnh chuối chín và 5 ảnh chuối xanh, cùng 4 ảnh kiểm tra, gồm 2 ảnh chuối chín và 2 ảnh chuối xanh. Ảnh của bạn phải ở định dạng png hoặc jpeg và có dung lượng dưới 6MB. Ví dụ, nếu tạo ảnh bằng iPhone, ảnh có thể là HEIC độ phân giải cao, nên bạn cần chuyển đổi định dạng và có thể phải thu nhỏ ảnh. Càng nhiều ảnh càng tốt, và bạn nên có số lượng ảnh chuối chín và chuối xanh tương đương nhau.

    Nếu không có cả chuối chín lẫn chuối xanh, bạn có thể dùng các loại trái cây khác hoặc bất kỳ hai đồ vật nào sẵn có. Bạn cũng có thể tìm một số ảnh mẫu trong thư mục [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) về chuối chín và chuối xanh để sử dụng.

1. Làm theo [phần tải lên và gắn thẻ hình ảnh trong hướng dẫn nhanh xây dựng bộ phân loại trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) để tải ảnh huấn luyện lên. Gắn thẻ cho quả chín là `ripe`, còn quả xanh là `unripe`.

    ![Các hộp thoại tải lên hiển thị quá trình tải ảnh chuối chín và chuối xanh lên](../../../../../translated_images/vi/image-upload-bananas.0751639f3815e0ec.webp)

1. Làm theo [phần huấn luyện bộ phân loại trong hướng dẫn nhanh xây dựng bộ phân loại trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) để huấn luyện bộ phân loại hình ảnh bằng những ảnh bạn đã tải lên.

    Bạn sẽ được chọn loại hình huấn luyện. Hãy chọn **Huấn luyện nhanh**.

Sau đó, bộ phân loại sẽ được huấn luyện. Quá trình huấn luyện sẽ mất vài phút.

> 🍌 Nếu bạn quyết định ăn trái cây trong lúc bộ phân loại đang được huấn luyện, hãy đảm bảo trước tiên bạn có đủ ảnh để kiểm tra!

## Kiểm tra bộ phân loại hình ảnh

Sau khi bộ phân loại được huấn luyện, bạn có thể kiểm tra bằng cách cung cấp cho nó một ảnh mới để phân loại.

### Bài tập - kiểm tra bộ phân loại hình ảnh

1. Làm theo [tài liệu kiểm tra mô hình trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) để kiểm tra bộ phân loại hình ảnh. Hãy sử dụng những ảnh kiểm tra bạn đã tạo trước đó, không dùng ảnh đã sử dụng để huấn luyện.

    ![Một quả chuối xanh được dự đoán là chuối xanh với xác suất 98.9%, và là chuối chín với xác suất 1.1%](../../../../../translated_images/vi/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Hãy thử tất cả ảnh kiểm tra bạn có và quan sát các xác suất.

## Huấn luyện lại bộ phân loại hình ảnh

Khi kiểm tra bộ phân loại, kết quả có thể không như bạn mong đợi. Bộ phân loại hình ảnh sử dụng học máy để dự đoán nội dung của ảnh, dựa trên xác suất cho thấy các đặc điểm nhất định trong ảnh khớp với một nhãn cụ thể. Bộ phân loại không hiểu nội dung trong ảnh — nó không biết chuối là gì hay hiểu điều gì khiến một quả chuối khác với một chiếc thuyền. Bạn có thể cải thiện bộ phân loại bằng cách huấn luyện lại nó với những ảnh mà nó phân loại sai.

Mỗi lần bạn đưa ra dự đoán bằng tùy chọn kiểm tra nhanh, ảnh và kết quả sẽ được lưu lại. Bạn có thể dùng những ảnh này để huấn luyện lại mô hình.

### Bài tập - huấn luyện lại bộ phân loại hình ảnh

1. Làm theo [tài liệu sử dụng ảnh đã dự đoán để huấn luyện trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) để huấn luyện lại mô hình, sử dụng thẻ chính xác cho từng ảnh.

1. Sau khi mô hình được huấn luyện lại, hãy kiểm tra bằng các ảnh mới.

---

## 🚀 Thử thách

Bạn nghĩ điều gì sẽ xảy ra nếu dùng ảnh quả dâu tây với mô hình được huấn luyện bằng ảnh chuối, hoặc ảnh một quả chuối bơm hơi, một người mặc bộ đồ chuối, hay thậm chí một nhân vật hoạt hình màu vàng như nhân vật trong The Simpsons?

Hãy thử và xem các dự đoán. Bạn có thể tìm ảnh để thử bằng cách sử dụng [Tìm kiếm hình ảnh Bing](https://www.bing.com/images/trending).

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Ôn tập và tự học

* Khi huấn luyện bộ phân loại, bạn sẽ thấy các giá trị của *Độ chính xác*, *Độ bao phủ*, và *AP* để đánh giá mô hình được tạo ra. Tìm hiểu các giá trị này bằng cách đọc [phần đánh giá bộ phân loại trong hướng dẫn nhanh xây dựng bộ phân loại trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Tìm hiểu cách cải thiện bộ phân loại của bạn trong tài liệu [cách cải thiện mô hình Custom Vision trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Bài tập

[Huấn luyện bộ phân loại của bạn để nhận diện nhiều loại trái cây và rau củ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->