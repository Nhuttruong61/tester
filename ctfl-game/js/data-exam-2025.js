/**
 * ĐỀ THI THỬ ISTQB CTFL v4.0.1 — NĂM 2025 (Cấp 4/6: Bẫy Thuật Ngữ & Phủ Định)
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 * Phân bổ đáp án đúng A/B/C/D đều 10/10/10/10 (25%).
 */
(function (global) {
  'use strict';

  global.CTFL_QUESTIONS_EXAM_2025 = [
  {
    "id": "e25_c1_01",
    "chapter": 1,
    "section": "1.1.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Phát biểu nào sau đây KHÔNG phải là mục tiêu kiểm thử hợp lệ theo giáo trình ISTQB CTFL v4.0.1?",
    "options": [
      "A. Trực tiếp sửa lỗi và đảm bảo mã nguồn vượt qua bộ kiểm tra biên dịch",
      "B. Xây dựng sự tự tin về mức độ chất lượng của đối tượng đang được kiểm thử",
      "C. Kiểm tra xem mọi yêu cầu quy định đã được thực hiện đầy đủ hay chưa",
      "D. Xác minh đối tượng kiểm thử đã hoàn tất và chạy đúng mong đợi các bên"
    ],
    "correct": 0,
    "explanation": "Mục 1.1.1 không bao gồm việc trực tiếp sửa lỗi trong mã nguồn — sửa lỗi thuộc về hoạt động gỡ lỗi (debugging) của lập trình viên chứ không phải mục tiêu kiểm thử.",
    "mnemonic": "Thấy chữ 'Sửa lỗi / Debugging' trong câu hỏi mục tiêu kiểm thử => Loại ngay!"
  },
  {
    "id": "e25_c1_02",
    "chapter": 1,
    "section": "1.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một ứng dụng đặt vé xe chạy mượt mà, tuân thủ 100% từng dòng trong tài liệu đặc tả đã được khách hàng ký duyệt. Tuy nhiên khi ra mắt, người cao tuổi không thể đọc nổi cỡ chữ quá nhỏ nên bỏ dùng ứng dụng. Nhận định nào CHÍNH XÁC?",
    "options": [
      "A. Cả xác minh (verification) lẫn thẩm định (validation) đều thất bại vì người dùng bỏ app",
      "B. Xác minh (verification) đã đạt nhưng thẩm định (validation) chưa đạt nhu cầu thực tế",
      "C. Thẩm định (validation) đã đạt nhưng xác minh (verification) thất bại ở khâu giao diện",
      "D. Đây là lỗi của gỡ lỗi (debugging) vì lập trình viên không tự phóng to cỡ chữ hệ thống"
    ],
    "correct": 1,
    "explanation": "Verification kiểm tra làm đúng theo tài liệu đặc tả (đã đạt 100%). Validation kiểm tra làm đúng thứ phù hợp nhu cầu thực tế người dùng trong môi trường vận hành (chưa đạt vì thiếu tính dễ dùng cho người cao tuổi).",
    "mnemonic": "Đúng tài liệu nhưng sai nhu cầu thật => Verification PASS, Validation FAIL."
  },
  {
    "id": "e25_c1_03",
    "chapter": 1,
    "section": "1.1.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Phát biểu nào sau đây về mối quan hệ giữa kiểm thử (testing) và gỡ lỗi (debugging) là KHÔNG đúng?",
    "options": [
      "A. Kiểm thử tĩnh có thể phát hiện trực tiếp khiếm khuyết mà không cần chạy ứng dụng",
      "B. Sau khi gỡ lỗi sửa xong mã nguồn, kiểm thử xác nhận kiểm tra lại lỗi đã hết",
      "C. Khi kiểm thử tĩnh phát hiện lỗi trong mã, bước kế tiếp là tái hiện hỏng hóc",
      "D. Kiểm thử động giúp kích hoạt hỏng hóc gây ra bởi khiếm khuyết trong phần mềm"
    ],
    "correct": 2,
    "explanation": "Bẫy rất tinh vi! Theo mục 1.1.2, quá trình gỡ lỗi bắt đầu từ tái hiện hỏng hóc CHỈ KHI kiểm thử động kích hoạt failure. Còn khi kiểm thử tĩnh phát hiện trực tiếp khiếm khuyết, KHÔNG có bước tái hiện hỏng hóc (reproduction) — chỉ sửa trực tiếp defect đó.",
    "mnemonic": "Static tìm ra Defect trực tiếp => KHÔNG cần bước tái hiện (Reproduction)!"
  },
  {
    "id": "e25_c1_04",
    "chapter": 1,
    "section": "1.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Điều nào sau đây mô tả SAI về mối quan hệ giữa Sai sót (Error), Khiếm khuyết (Defect), Hỏng hóc (Failure) và Nguyên nhân gốc rễ (Root Cause)?",
    "options": [
      "A. Có những hỏng hóc phát sinh do yếu tố môi trường như bức xạ hay từ trường mạnh",
      "B. Một nguyên nhân gốc rễ có thể dẫn tới nhiều sai sót của con người trong dự án",
      "C. Phân tích nguyên nhân gốc rễ giúp ngăn ngừa các khiếm khuyết tương tự tái diễn",
      "D. Một khiếm khuyết trong mã nguồn chắc chắn sẽ gây ra hỏng hóc khi hệ thống chạy"
    ],
    "correct": 3,
    "explanation": "Bẫy kinh điển! Không phải mọi defect đều gây ra failure khi chạy (ví dụ defect nằm ở nhánh mã chết không bao giờ chạy hoặc điều kiện dữ liệu hiếm khi xảy ra). Ngoài ra, mục 1.2.3 còn xác nhận failure có thể do yếu tố môi trường vật lý.",
    "mnemonic": "Defect có thể 'ngủ yên' mãi mãi; KHÔNG phải defect nào cũng gây failure!"
  },
  {
    "id": "e25_c1_05",
    "chapter": 1,
    "section": "1.3.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một quản lý phát biểu: 'Nhóm ta đã chạy 250 test case bao phủ đủ mọi luồng chính và không thấy lỗi nghiêm trọng nào, vậy hệ thống chắc chắn đã sạch lỗi 100%!' Phát biểu này trực tiếp trái ngược với cặp nguyên lý nào?",
    "options": [
      "A. Nghịch lý thuốc trừ sâu và Kiểm thử phụ thuộc vào ngữ cảnh dự án",
      "B. Chứng minh hiện diện lỗi và Không thể kiểm thử vét cạn",
      "C. Không thể kiểm thử vét cạn và Sự phân cụm lỗi tại mô-đun cốt lõi",
      "D. Kiểm thử sớm và Sự phân cụm khiếm khuyết theo mô hình Pareto"
    ],
    "correct": 1,
    "explanation": "Nguyên lý 1 khẳng định kiểm thử chỉ chứng minh sự hiện diện của lỗi chứ không thể chứng minh không còn lỗi; Nguyên lý 2 khẳng định không thể kiểm thử vét cạn mọi tổ hợp đầu vào (nên không thể cam kết sạch lỗi 100%).",
    "mnemonic": "Cam kết 'sạch lỗi 100%' = vi phạm Nguyên lý 1 (Hiện diện) & Nguyên lý 2 (Vét cạn)."
  },
  {
    "id": "e25_c1_06",
    "chapter": 1,
    "section": "1.4.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Hoạt động nào sau đây là ví dụ của 'Giám sát kiểm thử' (Test monitoring) thay vì 'Kiểm soát kiểm thử' (Test control)?",
    "options": [
      "A. Đề xuất dời lịch phát hành thêm 3 ngày do chưa đạt đủ tiêu chí thoát đề ra",
      "B. Điều chuyển 2 nhân sự sang kiểm thử mô-đun thanh toán đang chậm tiến độ nhiều ngày",
      "C. Thu thập tỷ lệ thực thi ca kiểm thử hằng ngày và so sánh với kế hoạch đã duyệt",
      "D. Sắp xếp lại thứ tự ưu tiên bộ hồi quy để tập trung vào vùng rủi ro cao trước"
    ],
    "correct": 2,
    "explanation": "Test monitoring = liên tục thu thập, đo đạc và so sánh tiến độ thực tế với kế hoạch. Cả 3 hành động còn lại (điều chuyển nhân sự, sắp xếp lại ưu tiên, dời lịch phát hành) đều là hành động điều chỉnh/can thiệp (Test control).",
    "mnemonic": "Đo đạc/So sánh = Monitoring; Ra quyết định/Điều chỉnh = Control."
  },
  {
    "id": "e25_c1_07",
    "chapter": 1,
    "section": "1.4.4",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Phát biểu nào sau đây KHÔNG phải lợi ích trực tiếp của việc duy trì truy vết (traceability) hai chiều giữa cơ sở kiểm thử và testware?",
    "options": [
      "A. Đánh giá chính xác độ bao phủ yêu cầu dựa trên kết quả kiểm thử thực tế",
      "B. Hỗ trợ phân tích tác động khi một yêu cầu nghiệp vụ hoặc thiết kế thay đổi",
      "C. Tạo điều kiện thuận lợi cho việc kiểm toán chất lượng và báo cáo các bên",
      "D. Tự động loại bỏ sự cần thiết của kiểm thử hồi quy sau khi sửa đổi mã nguồn"
    ],
    "correct": 3,
    "explanation": "Truy vết giúp chọn ĐÚNG các ca kiểm thử hồi quy chịu tác động thay đổi (impact analysis) chứ KHÔNG bao giờ loại bỏ nhu cầu thực thi kiểm thử hồi quy.",
    "mnemonic": "Traceability giúp tối ưu phạm vi hồi quy, KHÔNG xóa bỏ hồi quy."
  },
  {
    "id": "e25_c1_08",
    "chapter": 1,
    "section": "1.5.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một tổ chức thuê công ty kiểm thử độc lập bên ngoài nhưng chỉ giao tài liệu đặc tả cũ và cấm liên lạc trực tiếp với đội lập trình để 'đảm bảo khách quan tối đa'. Hạn chế nào của kiểm thử độc lập dễ bùng phát NHẤT?",
    "options": [
      "A. Cô lập khỏi nhóm phát triển, thiếu thông tin ngữ cảnh và nảy sinh hiểu lầm kéo dài",
      "B. Kiểm thử viên bên ngoài mắc đúng cùng định kiến nhận thức giống hệt tác giả viết code",
      "C. Lập trình viên trở nên quá chủ động kiểm thử đơn vị trước khi bàn giao bản dựng mới",
      "D. Không thể áp dụng được các kỹ thuật kiểm thử hộp đen trên tài liệu đặc tả có sẵn"
    ],
    "correct": 0,
    "explanation": "Mục 1.5.3 nêu rõ nhược điểm của mức độ độc lập cao: dễ bị cô lập, thiếu giao tiếp/hiểu biết ngữ cảnh, tạo chậm trễ, đối đầu 'chúng ta vs họ' và làm giảm ý thức trách nhiệm chất lượng của Dev.",
    "mnemonic": "Độc lập cực đoan + Cấm giao tiếp = Cô lập, trễ tiến độ, đổ lỗi chéo."
  },
  {
    "id": "e25_c2_01",
    "chapter": 2,
    "section": "2.1.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "So sánh TDD, ATDD và BDD theo mục 2.1.2, phát biểu nào sau đây là KHÔNG chính xác?",
    "options": [
      "A. BDD diễn tả hành vi hệ thống bằng ngôn ngữ tự nhiên dạng Given/When/Then dễ hiểu chung",
      "B. ATDD tạo các ca kiểm thử chấp nhận từ tiêu chí chấp nhận trước khi hiện thực tính năng",
      "C. Cả ba phương pháp đều yêu cầu hoàn tất mã nguồn rồi mới viết test ở cuối giai đoạn",
      "D. TDD định hướng thiết kế code bằng cách viết bài kiểm thử trước rồi mới viết mã đáp ứng"
    ],
    "correct": 2,
    "explanation": "TDD, ATDD và BDD đều là cách tiếp cận 'Test-First' (kiểm thử trước): kiểm thử được định nghĩa TRƯỚC khi viết mã nguồn ứng dụng, hoàn toàn ngược với khẳng định D.",
    "mnemonic": "TDD / ATDD / BDD đều là Test-First — viết test TRƯỚC code!"
  },
  {
    "id": "e25_c2_02",
    "chapter": 2,
    "section": "2.1.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Lợi ích nào sau đây KHÔNG được kỳ vọng từ việc áp dụng DevOps và quy trình CI/CD?",
    "options": [
      "A. Giảm thiểu rủi ro hồi quy bằng các bộ kiểm thử hồi quy tự động chạy liên tục",
      "B. Cung cấp phản hồi chất lượng nhanh hơn cho mỗi thay đổi mã nguồn được đẩy lên kho",
      "C. Thúc đẩy cách tiếp cận Shift-Left nhờ tự động hóa kiểm thử ở mọi tầng kim tự tháp",
      "D. Xóa bỏ hoàn toàn nhu cầu kiểm thử thăm dò thủ công và kiểm thử khả dụng cuối"
    ],
    "correct": 3,
    "explanation": "Mục 2.1.4 nhấn mạnh DevOps vẫn không thể loại bỏ hoàn toàn kiểm thử thủ công (như exploratory testing, usability, hay kiểm thử góc nhìn người dùng thật).",
    "mnemonic": "DevOps/CI/CD mạnh về tự động hóa nhưng KHÔNG thay thế hết Manual Testing."
  },
  {
    "id": "e25_c2_03",
    "chapter": 2,
    "section": "2.2.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Sự khác biệt CHÍNH giữa Kiểm thử tích hợp thành phần (Component Integration) và Kiểm thử tích hợp hệ thống (System Integration) là gì?",
    "options": [
      "A. Component integration kiểm thử giao diện giữa các mô-đun nội bộ; System integration kiểm thử tương tác giữa các hệ thống hoặc dịch vụ ngoài",
      "B. Component integration do khách hàng thực hiện; System integration do Dev thực hiện cô lập",
      "C. Component integration chỉ kiểm tra chức năng; System integration chỉ kiểm tra tải hiệu năng",
      "D. Component integration luôn dùng hộp trắng; System integration luôn chỉ dùng hộp đen"
    ],
    "correct": 0,
    "explanation": "Component integration test tập trung vào tương tác và giao diện giữa các thành phần/mô-đun trong cùng hệ thống. System integration test tập trung vào giao diện với các hệ thống khác, API bên thứ ba, hoặc microservices bên ngoài.",
    "mnemonic": "Nội bộ hàm/class = Component Integration | Giữa các hệ thống/bên thứ 3 = System Integration."
  },
  {
    "id": "e25_c2_04",
    "chapter": 2,
    "section": "2.2.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một ngân hàng phải chứng minh với đoàn kiểm tra của Ngân hàng Nhà nước rằng hệ thống lưu trữ giao dịch đúng quy định bảo mật dữ liệu và thời gian lưu tối thiểu 10 năm. Đây là hình thức kiểm thử chấp nhận nào?",
    "options": [
      "A. Kiểm thử tích hợp hệ thống nhằm xác nhận băng thông đường truyền mạng liên ngân hàng",
      "B. Kiểm thử chấp nhận theo hợp đồng và quy định pháp lý (Contractual & Regulatory)",
      "C. Kiểm thử chấp nhận vận hành (Operational Acceptance Testing - OAT) về khôi phục thảm họa",
      "D. Kiểm thử Beta do nhóm khách hàng tự nguyện thực hiện tại chi nhánh riêng của họ"
    ],
    "correct": 1,
    "explanation": "Kiểm thử theo tiêu chuẩn cơ quan nhà nước, luật pháp, bảo mật dữ liệu bắt buộc hay điều khoản hợp đồng thương mại là Contractual and Regulatory Acceptance Testing (mục 2.2.1).",
    "mnemonic": "Luật pháp / Nghị định / Hợp đồng / Cơ quan quản lý => Regulatory & Contractual AT."
  },
  {
    "id": "e25_c2_05",
    "chapter": 2,
    "section": "2.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một nhóm sau khi vá lỗi tính sai thuế VAT trên hóa đơn đã CHỈ chạy lại đúng ca kiểm thử từng bị fail, thấy PASS liền đóng bản phát hành. Ngay hôm sau khách hàng báo chức năng tính giảm giá thành viên bị hỏng. Hoạt động nào đã bị bỏ sót?",
    "options": [
      "A. Kiểm thử chấp nhận Alpha (Alpha testing) do lập trình viên chạy trực tiếp trên máy cá nhân",
      "B. Kiểm thử xác nhận (Confirmation testing) đối với lỗi tính thuế VAT vừa được khắc phục",
      "C. Kiểm thử bảo trì (Maintenance testing) do hệ thống vừa ngừng hoạt động để bảo dưỡng",
      "D. Kiểm thử hồi quy (Regression testing) để phát hiện tác dụng phụ ngoài ý muốn của bản vá"
    ],
    "correct": 3,
    "explanation": "Chạy lại test case từng fail là Confirmation testing (nhóm đã làm). Kiểm tra các tính năng liên quan/không đổi (như giảm giá thành viên) để chắc chắn bản sửa không gây lỗi dây chuyền là Regression testing (nhóm đã bỏ sót!).",
    "mnemonic": "Sửa chỗ A làm hỏng chỗ B => Lỗi hồi quy do thiếu Regression Testing."
  },
  {
    "id": "e25_c2_06",
    "chapter": 2,
    "section": "2.3",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trường hợp nào sau đây KHÔNG phải yếu tố kích hoạt (trigger) của Kiểm thử bảo trì theo mục 2.3?",
    "options": [
      "A. Lập kế hoạch kiểm thử lần đầu cho một ứng dụng mới toanh chưa từng triển khai",
      "B. Di chuyển hệ thống thương mại điện tử từ máy chủ nội bộ lên nền tảng điện toán đám mây",
      "C. Ngừng vận hành hệ thống nhân sự cũ và chuyển dữ liệu lưu trữ theo quy định pháp luật",
      "D. Vá nóng một lỗ hổng bảo mật nghiêm trọng trên phiên bản đang phục vụ khách hàng"
    ],
    "correct": 0,
    "explanation": "3 trigger của Kiểm thử bảo trì là: Sửa đổi (Modification), Di chuyển (Migration) và Ngừng hoạt động (Retirement) đối với hệ thống ĐANG vận hành. Ứng dụng xây mới hoàn toàn chưa triển khai không phải kiểm thử bảo trì.",
    "mnemonic": "Maintenance chỉ áp dụng cho hệ thống ĐÃ vận hành (Modify/Migrate/Retire)."
  },
  {
    "id": "e25_c3_01",
    "chapter": 3,
    "section": "3.1.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Loại sản phẩm công việc nào sau đây KHÔNG thể kiểm thử tĩnh hiệu quả theo giáo trình ISTQB v4.0.1?",
    "options": [
      "A. Mã nguồn chương trình, cấu hình triển khai và tài liệu hướng dẫn sử dụng chi tiết",
      "B. Thư viện nhị phân bên thứ ba bị làm rối mã (obfuscated) không có quyền truy cập mã nguồn",
      "C. Danh sách tiêu chí chấp nhận, câu chuyện người dùng (User Story) và ca kiểm thử",
      "D. Hợp đồng dịch vụ, kế hoạch kiểm thử và các tài liệu đặc tả yêu cầu của khách hàng"
    ],
    "correct": 1,
    "explanation": "Mục 3.1.1 nêu rõ các sản phẩm quá phức tạp để con người đọc hiểu hoặc mã thực thi bên thứ ba không được phép/không thể phân tích cấu trúc (obfuscated/encrypted binaries) không thích hợp cho kiểm thử tĩnh.",
    "mnemonic": "Không đọc được & không phân tích cấu trúc được (binary/obfuscated) => Không Static Test."
  },
  {
    "id": "e25_c3_02",
    "chapter": 3,
    "section": "3.1.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Nhận định nào sau đây phân biệt SAI giữa Kiểm thử tĩnh (Static testing) và Kiểm thử động (Dynamic testing)?",
    "options": [
      "A. Hai loại kiểm thử này bổ trợ cho nhau và phát hiện nhiều dạng khiếm khuyết khác nhau",
      "B. Kiểm thử tĩnh phát hiện trực tiếp khiếm khuyết mà không đòi hỏi thực thi phần mềm",
      "C. Kiểm thử tĩnh có thể đánh giá cả thuộc tính hiệu năng dưới tải thực tế của mạng",
      "D. Kiểm thử động chạy phần mềm để tạo ra các hỏng hóc rồi mới điều tra khiếm khuyết"
    ],
    "correct": 2,
    "explanation": "Kiểm thử tĩnh KHÔNG chạy chương trình nên không thể đo trực tiếp hành vi hiệu năng dưới tải thực tế (như thời gian phản hồi mạng ở 5.000 CCU) — đó là nhiệm vụ của kiểm thử động phi chức năng.",
    "mnemonic": "Đo tải thực tế / Latency / Memory leak khi chạy => Bắt buộc Kiểm thử Động."
  },
  {
    "id": "e25_c3_03",
    "chapter": 3,
    "section": "3.2.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Điểm khác biệt quan trọng nhất giữa 'Duyệt kỹ thuật' (Technical review) và 'Thanh tra' (Inspection) là gì?",
    "options": [
      "A. Inspection thu thập số liệu cải tiến quy trình và cấm Tác giả làm Leader/Reader/Scribe",
      "B. Technical review bắt buộc có sự tham dự xuyên suốt của Giám đốc điều hành công ty",
      "C. Inspection hoàn toàn không yêu cầu người duyệt chuẩn bị trước tài liệu ở bước cá nhân",
      "D. Technical review là hình thức duyệt không chính thức nhất và không có người điều phối"
    ],
    "correct": 0,
    "explanation": "Theo mục 3.2.4: Technical review cần Moderator (có thể bỏ bước chuẩn bị nếu cần) nhằm đồng thuận kỹ thuật, thường không cần thu thập metrics chính thức. Inspection là hình thức chính thức nhất, bắt buộc chuẩn bị cá nhân, thu thập metrics để cải tiến quy trình, và Tác giả bị cấm giữ vai trò Review Leader, Reader hay Scribe.",
    "mnemonic": "Inspection = Chính thức nhất + Metrics + Cấm Author làm Leader/Reader/Scribe."
  },
  {
    "id": "e25_c3_04",
    "chapter": 3,
    "section": "3.2.5",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Thực hành nào sau đây làm GIẢM hiệu quả của một buổi duyệt tài liệu (review) thay vì là yếu tố thành công?",
    "options": [
      "A. Chia tài liệu thiết kế dài thành từng phần nhỏ để duyệt nhiều phiên ngắn vừa sức",
      "B. Cung cấp danh mục kiểm tra (checklist) phù hợp để định hướng soi các dạng lỗi chính",
      "C. Dùng số lỗi tìm được của từng tài liệu làm chỉ số trừ thưởng cuối năm của Tác giả",
      "D. Đảm bảo tất cả thành viên đều có đủ thời gian đọc tài liệu trước giờ họp phân tích"
    ],
    "correct": 2,
    "explanation": "Dùng kết quả buổi duyệt để đánh giá nhân sự (tác giả) phá hủy văn hóa tin cậy, khiến mọi người giấu lỗi và phòng thủ, đi ngược trực tiếp yếu tố thành công về mặt con người trong mục 3.2.5.",
    "mnemonic": "Review để tìm lỗi trong Sản phẩm, TUYỆT ĐỐI không phán xét hay trừ thưởng Tác giả!"
  },
  {
    "id": "e25_c4_01",
    "chapter": 4,
    "section": "4.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Phát biểu nào sau đây KHÔNG đúng về 3 nhóm kỹ thuật kiểm thử trong mục 4.1?",
    "options": [
      "A. Kỹ thuật hộp trắng dựa trên cấu trúc nội tại, mã nguồn và luồng xử lý bên trong",
      "B. Kỹ thuật dựa trên kinh nghiệm chỉ dùng khi hệ thống chưa được viết mã nguồn",
      "C. Độ bao phủ có thể được đo để đánh giá tính đầy đủ của các ca kiểm thử đã thiết kế",
      "D. Kỹ thuật hộp đen dựa trên đặc tả và hành vi bên ngoài của đối tượng kiểm thử"
    ],
    "correct": 1,
    "explanation": "Kỹ thuật dựa trên kinh nghiệm (Error Guessing, Exploratory, Checklist-based) bổ trợ rất tốt cho cả hộp đen và hộp trắng ngay cả khi mã nguồn đã có và chạy động hoàn chỉnh — đặc biệt khi thiếu tài liệu hoặc thời gian gấp.",
    "mnemonic": "Kinh nghiệm (Experience-based) bổ sung cho hộp đen & hộp trắng ở mọi lúc."
  },
  {
    "id": "e25_c4_02",
    "chapter": 4,
    "section": "4.2.1",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Hệ thống phân loại cước phí hành lý ký gửi (số nguyên kg): 0–10 kg (Miễn phí), 11–20 kg (Phí thấp), 21–32 kg (Phí cao). Giá trị < 0 kg hoặc > 32 kg bị từ chối. Bạn đã thực thi 3 giá trị: -1, 15, 35. Để đạt 100% bao phủ phân vùng tương đương (EP), cần thêm tối thiểu bao nhiêu giá trị nữa?",
    "options": [
      "A. Thêm 3 giá trị (ví dụ: 0, 10, 21)",
      "B. Thêm 4 giá trị (ví dụ: 0, 10, 20, 32)",
      "C. Thêm 1 giá trị (ví dụ: 5)",
      "D. Thêm 2 giá trị (ví dụ: 5 và 25)"
    ],
    "correct": 3,
    "explanation": "Tổng 5 phân vùng: [<0] (đã có -1), [0..10] (chưa có), [11..20] (đã có 15), [21..32] (chưa có), [>32] (đã có 35). Còn thiếu đúng 2 phân vùng là [0..10] và [21..32] => cần thêm 2 giá trị (VD: 5 và 25).",
    "mnemonic": "Bẫy: 0 nằm trong [0..10] hợp lệ; đánh dấu các vùng đã phủ rồi đếm vùng trống."
  },
  {
    "id": "e25_c4_03",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Một cảm biến áp suất chấp nhận giá trị nguyên từ 100 đến 200 (bao gồm 100 và 200). Lập trình viên viết nhầm `if (x > 100 && x <= 200)` thay vì `>= 100`. Nếu áp dụng 2-value BVA với tập {99, 100, 200, 201}, liệu bộ test có phát hiện lỗi này không?",
    "options": [
      "A. Chỉ phát hiện được nếu thay thế toàn bộ tập trên bằng bộ {98, 99, 201, 202}",
      "B. Có, vì giá trị kiểm thử 100 bị hệ thống từ chối dù nằm trong khoảng hợp lệ",
      "C. Không, vì chỉ 3-value BVA mới có chứa giá trị 100 để kiểm tra lỗi biên dưới",
      "D. Không, vì giá trị 99 và 201 đều trả về thông báo lỗi ngoài biên như mong đợi"
    ],
    "correct": 1,
    "explanation": "Với `x > 100`, khi nhập đúng giá trị `x = 100`, điều kiện sai nên hệ thống từ chối dù đặc tả yêu cầu chấp nhận `100`. Vì tập 2-value BVA có chứa `100`, nó bắt ngay được lỗi `>` nhầm thành `>=`!",
    "mnemonic": "BVA 2 giá trị chứa chính điểm biên (100) => Bắt được lỗi '>' vs '>=' ngay!"
  },
  {
    "id": "e25_c4_04",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Biểu mẫu nhập mã số nguyên có 2 phân vùng hợp lệ liền kề: Nhóm 1 (1–50) và Nhóm 2 (51–100). Ngoài ra < 1 và > 100 không hợp lệ. Nếu áp dụng 3-value BVA cho TẤT CẢ các biên (kể cả biên liền kề giữa 50 và 51), tập hợp ĐẦY ĐỦ gồm bao nhiêu giá trị phân biệt?",
    "options": [
      "A. 12 giá trị",
      "B. 6 giá trị",
      "C. 8 giá trị",
      "D. 10 giá trị"
    ],
    "correct": 3,
    "explanation": "Biên 1: {0, 1, 2}. Biên 50: {49, 50, 51}. Biên 51: {50, 51, 52}. Biên 100: {99, 100, 101}. Hợp lại và loại trùng: {0, 1, 2, 49, 50, 51, 52, 99, 100, 101} = ĐÚNG 10 giá trị phân biệt! (Hay bị bẫy thành 12 nếu không loại trùng 50 và 51!).",
    "mnemonic": "Loại trùng ở biên tiếp giáp! {0,1,2} + {49,50,51,52} + {99,100,101} = 10."
  },
  {
    "id": "e25_c4_05",
    "chapter": 4,
    "section": "4.2.3",
    "kLevel": "K3",
    "difficulty": "normal",
    "scenario": "Một tính năng cho phép vay vốn phụ thuộc vào 4 điều kiện nhị phân (Đúng/Sai) hoàn toàn độc lập và khả thi. Bảng quyết định đầy đủ (Full decision table) sẽ có bao nhiêu cột quy tắc?",
    "options": [
      "A. 16 cột quy tắc",
      "B. 32 cột quy tắc",
      "C. 8 cột quy tắc",
      "D. 12 cột quy tắc"
    ],
    "correct": 0,
    "explanation": "Số cột quy tắc trong bảng quyết định đầy đủ với n điều kiện nhị phân độc lập là 2^n. Với n = 4 => 2^4 = 16 cột quy tắc.",
    "mnemonic": "4 điều kiện T/F độc lập => 2^4 = 16 cột (KHÔNG phải 4×2 = 8!)."
  },
  {
    "id": "e25_c4_06",
    "chapter": 4,
    "section": "4.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong bảng quyết định rút gọn, ký hiệu 'N/A' khác với ký hiệu '-' (don't care) ở điểm nào?",
    "options": [
      "A. Hai ký hiệu này hoàn toàn giống hệt nhau trong mọi bảng quyết định theo chuẩn ISTQB",
      "B. 'N/A' chỉ dùng ở hàng Hành động (Actions); '-' chỉ dùng ở hàng Ghi chú của bảng quyết định",
      "C. 'N/A' dùng cho điều kiện không thể xảy ra hoặc vô nghĩa; '-' nghĩa là giá trị nào cũng cho cùng kết quả",
      "D. 'N/A' nghĩa là cả Đúng lẫn Sai đều chấp nhận; '-' dùng cho các cột quy tắc bị thiếu dữ liệu"
    ],
    "correct": 2,
    "explanation": "Ký hiệu '-' (hoặc 'don't care') nghĩa là điều kiện có là True hay False đều không làm thay đổi hành động đầu ra. 'N/A' (not applicable) nghĩa là điều kiện đó không áp dụng hoặc vô nghĩa về mặt logic trong cột quy tắc đó (ví dụ: 'mã khách VIP' khi 'không đăng nhập').",
    "mnemonic": "'-' = True/False kết quả như nhau; 'N/A' = Điều kiện không áp dụng."
  },
  {
    "id": "e25_c4_07",
    "chapter": 4,
    "section": "4.2.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Máy bán hàng có 3 trạng thái: IDLE, HAS_COIN, DISPENSING và 4 sự kiện: Bỏ xu (Coin), Chọn nước (Select), Hoàn xu (Refund), Trả xong (Done). Chuyển đổi hợp lệ duy nhất gồm: (IDLE, Coin)->HAS_COIN; (HAS_COIN, Select)->DISPENSING; (HAS_COIN, Refund)->IDLE; (DISPENSING, Done)->IDLE. Trong bảng trạng thái đầy đủ (3 × 4), có bao nhiêu chuyển đổi KHÔNG hợp lệ (invalid transitions)?",
    "options": [
      "A. 4 chuyển đổi không hợp lệ",
      "B. 6 chuyển đổi không hợp lệ",
      "C. 8 chuyển đổi không hợp lệ",
      "D. 9 chuyển đổi không hợp lệ"
    ],
    "correct": 2,
    "explanation": "Bảng trạng thái đầy đủ gồm 3 trạng thái × 4 sự kiện = 12 ô. Trong đó có đúng 4 chuyển đổi hợp lệ đã liệt kê, do đó còn lại 12 - 4 = 8 ô trống đại diện cho 8 chuyển đổi không hợp lệ.",
    "mnemonic": "Số ô không hợp lệ = (Số trạng thái × Số sự kiện) − Số chuyển đổi hợp lệ."
  },
  {
    "id": "e25_c4_08",
    "chapter": 4,
    "section": "4.3.1",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Xét đoạn mã giả:\n1: x = INPUT()\n2: y = 0\n3: IF (x > 10) THEN\n4:   y = x - 10\n5: END IF\n6: IF (x > 20) THEN\n7:   y = y * 2\n8: END IF\n9: RETURN y\nMột ca kiểm thử với x = 25 đạt bao nhiêu % Bao phủ câu lệnh (Statement) và % Bao phủ nhánh (Branch)?",
    "options": [
      "A. 100% Statement và 50% Branch",
      "B. 75% Statement và 50% Branch",
      "C. 100% Statement và 75% Branch",
      "D. 100% Statement và 100% Branch"
    ],
    "correct": 0,
    "explanation": "Với x = 25: cả x > 10 (True) lẫn x > 20 (True) đều đúng, nên mọi dòng lệnh thực thi đều chạy (100% Statement). Nhưng có 4 nhánh (IF1-T, IF1-F, IF2-T, IF2-F) và ta chỉ chạy qua 2 nhánh (IF1-T và IF2-T) => Branch Coverage = 2/4 = 50%!",
    "mnemonic": "2 lệnh IF đều True => Statement = 100%, Branch = 2/4 = 50%!"
  },
  {
    "id": "e25_c4_09",
    "chapter": 4,
    "section": "4.4.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Khi áp dụng kỹ thuật Đoán lỗi (Error Guessing), đâu là giả định nền tảng giúp kỹ thuật này hoạt động hiệu quả?",
    "options": [
      "A. Không thể kết hợp kỹ thuật đoán lỗi với danh sách tấn công lỗi (fault attacks)",
      "B. Mọi lỗi phần mềm đều phân bổ đều ngẫu nhiên giữa tất cả các dòng mã nguồn",
      "C. Các lập trình viên mới và cũ thường không bao giờ lặp lại cùng một mẫu sai sót",
      "D. Các sai sót từng gặp trước đây hoặc lỗi điển hình của công nghệ dễ tái diễn"
    ],
    "correct": 3,
    "explanation": "Kỹ thuật Error Guessing tận dụng kinh nghiệm của kiểm thử viên về những lỗi mà phần mềm tương tự hay lập trình viên thường mắc phải trong quá khứ (như off-by-one, null, chia cho 0, ngày nhuận).",
    "mnemonic": "Error Guessing = Kinh nghiệm về những chỗ con người hay sai lặp lại."
  },
  {
    "id": "e25_c4_10",
    "chapter": 4,
    "section": "4.5.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong tiêu chuẩn INVEST của User Story, hai chữ cái 'I' và 'E' đại diện cho thuộc tính nào?",
    "options": [
      "A. Incremental (Tăng trưởng) và Efficient (Hiệu quả)",
      "B. Independent (Độc lập) và Estimable (Ước lượng được)",
      "C. Integrated (Tích hợp) và Executable (Thực thi được)",
      "D. Iterative (Lặp lại) và Exhaustive (Kiểm thử vét cạn)"
    ],
    "correct": 1,
    "explanation": "INVEST = Independent (Độc lập), Negotiable (Có thể thương lượng), Valuable (Có giá trị), Estimable (Ước lượng được), Small (Nhỏ gọn), Testable (Kiểm thử được).",
    "mnemonic": "I-N-V-E-S-T: Độc lập - Thương lượng - Giá trị - Ước lượng - Nhỏ - Kiểm thử được."
  },
  {
    "id": "e25_c4_11",
    "chapter": 4,
    "section": "4.5.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Phát biểu nào sau đây là KHÔNG đúng về Phát triển hướng kiểm thử chấp nhận (ATDD)?",
    "options": [
      "A. Kiểm thử chấp nhận giúp loại bỏ hiểu lầm về yêu cầu trước khi lập trình viên viết code",
      "B. Nên kết hợp cả các ca kiểm thử tích cực (hợp lệ) lẫn tiêu cực (biên và ngoại lệ)",
      "C. Đại diện nghiệp vụ, lập trình viên và kiểm thử viên cùng tham gia xây dựng test",
      "D. Các bài kiểm thử chấp nhận chỉ được tạo ra sau khi kiểm thử hệ thống kết thúc"
    ],
    "correct": 3,
    "explanation": "ATDD là phương pháp Test-First: test chấp nhận phải được xây dựng TRƯỚC khi cài đặt mã nguồn tính năng, không phải sau khi kiểm thử hệ thống xong.",
    "mnemonic": "ATDD luôn viết test TRƯỚC code; thấy 'sau khi code/system test' => SAI!"
  },
  {
    "id": "e25_c5_01",
    "chapter": 5,
    "section": "5.1.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một nhóm kiểm thử muốn xác định xem bản dựng có ĐỦ điều kiện để BẮT ĐẦU kiểm thử hệ thống hay chưa. Điều kiện nào sau đây là Tiêu chí đầu vào (Entry criteria / DoR) phù hợp nhất?",
    "options": [
      "A. Toàn bộ 100% ca kiểm thử hệ thống đã thực thi xong và không còn lỗi P1 mở",
      "B. Môi trường kiểm thử đã sẵn sàng, dữ liệu mẫu đã nạp và đạt đủ smoke test",
      "C. Báo cáo hoàn tất kiểm thử (Test completion report) đã được giám đốc ký duyệt",
      "D. Toàn bộ tài liệu kịch bản tự động đã được lưu trữ vào kho lưu trữ dài hạn"
    ],
    "correct": 1,
    "explanation": "Môi trường sẵn sàng, dữ liệu mẫu đã nạp và đạt smoke test là điều kiện tiên quyết để bắt đầu kiểm thử hệ thống (Entry criteria / DoR). Các lựa chọn còn lại đều là Tiêu chí kết thúc (Exit criteria / DoD) hoặc hoạt động hoàn tất kiểm thử.",
    "mnemonic": "Bắt đầu = Entry (Môi trường, Dữ liệu, Smoke test PASS); Kết thúc = Exit (0 P1, Report)."
  },
  {
    "id": "e25_c5_02",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Trong kỹ thuật Ước lượng 3 điểm, nhóm đưa ra O = 8 giờ, M = 14 giờ, P = 26 giờ. Nếu quản lý muốn cam kết lịch trình với mức tin cậy khoảng 95% (tức khoảng E + 2×SD trong phân phối chuẩn xấp xỉ), thời lượng tối đa nên dự phòng là bao nhiêu?",
    "options": [
      "A. 15 giờ",
      "B. 18 giờ",
      "C. 21 giờ",
      "D. 26 giờ"
    ],
    "correct": 2,
    "explanation": "Tính toán: E = (8 + 4×14 + 26) / 6 = (8 + 56 + 26) / 6 = 90 / 6 = 15 giờ. SD = (26 - 8) / 6 = 18 / 6 = 3 giờ. Mốc E + 2×SD = 15 + 2×3 = 21 giờ! (15 là E, 18 là E+1SD, 26 là P bi quan nhất).",
    "mnemonic": "E = 15, SD = 3 => +1SD = 18, +2SD = 21 (95% tin cậy), +3SD = 24."
  },
  {
    "id": "e25_c5_03",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Ưu điểm nổi bật của kỹ thuật Wideband Delphi (và biến thể Planning Poker trong Agile) so với việc để một trưởng nhóm duy nhất tự ước lượng là gì?",
    "options": [
      "A. Giảm thiên kiến cá nhân nhờ thu thập ước lượng ẩn danh độc lập rồi thảo luận",
      "B. Tự động tính toán độ lệch chuẩn chính xác chỉ từ dữ liệu lịch sử dự án cũ",
      "C. Đảm bảo kết quả ước lượng luôn thấp hơn một nửa so với ước lượng chuyên gia",
      "D. Loại bỏ hoàn toàn nhu cầu hiểu biết nghiệp vụ của các thành viên trong nhóm"
    ],
    "correct": 0,
    "explanation": "Wideband Delphi / Planning Poker yêu cầu mỗi chuyên gia đưa ra ước lượng độc lập (ẩn danh hoặc lật bài cùng lúc) trước khi thảo luận điểm khác biệt, tránh hiện tượng 'mỏ neo' (anchoring bias) theo ý kiến sếp hay người nói to nhất.",
    "mnemonic": "Wideband Delphi / Planning Poker = Ước lượng độc lập trước => Thảo luận sau => Giảm thiên kiến!"
  },
  {
    "id": "e25_c5_04",
    "chapter": 5,
    "section": "5.1.5",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Khi sắp xếp thứ tự ưu tiên các ca kiểm thử (test case prioritization), nhận định nào sau đây là SAI?",
    "options": [
      "A. Thứ tự ưu tiên chỉ áp dụng cho kiểm thử thủ công chứ không dùng cho tự động",
      "B. Mục tiêu là tối ưu giá trị thông tin nhận được sớm khi thời gian chạy bị giới hạn",
      "C. Có thể dựa trên rủi ro sản phẩm, mức độ bao phủ hoặc độ ưu tiên yêu cầu",
      "D. Các ca kiểm thử có độ ưu tiên cao nhất có thể bị trì hoãn nếu vướng phụ thuộc"
    ],
    "correct": 0,
    "explanation": "Test case prioritization áp dụng hiệu quả cho CẢ bộ kiểm thử thủ công lẫn tự động (ví dụ chạy nhóm test ưu tiên cao nhất trên CI/smoke trước để nhận phản hồi lỗi nhanh).",
    "mnemonic": "Ưu tiên ca test dùng cho CẢ manual và automation, miễn tôn trọng phụ thuộc!"
  },
  {
    "id": "e25_c5_05",
    "chapter": 5,
    "section": "5.1.6",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong Kim tự tháp kiểm thử (Test Pyramid), vì sao KHÔNG nên xây dựng quá nhiều kiểm thử đầu-cuối (E2E UI) ở đỉnh tháp thay cho kiểm thử đơn vị ở đáy tháp?",
    "options": [
      "A. Vì kiểm thử E2E hoàn toàn không thể phát hiện bất kỳ lỗi tích hợp hệ thống nào",
      "B. Vì các công cụ tự động hóa hiện đại chỉ hỗ trợ duy nhất kiểm thử đơn vị nội bộ",
      "C. Vì kiểm thử đơn vị luôn đòi hỏi triển khai toàn bộ hệ thống lên máy chủ thật",
      "D. Vì kiểm thử E2E thường chạy chậm, khó cô lập nguyên nhân lỗi và tốn công bảo trì"
    ],
    "correct": 3,
    "explanation": "Mô hình 'nón kem ngược' (Ice-cream cone anti-pattern) với quá nhiều E2E UI test làm đường ống CI chậm chạp, dễ flaky, khó khoanh vùng nguyên nhân lỗi và tốn rất nhiều chi phí bảo trì.",
    "mnemonic": "Đỉnh tháp (E2E) quá to => Chậm, dễ gãy (flaky), khó tìm nguyên nhân, đắt bảo trì."
  },
  {
    "id": "e25_c5_06",
    "chapter": 5,
    "section": "5.1.7",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Theo mô hình 4 Góc phần tư kiểm thử (Testing Quadrants), cặp ghép nào sau đây là SAI?",
    "options": [
      "A. Q2 (Hướng nghiệp vụ, hỗ trợ nhóm): Kiểm thử chức năng, ví dụ và câu chuyện người dùng",
      "B. Q3 (Hướng nghiệp vụ, phản biện sản phẩm): Kiểm thử thăm dò và kiểm thử khả dụng",
      "C. Q4 (Hướng nghiệp vụ, phản biện sản phẩm): Kiểm thử tải và kiểm thử bảo mật hệ thống",
      "D. Q1 (Hướng công nghệ, hỗ trợ nhóm): Kiểm thử thành phần và tích hợp thành phần"
    ],
    "correct": 2,
    "explanation": "Bẫy đọc lướt cực hiểm! Q4 là hướng CÔNG NGHỆ (Technology-facing) phản biện sản phẩm, KHÔNG phải hướng nghiệp vụ (Business-facing)!",
    "mnemonic": "Q1 & Q4 = Công nghệ (Technology); Q2 & Q3 = Nghiệp vụ (Business)."
  },
  {
    "id": "e25_c5_07",
    "chapter": 5,
    "section": "5.2.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Công ty thương mại điện tử mua bảo hiểm an ninh mạng để bù đắp thiệt hại tài chính nếu cổng thanh toán bị tấn công dữ liệu, thay vì chỉ viết thêm bài kiểm thử. Đây là chiến lược xử lý rủi ro nào?",
    "options": [
      "A. Giảm thiểu rủi ro (Risk mitigation) thông qua kiểm thử động chuyên sâu",
      "B. Chuyển giao rủi ro (Risk transfer) cho một bên thứ ba gánh chịu tổn thất",
      "C. Chấp nhận rủi ro (Risk acceptance) mà không chuẩn bị bất kỳ biện pháp dự phòng",
      "D. Giám sát rủi ro (Risk monitoring) nhằm đo lường mật độ khiếm khuyết sản phẩm"
    ],
    "correct": 1,
    "explanation": "Mua bảo hiểm hoặc thuê ngoài kèm cam kết bồi thường là Chuyển giao rủi ro (Risk transfer). Kiểm thử để giảm xác suất/tác động lỗi là Giảm thiểu rủi ro (Risk mitigation). Lập kế hoạch xử lý nếu rủi ro xảy ra là Dự phòng (Contingency).",
    "mnemonic": "Mua bảo hiểm / Outsource cam kết = Risk Transfer (Chuyển giao)."
  },
  {
    "id": "e25_c5_08",
    "chapter": 5,
    "section": "5.3.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Nhóm kiểm thử đang cần đánh giá tỷ lệ hoàn thành phạm vi kiểm thử so với kế hoạch. Loại số liệu (metric) nào thuộc nhóm 'Chỉ số tiến độ thực thi' (Test execution metrics)?",
    "options": [
      "A. Chi phí mua sắm bản quyền phần mềm văn phòng cho toàn bộ bộ phận nhân sự",
      "B. Tỷ lệ phần trăm các ca kiểm thử đã thực thi và số ca Pass/Fail/Blocked",
      "C. Tổng số năm kinh nghiệm chuyên môn của từng kiểm thử viên trong phòng QA",
      "D. Số lượng thay đổi được khách hàng đề xuất trong tài liệu hợp đồng ban đầu"
    ],
    "correct": 1,
    "explanation": "Theo mục 5.3.1, số liệu kiểm thử gồm: tiến độ dự án, tiến độ kiểm thử (tỷ lệ % test case đã chạy, pass/fail/blocked), chất lượng sản phẩm (mật độ lỗi), rủi ro, độ bao phủ, chi phí kiểm thử...",
    "mnemonic": "Tiến độ kiểm thử = % đã chạy + Pass/Fail/Blocked theo kế hoạch."
  },
  {
    "id": "e25_c5_09",
    "chapter": 5,
    "section": "5.5",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong một báo cáo lỗi (Defect Report) theo mục 5.5, cặp thông tin nào giúp phân biệt giữa 'Điều mong muốn xảy ra theo đặc tả' và 'Hành vi lỗi thực tế đã quan sát được'?",
    "options": [
      "A. Kết quả mong đợi (Expected result) và Kết quả thực tế (Actual result) của ca test",
      "B. Mã định danh duy nhất (ID) và Trạng thái vòng đời hiện tại của phiếu báo lỗi",
      "C. Mức độ nghiêm trọng (Severity) và Độ ưu tiên xử lý (Priority) của khiếm khuyết",
      "D. Tên tác giả viết mã nguồn và Tên kiểm thử viên phát hiện ra điểm bất thường"
    ],
    "correct": 0,
    "explanation": "Mục 5.5 liệt kê rõ 'Kết quả mong đợi' (Expected result) và 'Kết quả thực tế' (Actual result) là hai trường bắt buộc cốt lõi giúp đối chiếu sự sai lệch để xác nhận lỗi.",
    "mnemonic": "Sai lệch = Expected Result vs Actual Result."
  },
  {
    "id": "e25_c6_01",
    "chapter": 6,
    "section": "6.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Điều nào sau đây KHÔNG phải là nhóm công cụ được liệt kê trong phân loại công cụ hỗ trợ kiểm thử của ISTQB CTFL v4.0.1 (mục 6.1)?",
    "options": [
      "A. Công cụ quản lý kiểm thử (Test management) và công cụ kiểm thử tĩnh (Static testing)",
      "B. Công cụ thiết kế, triển khai và chuẩn bị dữ liệu kiểm thử (Test data preparation)",
      "C. Công cụ thực thi kiểm thử, đo độ bao phủ và công cụ kiểm thử phi chức năng",
      "D. Công cụ tự động thay thế hoàn toàn quyết định chấp nhận phát hành của lãnh đạo"
    ],
    "correct": 3,
    "explanation": "Công cụ hỗ trợ hoạt động kiểm thử (tạo dữ liệu, quản lý, chạy test, đo tải, DevOps, cộng tác...) chứ không thay thế trách nhiệm ra quyết định Go/No-Go của con người.",
    "mnemonic": "Công cụ hỗ trợ Tester — KHÔNG tự ra quyết định Go/No-Go."
  },
  {
    "id": "e25_c6_02",
    "chapter": 6,
    "section": "6.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Lợi ích nào sau đây là THỰC TẾ khi áp dụng công cụ tự động hóa thực thi kiểm thử (test execution automation)?",
    "options": [
      "A. Cho phép xóa bỏ hoàn toàn mọi hoạt động kiểm thử tĩnh và duyệt tài liệu yêu cầu",
      "B. Không tốn chi phí ban đầu cũng như công sức bảo trì khi phần mềm cập nhật định kỳ",
      "C. Giảm sai sót do thao tác thủ công lặp lại và giữ tính nhất quán giữa các lần chạy",
      "D. Tự động phát hiện mọi lỗi trải nghiệm cảm xúc và tính thẩm mỹ của giao diện mới"
    ],
    "correct": 2,
    "explanation": "Mục 6.2 khẳng định tự động hóa thực thi giúp tiết kiệm thời gian công việc lặp lại, ngăn lỗi thao tác con người, nhất quán/lặp lại được, đánh giá khách quan và phản hồi nhanh. Các lựa chọn còn lại đều là kỳ vọng phi thực tế!",
    "mnemonic": "Automation = Giảm lỗi lặp lại + Nhất quán + Nhanh; KHÔNG phải miễn phí bảo trì."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
