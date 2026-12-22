/**
 * ĐỀ THI THỬ ISTQB CTFL v4.0.1 — SIÊU KHÓ (Cấp 6/6: Sát Thủ Bẫy ISTQB)
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 * Phân bổ đáp án đúng A/B/C/D đều 10/10/10/10 (25%).
 */
(function (global) {
  'use strict';

  global.CTFL_QUESTIONS_EXAM_HARDCORE = [
  {
    "id": "ehc_c1_01",
    "chapter": 1,
    "section": "1.1.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một công cụ phân tích mã tĩnh báo cáo biến `discountRate` bị chia cho `0` trong một hàm tính thuế. Lập trình viên đọc lại mã, sửa điều kiện kiểm tra mẫu số và bàn giao lại bản vá. Trình tự nào phản ánh ĐÚNG nhất sự khác biệt giữa kiểm thử và gỡ lỗi trong tình huống này?",
    "options": [
      "A. Công cụ tìm defect trực tiếp -> Không tái hiện failure -> Dev sửa -> Tester xác nhận",
      "B. Công cụ thực hiện debugging trực tiếp để sửa mã -> Tester kiểm chứng biên dịch code",
      "C. Công cụ chạy kiểm thử động -> Ghi nhận nguyên nhân gốc rễ -> Tester tái hiện sự cố",
      "D. Công cụ kích hoạt failure -> Tester tái hiện lỗi -> Dev sửa defect -> Chạy regression"
    ],
    "correct": 0,
    "explanation": "Theo mục 1.1.2, khi kiểm thử tĩnh (phân tích tĩnh hoặc duyệt) tìm thấy trực tiếp defect thì KHÔNG có bước tái hiện hỏng hóc (reproduction) như kiểm thử động; lập trình viên sửa trực tiếp defect đó rồi có thể chạy kiểm thử xác nhận/kiểm tra lại.",
    "mnemonic": "Tĩnh bắt Defect trực tiếp => Bỏ qua bước tái hiện Failure!"
  },
  {
    "id": "ehc_c1_02",
    "chapter": 1,
    "section": "1.2.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong tổ chức lớn có cả nhóm QA và nhóm QC, phát biểu nào sau đây là CHÍNH XÁC nhất theo định nghĩa ISTQB CTFL v4.0.1?",
    "options": [
      "A. Kết quả kiểm thử chỉ phục vụ QC để sửa sản phẩm chứ không bao giờ dùng cho QA",
      "B. Kiểm thử thuộc QC; kết quả kiểm thử vẫn được QA dùng làm phản hồi cải tiến quy trình",
      "C. Quản lý chất lượng (QM) chỉ bao gồm QA và tách biệt hoàn toàn khỏi hoạt động kiểm thử",
      "D. Kiểm thử là một tập con của QA vì cả hai cùng cải thiện chất lượng phần mềm tổng thể"
    ],
    "correct": 1,
    "explanation": "Bẫy siêu hiểm ở mục 1.2.2! Testing KHÔNG phải tập con của QA mà là một hình thức của QC. Tuy nhiên kết quả kiểm thử VẪN cung cấp phản hồi cho QA (để đánh giá quy trình có hiệu quả không) và cả QA lẫn QC đều nằm dưới QM!",
    "mnemonic": "Testing ∈ QC (KHÔNG ∈ QA), nhưng kết quả Testing nuôi ngược lại QA!"
  },
  {
    "id": "ehc_c1_03",
    "chapter": 1,
    "section": "1.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một hệ thống giao dịch tự động trên trạm viễn thông đặt ngoài trời đột ngột ghi sai bit dữ liệu do bão từ mạnh dù mã nguồn và phần cứng bình thường không có lỗi thiết kế nào. Theo ISTQB v4.0.1, đây là hiện tượng gì?",
    "options": [
      "A. Một nguyên nhân gốc rễ (root cause) chứng minh kiểm thử động đã bỏ sót nhánh lỗi",
      "B. Một khiếm khuyết (defect) tiềm ẩn luôn nằm trong bộ nhớ phần cứng của trạm phát",
      "C. Một hỏng hóc (failure) gây ra bởi điều kiện môi trường, không phải defect phần mềm",
      "D. Một sai sót (error) do lập trình viên không lường hết biến động môi trường bên ngoài"
    ],
    "correct": 2,
    "explanation": "Mục 1.2.3 nêu rõ hỏng hóc (failure) cũng có thể xuất phát từ điều kiện môi trường vật lý (bức xạ, trường điện từ, ô nhiễm...) chứ không nhất thiết mọi failure đều do defect trong mã nguồn!",
    "mnemonic": "Bức xạ / Bão từ làm hỏng hành vi = Failure do môi trường (không phải lỗi Dev)."
  },
  {
    "id": "ehc_c1_04",
    "chapter": 1,
    "section": "1.3.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một nhóm Agile phát hiện rằng dù họ chạy kiểm thử hồi quy rất kỹ ở cuối mỗi Release, số lượng lỗi yêu cầu vẫn đội chi phí gấp 10 lần. Họ bèn dời việc rà soát User Story lên buổi tinh chỉnh backlog và dùng phân tích mã tĩnh trước khi merge PR. Bên cạnh Shift-Left, điều này vận dụng trực tiếp nguyên lý kiểm thử nào?",
    "options": [
      "A. Ảo tưởng về sự không có khiếm khuyết khi sản phẩm đạt đủ đặc tả ban đầu",
      "B. Sự phân cụm khiếm khuyết theo phân phối Pareto tại các mô-đun cốt lõi nhất",
      "C. Các bài kiểm thử bị thoái hóa nếu lặp lại y nguyên qua nhiều vòng phát hành",
      "D. Kiểm thử sớm tiết kiệm thời gian và chi phí (Early testing saves time and money)"
    ],
    "correct": 3,
    "explanation": "Nguyên lý 3 (Early testing saves time and money): phát hiện khiếm khuyết sớm ngay ở yêu cầu/thiết kế giúp chi phí sửa rẻ hơn gấp nhiều lần so với giai đoạn cuối.",
    "mnemonic": "Dời review & static analysis lên đầu => Nguyên lý 3: Kiểm thử sớm."
  },
  {
    "id": "ehc_c1_05",
    "chapter": 1,
    "section": "1.4.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Hoạt động nào sau đây thuộc giai đoạn 'Thiết kế kiểm thử' (Test design) thay vì 'Phân tích kiểm thử' (Test analysis) hoặc 'Triển khai kiểm thử' (Test implementation)?",
    "options": [
      "A. Lưu trữ bộ testware vào kho quản lý cấu hình và rút ra bài học kinh nghiệm cuối kỳ",
      "B. Chuyển đổi điều kiện kiểm thử thành các ca kiểm thử mức cao và xác định độ phủ dữ liệu",
      "C. Sắp xếp các thủ tục kiểm thử vào các bộ test suite và lên lịch thực thi chi tiết",
      "D. Phân tích cơ sở kiểm thử để nhận diện các tính năng cần kiểm thử và lỗi tài liệu"
    ],
    "correct": 1,
    "explanation": "Mục 1.4.1: Test analysis định nghĩa Test conditions (What); Test design tạo Test cases, xác định test data requirements & thiết kế môi trường (How); Test implementation tạo test procedures, suites, scripts, test data thực tế & lịch chạy; Test completion lưu trữ testware.",
    "mnemonic": "Phân biệt sát nút: Yêu cầu dữ liệu test = Design | Nạp dữ liệu test thật = Implementation."
  },
  {
    "id": "ehc_c1_06",
    "chapter": 1,
    "section": "1.4.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Phát biểu nào sau đây ghép ĐÚNG toàn bộ các testware với hoạt động tạo ra nó theo mục 1.4.3?",
    "options": [
      "A. Test analysis -> Test scripts; Test design -> Defect reports; Test completion -> Test plan",
      "B. Test planning -> Test charter & schedule; Test implementation -> Automated test scripts",
      "C. Test execution -> Test logs; Test monitoring -> Progress reports; Test completion -> Lessons learned",
      "D. Test design -> Test execution schedule; Test implementation -> Prioritized test conditions"
    ],
    "correct": 2,
    "explanation": "Test charter sinh ở Test design (không phải Test planning); test execution schedule thuộc Test implementation (không phải Test design); còn Test logs = Execution, Progress reports = Monitoring, Lessons learned = Completion chuẩn xác 100% theo mục 1.4.3!",
    "mnemonic": "Logs=Execution | Progress report=Monitoring | Lessons learned=Completion."
  },
  {
    "id": "ehc_c1_07",
    "chapter": 1,
    "section": "1.5.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Khi nào cách tiếp cận Toàn nhóm (Whole-team approach) KHÔNG phù hợp hoặc khó áp dụng đầy đủ?",
    "options": [
      "A. Trong dự án sử dụng BDD và tự động hóa tích hợp liên tục để nhận phản hồi nhanh",
      "B. Trong nhóm có lập trình viên sẵn sàng hỗ trợ kiểm thử và ngược lại khi cần thiết",
      "C. Trong dự án Agile đa chức năng có quy mô nhỏ làm việc chung một không gian",
      "D. Trong hệ thống an toàn tối mật đòi hỏi kiểm thử độc lập cực cao theo quy định luật"
    ],
    "correct": 3,
    "explanation": "Mục 1.5.2 lưu ý rằng tùy ngữ cảnh (ví dụ hệ thống safety-critical có yêu cầu pháp lý khắt khe về độc lập kiểm thử), Whole-team approach có thể không phù hợp hoàn toàn — cần kết hợp hoặc tách kiểm thử viên độc lập.",
    "mnemonic": "Whole-team rất mạnh ở Agile, nhưng hệ thống Safety-Critical vẫn có thể bắt buộc độc lập!"
  },
  {
    "id": "ehc_c1_08",
    "chapter": 1,
    "section": "1.5.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Vì sao kiểm thử viên độc lập có xu hướng phát hiện những loại khiếm khuyết mà tác giả mã nguồn bỏ sót?",
    "options": [
      "A. Vì họ có góc nhìn và nền tảng khác, không bị trói buộc bởi định kiến nhận thức tác giả",
      "B. Vì họ được miễn hoàn toàn trách nhiệm phải tìm hiểu yêu cầu nghiệp vụ của sản phẩm",
      "C. Vì họ luôn kiểm thử vét cạn toàn bộ mọi nhánh điều khiển trước khi bàn giao hệ thống",
      "D. Vì kiểm thử viên độc lập có trình độ lập trình cao hơn tác giả ở mọi dự án phần mềm"
    ],
    "correct": 0,
    "explanation": "Mục 1.5.3 chỉ rõ tác giả thường mang định kiến xác nhận (confirmation bias) và cùng giả định lúc tạo ra sản phẩm nên khó thấy lỗi của chính mình. Kiểm thử viên độc lập có nền tảng và góc nhìn khác giúp phát hiện các giả định sai.",
    "mnemonic": "Độc lập hiệu quả vì phá bỏ Confirmation Bias (định kiến xác nhận) của tác giả!"
  },
  {
    "id": "ehc_c2_01",
    "chapter": 2,
    "section": "2.1.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một nhóm Agile áp dụng đồng thời TDD, ATDD và BDD. Mệnh đề nào mô tả ĐÚNG cấp độ trừu tượng tăng dần từ tập trung vào MÃ NGUỒN đến HÀNH VI NGHIỆP VỤ?",
    "options": [
      "A. ATDD chỉ dùng cho kiểm thử phi chức năng; BDD chỉ dùng cho kiểm thử hiệu năng tải",
      "B. Cả TDD, ATDD và BDD đều thay thế hoàn toàn kiểm thử hệ thống và chấp nhận cuối",
      "C. TDD ở mức thành phần/code; ATDD & BDD ở mức chấp nhận và hành vi nghiệp vụ chung",
      "D. BDD ở mức câu lệnh mã nguồn; TDD ở mức chấp nhận hợp đồng khách hàng cuối"
    ],
    "correct": 2,
    "explanation": "TDD tập trung hướng dẫn viết code ở mức component/unit test. ATDD tạo acceptance tests từ tiêu chí chấp nhận, BDD diễn tả hành vi người dùng bằng Given/When/Then giúp cả nhóm và khách hàng hiểu chung.",
    "mnemonic": "TDD = Code | ATDD = Acceptance Criteria | BDD = Hành vi nghiệp vụ (Given/When/Then)."
  },
  {
    "id": "ehc_c2_02",
    "chapter": 2,
    "section": "2.1.5",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Thực hành nào sau đây phản ánh ĐÚNG nhất vai trò của kiểm thử viên trong buổi Họp Cải tiến (Retrospective) theo mục 2.1.5?",
    "options": [
      "A. Tận dụng buổi họp để thực hiện lại toàn bộ các ca kiểm thử đã thất bại trong Sprint",
      "B. Phê duyệt thay đổi hợp đồng thương mại trực tiếp với nhà tài trợ dự án bên ngoài",
      "C. Chỉ ngồi im lắng nghe và ghi chép lỗi cá nhân vì kiểm thử viên không tham gia quản lý",
      "D. Đóng góp dữ liệu khách quan về lỗi, hiệu quả quy trình test và đề xuất cải tiến chung"
    ],
    "correct": 3,
    "explanation": "Retrospective là dịp cả nhóm (bao gồm Tester) chia sẻ góc nhìn từ số liệu kiểm thử, đánh giá hiệu quả quy trình/testware/cộng tác và chốt cải tiến cụ thể, không dùng để chạy lại test hay quy trách nhiệm cá nhân.",
    "mnemonic": "Tester trong Retro = Đóng góp insight chất lượng + Đề xuất hành động cải tiến."
  },
  {
    "id": "ehc_c2_03",
    "chapter": 2,
    "section": "2.2.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một ứng dụng ngân hàng số được đưa cho 200 khách hàng thân thiết dùng thử trên điện thoại cá nhân trong môi trường thực tế trước khi phát hành đại trà toàn quốc. Trong cùng tuần, đội kỹ sư nội bộ kiểm tra khả năng chuyển đổi dự phòng (failover) giữa hai trung tâm dữ liệu. Đây lần lượt là hai hình thức kiểm thử chấp nhận nào?",
    "options": [
      "A. Beta Testing và Operational Acceptance Testing (OAT)",
      "B. User Acceptance Testing (UAT) và System Integration Testing",
      "C. Beta Testing và Regulatory Acceptance Testing",
      "D. Alpha Testing và Contractual Acceptance Testing"
    ],
    "correct": 0,
    "explanation": "Khách hàng dùng thật tại môi trường thực tế của họ = Beta Testing. Kiểm tra chuyển đổi dự phòng/failover vận hành = Operational Acceptance Testing (OAT). Hai hình thức đều nằm dưới cấp độ Acceptance Testing!",
    "mnemonic": "User thật tại nhà họ = Beta | Failover/Backup/Disaster Recovery = OAT."
  },
  {
    "id": "ehc_c2_04",
    "chapter": 2,
    "section": "2.2.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Nhận định nào sau đây về mối liên hệ giữa Kiểm thử hộp đen, Kiểm thử hộp trắng và Kiểm thử chức năng / phi chức năng là CHÍNH XÁC nhất?",
    "options": [
      "A. Mọi bài kiểm thử phi chức năng đều bắt buộc sử dụng kỹ thuật thiết kế hộp đen",
      "B. Kiểm thử hộp trắng có thể hỗ trợ cả kiểm thử chức năng lẫn kiểm thử phi chức năng",
      "C. Kiểm thử hộp đen chỉ dùng ở System test vì không áp dụng được cho từng hàm riêng lẻ",
      "D. Không thể đo độ bao phủ đối với các bài kiểm thử chức năng sử dụng hộp đen"
    ],
    "correct": 1,
    "explanation": "Cả 4 loại kiểm thử độc lập và kết hợp được với nhau: ví dụ có thể dùng White-box để kiểm tra hàm chức năng (branch coverage) VÀ để phát hiện lỗ hổng bảo mật/tối ưu vòng lặp hiệu năng (phi chức năng).",
    "mnemonic": "Black/White kết hợp tự do với Functional/Non-functional!"
  },
  {
    "id": "ehc_c2_05",
    "chapter": 2,
    "section": "2.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Đội phát triển vừa nâng cấp thư viện mã hóa OpenSSL để vá lỗ hổng nghiêm trọng nhưng không đổi logic nghiệp vụ. Họ chạy: (1) bài test mô phỏng cuộc tấn công SSL từng thất bại để chắc chắn đã vá kín, và (2) toàn bộ bộ kiểm thử thanh toán để tránh hỏng giao dịch. Phát biểu nào ĐÚNG?",
    "options": [
      "A. Cả (1) và (2) đều là Maintenance Testing nhưng không bao giờ chạy tự động được",
      "B. (1) là Static Analysis; (2) là Confirmation vì kiểm tra bản vá thư viện bên ngoài",
      "C. (1) là Regression; (2) là Confirmation vì có liên quan đến thay đổi mã nguồn",
      "D. (1) là Confirmation; (2) là Regression và cả hai có thể tái sử dụng test có sẵn"
    ],
    "correct": 3,
    "explanation": "(1) Xác nhận đúng lỗi/lỗ hổng cũ đã được khắc phục = Confirmation testing. (2) Kiểm tra không gây tác dụng phụ cho phần không đổi = Regression testing. Và Regression thường được tự động hóa để tái sử dụng!",
    "mnemonic": "Test đúng chỗ vừa sửa = Confirmation | Test chỗ khác xem có vạ lây = Regression."
  },
  {
    "id": "ehc_c2_06",
    "chapter": 2,
    "section": "2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trước khi thực hiện Kiểm thử bảo trì cho một hệ thống ngân hàng lõi cũ khi sửa đổi mô-đun tính phí, hoạt động nào thường được thực hiện ĐẦU TIÊN để xác định phạm vi hồi quy cần chạy?",
    "options": [
      "A. Phân tích tác động (Impact analysis) để nhận diện vùng chịu ảnh hưởng và rủi ro",
      "B. Xóa toàn bộ bộ kiểm thử cũ và viết lại từ đầu theo kỹ thuật 3-value BVA",
      "C. Ngừng hoạt động máy chủ thật để tiến hành kiểm thử lưu trữ dữ liệu (archiving)",
      "D. Chạy phân tích mã tĩnh cho thư viện nhị phân đã mã hóa của nhà cung cấp"
    ],
    "correct": 0,
    "explanation": "Mục 2.3 nêu rõ phân tích tác động (Impact analysis) giúp đánh giá những thay đổi nào sẽ được thực hiện, hệ quả với các vùng khác và xác định phạm vi/rủi ro cần kiểm thử hồi quy (khó hơn nếu thiếu tài liệu/truy vết).",
    "mnemonic": "Bảo trì hệ thống lớn => Impact Analysis trước để khoanh vùng Regression!"
  },
  {
    "id": "ehc_c3_01",
    "chapter": 3,
    "section": "3.1.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 khiếm khuyết sau:\n(I) Yêu cầu ghi 'phải xử lý nhanh' nhưng không nêu cụ thể số giây.\n(II) Biến tạm được khởi tạo nhưng không bao giờ đọc ở đâu trong hàm.\n(III) Ứng dụng rò rỉ bộ nhớ chỉ xuất hiện sau 48 giờ chạy với 2.000 người dùng.\n(IV) Luồng thanh toán sập do xung đột phiên bản thư viện hệ điều hành trên máy chủ.\nCặp khiếm khuyết nào thường được phát hiện HIỆU QUẢ HƠN bằng Kiểm thử tĩnh?",
    "options": [
      "A. Chỉ (III) và (IV)",
      "B. Chỉ (I) và (II)",
      "C. Chỉ (II) và (III)",
      "D. Chỉ (I), (II) và (IV)"
    ],
    "correct": 1,
    "explanation": "(I) Yêu cầu mơ hồ và (II) biến thừa không dùng đều dễ bị phát hiện trực tiếp bằng Review và Static Analysis (kiểm thử tĩnh). (III) và (IV) cần thực thi phần mềm thực tế trên môi trường động (load/integration).",
    "mnemonic": "Mơ hồ tài liệu + Biến/Code chết = Tĩnh | Rò rỉ bộ nhớ / Xung đột OS thực tế = Động."
  },
  {
    "id": "ehc_c3_02",
    "chapter": 3,
    "section": "3.2.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong một buổi duyệt chính thức, nhóm đã bỏ qua bước 'Duyệt cá nhân' (Individual review) mà nhảy thẳng từ 'Khởi động duyệt' vào phòng họp để đọc chung từng dòng tài liệu suốt 3 giờ. Hệ quả nghiêm trọng NHẤT là gì?",
    "options": [
      "A. Không thể phân loại lỗi vì bước lập kế hoạch chưa được phép hoàn tất từ trước",
      "B. Tốn thêm chi phí lưu trữ biên bản số liệu cải tiến quy trình cho quản lý dự án",
      "C. Giảm mạnh số lỗi phát hiện được do thiếu tập trung và hiệu ứng tâm lý đám đông",
      "D. Tác giả (Author) buộc phải chuyển sang kiêm luôn vai trò Trưởng nhóm duyệt"
    ],
    "correct": 2,
    "explanation": "Duyệt cá nhân (Individual review) là lúc từng người tập trung soi lỗi độc lập theo chuyên môn/checklist; bỏ qua bước này khiến buổi họp biến thành buổi đọc thụ động dài lê thê, kém hiệu quả và bị ảnh hưởng định kiến đám đông (groupthink).",
    "mnemonic": "Không chuẩn bị cá nhân trước khi họp => Mất lỗi sâu + Groupthink!"
  },
  {
    "id": "ehc_c3_03",
    "chapter": 3,
    "section": "3.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Khẳng định nào sau đây phân biệt ĐÚNG giữa vai trò 'Trưởng nhóm duyệt' (Review Leader) và 'Điều phối viên' (Moderator / Facilitator)?",
    "options": [
      "A. Review Leader chịu trách nhiệm tổng thể buổi duyệt; Moderator điều hành phiên họp",
      "B. Moderator quyết định tài liệu nào được duyệt và cấp ngân sách; Review Leader ghi biên bản",
      "C. Hai vai trò này bị nghiêm cấm xuất hiện cùng nhau trong một buổi Thanh tra chính thức",
      "D. Review Leader bắt buộc chính là Tác giả tài liệu; Moderator luôn là Quản lý dự án"
    ],
    "correct": 0,
    "explanation": "Theo mục 3.2.3: Manager chọn tài liệu & cấp nguồn lực; Review Leader chịu trách nhiệm tổng thể tổ chức buổi duyệt (ai tham gia, khi nào, ở đâu); Moderator đảm bảo các cuộc họp duyệt hiệu quả, quản lý thời gian và giữ môi trường an toàn; Scribe ghi biên bản.",
    "mnemonic": "Review Leader = Tổ chức tổng thể | Moderator = Điều hành cuộc họp | Scribe = Ghi chép."
  },
  {
    "id": "ehc_c3_04",
    "chapter": 3,
    "section": "3.2.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 đặc trưng: (1) Bắt buộc thu thập metrics để cải tiến quy trình, (2) Không cần bước chuẩn bị cá nhân bắt buộc, (3) Tác giả làm người dẫn dắt chính, (4) Không có quy trình định sẵn. Tổ hợp nào ghép ĐÚNG loại hình duyệt với đặc trưng chính?",
    "options": [
      "A. Inspection:1 | Walkthrough:4 | Technical Review:3",
      "B. Inspection:2 | Walkthrough:3 | Informal:1",
      "C. Inspection:1 | Walkthrough:3 | Informal:4",
      "D. Inspection:3 | Technical Review:1 | Informal:2"
    ],
    "correct": 2,
    "explanation": "Inspection (chính thức nhất) bắt buộc thu thập metrics (1); Walkthrough do Author dẫn dắt (3); Informal review không có quy trình định nghĩa cứng (4). Vậy A hoàn toàn chính xác!",
    "mnemonic": "Inspection = Metrics | Walkthrough = Author dẫn | Informal = Không quy trình cứng."
  },
  {
    "id": "ehc_c4_01",
    "chapter": 4,
    "section": "4.2.1",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Một hàm tính thuế tiêu thụ nhận 2 biến số nguyên độc lập: `tuoiXe` (hợp lệ: 1–5 năm, 6–10 năm; không hợp lệ: <=0, >=11) và `dungTich` (hợp lệ: <=1500cc, >1500cc; không hợp lệ: <=0). Để đạt 100% bao phủ phân vùng tương đương (EP) cho cả hợp lệ và không hợp lệ sao cho mỗi ca không hợp lệ chỉ chứa ĐÚNG 1 đầu vào lỗi (tránh defect masking), cần tối thiểu bao nhiêu ca kiểm thử?",
    "options": [
      "A. 4 ca kiểm thử",
      "B. 5 ca kiểm thử",
      "C. 6 ca kiểm thử",
      "D. 3 ca kiểm thử"
    ],
    "correct": 1,
    "explanation": "Biến `tuoiXe`: 2 vùng hợp lệ ([1..5], [6..10]) và 2 vùng lỗi (<=0, >=11). Biến `dungTich`: 2 vùng hợp lệ ([1..1500], [>1500]) và 1 vùng lỗi (<=0). Phủ vùng hợp lệ: max(2, 2) = 2 ca (VD: (3, 1200) và (8, 2000)). Phủ vùng không hợp lệ tách riêng: 2 + 1 = 3 ca (VD: (0, 1200), (12, 1200), (3, 0)). Tổng tối thiểu = 2 + 3 = 5 ca!",
    "mnemonic": "Công thức EP nhiều biến tránh masking = max(số Valid mỗi biến) + tổng(số Invalid mọi biến)."
  },
  {
    "id": "ehc_c4_02",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Yêu cầu: 'Cho phép nhập số nguyên `x` thỏa mãn `10 <= x <= 20`'. Lập trình viên viết SAI thành `if (x == 10 || x == 20)` thay vì một đoạn liên tục! Giữa 2-value BVA `{9, 10, 20, 21}` và 3-value BVA `{9, 10, 11, 19, 20, 21}`, nhận định nào CHÍNH XÁC?",
    "options": [
      "A. Cả 2-value BVA lẫn 3-value BVA đều bắt được lỗi ngay tại giá trị 10 và 20",
      "B. Không kỹ thuật nào bắt được lỗi này vì giá trị 9 và 21 đều bị từ chối đúng",
      "C. Chỉ 2-value BVA bắt được lỗi vì 3-value BVA bỏ qua hai đầu mút chính 10 và 20",
      "D. Chỉ 3-value BVA bắt được lỗi này nhờ kiểm thử thêm điểm trong biên 11 và 19"
    ],
    "correct": 3,
    "explanation": "ĐÂY LÀ BẪY SÂU NHẤT CỦA BVA! Với code sai `x == 10 || x == 20`: kiểm thử 9 (Reject - đúng), 10 (Accept - đúng!), 20 (Accept - đúng!), 21 (Reject - đúng!) => 2-value BVA BỎ LỌT hoàn toàn! Còn 3-value BVA có `11` và `19` (bị Reject thay vì Accept) => BẮT ĐƯỢC lỗi ngay!",
    "mnemonic": "Vì sao cần 3-value BVA? Để bắt lỗi toán tử '=' hay lỗ hổng ngay sát TRONG biên!"
  },
  {
    "id": "ehc_c4_03",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Hệ thống nhập mã giảm giá theo tuổi (số nguyên): 0–12 (Trẻ em), 13–17 (Thiếu niên), 18–64 (Người lớn), >=65 (Cao tuổi, không giới hạn trên). Không cho phép tuổi âm. Dùng 2-value BVA cho TẤT CẢ các biên xác định được (loại trùng), cần bao nhiêu giá trị kiểm thử?",
    "options": [
      "A. 7 giá trị",
      "B. 8 giá trị",
      "C. 10 giá trị",
      "D. 6 giá trị"
    ],
    "correct": 1,
    "explanation": "Các ranh giới xác định: âm/0 -> {-1, 0}; 12/13 -> {12, 13}; 17/18 -> {17, 18}; 64/65 -> {64, 65}. Không có biên trên hữu hạn cho >=65. Tổng cộng = 2 × 4 = 8 giá trị phân biệt!",
    "mnemonic": "Vùng mở '>=65' chỉ có biên dưới (64, 65), không có biên trên!"
  },
  {
    "id": "ehc_c4_04",
    "chapter": 4,
    "section": "4.2.3",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Hệ thống duyệt học phí có 3 điều kiện nhị phân: C1 (Đúng hạn), C2 (Đủ tín chỉ), C3 (Hộ nghèo). Trong đó tổ hợp (C1=F, C3=T) là BẤT KHẢ THI do chính sách cấm xét hộ nghèo sau khi trễ hạn (giả sử C1=F luôn bị khóa hồ sơ, bỏ qua C2/C3). Nếu biểu diễn bằng bảng quyết định đầy đủ rút gọn (loại cột bất khả thi), bảng còn bao nhiêu cột hành động KHẢ THI cho các tổ hợp của (C1=T) cộng trường hợp khóa (C1=F)?",
    "options": [
      "A. 6 cột",
      "B. 8 cột",
      "C. 4 cột",
      "D. 5 cột"
    ],
    "correct": 3,
    "explanation": "Khi C1=T: có 2×2 = 4 tổ hợp khả thi của (C2, C3): (T,T), (T,F), (F,T), (F,F). Khi C1=F: vì luôn bị khóa hồ sơ bất kể C2/C3 (trong đó C3=N/A không áp dụng), chỉ cần 1 cột (F, -, N/A) => Tổng cộng = 4 + 1 = 5 cột!",
    "mnemonic": "4 cột cho C1=T + 1 cột khóa cho C1=F = 5 cột."
  },
  {
    "id": "ehc_c4_05",
    "chapter": 4,
    "section": "4.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một điều kiện trong bảng quyết định KHÔNG phải nhị phân mà có 3 giá trị rời rạc (Hạng Đồng / Bạc / Vàng), kết hợp cùng 2 điều kiện nhị phân (T/F) độc lập khác. Bảng quyết định đầy đủ chưa rút gọn có bao nhiêu cột?",
    "options": [
      "A. 12 cột",
      "B. 6 cột",
      "C. 8 cột",
      "D. 9 cột"
    ],
    "correct": 0,
    "explanation": "Đừng máy móc dùng 2^n! Số cột = tích số giá trị của từng điều kiện: 3 × 2 × 2 = 12 cột quy tắc!",
    "mnemonic": "Đa giá trị => NHÂN số lựa chọn của từng dòng điều kiện: 3 × 2 × 2 = 12!"
  },
  {
    "id": "ehc_c4_06",
    "chapter": 4,
    "section": "4.2.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Một hệ thống có 3 trạng thái {A, B, C} với các chuyển đổi hợp lệ:\n- A --e1--> B\n- B --e2--> C\n- C --e3--> A\n- B --e3--> A\n- C --e1--> B\nTrong kiểm thử chuyển đổi trạng thái, bao nhiêu ca kiểm thử (từ A) ít nhất là cần để đạt 100% bao phủ '1-switch' so với '0-switch'? Riêng cho '0-switch' (mọi chuyển đổi đơn lẻ hợp lệ), số chuyển đổi phải phủ là:",
    "options": [
      "A. 3 chuyển đổi",
      "B. 4 chuyển đổi",
      "C. 5 chuyển đổi",
      "D. 6 chuyển đổi"
    ],
    "correct": 2,
    "explanation": "0-switch coverage (valid transitions coverage) yêu cầu đi qua mỗi chuyển đổi hợp lệ đơn lẻ ít nhất 1 lần. Đề liệt kê đúng 5 mũi tên hợp lệ => cần phủ đủ 5 chuyển đổi (có thể gộp thành 1 đường dài: A-e1->B-e3->A-e1->B-e2->C-e1->B-e2->C-e3->A).",
    "mnemonic": "0-switch = Mỗi mũi tên hợp lệ đơn lẻ được đi qua ít nhất 1 lần (5 mũi tên)."
  },
  {
    "id": "ehc_c4_07",
    "chapter": 4,
    "section": "4.3.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Xét đoạn mã giả có vòng lặp:\n1: i = 0\n2: WHILE (i < n) DO\n3:   PRINT i\n4:   i = i + 1\n5: END WHILE\n6: PRINT \"DONE\"\nĐể đạt 100% Bao phủ câu lệnh (Statement) VÀ 100% Bao phủ nhánh (Branch), bộ kiểm thử nào sau đây là ĐÚNG và nhỏ nhất?",
    "options": [
      "A. Cần tối thiểu 2 ca kiểm thử: n = 0 và n = 1",
      "B. Chỉ cần 1 ca kiểm thử với n = 0",
      "C. Chỉ cần 1 ca kiểm thử với n = 1",
      "D. Chỉ cần 1 ca kiểm thử với n = 2"
    ],
    "correct": 2,
    "explanation": "Bẫy kinh điển của ISTQB! Kiểm tra từng bước với n = 1:\n- Lần lặp 1: i=0 < 1 là TRUE -> chạy dòng 3, 4 (i thành 1).\n- Lần lặp 2: i=1 < 1 là FALSE -> thoát vòng lặp, chạy dòng 6!\nChỉ ĐÚNG 1 ca kiểm thử `n = 1` đã đi qua MỌI câu lệnh (1,2,3,4,6) VÀ cả 2 nhánh của WHILE (True ở lần 1, False ở lần 2)! (Với n=0 chỉ vào False, bỏ qua dòng 3,4).",
    "mnemonic": "WHILE (i < n): Chỉ cần n = 1 là 1 lần True + 1 lần False => 100% Statement & Branch!"
  },
  {
    "id": "ehc_c4_08",
    "chapter": 4,
    "section": "4.3.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Mối quan hệ bao hàm (subsumption) nào sau đây là SAI tuyệt đối?",
    "options": [
      "A. 100% Statement Coverage luôn đảm bảo 100% Branch Coverage trên cùng đoạn mã",
      "B. 100% 3-value BVA bao hàm toàn bộ các giá trị thuộc tập 2-value BVA tương ứng",
      "C. 100% Branch Coverage luôn đảm bảo 100% Statement Coverage trên cùng đoạn mã",
      "D. 100% Valid Transitions (0-switch) luôn đảm bảo 100% All States (khả đạt)"
    ],
    "correct": 0,
    "explanation": "Khẳng định 100% Statement Coverage luôn đảm bảo 100% Branch Coverage là SAI hoàn toàn: ví dụ `IF (x > 0) { y = 1; }` chỉ cần x=1 là đạt 100% Statement Coverage nhưng Branch Coverage mới chỉ 50% (chưa đi nhánh False)! Các mối quan hệ còn lại đều đúng.",
    "mnemonic": "Branch => Statement (ĐÚNG); Statement => Branch (SAI tuyệt đối!)."
  },
  {
    "id": "ehc_c4_09",
    "chapter": 4,
    "section": "4.3.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Cho đoạn mã:\n1: IF (a > 5) THEN\n2:   x = 1\n3: ELSE\n4:   x = 2\n5: END IF\n6: IF (b > 5) THEN\n7:   y = 1\n8: ELSE\n9:   y = 2\n10: END IF\nNgười kiểm thử chạy 2 ca: TC1=(a=10, b=1) và TC2=(a=1, b=10). Tỷ lệ Branch Coverage đạt được là bao nhiêu?",
    "options": [
      "A. 50%",
      "B. 75%",
      "C. 80%",
      "D. 100%"
    ],
    "correct": 3,
    "explanation": "Có 4 nhánh: IF1-T, IF1-F, IF2-T, IF2-F. TC1=(10,1) phủ IF1-T và IF2-F. TC2=(1,10) phủ IF1-F và IF2-T. Hợp 2 ca phủ ĐỦ cả 4/4 nhánh = 100% Branch Coverage (và 100% Statement Coverage)!",
    "mnemonic": "Ghép chéo (T,F) và (F,T) cũng phủ kín 100% Branch như (T,T) và (F,F)!"
  },
  {
    "id": "ehc_c4_10",
    "chapter": 4,
    "section": "4.4.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong trường hợp nào Kiểm thử thăm dò (Exploratory testing) mang lại giá trị VƯỢT TRỘI so với kiểm thử dựa trên kịch bản viết sẵn?",
    "options": [
      "A. Khi hệ thống safety-critical đòi hỏi bằng chứng truy vết pháp lý từng bước cố định",
      "B. Khi tài liệu đặc tả thiếu/kém hoặc cần khám phá nhanh lỗi bất ngờ sau test chính",
      "C. Khi cần chạy lặp lại hàng nghìn lần bộ hồi quy giống hệt nhau trên đường ống CI",
      "D. Khi yêu cầu bắt buộc kiểm tra chính xác các phép tính thập phân theo bảng quyết định"
    ],
    "correct": 1,
    "explanation": "Mục 4.4.2 nêu Exploratory testing cực kỳ hữu ích khi ít hoặc không có đặc tả, áp lực thời gian lớn, hoặc để bổ trợ tìm các lỗi khó lường sau khi đã chạy các kỹ thuật chính thức.",
    "mnemonic": "Thiếu tài liệu + Gấp + Tìm lỗi bất ngờ => Kiểm thử thăm dò (Exploratory)."
  },
  {
    "id": "ehc_c4_11",
    "chapter": 4,
    "section": "4.5.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong ATDD, lợi ích KHÔNG được mong đợi nào sau đây là một hiểu lầm phổ biến?",
    "options": [
      "A. Tham gia sớm của kiểm thử viên giúp phát hiện mâu thuẫn yêu cầu trước khi lập trình",
      "B. Tiêu chí chấp nhận tích cực và tiêu cực đều giúp làm rõ hành vi mong đợi hệ thống",
      "C. Các test chấp nhận có thể dùng làm tài liệu sống rõ ràng cho cả nhóm Agile",
      "D. Mọi ca test chấp nhận viết ra đều bắt buộc phải tự động hóa hoàn toàn ngay lập tức"
    ],
    "correct": 3,
    "explanation": "Mục 4.5.3 lưu ý không phải ca test chấp nhận nào trong ATDD cũng bắt buộc tự động hóa (mặc dù nhiều ca phù hợp tự động hóa); nếu cần tự động thì nhóm nên cân nhắc chi phí/giá trị cụ thể.",
    "mnemonic": "ATDD khuyến khích tự động hóa nhưng KHÔNG bắt buộc auto 100% test chấp nhận."
  },
  {
    "id": "ehc_c5_01",
    "chapter": 5,
    "section": "5.1.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Phát biểu nào sau đây phân biệt ĐÚNG giữa DoR (Definition of Ready) và DoD (Definition of Done) trong dự án Agile?",
    "options": [
      "A. DoD có thể thay đổi tự do giữa chừng mỗi khi không kịp hoàn tất hết Story trong Sprint",
      "B. DoR tương đương Entry criteria để bắt đầu làm Story; DoD tương đương Exit criteria",
      "C. DoR là tiêu chí kết thúc Sprint; DoD là điều kiện môi trường trước khi chạy smoke test",
      "D. DoR chỉ áp dụng cho công việc của Tester; DoD chỉ áp dụng cho phần code của Dev"
    ],
    "correct": 1,
    "explanation": "Mục 5.1.3 nêu chính xác: DoR là tương đương của Entry criteria (tiêu chí bắt đầu cho User Story/iteration), DoD là tương đương của Exit criteria (tiêu chí hoàn thành) và là cam kết chất lượng chung của toàn nhóm.",
    "mnemonic": "DoR = Entry Criteria (đầu vào) | DoD = Exit Criteria (đầu ra)."
  },
  {
    "id": "ehc_c5_02",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Một hạng mục kiểm thử có ước lượng 3 điểm: O = 6 ngày, M = 12 ngày, P = 30 ngày. Nhóm muốn tính khoảng ước lượng 99.7% (E ± 3×SD) và so sánh với giá trị trung bình cộng giản đơn (O+M+P)/3. Phát biểu nào ĐÚNG?",
    "options": [
      "A. E = 15 ngày; SD = 4 ngày; khoảng E ± 3×SD là từ 3 đến 27 ngày",
      "B. E = 16 ngày; SD = 4 ngày; (O+M+P)/3 cũng bằng 16 ngày nên hai cách cho cùng số",
      "C. E = 14 ngày; SD = 4 ngày; khoảng E ± 3×SD là từ 2 đến 26 ngày",
      "D. E = 14 ngày; SD = 6 ngày; khoảng E ± 3×SD là từ -4 đến 32 ngày"
    ],
    "correct": 2,
    "explanation": "Tính chuẩn từng bước: E = (6 + 4×12 + 30) / 6 = (6 + 48 + 30) / 6 = 84 / 6 = 14 ngày! SD = (30 - 6) / 6 = 24 / 6 = 4 ngày! Khoảng E ± 3×SD = 14 ± 12 = [2, 26] ngày! (Bẫy lấy trung bình cộng (6+12+30)/3 = 16 để đánh lừa).",
    "mnemonic": "Luôn tính cẩn thận (O + 4M + P)/6; E=14, SD=4 => [2..26]."
  },
  {
    "id": "ehc_c5_03",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Nhận định nào sau đây về 4 kỹ thuật ước lượng nỗ lực kiểm thử (mục 5.1.4) là SAI?",
    "options": [
      "A. Three-point estimation là kỹ thuật dựa trên số liệu lịch sử (metrics-based technique)",
      "B. Extrapolation dùng dữ liệu đo sớm từ chính dự án hiện tại để dự phóng phần còn lại",
      "C. Ratios dùng tỷ lệ chuẩn từ các dự án trước đó (ví dụ tỷ lệ nỗ lực Dev : Test)",
      "D. Planning Poker là biến thể của Wideband Delphi thường được dùng trong nhóm Agile"
    ],
    "correct": 0,
    "explanation": "Three-point estimation (Ước lượng 3 điểm) dựa vào đánh giá O, M, P của chuyên gia nên thuộc nhóm EXPERT-BASED (dựa trên chuyên gia), KHÔNG phải metrics-based!",
    "mnemonic": "Metrics-based = Ratios, Extrapolation | Expert-based = Wideband Delphi, 3-Point!"
  },
  {
    "id": "ehc_c5_04",
    "chapter": 5,
    "section": "5.1.5",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Có 5 ca kiểm thử với mức ưu tiên giảm dần: T1 (Cao nhất), T2 (Cao), T3 (TB), T4 (Thấp), T5 (Rất thấp). Phụ thuộc kỹ thuật: T1 cần T4; T2 cần T5; T3 không phụ thuộc ai. Nếu thời gian chỉ đủ chạy 3 ca kiểm thử đầu tiên trong đợt vá gấp, thứ tự nào chạy được T1 sớm nhất và hợp lệ kỹ thuật?",
    "options": [
      "A. T4 -> T1 -> T3",
      "B. T5 -> T2 -> T1",
      "C. T4 -> T5 -> T1",
      "D. T1 -> T2 -> T3"
    ],
    "correct": 0,
    "explanation": "T1 (ưu tiên cao nhất) bắt buộc phải có T4 trước => chạy cặp (T4 -> T1) là xong T1 chỉ trong 2 ca đầu! Còn lại 1 suất cuối: T2 bị chặn bởi T5 nên không chạy riêng được, trong khi T3 không phụ thuộc nên chạy T3 thứ 3! Kết quả: T4 -> T1 -> T3!",
    "mnemonic": "Khi bị cắt thời gian, mở khóa ca ưu tiên cao nhất tốn ít prerequisite nhất (T4->T1->T3)!"
  },
  {
    "id": "ehc_c5_05",
    "chapter": 5,
    "section": "5.1.7",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Nhận định nào sau đây về Testing Quadrants (4 góc phần tư kiểm thử của Brian Marick) là CHÍNH XÁC nhất?",
    "options": [
      "A. Q2 chứa kiểm thử tải hiệu năng còn Q4 chứa kiểm thử chấp nhận của người dùng cuối",
      "B. Các bài kiểm thử Q3 không cần thực hiện nếu Q1 và Q2 đã đạt 100% độ bao phủ nhánh",
      "C. Mọi góc phần tư bắt buộc đều phải tự động hóa 100% mới đạt chuẩn Agile của ISTQB",
      "D. Q1 tập trung tự động hóa; Q3 thường thiên thủ công hướng phản biện từ người dùng"
    ],
    "correct": 3,
    "explanation": "Theo mục 5.1.7: Q1 thường được tự động hóa (unit/component/integration) trong CI; Q2 có thể auto hoặc manual; Q3 hướng nghiệp vụ phản biện sản phẩm (exploratory, usability, UAT) thường thực hiện thủ công bởi con người; Q4 dùng công cụ (performance, security).",
    "mnemonic": "Q1 = Tự động CI | Q3 = Thủ công góc nhìn người dùng (UAT/Usability/Exploratory)."
  },
  {
    "id": "ehc_c5_06",
    "chapter": 5,
    "section": "5.2.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 rủi ro: (1) Phần mềm tính sai thuế GTGT; (2) Thiết kế giao diện khó hiểu gây nhầm lẫn; (3) Hợp đồng thuê chuyên gia kiểm thử bị chấm dứt sớm; (4) Thiếu công cụ đo tải do ngân sách bị cắt. Cách phân loại ĐÚNG là:",
    "options": [
      "A. Product: (1), (2), (3) | Project: (4)",
      "B. Product: (2), (4) | Project: (1), (3)",
      "C. Product: (1), (2) | Project: (3), (4)",
      "D. Product: (1), (4) | Project: (2), (3)"
    ],
    "correct": 2,
    "explanation": "(1) Sai thuế và (2) giao diện khó hiểu tác động trực tiếp đến chất lượng sản phẩm phần mềm => Product Risks. (3) Mất nhân sự và (4) cắt ngân sách thiếu công cụ tác động lịch trình/năng lực dự án => Project Risks.",
    "mnemonic": "Chất lượng App = Product (1,2) | Nhân sự/Tiền/Công cụ = Project (3,4)."
  },
  {
    "id": "ehc_c5_07",
    "chapter": 5,
    "section": "5.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Nếu nhóm áp dụng kiểm thử dựa trên rủi ro (risk-based testing) nhưng kết thúc dự án chỉ còn đủ thời gian kiểm thử 60% phạm vi, hệ quả nào sau đây là SAI?",
    "options": [
      "A. Các rủi ro chưa được kiểm thử phải được báo cáo rõ là rủi ro tồn đọng (residual)",
      "B. Có thể tự động tuyên bố 40% phần chưa test không chứa bất kỳ khiếm khuyết nào",
      "C. Khách hàng có thể dựa vào báo cáo rủi ro để quyết định phát hành hay dời lịch",
      "D. Các tính năng có mức rủi ro cao nhất đã được ưu tiên kiểm thử kỹ nhất trước đó"
    ],
    "correct": 1,
    "explanation": "Không bao giờ được phép khẳng định phần chưa kiểm thử (40%) sạch lỗi — điều đó vi phạm Nguyên lý 1 và bóp méo thông tin rủi ro tồn đọng cung cấp cho các bên liên quan.",
    "mnemonic": "40% chưa test = Rủi ro tồn đọng phải báo minh bạch, KHÔNG được bảo 'không có bug'!"
  },
  {
    "id": "ehc_c5_08",
    "chapter": 5,
    "section": "5.3.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Nhóm kiểm thử theo dõi thấy số lượng lỗi mới mở mỗi ngày đang giảm đều, 92% test case đã chạy và còn 0 lỗi nghiêm trọng P1, nhưng mới chỉ chạy được 40% test case của mô-đun Thanh toán mới rủi ro cao nhất. Kết luận nào KHÁCH QUAN nhất cho báo cáo tiến độ?",
    "options": [
      "A. Đề xuất phát hành ngay vì tổng tỷ lệ thực thi toàn dự án đã vượt mốc 90%",
      "B. Báo cáo rõ độ phủ chưa cân bằng và rủi ro cao tại Thanh toán vẫn chưa kiểm hết",
      "C. Chuyển toàn bộ các ca kiểm thử Thanh toán còn lại sang trạng thái 'Pass tạm thời'",
      "D. Ngừng giám sát chỉ số lỗi vì số lỗi phát hiện hằng ngày đã có xu hướng giảm dần"
    ],
    "correct": 1,
    "explanation": "Bẫy chỉ số tổng hợp (vanity metric 92%)! Báo cáo tiến độ chuẩn mục 5.3.1–5.3.2 phải cung cấp bối cảnh rủi ro rõ ràng: mô-đun rủi ro cao nhất mới đạt 40% là tín hiệu nguy hiểm cần Test Control điều phối lại nguồn lực thay vì phát hành vội.",
    "mnemonic": "92% tổng thể vô nghĩa nếu vùng rủi ro cao nhất mới chạy 40%!"
  },
  {
    "id": "ehc_c5_09",
    "chapter": 5,
    "section": "5.5",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một kiểm thử viên phát hiện cùng 1 lỗi hệ thống trên 3 trình duyệt khác nhau. Trong quy trình quản lý lỗi (mục 5.5), điều gì có thể được ghi nhận như một 'trạng thái/kết quả hợp lệ' khi đóng báo cáo lỗi sau điều tra mà KHÔNG sửa mã nguồn?",
    "options": [
      "A. Có thể đóng nếu xác định là báo trùng lặp, lỗi giả hoặc được chấp nhận hoãn lại",
      "B. Phải tự động nâng lên mức P1 và bắt buộc trì hoãn mọi bản phát hành vô thời hạn",
      "C. Xóa hẳn phiếu báo lỗi khỏi cơ sở dữ liệu để tránh làm xấu thống kê chất lượng",
      "D. Chỉ cho phép đóng phiếu khi lập trình viên đã sửa mã và qua kiểm thử xác nhận"
    ],
    "correct": 0,
    "explanation": "Mục 5.5 nêu rõ vòng đời defect có thể xử lý không chỉ bằng cách sửa code — các báo cáo có thể được đóng/chuyển trạng thái do trùng lặp (duplicate), báo nhầm (false positive), hoặc thay đổi yêu cầu/chấp nhận hoãn lại (deferred) tùy quy trình.",
    "mnemonic": "Không phải defect report nào cũng sửa code — có thể là Duplicate / False Positive / Deferred."
  },
  {
    "id": "ehc_c6_01",
    "chapter": 6,
    "section": "6.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Doanh nghiệp chọn một công cụ tự động hóa kiểm thử hoàn toàn miễn phí (open-source), sau đó phát hiện thư viện không tương thích với công nghệ frontend mới và tác giả dự án đã ngừng cập nhật suốt 3 năm qua. Đây là ví dụ rõ nhất của rủi ro nào trong mục 6.2?",
    "options": [
      "A. Rủi ro chi phí bản quyền thương mại tăng đột ngột do vi phạm số lượng tài khoản",
      "B. Rủi ro không thể chạy kiểm thử tĩnh vì công cụ chỉ chạy trên đường ống CI/CD",
      "C. Rủi ro về kỳ vọng phi thực tế dẫn đến bỏ qua kiểm thử thăm dò thủ công hàng ngày",
      "D. Rủi ro chọn công cụ không tương thích kỹ thuật và bị ngừng hỗ trợ/bảo trì"
    ],
    "correct": 3,
    "explanation": "Mục 6.2 nêu rõ các rủi ro đặc thù: chọn công cụ không tương thích nền tảng công nghệ, hoặc với công cụ mã nguồn mở là nguy cơ dự án bị bỏ rơi/ngừng cập nhật (lack of ongoing support).",
    "mnemonic": "Open-source không tốn phí license nhưng có rủi ro Ngừng hỗ trợ & Không tương thích!"
  },
  {
    "id": "ehc_c6_02",
    "chapter": 6,
    "section": "6.1-6.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 phát biểu về lợi ích và rủi ro của tự động hóa kiểm thử:\n(I) Có thể tạo ra độ bao phủ và số liệu đánh giá khách quan hơn.\n(II) Đảm bảo tự động phát hiện 100% các khiếm khuyết về tính khả dụng (usability).\n(III) Giảm đáng kể thời gian lặp lại các bài kiểm thử hồi quy ổn định.\n(IV) Không đòi hỏi bất kỳ kỹ năng lập trình hay quy chuẩn bảo trì testware nào.\nCặp phát biểu nào ĐÚNG?",
    "options": [
      "A. (II) và (IV)",
      "B. (III) và (IV)",
      "C. (I) và (III)",
      "D. (I) và (II)"
    ],
    "correct": 2,
    "explanation": "(I) và (III) đúng chuẩn mục 6.2. (II) sai vì đánh giá khả dụng/trải nghiệm người dùng cần con người. (IV) sai vì tự động hóa đòi hỏi kỹ năng kỹ thuật và chi phí bảo trì liên tục.",
    "mnemonic": "Lợi ích thực tế: Khách quan (I) + Nhanh hồi quy (III). Còn (II) & (IV) là ảo tưởng!"
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
