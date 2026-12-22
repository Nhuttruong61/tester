/**
 * ISTQB® CTFL v4.0 — OFFICIAL SAMPLE EXAM SET A (Version 1.7, Release April 1, 2025)
 * Nguồn chính thức: https://istqb.org/?sdm_process_download=1&download_id=3352 (Questions)
 *                  https://istqb.org/?sdm_process_download=1&download_id=3357 (Answers)
 * © International Software Testing Qualifications Board (ISTQB®) — Bản dịch Việt–Anh phục vụ học tập phi thương mại.
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 */
(function (global) {
  'use strict';

  global.CTFL_OFFICIAL_SET_A = [
    {
      id: "istqb_a_01",
      chapter: 1,
      section: "1.1.1",
      lo: "FL-1.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q1)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Phát biểu nào sau đây mô tả một mục tiêu kiểm thử (test objective) hợp lệ?",
      options: [
        "A. Chứng minh không còn khiếm khuyết chưa sửa trong hệ thống đang kiểm thử",
        "B. Chứng minh sẽ không có hỏng hóc nào sau khi triển khai lên môi trường thật",
        "C. Giảm mức độ rủi ro và xây dựng sự tự tin về chất lượng đối tượng kiểm thử",
        "D. Xác minh không còn tổ hợp dữ liệu đầu vào nào chưa được kiểm thử hết"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-1.1.1): Kiểm thử tìm khiếm khuyết và hỏng hóc, từ đó giảm mức độ rủi ro và tăng sự tự tin vào chất lượng đối tượng kiểm thử. Không thể chứng minh hết lỗi (Nguyên lý 1), không thể đảm bảo không hỏng hóc trên Production (Nguyên lý 7), và không thể thử mọi tổ hợp đầu vào (Nguyên lý 2).",
      mnemonic: "Test objective = Giảm rủi ro + Xây dựng tự tin về chất lượng."
    },
    {
      id: "istqb_a_02",
      chapter: 1,
      section: "1.2.1",
      lo: "FL-1.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q2)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Lựa chọn nào sau đây là ví dụ về hoạt động kiểm thử đóng góp vào thành công của dự án?",
      options: [
        "A. Cho kiểm thử viên tham gia suốt SDLC giúp phát hiện lỗi sớm trong sản phẩm công việc",
        "B. Kiểm thử viên tránh làm phiền lập trình viên khi code để họ viết mã tốt hơn",
        "C. Kiểm thử viên phối hợp người dùng cuối để cải thiện báo cáo lỗi ở integration test",
        "D. Kiểm thử viên có chứng chỉ luôn thiết kế ca kiểm thử tốt hơn người không có"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.2.1): Việc kiểm thử viên tham gia từ đầu xuyên suốt vòng đời SDLC giúp hiểu rõ các quyết định thiết kế và phát hiện sớm khiếm khuyết. Cả dev lẫn tester cần trao đổi hiểu sản phẩm của nhau; người dùng cuối hiếm khi tham gia component integration test; có chứng chỉ không tự động đảm bảo thiết kế test tốt hơn.",
      mnemonic: "Tester tham gia sớm xuyên suốt SDLC => Hiểu thiết kế & bắt lỗi sớm!"
    },
    {
      id: "istqb_a_03",
      chapter: 1,
      section: "1.3.1",
      lo: "FL-1.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q3)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Bạn được phân công kiểm thử một hệ thống phát triển tăng trưởng (incrementally). Bạn nhận thấy suốt nhiều vòng lặp không ai sửa đổi bộ ca kiểm thử hồi quy hiện có và không có lỗi hồi quy mới nào được tìm thấy. Quản lý rất vui, nhưng bạn thì không. Nguyên lý kiểm thử nào giải thích sự hoài nghi của bạn?",
      options: [
        "A. Các bài kiểm thử bị thoái hóa (Tests wear out)",
        "B. Ảo tưởng về việc không có khiếm khuyết (Absence-of-defects fallacy)",
        "C. Sự phân cụm khiếm khuyết (Defects cluster together)",
        "D. Không thể kiểm thử vét cạn (Exhaustive testing is impossible)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.3.1): Nguyên lý 'Tests wear out' (nghịch lý thuốc trừ sâu) chỉ ra rằng nếu lặp lại mãi cùng một bộ kiểm thử thì dần dần chúng không còn tìm thêm được khiếm khuyết mới nữa.",
      mnemonic: "Bộ test cũ không đổi mãi toàn PASS => Tests wear out!"
    },
    {
      id: "istqb_a_04",
      chapter: 1,
      section: "1.4.1",
      lo: "FL-1.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q4)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Bạn làm việc trong nhóm phát triển ứng dụng đặt đồ ăn trên di động. Ở vòng lặp hiện tại nhóm triển khai tính năng thanh toán. Hoạt động nào sau đây thuộc 'Phân tích kiểm thử' (Test analysis)?",
      options: [
        "A. Ước lượng kiểm thử tích hợp cổng thanh toán tốn 8 ngày-người (person-days)",
        "B. Quyết định cần kiểm thử việc chia tiền thanh toán đúng giữa nhiều người dùng",
        "C. Dùng BVA tạo dữ liệu kiểm thử cho số tiền thanh toán tối thiểu được phép",
        "D. Phân tích sai lệch giữa kết quả thực tế và mong đợi rồi lập báo cáo lỗi"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.1): Xác định 'cần kiểm thử cái gì' (chia tiền giữa nhiều người) là định nghĩa điều kiện kiểm thử (test conditions) trong Test analysis. Ước lượng nỗ lực thuộc Test planning; dùng kỹ thuật tạo dữ liệu thuộc Test design; báo cáo lỗi sau khi chạy test thuộc Test execution.",
      mnemonic: "Analysis = Xác định điều kiện kiểm thử (What to test)."
    },
    {
      id: "istqb_a_05",
      chapter: 1,
      section: "1.4.2",
      lo: "FL-1.4.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q5)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Những yếu tố nào sau đây có ảnh hưởng ĐÁNG KỂ (SIGNIFICANT) đến cách tiếp cận kiểm thử (test approach)?\n(i) Mô hình SDLC\n(ii) Số lượng khiếm khuyết phát hiện trong các dự án trước\n(iii) Các rủi ro sản phẩm đã nhận diện\n(iv) Yêu cầu pháp lý mới buộc kiểm thử hộp trắng chính thức\n(v) Việc thiết lập môi trường kiểm thử",
      options: [
        "A. (i) và (ii) có ảnh hưởng đáng kể",
        "B. (i), (iii) và (iv) có ảnh hưởng đáng kể",
        "C. (ii), (iv) và (v) có ảnh hưởng đáng kể",
        "D. (iii) và (v) có ảnh hưởng đáng kể"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.2): (i) SDLC, (iii) Rủi ro sản phẩm và (iv) Yêu cầu pháp lý là các yếu tố quan trọng ảnh hưởng trực tiếp tới test approach. Số lỗi dự án cũ (ii) ít quan trọng bằng ba yếu tố trên; thiết lập môi trường (v) không có ảnh hưởng đáng kể tới test approach.",
      mnemonic: "Test approach phụ thuộc mạnh: SDLC (i) + Rủi ro sản phẩm (iii) + Pháp lý (iv)."
    },
    {
      id: "istqb_a_06",
      chapter: 1,
      section: "1.4.5",
      lo: "FL-1.4.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q6 — Select TWO)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "HAI nhiệm vụ nào dưới đây thuộc CHÍNH về vai trò kiểm thử (testing role)?\n(1) Cấu hình môi trường kiểm thử (Configure test environments)\n(2) Duy trì product backlog\n(3) Thiết kế giải pháp cho yêu cầu mới\n(4) Tạo kế hoạch kiểm thử (Create the test plan)\n(5) Phân tích cơ sở kiểm thử (Analyze the test basis)",
      options: [
        "A. (1) và (5)",
        "B. (1) và (4)",
        "C. (2) và (5)",
        "D. (3) và (4)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.5 — gốc: a, e): (1) Cấu hình môi trường kiểm thử và (5) Phân tích cơ sở kiểm thử thuộc vai trò kỹ thuật kiểm thử (testing role). Duy trì product backlog là của PO; thiết kế giải pháp là của dev; tạo test plan thuộc vai trò quản lý (test management role).",
      mnemonic: "Testing role = Kỹ thuật (Cấu hình môi trường + Phân tích test basis)."
    },
    {
      id: "istqb_a_07",
      chapter: 1,
      section: "1.5.1",
      lo: "FL-1.5.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q7)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Những kỹ năng nào trong số (i)–(v) là QUAN TRỌNG NHẤT của kiểm thử viên?\n(i) Có kiến thức nghiệp vụ (domain knowledge)\n(ii) Xây dựng tầm nhìn sản phẩm (product vision)\n(iii) Làm việc nhóm tốt (good team player)\n(iv) Lập kế hoạch và tổ chức công việc cho cả nhóm\n(v) Tư duy phản biện (critical thinking)",
      options: [
        "A. (ii) và (iv) là quan trọng",
        "B. (i), (iii) và (v) là quan trọng",
        "C. (i), (ii) và (v) là quan trọng",
        "D. (iii) và (iv) là quan trọng"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.1): (i) Kiến thức nghiệp vụ, (iii) Làm việc nhóm tốt và (v) Tư duy phản biện là những kỹ năng cốt lõi của kiểm thử viên. Xây dựng tầm nhìn sản phẩm là của BA/nghiệp vụ; lập kế hoạch/tổ chức công việc nhóm là của Test Manager hoặc cả nhóm Agile.",
      mnemonic: "Tester = Domain (i) + Team player (iii) + Critical thinking (v)."
    },
    {
      id: "istqb_a_08",
      chapter: 1,
      section: "1.5.2",
      lo: "FL-1.5.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q8)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Cách tiếp cận toàn nhóm (whole-team approach) thể hiện thế nào trong tương tác giữa kiểm thử viên và đại diện nghiệp vụ?",
      options: [
        "A. Đại diện nghiệp vụ quyết định hoàn toàn cách tiếp cận tự động hóa kiểm thử",
        "B. Kiểm thử viên giúp đại diện nghiệp vụ tự định nghĩa chiến lược kiểm thử chung",
        "C. Đại diện nghiệp vụ không thuộc phạm vi của cách tiếp cận toàn nhóm này",
        "D. Kiểm thử viên hỗ trợ đại diện nghiệp vụ xây dựng các bài kiểm thử chấp nhận phù hợp"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.2): Kiểm thử viên hợp tác chặt chẽ với đại diện nghiệp vụ để đảm bảo chất lượng mong muốn, bao gồm việc hỗ trợ họ tạo ra các bài kiểm thử chấp nhận (acceptance tests) phù hợp.",
      mnemonic: "Whole-team: Tester + Business cùng soạn Acceptance Tests!"
    },
    {
      id: "istqb_a_09",
      chapter: 2,
      section: "2.1.2",
      lo: "FL-2.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q9)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Xét quy tắc: 'Với mỗi hoạt động trong SDLC đều có một hoạt động kiểm thử tương ứng'. Quy tắc này đúng với những mô hình SDLC nào?",
      options: [
        "A. Chỉ trong các mô hình phát triển tuần tự (sequential)",
        "B. Chỉ trong các mô hình phát triển lặp (iterative)",
        "C. Chỉ trong các mô hình phát triển lặp và tăng trưởng",
        "D. Trong cả mô hình tuần tự, tăng trưởng và lặp (tất cả SDLC)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.2): Nguyên tắc 'mọi hoạt động SDLC đều có hoạt động kiểm thử tương ứng' áp dụng cho TẤT CẢ các mô hình SDLC (tuần tự, tăng trưởng và lặp).",
      mnemonic: "Quy tắc đối ứng SDLC ↔ Testing đúng với MỌI mô hình SDLC."
    },
    {
      id: "istqb_a_10",
      chapter: 2,
      section: "2.1.3",
      lo: "FL-2.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q10)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Phát biểu nào sau đây mô tả ĐÚNG NHẤT phương pháp Phát triển hướng kiểm thử chấp nhận (ATDD)?",
      options: [
        "A. Tiêu chí chấp nhận thường được viết theo cấu trúc given/when/then",
        "B. Ca kiểm thử chủ yếu tạo ở cấp độ thành phần và hướng tới mã nguồn",
        "C. Các bài test được tạo từ tiêu chí chấp nhận để dẫn dắt việc phát triển",
        "D. Các bài test dựa trên hành vi mong muốn giúp cả nhóm dễ dàng đọc hiểu"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.3): Trong ATDD, các bài kiểm thử được viết từ tiêu chí chấp nhận (acceptance criteria) như một phần của quá trình thiết kế để dẫn dắt lập trình. Cấu trúc given/when/then và nhấn mạnh hành vi mong muốn là đặc trưng của BDD; mức thành phần hướng mã là TDD.",
      mnemonic: "ATDD = Tests từ Acceptance Criteria dẫn dắt phát triển!"
    },
    {
      id: "istqb_a_11",
      chapter: 2,
      section: "2.1.5",
      lo: "FL-2.1.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q11)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Hoạt động nào sau đây KHÔNG phải ví dụ của cách tiếp cận Dịch chuyển sang trái (shift-left)?",
      options: [
        "A. Duyệt yêu cầu người dùng trước khi được các bên liên quan phê duyệt chính thức",
        "B. Viết bài kiểm thử thành phần (component test) trước khi viết mã tương ứng",
        "C. Thực thi kiểm thử hiệu năng thành phần ngay trong kiểm thử thành phần",
        "D. Viết kịch bản kiểm thử trước khi thiết lập quy trình quản lý cấu hình"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.5): Kịch bản kiểm thử phải được kiểm soát bởi quản lý cấu hình, nên viết kịch bản trước khi dựng quy trình quản lý cấu hình không phải thực hành tốt của shift-left. Ba lựa chọn còn lại (duyệt sớm, TDD, phi chức năng sớm) đều là shift-left.",
      mnemonic: "Viết test script trước khi có CM => KHÔNG phải shift-left!"
    },
    {
      id: "istqb_a_12",
      chapter: 2,
      section: "2.1.6",
      lo: "FL-2.1.6",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q12)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Bạn sẽ dùng lập luận nào để thuyết phục quản lý tổ chức họp cải tiến (retrospectives) vào cuối mỗi chu kỳ phát hành?",
      options: [
        "A. Retrospective rất thịnh hành và khách hàng sẽ đánh giá cao nếu nhóm bổ sung vào",
        "B. Họp này giúp tiết kiệm tiền vì không có nó người dùng cuối sẽ không góp ý sớm",
        "C. Điểm yếu quy trình được phân tích làm danh sách hành động cải tiến liên tục",
        "D. Retrospective mang năm giá trị gồm can đảm và tôn trọng để cải tiến liên tục"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.6): Tổ chức retrospective định kỳ kết hợp hành động theo sau giúp phân tích điểm yếu quy trình và thúc đẩy cải tiến liên tục. Đây là hoạt động nội bộ (không mời người dùng cuối, không thu phản hồi sản phẩm); 'can đảm và tôn trọng' là giá trị của Extreme Programming (XP).",
      mnemonic: "Retrospective = Hoạt động nội bộ phân tích quy trình để cải tiến liên tục."
    },
    {
      id: "istqb_a_13",
      chapter: 2,
      section: "2.2.1",
      lo: "FL-2.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q13)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ghép loại hỏng hóc (1–4) với cấp độ kiểm thử (A–D) phù hợp NHẤT:\n1. Hành vi hệ thống lệch khỏi nhu cầu nghiệp vụ người dùng\n2. Lỗi giao tiếp giữa các thành phần\n3. Lỗi logic trong mã nguồn\n4. Quy tắc nghiệp vụ được cài đặt chưa đúng\nA: Component | B: Component integration | C: System | D: Acceptance",
      options: [
        "A. 1D, 2B, 3A, 4C",
        "B. 1D, 2B, 3C, 4A",
        "C. 1B, 2A, 3D, 4C",
        "D. 1C, 2B, 3A, 4D"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-2.2.1): Nhu cầu nghiệp vụ người dùng là test basis của Acceptance testing (1D); giao tiếp giữa các thành phần thuộc Component integration testing (2B); lỗi logic trong code tìm ở Component testing (3A); quy tắc nghiệp vụ là test basis của System testing (4C).",
      mnemonic: "1D (User needs) • 2B (Comm) • 3A (Code logic) • 4C (Business rules)."
    },
    {
      id: "istqb_a_14",
      chapter: 2,
      section: "2.2.3",
      lo: "FL-2.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q14)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Bạn kiểm thử 1 User Story có 3 tiêu chí chấp nhận AC1 (TC1), AC2 (TC2), AC3 (TC3) qua 3 lần chạy trên 3 phiên bản liên tiếp sau khi mọi lỗi ở lần trước được sửa:\nTC1: Lần1 (1) Fail | Lần2 (4) Pass | Lần3 (7) Pass\nTC2: Lần1 (2) Pass | Lần2 (5) Fail | Lần3 (8) Pass\nTC3: Lần1 (3) Fail | Lần2 (6) Fail | Lần3 (9) Pass\nNhững lượt chạy nào được thực thi với vai trò kiểm thử HỒI QUY (regression tests)?",
      options: [
        "A. Chỉ (4), (7), (8), (9)",
        "B. Chỉ (5), (7)",
        "C. Chỉ (4), (6), (8), (9)",
        "D. Chỉ (5), (6)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.2.3): Lượt chạy lại của ca TỪNG Fail là Confirmation test: (4),(6) xác nhận (1),(3); (8),(9) xác nhận (5),(6). Lượt chạy lại của ca TỪNG Pass là Regression test: (5) vì TC2 Pass ở lần 1 (2); (7) vì TC1 Pass ở lần 2 (4)!",
      mnemonic: "Fail→Chạy lại = Confirmation | Pass→Chạy lại = Regression → (5) & (7)!"
    },
    {
      id: "istqb_a_15",
      chapter: 3,
      section: "3.1.2",
      lo: "FL-3.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q15)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Điều nào sau đây KHÔNG phải lợi ích của kiểm thử tĩnh (static testing)?",
      options: [
        "A. Quản lý lỗi ít tốn kém hơn nhờ dễ phát hiện khiếm khuyết muộn trong SDLC",
        "B. Sửa lỗi tìm bằng kiểm thử tĩnh thường rẻ hơn nhiều so với kiểm thử động",
        "C. Tìm được lỗi mã nguồn mà chỉ chạy kiểm thử động có thể không phát hiện ra",
        "D. Phát hiện khoảng trống và điểm mâu thuẫn bên trong tài liệu yêu cầu"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-3.1.2): Phát hiện và sửa khiếm khuyết ở giai đoạn MUỘN trong SDLC tốn kém hơn rất nhiều, KHÔNG hề rẻ hơn — đây không phải lợi ích của kiểm thử tĩnh.",
      mnemonic: "Càng muộn càng đắt! Static test bắt sớm nên rẻ."
    },
    {
      id: "istqb_a_16",
      chapter: 3,
      section: "3.2.1",
      lo: "FL-3.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q16)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Lợi ích nào sau đây là của việc thu thập phản hồi sớm và thường xuyên từ các bên liên quan?",
      options: [
        "A. Cải thiện quy trình kiểm thử cho các dự án phát triển trong tương lai",
        "B. Buộc khách hàng xếp ưu tiên yêu cầu dựa trên các rủi ro đã đồng thuận",
        "C. Cung cấp một thước đo chuẩn mực để đánh giá chất lượng của thay đổi",
        "D. Giúp tránh được các hiểu lầm về yêu cầu nghiệp vụ trong dự án"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.1): Phản hồi sớm và thường xuyên giúp ngăn ngừa hiểu lầm về yêu cầu (requirements misunderstandings) và tránh làm sai lệch kỳ vọng.",
      mnemonic: "Early & frequent feedback => Tránh hiểu lầm yêu cầu!"
    },
    {
      id: "istqb_a_17",
      chapter: 3,
      section: "3.2.4",
      lo: "FL-3.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q17)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Quy trình duyệt (review) tại tổ chức bạn có các thuộc tính:\n• Có vai trò thư ký (scribe)\n• Mục tiêu chính là đánh giá chất lượng\n• Cuộc họp do chính tác giả (author) dẫn dắt\n• Có chuẩn bị cá nhân trước cuộc họp\n• Có xuất báo cáo duyệt (review report)\nLoại hình duyệt nào khả năng cao nhất đang được dùng?",
      options: [
        "A. Duyệt không chính thức (Informal review)",
        "B. Duyệt dẫn dắt (Walkthrough)",
        "C. Duyệt kỹ thuật (Technical review)",
        "D. Thanh tra chính thức (Inspection)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.4): Walkthrough cho phép tác giả dẫn dắt họp, có thể có thư ký, chuẩn bị cá nhân và báo cáo duyệt với mục tiêu đánh giá chất lượng. Inspection cấm tác giả dẫn dắt; Technical review thường cần moderator; Informal review không bắt buộc các vai trò/báo cáo chính thức như thư ký.",
      mnemonic: "Author dẫn dắt + Có Scribe/Chuẩn bị = Walkthrough!"
    },
    {
      id: "istqb_a_18",
      chapter: 3,
      section: "3.2.5",
      lo: "FL-3.2.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q18)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Phát biểu nào sau đây KHÔNG phải yếu tố góp phần tạo nên thành công cho buổi duyệt (review)?",
      options: [
        "A. Người tham gia dành đủ thời gian thích hợp cho việc chuẩn bị và duyệt",
        "B. Chia nhỏ sản phẩm công việc lớn thành các phần vừa sức cho người duyệt",
        "C. Tránh các hành vi biểu lộ sự chán nản, bực bội hay thù địch với đồng nghiệp",
        "D. Các hỏng hóc (failures) tìm được nên được ghi nhận, trân trọng và xử lý khách quan"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.5): Bẫy thuật ngữ cực chuẩn! Trong buổi duyệt (kiểm thử tĩnh), người ta tìm thấy KHIẾM KHUYẾT (defects), KHÔNG phải hỏng hóc (failures — vốn chỉ xảy ra khi chạy kiểm thử động).",
      mnemonic: "Bẫy ISTQB: Review tìm Defect, KHÔNG tìm Failure!"
    },
    {
      id: "istqb_a_19",
      chapter: 4,
      section: "4.1.1",
      lo: "FL-4.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q19)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Đặc điểm nào sau đây thuộc về kỹ thuật kiểm thử dựa trên kinh nghiệm (experience-based test techniques)?",
      options: [
        "A. Ca kiểm thử được tạo từ thông tin thiết kế chi tiết của kiến trúc phần mềm",
        "B. Các mục kiểm thử trong phần mã giao diện được dùng để đo độ bao phủ",
        "C. Dựa nhiều vào hiểu biết của kiểm thử viên về phần mềm và lĩnh vực nghiệp vụ",
        "D. Ca kiểm thử được dùng để phát hiện sai lệch so với tài liệu yêu cầu gốc"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.1.1): Kỹ thuật dựa trên kinh nghiệm tận dụng kiến thức và kinh nghiệm của tester về phần mềm, môi trường, cách sử dụng và các lỗi thường gặp. Thiết kế chi tiết và đo coverage mã giao diện là của hộp trắng; phát hiện sai lệch so với yêu cầu là hộp đen.",
      mnemonic: "Experience-based = Dựa vào tri thức & kinh nghiệm nghiệp vụ của Tester."
    },
    {
      id: "istqb_a_20",
      chapter: 4,
      section: "4.2.1",
      lo: "FL-4.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q20)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Biểu mẫu tìm căn hộ có đúng 2 tiêu chí:\n• tầng (3 lựa chọn: tầng trệt; tầng 1; tầng 2 trở lên)\n• loại sân vườn (3 lựa chọn: không vườn; vườn nhỏ; vườn lớn)\nMọi căn tầng trệt đều có vườn, còn các tầng cao hơn đều không có vườn. Biểu mẫu có kiểm tra hợp lệ chặn các cặp vi phạm quy tắc này. Áp dụng phân vùng tương đương (EP) cho các phân vùng hợp lệ, số ca kiểm thử TỐI THIỂU để đạt 100% bao phủ là bao nhiêu?",
      options: [
        "A. 3",
        "B. 4",
        "C. 5",
        "D. 6"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.1): Đây là bài toán 'each choice' coverage. 'Vườn nhỏ' và 'vườn lớn' chỉ đi được với 'tầng trệt' nên cần 2 ca: (tầng trệt, vườn nhỏ) và (tầng trệt, vườn lớn). Cần thêm 2 ca nữa cho 2 tầng còn lại: (tầng 1, không vườn) và (tầng 2+, không vườn) — đồng thời phủ luôn 'không vườn'. Tổng cộng = 4 ca tối thiểu!",
      mnemonic: "Trệt+Nhỏ, Trệt+Lớn, Tầng1+Không, Tầng2+Không = 4 ca!"
    },
    {
      id: "istqb_a_21",
      chapter: 4,
      section: "4.2.2",
      lo: "FL-4.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q21)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Hệ thống xếp loại điểm tổng kết (số nguyên) theo quy tắc:\n• 0–50: failed | 51–60: fair | 61–70: satisfactory | 71–80: good | 81–90: very good | 91–100: excellent\nBộ ca kiểm thử đã chuẩn bị:\nTC1: 91 (excellent) | TC2: 50 (failed) | TC3: 81 (very good) | TC4: 60 (fair) | TC5: 70 (satisfactory) | TC6: 80 (good)\nĐộ bao phủ phân tích giá trị biên 2 giá trị (2-value BVA) của kết quả hiện đạt bao nhiêu?",
      options: [
        "A. 50%",
        "B. 60%",
        "C. 33.3%",
        "D. 100%"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.2): Có 12 giá trị biên hợp lệ cho 6 phân vùng: 0, 50, 51, 60, 61, 70, 71, 80, 81, 90, 91 và 100. Bộ kiểm thử phủ đúng 6 giá trị biên (50, 60, 70, 80, 81, 91) => 6 / 12 = 50% (lưu ý tài liệu đáp án v1.7 có lỗi đánh máy nhỏ ghi TC7–51 thay vì TC6–80 nhưng số lượng vẫn đúng 6/12 = 50%).",
      mnemonic: "6 phân vùng [0..100] có 12 biên; phủ 6 giá trị biên => 6/12 = 50%."
    },
    {
      id: "istqb_a_22",
      chapter: 4,
      section: "4.2.3",
      lo: "FL-4.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q22)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Hệ thống thuê xe đạp có các quy tắc:\n• Ai cũng thuê được xe, nhưng thành viên được giảm 20%\n• Nếu trễ hạn trả xe thì mất ưu đãi giảm giá\n• Sau 15 lần thuê, thành viên được tặng áo thun (T-Shirt)\nBảng quyết định:\nR1(Member=T, Trễ=T, Lần15=F) -> không\nR2(T, F, F) -> giảm 20%\nR3(T, T, T) -> áo thun\nR4(T, F, T) -> giảm 20%, áo thun\nR5(F, T, F) -> không\nR6(F, F, F) -> không\nR7(F, F, T) -> không\nR8(F, T, T) -> áo thun\nQuy tắc nào mô tả tình huống KHÔNG đúng với đặc tả?",
      options: [
        "A. R4",
        "B. R2",
        "C. R6",
        "D. R8"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.3): R8 là người KHÔNG phải thành viên (Member=F) nhưng hành động lại tặng áo thun (Gift T-Shirt). Đặc tả chỉ tặng áo thun cho thành viên (members) sau 15 lần thuê.",
      mnemonic: "Member=F mà lại tặng áo thun => R8 sai quy tắc!"
    },
    {
      id: "istqb_a_23",
      chapter: 4,
      section: "4.2.4",
      lo: "FL-4.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q23)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Một hệ thống bắt đầu ở INIT và kết thúc ở OFF, mô tả bởi sơ đồ chuyển đổi trạng thái:\n• INIT --(test)--> DEBUG MODE\n• DEBUG MODE --(done)--> OFF\n• INIT --(run)--> IN OPERATION\n• IN OPERATION --(error)--> DEBUG MODE\n• IN OPERATION --(pause)--> ON HOLD\n• ON HOLD --(resume)--> IN OPERATION\n• ON HOLD --(done)--> OFF\nSố ca kiểm thử TỐI THIỂU để đạt 100% bao phủ các chuyển đổi hợp lệ (valid transitions) là bao nhiêu?",
      options: [
        "A. 4",
        "B. 2",
        "C. 7",
        "D. 3"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.4): Hai chuyển đổi 'test' và 'error' không thể cùng đi trong 1 ca, hai mũi tên 'done' tới OFF cũng không thể đi chung 1 ca. Tối thiểu cần 3 ca: TC1 (test → done); TC2 (run → error → done); TC3 (run → pause → resume → pause → done).",
      mnemonic: "Hai mũi tên 'done' + nhánh 'test'/'error' tách rời => tối thiểu 3 TC."
    },
    {
      id: "istqb_a_24",
      chapter: 4,
      section: "4.3.1",
      lo: "FL-4.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q24)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Bộ kiểm thử của bạn đạt 100% độ bao phủ câu lệnh (statement coverage). Hệ quả nào sau đây chắc chắn ĐÚNG?",
      options: [
        "A. Mọi câu lệnh chứa khiếm khuyết trong mã đã được chạy qua ít nhất một lần",
        "B. Mọi bộ test có nhiều ca kiểm thử hơn bộ này đều đạt 100% câu lệnh",
        "C. Mọi đường dẫn thực thi (path) trong mã nguồn đều đã chạy ít nhất một lần",
        "D. Mọi tổ hợp giá trị đầu vào của chương trình đều đã được kiểm thử đầy đủ"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.1): 100% statement coverage nghĩa là mọi câu lệnh thực thi được (kể cả câu lệnh chứa bug) đều đã chạy ít nhất 1 lần. Nhiều test case hơn không đảm bảo độ phủ cao hơn; vòng lặp có thể có vô số path; và không đảm bảo mọi tổ hợp đầu vào.",
      mnemonic: "100% Statement = Mọi dòng lệnh (kể cả dòng có bug) đã chạy ≥ 1 lần."
    },
    {
      id: "istqb_a_25",
      chapter: 4,
      section: "4.3.3",
      lo: "FL-4.3.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q25)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào sau đây KHÔNG đúng đối với kiểm thử hộp trắng (white-box testing)?",
      options: [
        "A. Toàn bộ phần mã cài đặt của phần mềm đều được đưa vào xem xét khi test",
        "B. Chỉ số bao phủ hộp trắng giúp xác định thêm ca test để tăng độ bao phủ mã",
        "C. Kỹ thuật kiểm thử hộp trắng vẫn có thể được áp dụng trong kiểm thử tĩnh",
        "D. Kiểm thử hộp trắng giúp phát hiện phần cài đặt còn thiếu so với yêu cầu"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.3): Đây chính là điểm yếu của hộp trắng — vì chỉ dựa vào cấu trúc mã đã có chứ không dựa vào tài liệu đặc tả yêu cầu, hộp trắng KHÔNG thể phát hiện được các phần yêu cầu bị bỏ quên chưa lập trình.",
      mnemonic: "Hộp trắng không bắt được lỗi thiếu yêu cầu (missing implementation)!"
    },
    {
      id: "istqb_a_26",
      chapter: 4,
      section: "4.4.1",
      lo: "FL-4.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q26)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào sau đây mô tả ĐÚNG NHẤT ý tưởng cốt lõi đằng sau kỹ thuật đoán lỗi (error guessing)?",
      options: [
        "A. Dùng kiến thức và kinh nghiệm về lỗi từng gặp cùng sai sót dev hay mắc",
        "B. Dùng kinh nghiệm cá nhân khi bạn từng tự lập trình và mắc lỗi như dev",
        "C. Tưởng tượng mình là người dùng cuối để đoán lỗi thao tác tương tác giao diện",
        "D. Lặp lại nhanh công việc lập trình nhằm xem các lập trình viên hay sai ở đâu"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.1): Error guessing dự đoán sai sót của lập trình viên và khiếm khuyết có thể xuất hiện dựa trên kinh nghiệm quá khứ về ứng dụng, lỗi tương tự và đôi khi có hỗ trợ từ checklist.",
      mnemonic: "Error guessing = Dự đoán lỗi dựa vào kinh nghiệm quá khứ & mẫu lỗi dev hay gặp."
    },
    {
      id: "istqb_a_27",
      chapter: 4,
      section: "4.4.2",
      lo: "FL-4.4.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q27)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Dự án bị trễ phát hành một ứng dụng hoàn toàn mới và việc thực thi kiểm thử bắt đầu muộn, nhưng bạn rất am hiểu nghiệp vụ và phân tích tốt. Danh sách yêu cầu đầy đủ chưa được chia sẻ nhưng quản lý yêu cầu phải sớm trình bày kết quả test. Kỹ thuật nào phù hợp NHẤT?",
      options: [
        "A. Kiểm thử dựa trên danh sách kiểm tra (Checklist-based testing)",
        "B. Kỹ thuật đoán lỗi (Error guessing)",
        "C. Kiểm thử thăm dò (Exploratory testing)",
        "D. Kiểm thử bao phủ nhánh (Branch testing)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.2): Kiểm thử thăm dò phát huy tối đa khi có rất ít đặc tả rõ ràng và áp lực thời gian gấp rút (kết hợp kiến thức nghiệp vụ của tester). Sản phẩm mới nên chưa có checklist hay dữ liệu đoán lỗi đầy đủ; branch testing tốn thời gian và không dựa vào nghiệp vụ.",
      mnemonic: "Ít đặc tả + Gấp + Giỏi nghiệp vụ => Exploratory Testing!"
    },
    {
      id: "istqb_a_28",
      chapter: 4,
      section: "4.5.2",
      lo: "FL-4.5.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q28)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cách nào mô tả ĐÚNG NHẤT việc ghi lại tiêu chí chấp nhận (acceptance criteria) của một User Story?",
      options: [
        "A. Tổ chức họp retrospective để xác định nhu cầu thật của các bên liên quan",
        "B. Dùng định dạng given/when/then mô tả điều kiện kiểm thử ví dụ cho story",
        "C. Chỉ trao đổi miệng để giảm nguy cơ các thành viên khác hiểu nhầm tiêu chí",
        "D. Ghi lại các rủi ro của user story trong kế hoạch kiểm thử để làm test rủi ro"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.2): Given/When/Then (scenario-oriented) là định dạng chuẩn để tài liệu hóa tiêu chí chấp nhận của User Story. Trao đổi miệng không lưu thành tài liệu (mất chữ 'Card'/ghi nhận); retrospective dùng cải tiến quy trình; rủi ro không phải tiêu chí chấp nhận.",
      mnemonic: "Tiêu chí chấp nhận chuẩn = Given/When/Then hoặc danh sách quy tắc!"
    },
    {
      id: "istqb_a_29",
      chapter: 4,
      section: "4.5.3",
      lo: "FL-4.5.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q29)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "User Story: Là Biên tập viên (Editor), tôi muốn duyệt nội dung trước khi xuất bản để đảm bảo đúng ngữ pháp.\nTiêu chí chấp nhận:\n• Đăng nhập CMS với vai trò 'Editor'\n• Xem các trang nội dung hiện có\n• Chỉnh sửa nội dung trang & thêm nhận xét đánh dấu\n• Lưu các thay đổi\n• Chuyển lại cho vai trò 'content owner' để cập nhật\nBài kiểm thử ATDD nào phù hợp NHẤT cho User Story này?",
      options: [
        "A. Kiểm thử việc biên tập viên lưu lại tài liệu sau khi chỉnh sửa nội dung trang",
        "B. Kiểm thử việc chủ nội dung (content owner) đăng nhập và thực hiện cập nhật",
        "C. Kiểm thử việc biên tập viên đặt lịch xuất bản cho nội dung đã chỉnh sửa xong",
        "D. Kiểm thử việc biên tập viên chuyển nội dung sang biên tập viên khác cập nhật"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.3): Lựa chọn kiểm thử việc Editor lưu tài liệu sau khi chỉnh sửa bao phủ trực tiếp 2 tiêu chí chấp nhận. Các lựa chọn khác vượt ra ngoài tiêu chí của Editor (content owner tự thao tác, đặt lịch xuất bản, hay chuyển cho Editor khác).",
      mnemonic: "ATDD phải bám sát ĐÚNG từng Acceptance Criteria — không tự bịa ngoài phạm vi!"
    },
    {
      id: "istqb_a_30",
      chapter: 5,
      section: "5.1.2",
      lo: "FL-5.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q30)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Kiểm thử viên tạo thêm giá trị gì trong hoạt động lập kế hoạch vòng lặp và phát hành (iteration and release planning)?",
      options: [
        "A. Tự quyết định thứ tự ưu tiên của các User Story cần được đội phát triển làm",
        "B. Chỉ tập trung vào các khía cạnh chức năng của hệ thống cần được kiểm thử",
        "C. Tham gia nhận diện rủi ro chi tiết và đánh giá rủi ro cho các User Story",
        "D. Đảm bảo phát hành phần mềm chất lượng cao nhờ thiết kế test sớm khi lập kế hoạch"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.2): Kiểm thử viên đóng góp giá trị trong lập kế hoạch bằng cách tham gia nhận diện và đánh giá rủi ro chi tiết của User Story (cùng ước lượng công sức, khả năng kiểm thử). Ưu tiên story do PO/nghiệp vụ quyết định; tester xét cả phi chức năng; không gì 'đảm bảo tuyệt đối' chất lượng.",
      mnemonic: "Tester trong Release/Iteration Planning = Nhận diện & Đánh giá rủi ro User Story!"
    },
    {
      id: "istqb_a_31",
      chapter: 5,
      section: "5.1.3",
      lo: "FL-5.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q31 — Select TWO)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "HAI lựa chọn nào dưới đây là TIÊU CHÍ ĐẦU RA (exit criteria) cho việc kiểm thử hệ thống?\n(1) Môi trường kiểm thử đã sẵn sàng\n(2) Kiểm thử viên có thể đăng nhập vào đối tượng kiểm thử\n(3) Đạt được mật độ khiếm khuyết ước tính đã đặt ra\n(4) Yêu cầu được chuyển sang định dạng given/when/then\n(5) Các bài kiểm thử hồi quy đã được tự động hóa",
      options: [
        "A. (1) và (3)",
        "B. (2) và (4)",
        "C. (3) và (5)",
        "D. (1) và (5)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.3 — gốc: c, e): (3) Đạt mật độ lỗi ước tính và (5) Tự động hóa xong bộ hồi quy là các thước đo hoàn thành (Exit criteria). (1), (2) và (4) đều là điều kiện đầu vào sẵn sàng (Entry criteria).",
      mnemonic: "Exit criteria = Đạt mật độ lỗi (3) + Auto xong regression (5)."
    },
    {
      id: "istqb_a_32",
      chapter: 5,
      section: "5.1.4",
      lo: "FL-5.1.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q32)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Nhóm áp dụng kỹ thuật ước lượng 3 điểm (three-point estimation) cho một tính năng rủi ro cao:\n• Lạc quan nhất (O): 2 giờ-người\n• Khả dĩ nhất (M): 11 giờ-người\n• Bi quan nhất (P): 14 giờ-người\nƯớc lượng cuối cùng (E) bằng bao nhiêu?",
      options: [
        "A. 9 giờ-người",
        "B. 14 giờ-người",
        "C. 11 giờ-người",
        "D. 10 giờ-người"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.4): E = (O + 4×M + P) / 6 = (2 + 4×11 + 14) / 6 = (2 + 44 + 14) / 6 = 60 / 6 = 10 giờ-người.",
      mnemonic: "E = (2 + 4×11 + 14) / 6 = 60 / 6 = 10."
    },
    {
      id: "istqb_a_33",
      chapter: 5,
      section: "5.1.5",
      lo: "FL-5.1.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q33)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Ứng dụng tìm nhà hàng có danh sách ca kiểm thử, độ ưu tiên (số nhỏ = ưu tiên cao hơn) và phụ thuộc:\n• TC 001 (Chọn loại đồ ăn) | Ưu tiên: 3 | Phụ thuộc: không\n• TC 002 (Chọn nhà hàng) | Ưu tiên: 2 | Phụ thuộc: TC 001\n• TC 003 (Chỉ đường) | Ưu tiên: 1 | Phụ thuộc: TC 002\n• TC 004 (Gọi nhà hàng) | Ưu tiên: 2 | Phụ thuộc: TC 002\n• TC 005 (Đặt bàn) | Ưu tiên: 3 | Phụ thuộc: TC 002\nCa kiểm thử nào nên được thực thi ở vị trí THỨ BA?",
      options: [
        "A. TC 003",
        "B. TC 005",
        "C. TC 002",
        "D. TC 001"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.5): Phải chạy TC 001 (1st) rồi TC 002 (2nd) để mở khóa phụ thuộc. Sau đó trong nhóm TC 003/004/005, TC 003 có ưu tiên cao nhất (mức 1) nên chạy ở vị trí THỨ BA!",
      mnemonic: "1: TC001 → 2: TC002 → 3: TC003 (ưu tiên 1) → 4: TC004 → 5: TC005."
    },
    {
      id: "istqb_a_34",
      chapter: 5,
      section: "5.1.7",
      lo: "FL-5.1.7",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q34)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ghép 4 loại kiểm thử với 4 góc phần tư kiểm thử Agile (Testing Quadrants):\n1. Usability testing | 2. Component testing | 3. Functional testing | 4. Reliability testing\nA: Q1 (Công nghệ, hỗ trợ nhóm) | B: Q2 (Nghiệp vụ, hỗ trợ nhóm)\nC: Q3 (Nghiệp vụ, phản biện sản phẩm) | D: Q4 (Công nghệ, phản biện sản phẩm)",
      options: [
        "A. 1C, 2A, 3B, 4D",
        "B. 1D, 2A, 3C, 4B",
        "C. 1C, 2B, 3D, 4A",
        "D. 1D, 2B, 3C, 4A"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.7): Usability ∈ Q3 (1C); Component ∈ Q1 (2A); Functional ∈ Q2 (3B); Reliability ∈ Q4 (4D).",
      mnemonic: "Q1=Component • Q2=Functional • Q3=Usability • Q4=Reliability."
    },
    {
      id: "istqb_a_35",
      chapter: 5,
      section: "5.2.4",
      lo: "FL-5.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q35)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Trong phân tích rủi ro, nhóm xác định:\n• Rủi ro: Thời gian sinh báo cáo quá lâu (Khả năng: Trung bình; Tác động: Cao)\n• Biện pháp ứng phó:\n  - Đội kiểm thử độc lập chạy kiểm thử hiệu năng trong giai đoạn System testing\n  - Một nhóm người dùng mẫu chạy Alpha và Beta testing trước khi phát hành\nĐây là loại biện pháp xử lý rủi ro nào?",
      options: [
        "A. Chấp nhận rủi ro (Risk acceptance)",
        "B. Kế hoạch dự phòng (Contingency plan)",
        "C. Giảm thiểu rủi ro (Risk mitigation)",
        "D. Chuyển giao rủi ro (Risk transfer)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.2.4): Các hành động được đề xuất đều là thực hiện kiểm thử (hiệu năng, alpha, beta) nhằm giảm khả năng xảy ra sự cố — đó là Giảm thiểu rủi ro (Risk mitigation).",
      mnemonic: "Chạy thêm test để hạ rủi ro = Risk Mitigation."
    },
    {
      id: "istqb_a_36",
      chapter: 5,
      section: "5.3.3",
      lo: "FL-5.3.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q36)",
      kLevel: "K2",
      difficulty: "easy",
      scenario: "Sản phẩm công việc nào giúp nhóm Agile thể hiện lượng công việc đã hoàn thành và tổng lượng công việc còn lại trong một vòng lặp?",
      options: [
        "A. Tiêu chí chấp nhận (Acceptance criteria)",
        "B. Báo cáo khiếm khuyết (Defect report)",
        "C. Báo cáo hoàn tất kiểm thử (Test completion report)",
        "D. Biểu đồ Burndown (Burndown chart)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-5.3.3): Biểu đồ Burndown biểu diễn trực quan lượng việc còn lại theo thời gian, được cập nhật hằng ngày nên theo dõi tiến độ liên tục trong Sprint.",
      mnemonic: "Theo dõi việc xong / còn lại mỗi ngày trong Sprint = Burndown chart!"
    },
    {
      id: "istqb_a_37",
      chapter: 5,
      section: "5.4.1",
      lo: "FL-5.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q37)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Bạn cần cập nhật một kịch bản kiểm thử tự động để khớp với yêu cầu mới. Quy trình nào yêu cầu bạn tạo một phiên bản (version) mới cho kịch bản đó trong kho lưu trữ test?",
      options: [
        "A. Quản lý khả năng truy vết (Traceability management)",
        "B. Kiểm thử bảo trì (Maintenance testing)",
        "C. Quản lý cấu hình (Configuration management)",
        "D. Kỹ thuật yêu cầu (Requirements engineering)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.4.1): Quản lý cấu hình (CM) kiểm soát phiên bản (version control) cho mọi đối tượng kiểm thử và testware. Truy vết là quan hệ giữa các sản phẩm khác nhau chứ không phải phiên bản của cùng 1 script.",
      mnemonic: "Tạo version mới trong repo = Configuration Management!"
    },
    {
      id: "istqb_a_38",
      chapter: 5,
      section: "5.5.1",
      lo: "FL-5.5.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q38)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Bạn nhận lại báo cáo lỗi bị từ chối vì 'không tái hiện được':\n'Application hangs up | 2022-May-03 – John Doe – Rejected\nỨng dụng treo sau khi nhập \"Test input: $ä\" vào ô Name trên màn hình tạo người dùng mới. Đã thử đăng xuất/đăng nhập lại bằng test_admin01 và các tài khoản admin khác đều gặp lỗi. Không có thông báo lỗi; có đính kèm log chứa fatal error. Theo TC-1305 ứng dụng phải tạo được user. Vui lòng sửa ưu tiên cao vì liên quan REQ-0012 quan trọng.'\nThông tin quan trọng nào đang BỊ THIẾU?",
      options: [
        "A. Kết quả mong đợi và kết quả thực tế",
        "B. Tài liệu tham chiếu và trạng thái lỗi",
        "C. Môi trường kiểm thử và đối tượng kiểm thử (tên/phiên bản)",
        "D. Độ ưu tiên (priority) và mức độ nghiêm trọng (severity)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.5.1): Báo cáo đã có Expected/Actual result, tham chiếu (TC-1305, REQ-0012), trạng thái (Rejected), mức khẩn cấp/tác động (high priority, critical). Thông tin bị thiếu chính là Môi trường kiểm thử (test environment) và Đối tượng/phiên bản phần mềm (test item & version)!",
      mnemonic: "Đọc kỹ report thiếu gì: Không hề ghi Environment hay App Version!"
    },
    {
      id: "istqb_a_39",
      chapter: 6,
      section: "6.1.1",
      lo: "FL-6.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q39)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Công cụ chuẩn bị dữ liệu (data preparation tool) hỗ trợ hoạt động kiểm thử nào sau đây?",
      options: [
        "A. Giám sát kiểm thử và kiểm soát kiểm thử",
        "B. Phân tích kiểm thử (Test analysis)",
        "C. Thiết kế kiểm thử và triển khai kiểm thử",
        "D. Hoàn tất kiểm thử (Test completion)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-6.1.1): Cả thiết kế kiểm thử (test design) và triển khai kiểm thử (test implementation) đều bao gồm xác định, tạo hoặc thu thập testware cần cho thực thi (bao gồm dữ liệu kiểm thử).",
      mnemonic: "Data preparation tool => Test Design & Test Implementation."
    },
    {
      id: "istqb_a_40",
      chapter: 6,
      section: "6.2.1",
      lo: "FL-6.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set A v1.7 (Q40)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Mục nào sau đây chỉ ra ĐÚNG một rủi ro tiềm ẩn khi thực hiện tự động hóa kiểm thử?",
      options: [
        "A. Nó có thể tự tạo ra các lỗi hồi quy không xác định trên môi trường thật",
        "B. Không phân bổ đủ nguồn lực để bảo trì các sản phẩm kiểm thử (testware)",
        "C. Công cụ kiểm thử và testware liên quan có thể không đủ đáng tin cậy",
        "D. Nó có thể làm giảm bớt thời gian dành cho hoạt động kiểm thử thủ công"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-6.2.1): Đánh giá thấp hoặc phân bổ không đủ nỗ lực bảo trì testware là rủi ro kinh điển của tự động hóa kiểm thử. Giảm thời gian test thủ công là lợi ích chứ không phải rủi ro.",
      mnemonic: "Rủi ro Automation = Thiếu nguồn lực bảo trì testware!"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
