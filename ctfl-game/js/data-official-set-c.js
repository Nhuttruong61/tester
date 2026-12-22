/**
 * ISTQB® CTFL v4.0 — OFFICIAL SAMPLE EXAM SET C (Version 1.6, Release March 25, 2025)
 * Nguồn chính thức: https://istqb.org/?sdm_process_download=1&download_id=3369 (Questions)
 *                  https://istqb.org/?sdm_process_download=1&download_id=3372 (Answers)
 * © International Software Testing Qualifications Board (ISTQB®) — Bản dịch Việt–Anh phục vụ học tập phi thương mại.
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 */
(function (global) {
  'use strict';

  global.CTFL_OFFICIAL_SET_C = [
    {
      id: "istqb_c_01",
      chapter: 1,
      section: "1.1.1",
      lo: "FL-1.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q1)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Phát biểu nào sau đây là một mục tiêu kiểm thử (test objective) điển hình?",
      options: [
        "A. Thẩm định (validating) rằng các yêu cầu đã lập tài liệu được đáp ứng",
        "B. Gây ra hỏng hóc (failures) và xác định khiếm khuyết (defects)",
        "C. Tạo ra lỗi con người (errors) và xác định nguyên nhân gốc rễ",
        "D. Xác minh (verifying) đối tượng kiểm thử đáp ứng kỳ vọng người dùng"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.1.1): Gây ra hỏng hóc và phát hiện khiếm khuyết là mục tiêu phổ biến nhất của kiểm thử động. Lưu ý bẫy đảo thuật ngữ: verification gắn với yêu cầu đã đặc tả (documented/specified requirements), còn validation gắn với nhu cầu/kỳ vọng người dùng. Tester không 'tạo ra error', và tìm nguyên nhân gốc rễ thuộc gỡ lỗi (debugging).",
      mnemonic: "Verify = đặc tả | Validate = nhu cầu user | Test = gây failure tìm defect."
    },
    {
      id: "istqb_c_02",
      chapter: 1,
      section: "1.1.2",
      lo: "FL-1.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q2)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào mô tả ĐÚNG NHẤT sự khác biệt giữa kiểm thử (testing) và gỡ lỗi (debugging)?",
      options: [
        "A. Kiểm thử gây ra hỏng hóc trong khi gỡ lỗi trực tiếp khắc phục hỏng hóc",
        "B. Kiểm thử là hoạt động tiêu cực còn gỡ lỗi là hoạt động mang tính tích cực",
        "C. Kiểm thử xác định lỗi tồn tại còn gỡ lỗi loại bỏ khiếm khuyết",
        "D. Kiểm thử tìm nguyên nhân khiếm khuyết còn gỡ lỗi sửa nguyên nhân đó"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-1.1.2): Kiểm thử xác định sự tồn tại của khiếm khuyết (trực tiếp qua rà soát/phân tích tĩnh hoặc gián tiếp bằng cách gây hỏng hóc khi kiểm thử động). Gỡ lỗi là hoạt động riêng (thường do lập trình viên thực hiện) nhằm định vị và loại bỏ khiếm khuyết — không phải 'sửa hỏng hóc' hay sửa trực tiếp lỗi con người.",
      mnemonic: "Testing phát hiện defect tồn tại; Debugging định vị và loại bỏ defect."
    },
    {
      id: "istqb_c_03",
      chapter: 1,
      section: "1.3.1",
      lo: "FL-1.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q3)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "'Ảo tưởng về việc không có khiếm khuyết' (absence-of-defects fallacy) là một trong các nguyên lý kiểm thử. Ví dụ nào thể hiện việc xử lý nguyên lý này trong thực tế?",
      options: [
        "A. Giải thích rằng kiểm thử không thể chứng minh không còn khiếm khuyết",
        "B. Hỗ trợ người dùng cuối thực hiện kiểm thử chấp nhận (acceptance testing)",
        "C. Đảm bảo không còn khiếm khuyết triển khai nào trong hệ thống bàn giao",
        "D. Sửa đổi các bài kiểm thử không còn gây lỗi để giảm số khiếm khuyết"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.3.1): Absence-of-defects fallacy cảnh báo rằng việc sửa hết lỗi kỹ thuật so với đặc tả vẫn không đảm bảo người dùng hài lòng nếu hệ thống không đáp ứng nhu cầu thực tế. Do đó cần hỗ trợ người dùng cuối thực hiện acceptance testing (validation). Giải thích không thể chứng minh hết lỗi thuộc Nguyên lý 1; sửa test không gây lỗi thuộc 'Tests wear out'.",
      mnemonic: "Chống ảo tưởng hết lỗi = Validation cùng người dùng cuối (UAT)!"
    },
    {
      id: "istqb_c_04",
      chapter: 1,
      section: "1.4.1",
      lo: "FL-1.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q4)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Chọn HAI hoạt động kiểm thử có NHIỀU KHẢ NĂNG áp dụng phân tích giá trị biên (boundary value analysis) và phân vùng tương đương (equivalence partitioning) nhất:\n(1) Triển khai kiểm thử (Test implementation)\n(2) Thiết kế kiểm thử (Test design)\n(3) Thực thi kiểm thử (Test execution)\n(4) Giám sát kiểm thử (Test monitoring)\n(5) Phân tích kiểm thử (Test analysis)",
      options: [
        "A. (1) và (2)",
        "B. (2) và (5)",
        "C. (2) và (3)",
        "D. (4) và (5)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.1): Kỹ thuật kiểm thử (như BVA và EP) thường được sử dụng trong 'Phân tích kiểm thử' (Test analysis) để xác định điều kiện kiểm thử/mục bao phủ và trong 'Thiết kế kiểm thử' (Test design) để xây dựng ca kiểm thử. Triển khai kiểm thử gom test case thành test procedure; thực thi chỉ chạy; giám sát theo dõi tiến độ.",
      mnemonic: "EP/BVA dùng ở Test Analysis (tìm điều kiện) & Test Design (viết test case)."
    },
    {
      id: "istqb_c_05",
      chapter: 1,
      section: "1.4.3",
      lo: "FL-1.4.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q5)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho các sản phẩm kiểm thử (testware) sau:\n1. Các mục bao phủ (Coverage items)\n2. Yêu cầu thay đổi (Change requests)\n3. Lịch thực thi kiểm thử (Test execution schedule)\n4. Điều kiện kiểm thử ưu tiên (Prioritized test conditions)\n\nVà các hoạt động kiểm thử:\nA. Phân tích kiểm thử (Test analysis)\nB. Thiết kế kiểm thử (Test design)\nC. Triển khai kiểm thử (Test implementation)\nD. Kết thúc kiểm thử (Test completion)\n\nCách ghép nào ĐÚNG NHẤT giữa testware và hoạt động tạo ra nó?",
      options: [
        "A. 1B, 2D, 3C, 4A",
        "B. 1B, 2D, 3A, 4C",
        "C. 1D, 2C, 3A, 4B",
        "D. 1D, 2C, 3B, 4A"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.3): Phân tích kiểm thử (Test analysis) tạo ra điều kiện kiểm thử đã ưu tiên (4). Thiết kế kiểm thử (Test design) tạo ra các mục bao phủ (1), ca kiểm thử, yêu cầu dữ liệu/môi trường. Triển khai kiểm thử (Test implementation) tạo lịch thực thi kiểm thử (3), test procedure, test data. Kết thúc kiểm thử (Test completion) tạo báo cáo kết thúc, bài học kinh nghiệm và yêu cầu thay đổi (2).",
      mnemonic: "Analysis->Điều kiện | Design->Coverage items | Implementation->Lịch chạy | Completion->Change request."
    },
    {
      id: "istqb_c_06",
      chapter: 1,
      section: "1.4.5",
      lo: "FL-1.4.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q6)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào về các vai trò kiểm thử (testing roles) có NHIỀU KHẢ NĂNG ĐÚNG NHẤT?",
      options: [
        "A. Trong Agile, nhóm tự làm quản lý kiểm thử còn việc kiểm thử do một người ngoài nhóm thực hiện",
        "B. Vai trò kiểm thử phụ trách giám sát/kiểm soát, còn quản lý phụ trách lập kế hoạch/kết thúc",
        "C. Trong Agile, Test Manager ngoài nhóm quản lý liên nhóm còn một số tác vụ do nhóm tự làm",
        "D. Vai trò quản lý làm phân tích và thiết kế, còn vai trò kiểm thử làm triển khai và thực thi"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.5): Trong phát triển Agile, một số nhiệm vụ quản lý kiểm thử được nhóm tự đảm nhận; tuy nhiên các hoạt động quản lý kiểm thử trải rộng qua nhiều nhóm thường do một Test Manager bên ngoài nhóm phụ trách. Nhắc lại: vai trò test management phụ trách planning, monitoring & control, completion; còn vai trò testing phụ trách analysis, design, implementation, execution.",
      mnemonic: "Agile: task nhỏ team tự quản, liên nhóm do Test Manager bên ngoài."
    },
    {
      id: "istqb_c_07",
      chapter: 1,
      section: "1.5.2",
      lo: "FL-1.5.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q7)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Ưu điểm nào sau đây thuộc về phương pháp tiếp cận toàn đội (whole-team approach)?",
      options: [
        "A. Nhóm không cần kiểm thử viên",
        "B. Cải thiện động lực phối hợp trong nhóm",
        "C. Thành viên chỉ làm chuyên môn riêng",
        "D. Quy mô nhóm làm việc lớn hơn"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.2): Whole-team approach tận dụng đa dạng kỹ năng của từng thành viên, qua đó thúc đẩy động lực nhóm (team dynamics), giao tiếp và cộng tác tốt hơn. Trong mô hình này kiểm thử viên vẫn đóng vai trò thiết yếu; bất kỳ ai đủ kỹ năng đều có thể hỗ trợ nhiệm vụ liên quan, không phải chỉ làm riêng biệt hay yêu cầu nhóm đông hơn.",
      mnemonic: "Whole-team approach => Cải thiện giao tiếp, cộng tác & team dynamics."
    },
    {
      id: "istqb_c_08",
      chapter: 1,
      section: "1.5.3",
      lo: "FL-1.5.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q8)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào về tính độc lập của kiểm thử (independence of testing) là ĐÚNG?",
      options: [
        "A. Kiểm thử viên độc lập tìm thêm lỗi nhờ góc nhìn kỹ thuật khác, nhưng dễ phát sinh quan hệ đối đầu với lập trình viên",
        "B. Lập trình viên quen mã nguồn nên khó tự tìm lỗi, nhưng cùng nền tảng với kiểm thử viên nên tester cũng thấy lỗi tương tự",
        "C. Kiểm thử độc lập bắt buộc dùng tester ngoài nhóm và ngoài tổ chức, nhưng họ khó hiểu nghiệp vụ",
        "D. Tester ngoài nhóm độc lập hơn tester trong nhóm, nhưng tester trong nhóm dễ bị đổ lỗi khi trễ phát hành"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.3): Lợi ích chính của kiểm thử độc lập là tester có góc nhìn kỹ thuật, nền tảng và thiên kiến khác lập trình viên nên dễ phát hiện các lỗi khác nhau; nhược điểm chính là dễ bị cô lập, thiếu giao tiếp và dẫn đến quan hệ đối đầu (adversarial relationship). Lập trình viên thực tế tìm rất hiệu quả nhiều lỗi trong mã của chính họ.",
      mnemonic: "Độc lập => Góc nhìn khác (lợi) nhưng dễ cô lập/đối đầu (hại)."
    },
    {
      id: "istqb_c_09",
      chapter: 2,
      section: "2.1.2",
      lo: "FL-2.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q9)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Thực hành kiểm thử tốt nào sau đây áp dụng cho MỌI vòng đời phát triển phần mềm (SDLC)?",
      options: [
        "A. Mỗi cấp độ kiểm thử có một cấp độ phát triển tương ứng",
        "B. Mỗi mục tiêu kiểm thử có một mục tiêu phát triển tương ứng",
        "C. Mỗi hoạt động kiểm thử có một hoạt động người dùng tương ứng",
        "D. Mỗi hoạt động phát triển có một hoạt động kiểm thử tương ứng"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.2): Kiểm soát chất lượng áp dụng cho mọi hoạt động phát triển phần mềm, nghĩa là với MỌI hoạt động phát triển đều có một hoạt động kiểm thử tương ứng. Không tồn tại khái niệm 'development level' đối xứng cố định, mục tiêu kiểm thử khác mục tiêu phát triển, và không phải mọi bài kiểm thử đều tương ứng với hoạt động người dùng.",
      mnemonic: "Every development activity <-> Corresponding test activity!"
    },
    {
      id: "istqb_c_10",
      chapter: 2,
      section: "2.1.3",
      lo: "FL-2.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q10)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Phương pháp nào sau đây là ví dụ về hướng tiếp cận phát triển ưu tiên kiểm thử (test-first approach)?",
      options: [
        "A. Component Test-Driven Development (Kiểm thử thành phần)",
        "B. Integration Test-Driven Development (Kiểm thử tích hợp)",
        "C. System Test-Driven Development (Kiểm thử hệ thống)",
        "D. Acceptance Test-Driven Development (ATDD)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.3): Ba phương pháp test-first điển hình trong Syllabus v4.0 là TDD (Test-Driven Development), ATDD (Acceptance Test-Driven Development) và BDD (Behavior-Driven Development). Ba tên còn lại là thuật ngữ gây nhiễu không được định nghĩa chuẩn trong ISTQB.",
      mnemonic: "3 anh em Test-First chuẩn ISTQB: TDD, ATDD, BDD."
    },
    {
      id: "istqb_c_11",
      chapter: 2,
      section: "2.1.5",
      lo: "FL-2.1.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q11)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào mô tả ĐÚNG NHẤT về 'dịch trái' (shift-left)?",
      options: [
        "A. Khi dev đồng ý, tự động hóa các tác vụ thủ công phía trái quy trình kiểm thử để tiết kiệm chi phí",
        "B. Khi hiệu quả chi phí, đưa kiểm thử sớm hơn trong SDLC để giảm tổng chi phí chất lượng",
        "C. Khi còn thời gian rảnh, tester tự động hóa hồi quy bắt đầu từ component và integration test",
        "D. Khi khả thi, đào tạo tester làm sớm để tự động hóa thêm nhiều hoạt động kiểm thử ở cuối SDLC"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.5): Shift-left là việc thực hiện kiểm thử sớm hơn trong vòng đời SDLC (nơi có hiệu quả chi phí), nhằm giảm số lỗi phát hiện muộn và hạ tổng chi phí chất lượng (total cost of quality). Không có khái niệm 'bên trái của quy trình kiểm thử', và dồn tự động hóa về cuối SDLC đi ngược với shift-left.",
      mnemonic: "Shift-left = Kéo hoạt động test về sớm trong SDLC (nếu cost-effective)."
    },
    {
      id: "istqb_c_12",
      chapter: 2,
      section: "2.1.6",
      lo: "FL-2.1.6",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q12)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Điều nào sau đây ÍT CÓ KHẢ NĂNG xảy ra nhất từ một buổi họp hồi tưởng (retrospective)?",
      options: [
        "A. Chất lượng đối tượng kiểm thử tương lai tăng nhờ cải tiến thực hành phát triển",
        "B. Hiệu suất kiểm thử tăng nhờ tự động hóa cấu hình môi trường nhanh hơn",
        "C. Hiểu biết của người dùng cuối về quy trình phát triển và kiểm thử tăng lên",
        "D. Kịch bản kiểm thử tự động tốt hơn nhờ phản hồi từ lập trình viên"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.6): Buổi họp hồi tưởng (retrospective) thường có sự tham gia của tester, dev, architect, PO và BA — hiếm khi mời người dùng cuối (end users) hoặc gửi biên bản họp cho họ. Do đó, việc cải thiện hiểu biết của người dùng cuối về quy trình nội bộ là điều ít xảy ra nhất.",
      mnemonic: "Retrospective là họp nội bộ team -> End user hiếm khi dự!"
    },
    {
      id: "istqb_c_13",
      chapter: 2,
      section: "2.2.1",
      lo: "FL-2.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q13)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cấp độ kiểm thử nào đang có NHIỀU KHẢ NĂNG được thực hiện nhất nếu hoạt động tập trung vào thẩm định (validation) và KHÔNG do kiểm thử viên thực hiện?",
      options: [
        "A. Kiểm thử thành phần (Component testing)",
        "B. Kiểm thử tích hợp thành phần (Component integration testing)",
        "C. Kiểm thử tích hợp hệ thống (System integration testing)",
        "D. Kiểm thử chấp nhận (Acceptance testing)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-2.2.1): Kiểm thử chấp nhận (acceptance testing) tập trung vào validation (xác nhận đáp ứng nhu cầu nghiệp vụ và sẵn sàng triển khai) và lý tưởng nhất là do người dùng cuối/khách hàng thực hiện chứ không phải đội ngũ tester. Component và integration test chủ yếu thiên về verification theo đặc tả kỹ thuật.",
      mnemonic: "Validation + người dùng cuối thực hiện => Acceptance testing."
    },
    {
      id: "istqb_c_14",
      chapter: 2,
      section: "2.2.3",
      lo: "FL-2.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q14)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phần mềm định vị vừa được cập nhật vì đã gợi ý các tuyến đường vi phạm luật giao thông (như đi ngược chiều đường một chiều). Cách mô tả nào ĐÚNG NHẤT về việc kiểm thử tiếp theo?",
      options: [
        "A. Chỉ thực hiện kiểm thử xác nhận (confirmation testing) cho bản sửa",
        "B. Kiểm thử xác nhận trước, sau đó kiểm thử hồi quy (regression testing)",
        "C. Chỉ thực hiện kiểm thử hồi quy (regression testing) trên toàn hệ thống",
        "D. Thực hiện kiểm thử hồi quy trước, sau đó mới làm kiểm thử xác nhận"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.2.3): Khi một lỗi được sửa, luôn cần làm kiểm thử xác nhận (confirmation testing) trước để chắc chắn bản sửa đã xử lý triệt để lỗi gợi ý sai đường. Sau đó thực hiện kiểm thử hồi quy (regression testing) để bảo đảm việc sửa đổi không tạo ra hoặc làm lộ lỗi ở những vùng không thay đổi khác.",
      mnemonic: "Sửa lỗi xong: Confirmation TRƯỚC -> Regression SAU!"
    },
    {
      id: "istqb_c_15",
      chapter: 3,
      section: "3.1.3",
      lo: "FL-3.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q15)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho các ví dụ khiếm khuyết sau:\ni. Hai phần khác nhau của tài liệu đặc tả thiết kế mâu thuẫn nhau\nii. Thời gian phản hồi quá chậm khiến người dùng mất kiên nhẫn\niii. Một nhánh mã nguồn không thể chạm tới khi chạy (unreachable code)\niv. Một biến được khai báo nhưng không bao giờ được sử dụng\nv. Dung lượng bộ nhớ tạo báo cáo quá cao\n\nNhóm nào gồm các lỗi dễ được phát hiện bằng kiểm thử tĩnh (static testing) HƠN kiểm thử động?",
      options: [
        "A. ii, v",
        "B. iii, v",
        "C. i, ii, iv",
        "D. i, iii, iv"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-3.1.3): Mâu thuẫn đặc tả (i) được tìm dễ qua rà soát; mã không thể chạm tới (iii) và biến khai báo không dùng (iv) dễ bắt bằng phân tích tĩnh. Ngược lại, thời gian phản hồi chậm (ii) và mức tiêu tốn bộ nhớ khi chạy (v) chỉ đo được trực tiếp khi thực thi phần mềm bằng kiểm thử động.",
      mnemonic: "Tĩnh bắt mâu thuẫn tài liệu, dead code, biến thừa; Động đo thời gian & RAM."
    },
    {
      id: "istqb_c_16",
      chapter: 3,
      section: "3.2.1",
      lo: "FL-3.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q16)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Lợi ích nào sau đây đến từ việc lấy phản hồi sớm và thường xuyên từ các bên liên quan (stakeholders)?",
      options: [
        "A. Các thay đổi về yêu cầu được thấu hiểu và triển khai sớm hơn",
        "B. Đảm bảo bên nghiệp vụ hiểu rõ yêu cầu của chính người dùng",
        "C. Cho phép Product Owner đổi yêu cầu tùy ý không giới hạn",
        "D. Thông báo trước cho người dùng yêu cầu nào bị cắt khi phát hành"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.1): Phản hồi sớm và liên tục từ các bên liên quan giúp giao tiếp sớm các vấn đề chất lượng, tránh hiểu lầm yêu cầu và đảm bảo mọi thay đổi yêu cầu được hiểu cũng như triển khai sớm hơn — nhưng không đồng nghĩa khuyến khích thay đổi tùy tiện vô giới hạn.",
      mnemonic: "Feedback sớm & thường xuyên => Hiểu & cập nhật thay đổi yêu cầu sớm!"
    },
    {
      id: "istqb_c_17",
      chapter: 3,
      section: "3.2.4",
      lo: "FL-3.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q17)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho 4 loại hình rà soát:\n1. Rà soát kỹ thuật (Technical review)\n2. Rà soát không chính thức (Informal review)\n3. Thanh tra (Inspection)\n4. Dạo qua (Walkthrough)\n\nVà 4 mô tả:\nA. Hướng tới đạt đồng thuận, nảy ý tưởng mới và động viên tác giả cải thiện\nB. Gồm đào tạo người rà soát, đạt đồng thuận, nảy ý tưởng mới và tìm lỗi tiềm ẩn\nC. Mục tiêu chính là tìm lỗi tiềm ẩn và yêu cầu thu thập chỉ số (metrics) cải tiến quy trình\nD. Mục tiêu chính là tìm lỗi tiềm ẩn và không tạo tài liệu kết quả chính thức\n\nCặp ghép nào ĐÚNG NHẤT?",
      options: [
        "A. 1A, 2B, 3C, 4D",
        "B. 1A, 2D, 3C, 4B",
        "C. 1B, 2C, 3D, 4A",
        "D. 1C, 2D, 3A, 4B"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.4): Technical review (1) đạt đồng thuận/ra quyết định kỹ thuật, nảy ý tưởng và động viên tác giả (A). Informal review (2) không có quy trình định sẵn và không tạo báo cáo chính thức (D). Inspection (3) trang trọng nhất, bắt buộc thu thập metrics để cải tiến quy trình (C). Walkthrough (4) do tác giả dẫn dắt, có thêm mục tiêu đào tạo người rà soát (B).",
      mnemonic: "Informal=no doc | Inspection=metrics | Walkthrough=tác giả dẫn+đào tạo | Technical=đồng thuận."
    },
    {
      id: "istqb_c_18",
      chapter: 3,
      section: "3.2.5",
      lo: "FL-3.2.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q18)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Yếu tố nào sau đây góp phần làm nên một buổi rà soát (review) thành công?",
      options: [
        "A. Bắt buộc cấp quản lý trực tiếp tham gia làm người rà soát",
        "B. Chia nhỏ sản phẩm công việc lớn thành các phần vừa đủ đọc",
        "C. Đặt mục tiêu đánh giá năng lực người rà soát trong buổi họp",
        "D. Lập kế hoạch rà soát trọn một tài liệu dài trong một phiên"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.5): Chia nhỏ sản phẩm công việc thành các phần nhỏ giúp người rà soát giữ tập trung tốt hơn và hoàn tất trong thời lượng hợp lý. Quản lý cần hỗ trợ quy trình nhưng không bắt buộc làm reviewer; và rà soát tuyệt đối không dùng để đánh giá cá nhân người tham gia.",
      mnemonic: "Review thành công = Chia nhỏ tài liệu, mục tiêu rõ, không phán xét người!"
    },
    {
      id: "istqb_c_19",
      chapter: 4,
      section: "4.1.1",
      lo: "FL-4.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q19)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Điểm khác biệt CHÍNH giữa kỹ thuật kiểm thử hộp đen (black-box) và kỹ thuật dựa trên kinh nghiệm (experience-based) là gì?",
      options: [
        "A. Đối tượng kiểm thử (Test object)",
        "B. Cấp độ kiểm thử áp dụng kỹ thuật",
        "C. Cơ sở kiểm thử (Test basis)",
        "D. Vòng đời phát triển phần mềm (SDLC)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.1.1): Khác biệt cốt lõi là cơ sở kiểm thử (test basis). Kỹ thuật hộp đen dựa trên phân tích hành vi đã đặc tả (specification), còn kỹ thuật dựa trên kinh nghiệm khai thác kiến thức và kinh nghiệm của người kiểm thử (có thể không dùng tài liệu đặc tả). Cả hai đều áp dụng được trên cùng đối tượng, mọi cấp độ và mọi SDLC.",
      mnemonic: "Black-box vs Experience-based khác nhau ở TEST BASIS."
    },
    {
      id: "istqb_c_20",
      chapter: 4,
      section: "4.2.1",
      lo: "FL-4.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q20)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Bạn kiểm thử bộ xác thực mã PIN (chỉ gồm chữ số). PIN hợp lệ có đúng 4 chữ số và không được giống hệt nhau toàn bộ. Các phân vùng tương đương đã xác định:\n• Độ dài PIN: 'đúng' (4 chữ số) | 'sai' (khác 4 chữ số)\n• Số chữ số khác nhau: 'đúng' (ít nhất 2 chữ số khác nhau) | 'sai' (tất cả giống nhau)\n\nBộ dữ liệu đầu vào nào TỐT NHẤT để bao phủ các phân vùng tương đương đã xác định?",
      options: [
        "A. 12, 1111, 1234, 12345",
        "B. 1, 123, 1111, 1234",
        "C. 11, 12, 1111, 12345",
        "D. 123, 1222, 12345"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.1): Bộ '12, 1111, 1234, 12345' bao phủ trọn vẹn: '12' (<4 chữ số - độ dài sai phía dưới), '1111' (độ dài đúng + tất cả giống nhau sai), '1234' (độ dài đúng + >=2 chữ số khác nhau đúng), '12345' (>4 chữ số - độ dài sai phía trên). Các bộ khác thiếu phía trên, thiếu PIN hợp lệ hoặc thiếu trường hợp toàn chữ số giống nhau.",
      mnemonic: "EP tối ưu phủ cả độ dài <4, =4 (đúng & lặp), và >4!"
    },
    {
      id: "istqb_c_21",
      chapter: 4,
      section: "4.2.2",
      lo: "FL-4.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q21)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Quy tắc nghiệp vụ cho biến nguyên `value`:\nIF (value <= 100 OR value >= 200) THEN ghi \"value incorrect\"\nELSE ghi \"value OK\"\n\nÁp dụng phân tích giá trị biên 2 giá trị (2-value BVA), tập dữ liệu nào đạt độ bao phủ biên CAO NHẤT?",
      options: [
        "A. 100, 150, 200, 201",
        "B. 99, 100, 200, 201",
        "C. 98, 99, 100, 101",
        "D. 101, 150, 199, 200"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.2): Ba phân vùng là {..., 99, 100}, {101..199}, {200, 201, ...}. Có 4 mục bao phủ biên cho 2-value BVA: 100, 101, 199, 200 (chú ý 99 và 201 không nằm sát ranh giới đổi kết quả!). Tập {101, 150, 199, 200} trúng 3/4 biên (75%). Ba tập còn lại chỉ trúng 2/4 biên (50%).",
      mnemonic: "Biên 2 giá trị nằm giữa vùng đổi nhãn: {100, 101} và {199, 200}!"
    },
    {
      id: "istqb_c_22",
      chapter: 4,
      section: "4.2.3",
      lo: "FL-4.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q22)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Bảng quyết định phân tích kết quả thi bằng lái xe:\n• R1: C1=-, C2=T, C3=T => Cấp bằng lái\n• R2: C1=-, C2=F, C3=- => Yêu cầu thi lại\n• R3: C1=F, C2=-, C3=F => Yêu cầu học lái bổ sung\n(Trong đó C1: Thi lần đầu? | C2: Đậu lý thuyết? | C3: Đậu thực hành?)\n\nDữ liệu kiểm thử nào chứng minh có quy tắc MÂU THUẪN (contradictory rules) trong bảng?",
      options: [
        "A. C1 = T, C2 = T, C3 = F",
        "B. C1 = T, C2 = F, C3 = T",
        "C. C1 = T, C2 = T, C3 = T và C1 = F, C2 = T, C3 = T",
        "D. C1 = F, C2 = F, C3 = F"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.3): Tổ hợp (C1=F, C2=F, C3=F) khớp đồng thời CẢ R2 (vì C2=F) lẫn R3 (vì C1=F và C3=F), nhưng R2 và R3 lại yêu cầu hai hành động khác nhau — đó là mâu thuẫn. Lưu ý (T, T, F) không khớp cột nào (thiếu sót/omission, không phải mâu thuẫn); (T, F, T) chỉ khớp R2; hai bộ có C2=T, C3=T chỉ khớp R1.",
      mnemonic: "Mâu thuẫn bảng quyết định = 1 tổ hợp khớp >=2 cột khác hành động!"
    },
    {
      id: "istqb_c_23",
      chapter: 4,
      section: "4.2.4",
      lo: "FL-4.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q23)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Cho sơ đồ chuyển trạng thái đặt phòng (6 chuyển đổi hợp lệ):\n• START --(Room request)--> REQUESTING\n• REQUESTING --(Available)--> CONFIRMED\n• REQUESTING --(Not available)--> WAITING LIST\n• WAITING LIST --(Available)--> CONFIRMED\n• WAITING LIST --(Cancel)--> END\n• CONFIRMED --(Pay)--> END\n\nSố ca kiểm thử TỐI THIỂU để đạt 100% bao phủ chuyển đổi hợp lệ (valid transitions coverage) là bao nhiêu?",
      options: [
        "A. 3",
        "B. 2",
        "C. 5",
        "D. 6"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.4): Ba chuyển đổi 'REQUESTING -> CONFIRMED', 'WAITING LIST -> CONFIRMED' và 'WAITING LIST -> END' không thể cùng xuất hiện trong một ca kiểm thử (không có vòng quay lại). Do đó cần tối thiểu 3 ca kiểm thử: (1) START->REQUESTING->CONFIRMED->END; (2) START->REQUESTING->WAITING LIST->CONFIRMED->END; (3) START->REQUESTING->WAITING LIST->END.",
      mnemonic: "Đồ thị DAG có 3 đường đi đầy đủ rời nhau => Tối thiểu 3 test case!"
    },
    {
      id: "istqb_c_24",
      chapter: 4,
      section: "4.3.2",
      lo: "FL-4.3.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q24)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Bạn áp dụng kiểm thử nhánh (branch testing) cho đồ thị luồng điều khiển (CFG) gồm 7 nút (N1..N7) và các cạnh sau:\n• N1 -> N2\n• N2 -> N3 và N3 -> N2 (vòng lặp)\n• N2 -> N4 (thoát vòng lặp)\n• N4 -> N5 và N4 -> N6 (rẽ nhánh if/else)\n• N5 -> N7 và N6 -> N7 (hội tụ kết thúc)\n\nBạn cần kiểm thử bao nhiêu mục bao phủ (coverage items)?",
      options: [
        "A. 2",
        "B. 4",
        "C. 8",
        "D. 7"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.2): Trong kiểm thử nhánh (branch testing), mỗi mục bao phủ là một nhánh tương ứng với một CẠNH (edge) có hướng trong đồ thị luồng điều khiển. Đếm tổng số cạnh: N1->N2 (1), N2->N3 (2), N3->N2 (3), N2->N4 (4), N4->N5 (5), N4->N6 (6), N5->N7 (7), N6->N7 (8) => tất cả 8 mục bao phủ (đừng nhầm 7 nút!).",
      mnemonic: "Branch coverage item = Số CẠNH (edges), KHÔNG phải số nút (nodes)!"
    },
    {
      id: "istqb_c_25",
      chapter: 4,
      section: "4.3.3",
      lo: "FL-4.3.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q25)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Kiểm thử hộp trắng (white-box) hữu ích như thế nào trong việc HỖ TRỢ kiểm thử hộp đen (black-box)?",
      options: [
        "A. Thước đo hộp trắng giúp đánh giá độ phủ mã nguồn mà kiểm thử hộp đen đạt được",
        "B. Phân tích bao phủ hộp trắng giúp nhận diện các đoạn mã nguồn không thể chạm tới khi chạy",
        "C. Kiểm thử nhánh bao hàm hộp đen nên đạt 100% branch là đảm bảo đạt mọi kỹ thuật hộp đen",
        "D. Kỹ thuật hộp trắng trực tiếp cung cấp các mục bao phủ chuẩn cho kỹ thuật kiểm thử hộp đen"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.3): Kiểm thử hộp đen tự thân không cho biết đã chạy hết bao nhiêu % mã nguồn. Thước đo bao phủ hộp trắng cung cấp con số khách quan giúp đánh giá bộ hộp đen và gợi ý bổ sung ca kiểm thử tăng độ tin cậy. Việc tìm dead code là đúng nhưng không liên quan đến hỗ trợ hộp đen; branch coverage không bao hàm hộp đen.",
      mnemonic: "White-box hỗ trợ Black-box = Đo độ phủ code thực tế của test hộp đen."
    },
    {
      id: "istqb_c_26",
      chapter: 4,
      section: "4.4.1",
      lo: "FL-4.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q26)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Xét danh sách sau:\n• Đầu vào đúng nhưng bị từ chối\n• Đầu vào sai nhưng lại được chấp nhận\n• Sai định dạng đầu ra\n• Lỗi chia cho 0\n\nKiểm thử viên dùng danh sách này CÓ KHẢ NĂNG NHẤT đang áp dụng kỹ thuật nào?",
      options: [
        "A. Kiểm thử thăm dò (Exploratory testing)",
        "B. Tấn công lỗi (Fault attack)",
        "C. Kiểm thử dựa trên danh sách kiểm tra (Checklist-based testing)",
        "D. Phân tích giá trị biên (Boundary value analysis)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.1): Đây là danh sách các lỗi/hỏng hóc điển hình có thể xảy ra (list of possible failures). Fault attack là cách triển khai có phương pháp của error guessing: tạo/lấy danh sách các lỗi tiềm ẩn rồi thiết kế test để kích hoạt chúng. Khác với checklist-based testing (danh sách điều kiện kiểm thử cần kiểm tra) hay exploratory (dùng test charter).",
      mnemonic: "Danh sách các lỗi/failure kinh điển (chia 0, sai định dạng) => Fault attack!"
    },
    {
      id: "istqb_c_27",
      chapter: 4,
      section: "4.4.3",
      lo: "FL-4.4.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q27)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Phát biểu nào mô tả ĐÚNG NHẤT cách kiểm thử dựa trên danh sách kiểm tra (checklist-based testing) có thể làm TĂNG độ bao phủ?",
      options: [
        "A. Các mục checklist có thể viết rất chi tiết để triển khai test case cụ thể",
        "B. Các mục checklist nên được tự động hóa để mỗi lần chạy tăng thêm độ phủ",
        "C. Từng mục checklist phải được kiểm thử tách biệt độc lập để phủ nhiều vùng",
        "D. Hai kiểm thử viên dùng chung checklist mức cao thường kiểm thử hơi khác nhau"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.3): Checklist mức cao (high-level) tạo sự linh hoạt: khi hai tester cùng kiểm thử theo một mục checklist chung, mỗi người có thể chọn dữ liệu và bước thao tác hơi khác nhau — nhờ đó tính lặp lại giảm xuống nhưng độ bao phủ thực tế lại CÓ THỂ tăng lên. Checklist không nên tự động hóa nguyên xi vì script lặp giống hệt nhau không mở rộng thêm vùng mới.",
      mnemonic: "Checklist mức cao => Độ lặp lại thấp hơn nhưng độ phủ tiềm năng cao hơn!"
    },
    {
      id: "istqb_c_28",
      chapter: 4,
      section: "4.5.2",
      lo: "FL-4.5.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q28)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ví dụ nào ĐÚNG NHẤT cho một tiêu chí chấp nhận theo hướng kịch bản (scenario-oriented acceptance criterion)?",
      options: [
        "A. Ứng dụng phải cho phép người dùng xóa tài khoản cùng toàn bộ dữ liệu liên quan khi yêu cầu",
        "B. Khi khách thêm hàng và thanh toán, hệ thống nhắc đăng nhập nếu chưa đăng nhập",
        "C. IF (contain(product(23).Name, cart.products())) THEN return FALSE",
        "D. Website phải tuân thủ chuẩn ICT Accessibility 508 cho người khuyết tật"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.2): Tiêu chí chấp nhận scenario-oriented mô tả một tình huống/luồng tương tác mẫu cụ thể (thường dạng Given/When/Then). Quyền xóa dữ liệu và chuẩn tuân thủ 508 là rule-oriented (quy tắc/quy định hệ thống phải theo); còn biểu thức code IF/THEN khó hiểu với đại diện nghiệp vụ.",
      mnemonic: "Scenario-oriented = Mô tả luồng 'Khi ... thì ...' (Given/When/Then)."
    },
    {
      id: "istqb_c_29",
      chapter: 4,
      section: "4.5.3",
      lo: "FL-4.5.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q29)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Bạn áp dụng ATDD cho user story về thẻ từ thang máy:\n• AC1: Người dùng Thường (Regular) truy cập được tầng 1 đến tầng 3\n• AC2: Tầng 4 chỉ cho phép Người dùng Đặc biệt (Special)\n• AC3: Người dùng Đặc biệt có toàn bộ quyền truy cập của Người dùng Thường\n\nCa kiểm thử nào HỢP LÝ NHẤT để kiểm thử AC3?",
      options: [
        "A. Kiểm tra người dùng Thường vào được tầng 1 và tầng 3",
        "B. Kiểm tra người dùng Thường không vào được tầng 4",
        "C. Kiểm tra người dùng Đặc biệt vào được tầng 5",
        "D. Kiểm tra người dùng Đặc biệt vào được các tầng 1, 2 và 3"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.3): AC3 nói về quyền kế thừa của Special user so với Regular user. Vì vậy ca kiểm thử hợp lý nhất phải kiểm tra Special user truy cập được tầng 1, 2 và 3. Kiểm tra Regular user thuộc AC1/AC2; tầng 5 không nằm trong phạm vi user story.",
      mnemonic: "Đọc kỹ chủ ngữ của AC được hỏi: AC3 kiểm Special user trên tầng 1,2,3!"
    },
    {
      id: "istqb_c_30",
      chapter: 5,
      section: "5.1.1",
      lo: "FL-5.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q30)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Nội dung nào sau đây KHÔNG phải là mục đích của kế hoạch kiểm thử (test plan)?",
      options: [
        "A. Xác định dữ liệu chi tiết và kết quả mong đợi cho component/integration test",
        "B. Đặt tiêu chí kết thúc đạt 100% bao phủ câu lệnh và nhánh tại cấp độ thành phần",
        "C. Mô tả các trường thông tin và định dạng biểu mẫu của báo cáo tiến độ kiểm thử",
        "D. Giải thích vì sao loại bỏ kiểm thử tích hợp hệ thống dù chiến lược có yêu cầu"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.1): Test plan có thể nêu yêu cầu dữ liệu kiểm thử ở mức khái quát, nhưng KHÔNG chứa dữ liệu kiểm thử chi tiết và kết quả mong đợi của từng ca kiểm thử (thông tin đó thuộc test case và giai đoạn thiết kế/triển khai). Các mục tiêu chí kết thúc, mẫu báo cáo và giải trình sai khác so với test strategy đều thuộc test plan.",
      mnemonic: "Test plan KHÔNG chứa test data/expected result chi tiết của từng test case!"
    },
    {
      id: "istqb_c_31",
      chapter: 5,
      section: "5.1.4",
      lo: "FL-5.1.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q31)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Nhóm ước lượng khối lượng công việc (ngày-người / person-days) bằng mô hình ngoại suy từ vòng lặp thứ 3:\nE(n) = (3 * A(n-1) + A(n-2)) / 4\nSố liệu thực tế (Actual) đọc từ biểu đồ 4 vòng lặp đầu:\n• Iteration #1: Estimated = 8, Actual = 7\n• Iteration #2: Estimated = 7, Actual = 12\n• Iteration #3: Estimated ≈ 10.75, Actual = 8\n• Iteration #4: Estimated = 9, Actual = 6\n\nƯớc lượng E(5) cho vòng lặp #5 là bao nhiêu?",
      options: [
        "A. 10.5 ngày-người",
        "B. 8.25 ngày-người",
        "C. 6.5 ngày-người",
        "D. 9.4 ngày-người"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.4): Công thức dùng giá trị THỰC TẾ A(n-1) và A(n-2). Từ biểu đồ: A(4) = 6 và A(3) = 8. Do đó E(5) = (3 * 6 + 8) / 4 = 26 / 4 = 6.5 ngày-người. Bẫy thường gặp là lấy nhầm số ước lượng E(4)=9 hoặc E(3)=10.75.",
      mnemonic: "Chú ý ký hiệu A(n) = Actual, không lấy nhầm Estimated!"
    },
    {
      id: "istqb_c_32",
      chapter: 5,
      section: "5.1.5",
      lo: "FL-5.1.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q32)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Lập lịch chạy 7 ca kiểm thử theo độ ưu tiên (1=cao nhất, 3=thấp nhất) và ràng buộc phụ thuộc (mũi tên X -> Y nghĩa là X phải chạy trước Y):\n• TC1 (p=2) -> TC2 (p=3) -> TC5 (p=1) -> TC6 (p=3)\n• TC4 (p=2) -> TC7 (p=1)\n• TC4 (p=2) -> TC5 (p=1)\n• TC3 (p=2) độc lập\n\nCa kiểm thử nào nên được thực thi THỨ SÁU?",
      options: [
        "A. TC3",
        "B. TC5",
        "C. TC6",
        "D. TC2"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.5): Ưu tiên chạy hai ca mức p=1 (TC7 và TC5) sớm nhất có thể. Để chạy TC7 phải chạy TC4 trước (TC4 -> TC7). Để chạy TC5 phải hoàn tất TC4, TC2 và tiền đề TC1 của TC2 (TC1 -> TC2 -> TC5). Vậy 5 ca đầu là: TC4, TC7, TC1, TC2, TC5. Còn lại TC3 (p=2) và TC6 (p=3), nên TC3 chạy thứ 6 và TC6 chạy thứ 7.",
      mnemonic: "Ưu tiên mở khóa p=1 trước: TC4->TC7->TC1->TC2->TC5, rồi TC3 (p=2), TC6 (p=3)."
    },
    {
      id: "istqb_c_33",
      chapter: 5,
      section: "5.1.6",
      lo: "FL-5.1.6",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q33)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Mô hình kim tự tháp kiểm thử (test pyramid) thể hiện điều gì?",
      options: [
        "A. Các bài kiểm thử có mức độ ưu tiên thực thi khác nhau giữa các nhóm",
        "B. Các bài kiểm thử có mức độ chi tiết (granularity) khác nhau",
        "C. Các bài kiểm thử đòi hỏi các tiêu chí bao phủ và ngưỡng đạt khác nhau",
        "D. Các bài kiểm thử có sự phụ thuộc lẫn nhau theo thứ tự triển khai"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.6): Test pyramid cho thấy các bài kiểm thử ở từng tầng có mức độ chi tiết/hạt (granularity) khác nhau: đáy là nhiều bài kiểm thử nhỏ, nhanh, chi tiết (unit/component), càng lên cao càng ít bài hơn nhưng bao quát hơn (integration, end-to-end/UI).",
      mnemonic: "Test pyramid = Mức độ chi tiết (granularity) ở các tầng test khác nhau."
    },
    {
      id: "istqb_c_34",
      chapter: 5,
      section: "5.1.7",
      lo: "FL-5.1.7",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q34)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Mối quan hệ giữa các góc phần tư kiểm thử (testing quadrants), cấp độ kiểm thử và loại kiểm thử là gì?",
      options: [
        "A. Biểu diễn tổ hợp cố định cấp độ-loại kiểm thử để định vị chính xác trong SDLC",
        "B. Mô tả mức độ chi tiết của từng loại kiểm thử được áp dụng tại mỗi cấp độ",
        "C. Phân công cố định các loại kiểm thử được phép chạy ở từng cấp độ cụ thể",
        "D. Nhóm cấp độ và loại kiểm thử theo tiêu chí như đối tượng bên liên quan"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.7): Testing quadrants nhóm các cấp độ kiểm thử, loại kiểm thử, kỹ thuật và sản phẩm công việc theo hai trục: hướng nghiệp vụ hay hướng công nghệ (business-facing vs technology-facing) và hỗ trợ đội ngũ hay phê bình sản phẩm (support the team vs critique the product). Độ chi tiết là kim tự tháp; bất kỳ loại kiểm thử nào cũng có thể làm ở bất kỳ cấp độ nào.",
      mnemonic: "Quadrants = 2 trục (Business/Tech x Support team/Critique product)."
    },
    {
      id: "istqb_c_35",
      chapter: 5,
      section: "5.2.3",
      lo: "FL-5.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q35)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ví dụ nào cho thấy phân tích rủi ro sản phẩm (product risk analysis) ảnh hưởng đến độ kỹ lưỡng và phạm vi kiểm thử?",
      options: [
        "A. Giám sát rủi ro liên tục giúp sớm phát hiện rủi ro mới nổi",
        "B. Nhận diện rủi ro cho phép thực hiện biện pháp giảm thiểu rủi ro",
        "C. Mức độ rủi ro đã đánh giá giúp lựa chọn độ nghiêm ngặt (rigor) của kiểm thử",
        "D. Phân tích rủi ro giúp suy ra trực tiếp các mục bao phủ (coverage items)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.2.3): Mức độ rủi ro được đánh giá trong phân tích rủi ro giúp quyết định độ kỹ lưỡng/nghiêm ngặt (rigor) và phạm vi kiểm thử cho từng phần hệ thống. Giám sát rủi ro và biện pháp giảm thiểu thuộc kiểm soát rủi ro (risk control); còn mục bao phủ do kỹ thuật kiểm thử tạo ra.",
      mnemonic: "Risk analysis -> Mức độ rủi ro -> Chọn độ nghiêm ngặt & phạm vi test."
    },
    {
      id: "istqb_c_36",
      chapter: 5,
      section: "5.3.2",
      lo: "FL-5.3.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q36)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Hoạt động nào trong quy trình kiểm thử sử dụng các báo cáo tiến độ kiểm thử (test progress reports) NHIỀU NHẤT?",
      options: [
        "A. Thiết kế kiểm thử (Test design)",
        "B. Kết thúc kiểm thử (Test completion)",
        "C. Phân tích kiểm thử (Test analysis)",
        "D. Lập kế hoạch kiểm thử (Test planning)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.3.2): Báo cáo tiến độ kiểm thử chủ yếu được dùng trong giám sát/kiểm soát và khi lập báo cáo kết thúc kiểm thử ở bước Kết thúc kiểm thử (Test completion). Các hoạt động phân tích, thiết kế hay lập kế hoạch không phải nơi tiêu thụ chính test progress report.",
      mnemonic: "Test progress report đầu vào chính cho Monitoring/Control & Test Completion!"
    },
    {
      id: "istqb_c_37",
      chapter: 5,
      section: "5.4.1",
      lo: "FL-5.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q37)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Điều nào sau đây KHÔNG phải là ví dụ về việc quản lý cấu hình (configuration management) hỗ trợ kiểm thử?",
      options: [
        "A. Mọi commit vào kho mã nguồn được định danh duy nhất và kiểm soát phiên bản",
        "B. Mọi thay đổi trong thành phần môi trường kiểm thử đều được theo dõi",
        "C. Mọi đặc tả yêu cầu được tham chiếu rõ ràng trong kế hoạch kiểm thử",
        "D. Mọi khiếm khuyết phát hiện đều được gán một trạng thái xử lý"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-5.4.1): Việc gán và theo dõi trạng thái xử lý lỗi (defect status) thuộc quy trình quản lý khiếm khuyết (defect management), KHÔNG phải quản lý cấu hình (configuration management). Quản lý cấu hình giúp định danh duy nhất commit, theo dõi phiên bản môi trường và tham chiếu chính xác tài liệu.",
      mnemonic: "Trạng thái bug = Defect management | Phiên bản code/env/docs = Config management."
    },
    {
      id: "istqb_c_38",
      chapter: 5,
      section: "5.5.1",
      lo: "FL-5.5.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q38)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Báo cáo lỗi ứng dụng mua sắm web:\n• Application: WebShop v0.99\n• Defect: Nút Login không hoạt động\n• Steps to Reproduce: Mở website -> Nhấn nút Login\n• Expected: Chuyển sang trang đăng nhập\n• Actual: Nút Login không phản hồi\n• Severity: High | Priority: Urgent\n\nThông tin QUAN TRỌNG NHẤT còn thiếu trong báo cáo lỗi này là gì?",
      options: [
        "A. Họ tên đầy đủ của kiểm thử viên và ngày ghi nhận lỗi này",
        "B. Thành phần môi trường kiểm thử và số phiên bản của chúng",
        "C. Thông tin định danh cụ thể đối tượng kiểm thử (test object)",
        "D. Mức độ tác động thực tế tới quyền lợi các bên liên quan"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.5.1): Báo cáo thiếu thông tin môi trường kiểm thử (như trình duyệt, phiên bản trình duyệt, thiết bị/hệ điều hành) — yếu tố sống còn để tái hiện các lỗi UI/web phụ thuộc nền tảng. Đối tượng kiểm thử đã có (WebShop v0.99) và mức độ tác động đã thể hiện qua Severity: High.",
      mnemonic: "Bug web thiếu trình duyệt/OS/device => Thiếu Test Environment!"
    },
    {
      id: "istqb_c_39",
      chapter: 6,
      section: "6.1.1",
      lo: "FL-6.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q39)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Nhóm công cụ nào hỗ trợ tổ chức ca kiểm thử, quản lý khiếm khuyết phát hiện được và quản lý cấu hình?",
      options: [
        "A. Công cụ thực thi và đo bao phủ (Test execution and coverage tools)",
        "B. Công cụ thiết kế và triển khai kiểm thử",
        "C. Công cụ quản lý khiếm khuyết (Defect management tools)",
        "D. Công cụ quản lý kiểm thử (Test management tools)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-6.1.1): Công cụ quản lý kiểm thử (test management tools) giúp tăng hiệu quả quy trình thông qua quản lý vòng đời SDLC, yêu cầu, ca kiểm thử, khiếm khuyết và liên kết quản lý cấu hình. Defect management tools chỉ tập trung vào lỗi chứ không tổ chức ca kiểm thử và cấu hình.",
      mnemonic: "Gom req + test case + defect + config => Test management tools!"
    },
    {
      id: "istqb_c_40",
      chapter: 6,
      section: "6.2.1",
      lo: "FL-6.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set C v1.6 (Q40)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Điều nào sau đây CÓ NHIỀU KHẢ NĂNG là lợi ích của tự động hóa kiểm thử (test automation)?",
      options: [
        "A. Tự sinh ca kiểm thử mà không cần truy cập vào cơ sở kiểm thử",
        "B. Đạt độ bao phủ cao hơn trực tiếp nhờ phép đánh giá khách quan hơn",
        "C. Tăng thời gian thực thi kiểm thử khi có năng lực phần cứng cao hơn",
        "D. Ngăn lỗi con người nhờ tính nhất quán và lặp lại cao hơn"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-6.2.1): Tự động hóa giảm lỗi thao tác của con người nhờ thực thi nhất quán và lặp lại chính xác cùng các bước. Không công cụ nào tự tạo test case mà bỏ qua test basis; đánh giá khách quan không tự làm tăng độ phủ; và tăng thời gian chạy là bất lợi (lợi ích đúng là giảm thời gian chạy).",
      mnemonic: "Lợi ích automation = Giảm lỗi con người nhờ nhất quán & lặp lại!"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
