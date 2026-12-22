/**
 * ISTQB® CTFL v4.0 — OFFICIAL SAMPLE EXAM SET D (Version 1.5, Release May 2, 2025)
 * Nguồn chính thức: https://istqb.org/?sdm_process_download=1&download_id=3376 (Questions)
 *                  https://istqb.org/?sdm_process_download=1&download_id=3380 (Answers)
 * © International Software Testing Qualifications Board (ISTQB®) — Bản dịch Việt–Anh phục vụ học tập phi thương mại.
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 */
(function (global) {
  'use strict';

  global.CTFL_OFFICIAL_SET_D = [
    {
      id: "istqb_d_01",
      chapter: 1,
      section: "1.1.1",
      lo: "FL-1.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q1)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Phát biểu nào sau đây là một mục tiêu kiểm thử (test objective) điển hình?",
      options: [
        "A. Tìm và sửa khiếm khuyết trong đối tượng kiểm thử",
        "B. Duy trì giao tiếp hiệu quả với các lập trình viên",
        "C. Thẩm định (validating) rằng các yêu cầu pháp lý được đáp ứng",
        "D. Xây dựng sự tự tin về chất lượng của đối tượng kiểm thử"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-1.1.1): Chạy các bài kiểm thử thành công giúp xây dựng niềm tin vào chất lượng đối tượng kiểm thử. Sửa lỗi không thuộc kiểm thử (mà là debugging); giao tiếp tốt chỉ là phương tiện hỗ trợ; và kiểm tra tuân thủ yêu cầu pháp lý là verification chứ không phải validation.",
      mnemonic: "Test objective: Tìm (không sửa) lỗi & xây dựng sự tự tin chất lượng!"
    },
    {
      id: "istqb_d_02",
      chapter: 1,
      section: "1.2.3",
      lo: "FL-1.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q2)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Một nhà thiết kế mệt mỏi nên vẽ giao diện chưa phù hợp người khuyết tật. Lập trình viên code theo đúng thiết kế, nhưng vì áp lực thời gian nghiêm trọng nên thiếu xử lý ngoại lệ cho hàm tính thưởng. Khi vận hành, người dùng khuyết tật phàn nàn và công ty bị cơ quan quản lý phạt tiền. Chưa ai phát hiện việc tính thưởng thỉnh thoảng bị sai.\n\nPhát biểu nào là ĐÚNG?",
      options: [
        "A. Việc tính sai tiền thưởng khi chạy là một khiếm khuyết (defect) thỉnh thoảng xảy ra",
        "B. Khoản tiền phạt vì thiếu hỗ trợ người khuyết tật là một hỏng hóc (failure) hệ thống",
        "C. Áp lực thời gian nghiêm trọng của lập trình viên là nguyên nhân gốc rễ (root cause)",
        "D. Thiết kế giao diện đó chứa một sai lầm của chính nhà thiết kế (designer error)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-1.2.3): Áp lực thời gian nghiêm trọng là nguyên nhân gốc rễ (root cause) khiến lập trình viên mắc sai sót (error), tạo ra khiếm khuyết (defect) trong mã nguồn. Tính sai tiền thưởng khi chạy là hỏng hóc (failure); khoản tiền phạt là hậu quả bên ngoài chứ không phải lỗi phần mềm; còn bản thân tài liệu thiết kế chứa design defect chứ không chứa error (error nằm ở con người).",
      mnemonic: "Áp lực thời gian = Root cause | Con người sai = Error | Trong tài liệu/code = Defect | Khi chạy sai = Failure."
    },
    {
      id: "istqb_d_03",
      chapter: 1,
      section: "1.3.1",
      lo: "FL-1.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q3)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Các kiểm thử viên dùng cùng bộ điều kiện kiểm thử để sinh ca kiểm thử và thực thi. Dù điều kiện kiểm thử không đổi, bộ ca kiểm thử luôn được biến đổi khác đi ở mỗi lần chạy. Nguyên lý kiểm thử nào đang được xử lý?",
      options: [
        "A. Các bài kiểm thử bị thoái hóa (Tests wear out)",
        "B. Ảo tưởng về việc không có khiếm khuyết (Absence-of-defects fallacy)",
        "C. Kiểm thử sớm tiết kiệm thời gian và tiền bạc",
        "D. Khiếm khuyết tập trung theo cụm (Defects cluster together)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.3.1): Lặp lại y hệt cùng bộ ca kiểm thử trên mã không đổi sẽ ngày càng ít tìm ra lỗi mới. Việc thay đổi/làm mới ca kiểm thử mỗi vòng từ cùng test condition giúp giảm nguy cơ các bài test bị 'thoái hóa' (tests wear out).",
      mnemonic: "Luôn đổi mới test case => Chống nguyên lý Tests wear out!"
    },
    {
      id: "istqb_d_04",
      chapter: 1,
      section: "1.4.1",
      lo: "FL-1.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q4)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho các tác vụ kiểm thử:\n1. Tạo ca kiểm thử từ điều kiện kiểm thử\n2. Xác định sản phẩm kiểm thử (testware) có thể tái sử dụng\n3. Sắp xếp ca kiểm thử thành quy trình kiểm thử (test procedures)\n4. Đánh giá cơ sở kiểm thử và đối tượng kiểm thử\n\nVà các hoạt động:\nA. Phân tích kiểm thử (Test analysis)\nB. Thiết kế kiểm thử (Test design)\nC. Triển khai kiểm thử (Test implementation)\nD. Kết thúc kiểm thử (Test completion)\n\nCách ghép nào ĐÚNG NHẤT?",
      options: [
        "A. 1B, 2A, 3D, 4C",
        "B. 1B, 2D, 3C, 4A",
        "C. 1C, 2A, 3B, 4D",
        "D. 1C, 2D, 3A, 4B"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.1): Phân tích kiểm thử đánh giá test basis và testability (4). Thiết kế kiểm thử tạo ca kiểm thử từ điều kiện kiểm thử (1). Triển khai kiểm thử tổ chức test case thành test procedure và lịch chạy (3). Kết thúc kiểm thử nhận diện và lưu trữ testware tái sử dụng (2).",
      mnemonic: "Analysis=4 | Design=1 | Implementation=3 | Completion=2 (lưu trữ reuse)."
    },
    {
      id: "istqb_d_05",
      chapter: 1,
      section: "1.4.3",
      lo: "FL-1.4.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q5)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho các sản phẩm kiểm thử (testware):\ni. Báo cáo kết thúc kiểm thử\nii. Dữ liệu trong cơ sở dữ liệu dùng làm đầu vào và kết quả mong đợi\niii. Danh sách thành phần cần có để dựng môi trường kiểm thử\niv. Tài liệu trình tự ca kiểm thử theo thứ tự thực thi\nv. Các ca kiểm thử (Test cases)\n\nNhóm nào là kết quả của hoạt động TRIỂN KHAI KIỂM THỬ (test implementation)?",
      options: [
        "A. ii, iv",
        "B. iii, v",
        "C. i, ii, v",
        "D. i, iii, iv"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.3): Triển khai kiểm thử (test implementation) tạo ra dữ liệu kiểm thử thực tế (ii), quy trình kiểm thử/trình tự chạy (iv), script tự động và lịch chạy. Báo cáo kết thúc (i) thuộc Completion; danh sách yêu cầu môi trường (iii) và ca kiểm thử (v) thuộc Design.",
      mnemonic: "Test implementation = Dữ liệu thật (test data) + Trình tự chạy (procedures)."
    },
    {
      id: "istqb_d_06",
      chapter: 1,
      section: "1.4.5",
      lo: "FL-1.4.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q6)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Tác vụ nào sau đây có NHIỀU KHẢ NĂNG do người đảm nhận vai trò quản lý kiểm thử (test management role) thực hiện nhất?",
      options: [
        "A. Đánh giá cơ sở kiểm thử và đối tượng kiểm thử",
        "B. Xác định yêu cầu về môi trường kiểm thử",
        "C. Đánh giá tính khả kiểm (testability) của đối tượng kiểm thử",
        "D. Lập báo cáo kết thúc kiểm thử (test completion report)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.5): Vai trò test management chịu trách nhiệm lập kế hoạch, giám sát/kiểm soát và kết thúc kiểm thử — nên lập báo cáo kết thúc (test completion report) thuộc vai trò này. Đánh giá test basis, testability (Analysis) và xác định yêu cầu môi trường (Design) thuộc khía cạnh kỹ thuật của vai trò testing.",
      mnemonic: "Test management: Planning, Monitoring/Control, Completion (báo cáo kết thúc)."
    },
    {
      id: "istqb_d_07",
      chapter: 1,
      section: "1.5.2",
      lo: "FL-1.5.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q7)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Ưu điểm nào sau đây thuộc về phương pháp tiếp cận toàn đội (whole-team approach)?",
      options: [
        "A. Cải thiện giao tiếp giữa các thành viên trong nhóm",
        "B. Giảm trách nhiệm giải trình cá nhân về chất lượng",
        "C. Đảm bảo triển khai nhanh hơn đến người dùng cuối",
        "D. Giảm sự phối hợp với người dùng nghiệp vụ bên ngoài"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.2): Whole-team approach thúc đẩy giao tiếp và cộng tác chặt chẽ trong đội ngũ. Dù nhấn mạnh trách nhiệm tập thể, mỗi cá nhân vẫn giữ nguyên trách nhiệm đối với chất lượng; nó cũng không tự động đảm bảo triển khai nhanh hơn hay làm giảm cộng tác với bên nghiệp vụ.",
      mnemonic: "Whole-team approach = Giao tiếp mạnh hơn, mỗi cá nhân VẪN có trách nhiệm!"
    },
    {
      id: "istqb_d_08",
      chapter: 1,
      section: "1.5.3",
      lo: "FL-1.5.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q8)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho các ưu và nhược điểm của tính độc lập kiểm thử:\ni. Kiểm thử viên làm việc ở vị trí khác với lập trình viên\nii. Kiểm thử viên đặt câu hỏi với các giả định của lập trình viên\niii. Hình thành không khí đối đầu giữa kiểm thử viên và lập trình viên\niv. Lập trình viên nghĩ rằng tester chịu trách nhiệm chính về chất lượng\nv. Kiểm thử viên mang những thiên kiến (biases) khác với lập trình viên\n\nCặp nào là LỢI ÍCH?",
      options: [
        "A. i, iv",
        "B. ii, v",
        "C. i, iii, iv",
        "D. ii, iii, v"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.3): Đặt câu hỏi cho giả định (ii) và có thiên kiến/góc nhìn khác (v) là lợi ích cốt lõi giúp phát hiện nhiều dạng lỗi khác nhau. Ba ý còn lại (ngồi tách biệt, quan hệ đối đầu, dev đẩy trách nhiệm chất lượng) đều là nhược điểm của sự cô lập.",
      mnemonic: "Lợi ích độc lập = Chất vấn giả định + Góc nhìn/thiên kiến khác biệt."
    },
    {
      id: "istqb_d_09",
      chapter: 2,
      section: "2.1.2",
      lo: "FL-2.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q9)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Thực hành kiểm thử tốt nào áp dụng cho MỌI vòng đời phát triển phần mềm (SDLC)?",
      options: [
        "A. Mỗi cấp độ kiểm thử có các mục tiêu kiểm thử cụ thể và riêng biệt",
        "B. Triển khai và thực thi kiểm thử bắt đầu ngay trong giai đoạn phát triển tương ứng",
        "C. Tester nên bắt đầu thiết kế test ngay khi có bản nháp đầu tiên của tài liệu",
        "D. Mọi hoạt động kiểm thử động đều có hoạt động kiểm thử tĩnh tương ứng"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.2): Mỗi cấp độ kiểm thử hướng tới một dạng đối tượng kiểm thử khác nhau nên có mục tiêu riêng biệt để tránh trùng lặp. Thiết kế test cần dựa trên test basis đã thống nhất (không phải bản nháp quá sớm dễ đổi); thực thi diễn ra khi vào test level; và tĩnh/động không có sự đối xứng 1-1.",
      mnemonic: "Mỗi test level = Mục tiêu riêng biệt (distinct objectives)."
    },
    {
      id: "istqb_d_10",
      chapter: 2,
      section: "2.1.3",
      lo: "FL-2.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q10)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Phương pháp nào sau đây là ví dụ của cách phát triển ưu tiên kiểm thử (test-first approach)?",
      options: [
        "A. Phát triển hướng hành vi (Behavior-Driven Development - BDD)",
        "B. Phát triển hướng cấp độ kiểm thử (Test Level Driven Development)",
        "C. Phát triển hướng chức năng (Function-Driven Development)",
        "D. Phát triển hướng hiệu năng (Performance-Driven Development)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.3): BDD (cùng với TDD và ATDD) là phương pháp test-first nổi tiếng được công nhận trong CTFL v4.0. Ba tên còn lại đều là lựa chọn gây nhiễu.",
      mnemonic: "Test-First chuẩn CTFL v4.0: TDD, ATDD, BDD."
    },
    {
      id: "istqb_d_11",
      chapter: 2,
      section: "2.1.4",
      lo: "FL-2.1.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q11)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Đâu CÓ KHẢ NĂNG NHẤT là một thách thức gặp phải khi triển khai DevOps?",
      options: [
        "A. Đảm bảo các đặc tính chất lượng phi chức năng không bị bỏ sót khi phát hành",
        "B. Quản lý các môi trường kiểm thử thay đổi liên tục và khó giữ ổn định",
        "C. Nhu cầu cần thêm nhiều kiểm thử viên thủ công có kinh nghiệm lâu năm",
        "D. Thiết lập tự động hóa kiểm thử trong đường ống bàn giao (delivery pipeline)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.4): Các rủi ro/thách thức khi triển khai DevOps gồm thiết kế và dựng delivery pipeline, vận hành công cụ CI/CD, cũng như thiết lập và bảo trì test automation. DevOps thực tế tăng khả năng quan sát phi chức năng, làm môi trường ổn định hơn và giảm nhu cầu test thủ công lặp lại.",
      mnemonic: "Thách thức DevOps = Dựng delivery pipeline, CI/CD & duy trì test automation!"
    },
    {
      id: "istqb_d_12",
      chapter: 2,
      section: "2.1.6",
      lo: "FL-2.1.6",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q12)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào mô tả ĐÚNG NHẤT về buổi họp hồi tưởng (retrospectives)?",
      options: [
        "A. Giúp chỉ đích danh thành viên chưa đóng góp đủ cho chất lượng",
        "B. Cho phép nhận diện các hoạt động đã làm tốt để duy trì khi cải tiến tương lai",
        "C. Nơi nhóm Agile thoải mái phàn nàn về quản lý và khách hàng",
        "D. Diễn đàn lập kế hoạch và chốt quyết định kỹ thuật cho vòng lặp kế tiếp"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.6): Trong retrospective, nhóm cùng nhìn lại điều gì đã làm tốt (giữ lại) và điều gì cần cải tiến cùng cách thực hiện. Không dùng để đổ lỗi cá nhân hay xả bức xúc về sếp/khách hàng; việc lập kế hoạch kỹ thuật cho sprint sau thuộc buổi iteration planning.",
      mnemonic: "Retrospective = Giữ điều tốt + Cải tiến quy trình (KHÔNG chỉ trích cá nhân)."
    },
    {
      id: "istqb_d_13",
      chapter: 2,
      section: "2.2.2",
      lo: "FL-2.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q13)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Bài kiểm thử nào có NHIỀU KHẢ NĂNG thuộc kiểm thử chức năng (functional testing) nhất?",
      options: [
        "A. Kiểm tra hàm sắp xếp đưa các phần tử mảng theo đúng thứ tự tăng dần",
        "B. Kiểm tra hàm sắp xếp hoàn tất trong vòng một giây kể từ khi chạy",
        "C. Kiểm tra mức độ dễ sửa hàm sắp xếp từ tăng dần sang giảm dần",
        "D. Kiểm tra hàm sắp xếp vẫn chạy đúng khi chuyển từ 32-bit sang 64-bit"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-2.2.2): Xác minh mảng đầu ra đúng thứ tự tăng dần là kiểm thử tính đúng đắn chức năng (functional correctness). Tốc độ 1 giây là performance efficiency; mức độ dễ sửa là maintainability; chuyển 32-bit sang 64-bit là portability — đều thuộc phi chức năng.",
      mnemonic: "Chức năng = LÀM ĐÚNG GÌ (sắp xếp đúng) | Phi chức năng = TỐC ĐỘ/DỄ SỬA/TƯƠNG THÍCH."
    },
    {
      id: "istqb_d_14",
      chapter: 2,
      section: "2.3.1",
      lo: "FL-2.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q14)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Tình huống nào là tác nhân kích hoạt (trigger) dẫn đến KIỂM THỬ BẢO TRÌ (maintenance testing) cho hệ thống đổi ngoại tệ?",
      options: [
        "A. Dev bảo hệ thống khó sửa nên tester kiểm tra xem có đúng không",
        "B. Tùy chọn hoàn tiền bị gỡ bỏ do không luôn trả đúng số tiền cho khách",
        "C. Nhóm Agile bắt đầu làm user story thêm tính năng khách hàng thân thiết mới",
        "D. Tùy chọn ngôn ngữ được bật để hỗ trợ giao dịch song ngữ Anh–địa phương"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.3.1): Ba trigger của maintenance testing gồm: sửa đổi hệ thống đang vận hành (modification/fix/enhancement), thay đổi môi trường vận hành (migration), và ngừng vận hành (retirement). Gỡ tính năng hoàn tiền lỗi trên hệ thống hiện hữu là một modification/fix. Kiểm tra 'khó sửa' là maintainability testing; làm story mới là kiểm thử phát triển mới.",
      mnemonic: "3 trigger Maintenance: Sửa đổi / Di trú (Migration) / Khai tử (Retirement)."
    },
    {
      id: "istqb_d_15",
      chapter: 3,
      section: "3.1.1",
      lo: "FL-3.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q15)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Sản phẩm công việc nào sau đây KHÔNG THỂ kiểm tra bằng kiểm thử tĩnh (static testing)?",
      options: [
        "A. Hợp đồng (Contract)",
        "B. Kế hoạch kiểm thử (Test plan)",
        "C. Mã đã mã hóa (Encrypted code)",
        "D. Hiến chương kiểm thử (Test charter)"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-3.1.1): Kiểm thử tĩnh áp dụng được cho hầu hết sản phẩm đọc hiểu được bởi con người hoặc phân tích được bằng công cụ (như hợp đồng, test plan, test charter). Mã nguồn đã mã hóa quá phức tạp với người đọc và công cụ phân tích tĩnh thông thường cũng không đọc được.",
      mnemonic: "Encrypted code / binary đóng gói => Không phù hợp Static testing!"
    },
    {
      id: "istqb_d_16",
      chapter: 3,
      section: "3.1.2",
      lo: "FL-3.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q16)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào về giá trị của kiểm thử tĩnh (static testing) là ĐÚNG?",
      options: [
        "A. Các loại lỗi phát hiện bằng kiểm thử tĩnh hoàn toàn khác với kiểm thử động",
        "B. Kiểm thử động tìm được toàn bộ lỗi kiểm thử tĩnh cộng thêm vài loại lỗi khác",
        "C. Kiểm thử động chỉ tìm được một phần loại lỗi của kiểm thử tĩnh, không phải tất cả",
        "D. Kiểm thử tĩnh tìm được toàn bộ lỗi kiểm thử động cộng thêm vài loại lỗi khác"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-3.1.2): Tập lỗi của tĩnh và động có phần GIAO NHAU nhưng không cái nào chứa trọn cái kia: có lỗi chỉ tĩnh thấy (dead code, mâu thuẫn tài liệu không thực thi), có lỗi cả hai thấy (lỗi logic code), và có lỗi chỉ động thấy (hiệu năng, tràn bộ nhớ). Vì vậy kiểm thử động chỉ tìm được một phần loại lỗi tĩnh thấy.",
      mnemonic: "Sơ đồ Venn Tĩnh ∩ Động: Có phần chung + mỗi bên có lỗi riêng!"
    },
    {
      id: "istqb_d_17",
      chapter: 3,
      section: "3.2.2",
      lo: "FL-3.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q17)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho 5 mô tả hoạt động rà soát:\n1. Thảo luận các điểm bất thường phát hiện được, chốt trạng thái và người phụ trách\n2. Ghi nhận khiếm khuyết và thực hiện cập nhật cần thiết trước khi chấp nhận tài liệu\n3. Người rà soát áp dụng kỹ thuật để tìm bất thường, đặt câu hỏi và góp ý\n4. Thiết lập mục tiêu và lịch trình buổi rà soát\n5. Cấp quyền truy cập tài liệu cho người tham gia\n\nTrình tự ĐÚNG theo quy trình rà soát chuẩn là:",
      options: [
        "A. 4 – 3 – 5 – 2 – 1",
        "B. 4 – 5 – 3 – 1 – 2",
        "C. 5 – 4 – 1 – 3 – 2",
        "D. 5 – 4 – 3 – 2 – 1"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.2): 5 bước ISO/IEC 20246 lần lượt là: Lập kế hoạch/Planning (4) -> Khởi tạo rà soát/Review initiation (5) -> Rà soát cá nhân/Individual review (3) -> Giao tiếp và phân tích/Communication & analysis (1) -> Sửa và báo cáo/Fixing & reporting (2).",
      mnemonic: "Plan(4) -> Init(5) -> Individual(3) -> Comm&Analysis(1) -> Fix&Report(2)."
    },
    {
      id: "istqb_d_18",
      chapter: 3,
      section: "3.2.3",
      lo: "FL-3.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q18)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Vai trò nào trong quy trình rà soát chịu trách nhiệm đảm bảo cuộc họp rà soát diễn ra hiệu quả và mọi người đều tự do phát biểu ý kiến?",
      options: [
        "A. Quản lý (Manager)",
        "B. Người điều phối (Moderator)",
        "C. Chủ tọa (Chairperson)",
        "D. Trưởng nhóm rà soát (Review Leader)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.3): Moderator (hay facilitator) điều phối buổi họp rà soát, quản lý thời gian, hòa giải tranh luận và tạo môi trường an toàn để ai cũng nêu được ý kiến. Manager quyết định tài liệu/nguồn lực; Review Leader chịu trách nhiệm tổng thể quy trình/chọn người/lịch; 'Chairperson' không phải vai trò chuẩn ISTQB.",
      mnemonic: "Moderator = Giữ nhịp họp & môi trường an toàn để góp ý tự do!"
    },
    {
      id: "istqb_d_19",
      chapter: 4,
      section: "4.1.1",
      lo: "FL-4.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q19)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Khi kiểm thử hệ thống thương mại điện tử với yêu cầu:\n\"REQ 05-017. Nếu tổng giá trị mua vượt quá $100, khách hàng được giảm 5% cho các đơn sau. Ngược lại, không giảm giá.\"\n\nNhóm kỹ thuật kiểm thử nào HỮU ÍCH NHẤT?",
      options: [
        "A. Kỹ thuật kiểm thử hộp trắng (White-box test techniques)",
        "B. Kỹ thuật kiểm thử hộp đen (Black-box test techniques)",
        "C. Kỹ thuật dựa trên kinh nghiệm (Experience-based test techniques)",
        "D. Kỹ thuật dựa trên rủi ro (Risk-based test techniques)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.1.1): Yêu cầu mô tả quy tắc nghiệp vụ rõ ràng kèm ngưỡng số ('vượt quá $100') mà không nêu cấu trúc mã nguồn bên trong. Do đó kỹ thuật hộp đen (như EP, BVA, Decision Table) phù hợp nhất. Không tồn tại nhóm 'kỹ thuật dựa trên rủi ro' chuẩn trong phân loại của Syllabus.",
      mnemonic: "Yêu cầu hành vi + ngưỡng '$100' => Black-box (BVA/EP)!"
    },
    {
      id: "istqb_d_20",
      chapter: 4,
      section: "4.2.1",
      lo: "FL-4.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q20)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Hệ thống bán vé xem phim tính giảm giá theo D = năm hiện tại (CY) - năm sinh (BY):\n• D < 0: báo lỗi\n• 0 <= D < 18: giảm giá học sinh\n• 18 <= D < 65: không giảm giá\n• D >= 65: giảm giá hưu trí\n\nBộ test đã có 2 ca: (BY=1990, CY=2020 -> không giảm) và (BY=2030, CY=2029 -> báo lỗi).\nChọn HAI bộ dữ liệu cần thêm để phủ đủ phân vùng tương đương còn thiếu:\n(1) BY=2001, CY=2065\n(2) BY=1900, CY=1965\n(3) BY=1965, CY=1900\n(4) BY=2011, CY=2029\n(5) BY=2000, CY=2000",
      options: [
        "A. (1) và (4)",
        "B. (2) và (5)",
        "C. (2) và (4)",
        "D. (3) và (5)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.1): Hai phân vùng còn thiếu là 'giảm giá học sinh' (0 <= D < 18) và 'giảm giá hưu trí' (D >= 65). Tính nhanh hiệu D = CY - BY: (1) D=64 (không giảm - đã có); (2) D=65 (hưu trí - MỚI); (3) D=-65 (lỗi - đã có); (4) D=18 (không giảm - đã có); (5) D=0 (học sinh - MỚI).",
      mnemonic: "Trừ nhanh CY - BY: (2) = 65 (hưu trí) & (5) = 0 (học sinh)!"
    },
    {
      id: "istqb_d_21",
      chapter: 4,
      section: "4.2.2",
      lo: "FL-4.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q21)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Hệ thống kiểm soát nhiệt độ kho lạnh nhận số nguyên độ C:\n• Từ 0 đến 2 độ (bao gồm cả 0 và 2): \"temperature OK\"\n• Nhỏ hơn 0: \"temperature too low\"\n• Lớn hơn 2: \"temperature too high\"\n\nÁp dụng phân tích giá trị biên 2 giá trị (2-value BVA), tập nào đạt độ bao phủ biên CAO NHẤT?",
      options: [
        "A. –1, 3",
        "B. 0, 2",
        "C. –1, 0, 2, 3",
        "D. –2, 0, 2, 4"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.2): Ba phân vùng nguyên là {..., -2, -1}, {0, 1, 2}, {3, 4, ...}. Biên của các phân vùng sát nhau tạo thành đúng 4 giá trị biên 2-value BVA: -1, 0, 2, 3 (đạt 100%). Các giá trị -2 và 4 là hàng xóm xa hơn (dùng cho 3-value BVA).",
      mnemonic: "2-value BVA cho đoạn nguyên [0, 2] => {-1, 0, 2, 3}."
    },
    {
      id: "istqb_d_22",
      chapter: 4,
      section: "4.2.3",
      lo: "FL-4.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q22)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Cho bảng quyết định (R1..R7):\n• R1: Tuổi 0-18, Exp -, ĐK=NO => A\n• R2: Tuổi 19-65, Exp 0-4, ĐK=NO => A\n• R3: Tuổi 19-65, Exp >4, ĐK=NO => B\n• R4: Tuổi >65, Exp -, ĐK=NO => B\n• R5: Tuổi 0-18, Exp -, ĐK=YES => B\n• R6: Tuổi 19-65, Exp -, ĐK=YES => D\n• R7: Tuổi >65, Exp -, ĐK=YES => C\n\nĐã có: TC1 (19, NO, 0 exp -> R2), TC2 (65, NO, 5 exp -> R3), TC3 (66, YES, 0 exp -> R7), TC4 (65, YES, 4 exp -> R6).\nCa nào thêm vào sẽ TĂNG độ bao phủ bảng quyết định?",
      options: [
        "A. 66 tuổi, chưa đăng ký (NO), 0 năm kinh nghiệm -> hạng B",
        "B. 55 tuổi, chưa đăng ký (NO), 2 năm kinh nghiệm -> hạng A",
        "C. 19 tuổi, đã đăng ký (YES), 5 năm kinh nghiệm -> hạng D",
        "D. Không có ca nào giúp tăng thêm độ bao phủ đã đạt được"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.3): Bốn ca hiện tại phủ R2, R3, R7 và R6 (còn thiếu R1, R4, R5). Người 66 tuổi, chưa đăng ký, 0 kinh nghiệm khớp R4 — giúp tăng độ phủ từ 4/7 lên 5/7. Người 55 tuổi/NO/2 exp trùng R2; người 19 tuổi/YES/5 exp trùng R6.",
      mnemonic: "Liệt kê cột đã phủ {R2,R3,R6,R7} -> Cột mới duy nhất là R4 (>65, NO)."
    },
    {
      id: "istqb_d_23",
      chapter: 4,
      section: "4.2.4",
      lo: "FL-4.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q23)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Bảng chuyển trạng thái đặt phòng (khởi đầu ở S1: Requesting):\n• S1: Requesting --(Available)--> S2 | --(NotAvailable)--> S3\n• S2: Confirmed --(ChangeRoom)--> S1 | --(Cancel)--> S4 | --(Pay)--> S4\n• S3: Waiting list --(Available)--> S2 | --(Cancel)--> S4\n• S4: End (không có chuyển đổi ra)\n(Tổng cộng 7 chuyển đổi hợp lệ)\n\nChuỗi sự kiện nào đạt độ bao phủ chuyển đổi hợp lệ CAO NHẤT?",
      options: [
        "A. NotAvailable, Available, ChangeRoom, NotAvailable, Cancel",
        "B. Available, ChangeRoom, NotAvailable, Available, Pay",
        "C. Available, ChangeRoom, Available, ChangeRoom, NotAvailable",
        "D. NotAvailable, Cancel, ChangeRoom, Available, Pay"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.4): Chuỗi 'Available, ChangeRoom, NotAvailable, Available, Pay' lần lượt đi qua S1->S2, S2->S1, S1->S3, S3->S2, S2->S4 = 5/7 chuyển đổi phân biệt (hai sự kiện Available đi từ hai trạng thái khác nhau!). Chuỗi lặp hai lần NotAvailable phủ 4/7; chuỗi lặp Available/ChangeRoom chỉ 3/7; chuỗi gọi Cancel sớm rồi vẫn đi tiếp là không hợp lệ.",
      mnemonic: "Đếm cặp (State, Event) khác nhau -> Chuỗi đúng đạt 5/7 chuyển đổi hợp lệ!"
    },
    {
      id: "istqb_d_24",
      chapter: 4,
      section: "4.3.1",
      lo: "FL-4.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q24)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Bộ kiểm thử S cho chương trình P đạt 100% bao phủ câu lệnh (statement coverage), gồm 3 ca kiểm thử mà mỗi ca đạt 50% bao phủ câu lệnh. Phát biểu nào là ĐÚNG?",
      options: [
        "A. Chạy bộ S chắc chắn gây ra mọi hỏng hóc có thể tồn tại trong chương trình P",
        "B. Bộ S chắc chắn đạt 100% bao phủ nhánh (branch coverage) cho chương trình P",
        "C. Mọi câu lệnh thực thi chứa khiếm khuyết trong P đều đã chạy ít nhất một lần",
        "D. Bỏ bớt bất kỳ 1 ca nào khỏi S thì 2 ca còn lại vẫn luôn đạt đủ 100% câu lệnh"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.1): 100% statement coverage nghĩa là mọi câu lệnh thực thi được trong P đã chạy tối thiểu 1 lần (dù có chứa lỗi hay không). Chạy qua lệnh lỗi chưa chắc gây hỏng hóc (ví dụ x=y/z chỉ lỗi khi z=0); 100% statement không đảm bảo 100% branch; và bỏ bớt 1 ca có thể làm mất các câu lệnh độc quyền chỉ ca đó phủ.",
      mnemonic: "100% statement = mọi lệnh chạy >=1 lần, KHÔNG đảm bảo branch hay bắt hết failure!"
    },
    {
      id: "istqb_d_25",
      chapter: 4,
      section: "4.3.3",
      lo: "FL-4.3.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q25)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Vì sao kiểm thử hộp trắng (white-box) vẫn phát hiện lỗi tốt ngay cả khi đặc tả phần mềm mơ hồ, lỗi thời hoặc không đầy đủ?",
      options: [
        "A. Ca kiểm thử được thiết kế dựa trên cấu trúc đối tượng kiểm thử thay vì dựa vào đặc tả",
        "B. Độ bao phủ của mọi kỹ thuật hộp trắng đều dễ định nghĩa và đo lường chính xác",
        "C. Kỹ thuật hộp trắng đặc biệt giỏi phát hiện các yêu cầu bị lập trình thiếu",
        "D. Kỹ thuật hộp trắng dùng được cho cả kiểm thử tĩnh và kiểm thử động"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.3): Điểm mạnh cốt lõi của kiểm thử hộp trắng là dựa trực tiếp vào mã nguồn/cấu trúc triển khai thực tế của đối tượng kiểm thử chứ không phụ thuộc tài liệu đặc tả — nên có thể phát hiện cả đoạn code/tính năng thừa không mong muốn. Lưu ý bẫy: hộp trắng RẤT KHÓ phát hiện lỗi bỏ sót yêu cầu (defects of omission)!",
      mnemonic: "White-box bám implementation (bắt code thừa) nhưng yếu với yêu cầu bị sót!"
    },
    {
      id: "istqb_d_26",
      chapter: 4,
      section: "4.4.1",
      lo: "FL-4.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q26)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Điều nào sau đây KHÔNG phải là thứ kiểm thử viên dự đoán khi áp dụng kỹ thuật đoán lỗi (error guessing)?",
      options: [
        "A. Lập trình viên hiểu nhầm công thức tính lãi suất trong user story",
        "B. Lập trình viên gõ nhầm 'FA = A*(1+IR^N)' thay vì 'FA = A*(1+IR)^N' trong mã",
        "C. Lập trình viên bỏ lỡ buổi hội thảo về quy định lãi kép mới",
        "D. Độ chính xác của kết quả tính lãi do hệ thống xuất ra không đủ"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.1): Error guessing dự đoán các sai sót (errors — hiểu nhầm công thức), khiếm khuyết (defects — gõ sai biểu thức) và hỏng hóc (failures — độ chính xác không đủ). Việc lập trình viên bỏ lỡ hội thảo là một nguyên nhân gốc rễ tiềm tàng (root cause) — khó dự đoán trực tiếp và không thuộc bộ ba error/defect/failure của error guessing.",
      mnemonic: "Error guessing nhắm Error / Defect / Failure — KHÔNG nhắm sự kiện root cause bên ngoài!"
    },
    {
      id: "istqb_d_27",
      chapter: 4,
      section: "4.4.2",
      lo: "FL-4.4.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q27)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào là ĐÚNG về kiểm thử thăm dò (exploratory testing)?",
      options: [
        "A. Các ca kiểm thử chi tiết luôn được thiết kế trước khi phiên thăm dò bắt đầu",
        "B. Trong phiên thăm dò, tester chỉ được thực thi mà không tự thiết kế kiểm thử",
        "C. Kết quả thăm dò là mô hình dự báo đáng tin cậy về số lượng lỗi còn sót lại",
        "D. Trong lúc thăm dò, tester có thể kết hợp dùng kỹ thuật kiểm thử hộp đen"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.2): Trong exploratory testing, các hoạt động thiết kế, thực thi và đánh giá diễn ra song song trong khi tester khám phá đối tượng kiểm thử, và tester hoàn toàn có thể áp dụng bất kỳ kỹ thuật kiểm thử nào hữu ích (bao gồm black-box). Kết quả phụ thuộc mạnh vào kinh nghiệm nên không dùng làm mô hình dự đoán chuẩn số lỗi còn lại.",
      mnemonic: "Exploratory = Thiết kế + Chạy + Đánh giá đồng thời, dùng kèm Black-box được!"
    },
    {
      id: "istqb_d_28",
      chapter: 4,
      section: "4.5.1",
      lo: "FL-4.5.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q28)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Thực hành cộng tác viết user story nào giúp toàn đội đạt được hiểu biết chung về sản phẩm cần bàn giao?",
      options: [
        "A. Planning poker để thống nhất công sức cần thiết làm story",
        "B. Reviews để phát hiện mâu thuẫn bên trong tài liệu story",
        "C. Iteration planning để ưu tiên story có giá trị nghiệp vụ cao nhất",
        "D. Conversation (trao đổi) để hiểu rõ phần mềm sẽ được dùng như thế nào"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.1): Theo nguyên tắc 3C (Card, Conversation, Confirmation), chính Conversation (trao đổi trực tiếp giữa các vai trò) giúp đội ngũ thấu hiểu cách người dùng vận hành phần mềm và cùng định nghĩa tiêu chí chấp nhận có ý nghĩa. Planning poker dùng để ước lượng effort; Iteration planning dùng để lập kế hoạch.",
      mnemonic: "3C user story: Conversation tạo ra hiểu biết chung (shared understanding)!"
    },
    {
      id: "istqb_d_29",
      chapter: 4,
      section: "4.5.3",
      lo: "FL-4.5.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q29)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "User story lọc kết quả tìm kiếm theo khoảng giá:\n• AC1: Hoạt động từ phiên bản 3.0 trở lên\n• AC2: Cho phép khách đặt giá tối thiểu và tối đa\n• AC3: Kết quả tự động cập nhật động khi khách chỉnh bộ lọc\nTiền điều kiện: Chỉ có SP A ($100) và SP B ($110).\n\nCa kiểm thử nào TỐT NHẤT cho user story này?",
      options: [
        "A. Đặt khoảng $90–$100 (chỉ hiện SP A), sau đó nâng max lên $110 (hiện cả A và B)",
        "B. Kiểm tra mặc định $100–$110, thêm SP C $120 rồi F5 xem max đổi sang $120",
        "C. Đặt $90–$115 (hiện A, B), đổi tiền tệ USD sang EUR kiểm tra quy đổi",
        "D. Chạy trên Edge, Chrome và Opera kiểm tra bố cục giống nhau cả 3 trình duyệt"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.3): Ca đặt $90–$100 rồi chỉnh max thành $110 kiểm tra trực tiếp AC2 (cho chỉnh min/max) và AC3 (kết quả cập nhật động ngay khi điều chỉnh). Ba phương án còn lại đều test ngoài phạm vi user story (giá mặc định tự đổi, chuyển đổi tiền tệ, tương thích giao diện đa trình duyệt).",
      mnemonic: "Test case ATDD phải bám ĐÚNG các AC, không tự bịa tính năng ngoài phạm vi!"
    },
    {
      id: "istqb_d_30",
      chapter: 5,
      section: "5.1.3",
      lo: "FL-5.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q30)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Chọn HAI mục mô tả ĐÚNG NHẤT về tiêu chí kết thúc (EXIT criteria) trong dự án kiểm thử:\n(1) Ngân sách được phê duyệt\n(2) Ngân sách đã cạn kiệt\n(3) Cơ sở kiểm thử đã sẵn sàng\n(4) Các ca kiểm thử đạt ít nhất 80% bao phủ câu lệnh\n(5) Mọi chuyên viên phân tích kiểm thử đều có chứng chỉ ISTQB Foundation",
      options: [
        "A. (1) và (3)",
        "B. (2) và (4)",
        "C. (2) và (5)",
        "D. (3) và (4)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.3): Ngân sách cạn kiệt (hết nguồn lực/giới hạn ràng buộc) và đạt tối thiểu 80% bao phủ câu lệnh (mức độ hoàn thiện kiểm thử) đều là Exit criteria hợp lệ. Duyệt ngân sách, có test basis và nhân sự đủ chứng chỉ là các Entry criteria (kiểm tra trước khi bắt đầu).",
      mnemonic: "Exit criteria = Đạt ngưỡng coverage/thoroughness hoặc hết budget/deadline!"
    },
    {
      id: "istqb_d_31",
      chapter: 5,
      section: "5.1.4",
      lo: "FL-5.1.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q31)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Nhóm ước lượng thời gian để 1 kiểm thử viên chạy 4 ca kiểm thử. Số liệu cho MỘT ca kiểm thử đơn lẻ:\n• Lạc quan nhất (Best-case / a): 1 giờ\n• Bi quan nhất (Worst-case / b): 8 giờ\n• Có khả năng nhất (Most likely / m): 3 giờ\n\nÁp dụng kỹ thuật ước lượng 3 điểm (three-point estimation), tổng ước lượng cuối cùng cho CẢ 4 ca kiểm thử là:",
      options: [
        "A. 14 giờ",
        "B. 3.5 giờ",
        "C. 16 giờ",
        "D. 12 giờ"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.4): Công thức 3 điểm: E = (a + 4*m + b) / 6. Với 1 ca: E = (1 + 4*3 + 8) / 6 = 21 / 6 = 3.5 giờ. Do yêu cầu tính cho CẢ 4 ca nên tổng = 3.5 * 4 = 14 giờ. (3.5 giờ là bẫy quên nhân 4!).",
      mnemonic: "E = (a + 4m + b) / 6 — Đừng quên nhân tổng số ca kiểm thử (x4)!"
    },
    {
      id: "istqb_d_32",
      chapter: 5,
      section: "5.1.5",
      lo: "FL-5.1.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q32)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Ma trận truy xuất ca kiểm thử -> yêu cầu (Req1..Req7):\n• TC1: Req1, Req3, Req4, Req7 (4 req)\n• TC2: Req1, Req5, Req7 (3 req)\n• TC3: Req5, Req6 (2 req)\n• TC4: Req2 (1 req)\n\nÁp dụng ưu tiên theo độ bao phủ bổ sung (additional coverage prioritization), chạy cả 4 ca. Ca kiểm thử nào sẽ được chạy CUỐI CÙNG?",
      options: [
        "A. TC1",
        "B. TC2",
        "C. TC3",
        "D. TC4"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.5): Bước 1 chọn TC1 vì phủ nhiều nhất (4/7: Req1,3,4,7). Còn lại {Req2, Req5, Req6}. Bước 2 xét thêm: TC2 phủ thêm 1 (Req5), TC3 phủ thêm 2 (Req5,6), TC4 phủ thêm 1 (Req2) => chọn TC3! Còn lại {Req2}. Bước 3 chọn TC4 (phủ Req2). Lúc này đã phủ đủ 7/7, nên TC2 chạy cuối cùng.",
      mnemonic: "Additional coverage: TC1(4) -> TC3(+2) -> TC4(+1) -> TC2(+0, cuối)!"
    },
    {
      id: "istqb_d_33",
      chapter: 5,
      section: "5.1.7",
      lo: "FL-5.1.7",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q33)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Các góc phần tư kiểm thử (testing quadrants) mang lại lợi ích như thế nào cho kiểm thử?",
      options: [
        "A. Chia quy trình kiểm thử thành 4 pha ứng với 4 cấp độ kiểm thử cơ bản",
        "B. Giúp đánh giá độ bao phủ mức cao dựa trên độ bao phủ mã nguồn mức thấp",
        "C. Giúp bên phi kỹ thuật hiểu các loại kiểm thử và sự phù hợp từng cấp độ",
        "D. Giúp nhóm Agile giao tiếp dựa trên 4 nhóm tính cách tâm lý học khác nhau"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.7): Testing quadrants giúp quản lý và các bên liên quan phi kỹ thuật hình dung mối quan hệ giữa các loại kiểm thử, mục tiêu hỗ trợ đội ngũ hay phê bình sản phẩm, và góc nhìn nghiệp vụ hay công nghệ — cũng như loại nào phù hợp hơn ở cấp độ/bối cảnh nào.",
      mnemonic: "Quadrants giúp stakeholder phi kỹ thuật hiểu rõ bản đồ các loại test!"
    },
    {
      id: "istqb_d_34",
      chapter: 5,
      section: "5.2.1",
      lo: "FL-5.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q34)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Một rủi ro có mức độ rủi ro (risk level) là $1,000 và xác suất xảy ra (risk likelihood) ước tính là 50%. Tác động rủi ro (risk impact) là bao nhiêu?",
      options: [
        "A. $500",
        "B. $2,000",
        "C. $50,000",
        "D. $200"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.2.1): Trong đánh giá rủi ro định lượng, Risk level = Risk likelihood * Risk impact. Suy ra Risk impact = Risk level / Risk likelihood = $1,000 / 0.5 = $2,000. ($500 là bẫy nhân nhầm thay vì chia!).",
      mnemonic: "Level = Likelihood x Impact => Impact = $1,000 / 0.5 = $2,000!"
    },
    {
      id: "istqb_d_35",
      chapter: 5,
      section: "5.2.2",
      lo: "FL-5.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q35)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Chọn HAI mục là RỦI RO SẢN PHẨM (product risks):\n(1) Trượt phạm vi (Scope creep)\n(2) Kiến trúc kém (Poor architecture)\n(3) Cắt giảm chi phí (Cost-cutting)\n(4) Công cụ hỗ trợ kém (Poor tool support)\n(5) Thời gian phản hồi quá dài (Too long response time)",
      options: [
        "A. (1) và (3)",
        "B. (2) và (5)",
        "C. (2) và (4)",
        "D. (3) và (5)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.2.2): Rủi ro sản phẩm liên quan trực tiếp đến đặc tính chất lượng của sản phẩm phần mềm: kiến trúc kém và thời gian phản hồi quá dài. Ba mục còn lại (trượt phạm vi, cắt giảm chi phí, công cụ hỗ trợ kém) là rủi ro dự án (project risks).",
      mnemonic: "Product risk = Chất lượng SP (kiến trúc, hiệu năng); Project risk = Phạm vi/tiền/tool."
    },
    {
      id: "istqb_d_36",
      chapter: 5,
      section: "5.3.2",
      lo: "FL-5.3.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q36)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Điều nào sau đây KHÔNG phải là mục đích hợp lệ của báo cáo kiểm thử (test report)?",
      options: [
        "A. Theo dõi tiến độ kiểm thử và xác định vùng cần chú ý thêm",
        "B. Cung cấp thông tin về các bài test đã chạy, kết quả và số lỗi tìm được",
        "C. Cung cấp chi tiết từng khiếm khuyết như các bước tái hiện lỗi",
        "D. Cung cấp thông tin về kế hoạch kiểm thử cho giai đoạn tiếp theo"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.3.2): Mô tả chi tiết từng khiếm khuyết kèm bước tái hiện (steps to reproduce) là mục đích của báo cáo lỗi (defect report), KHÔNG phải báo cáo tiến độ/kết thúc kiểm thử (test report). Test report dùng để tổng kết, kiểm soát tiến độ và dự báo kế hoạch giai đoạn sau.",
      mnemonic: "Steps to reproduce từng bug => Defect report (không phải Test report)!"
    },
    {
      id: "istqb_d_37",
      chapter: 5,
      section: "5.4.1",
      lo: "FL-5.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q37)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Người dùng báo hỏng hóc phần mềm. Kỹ sư hỗ trợ hỏi số phiên bản nơi lỗi xảy ra, rồi từ đó lắp ghép lại đúng toàn bộ các tệp tạo nên bản phát hành đó để dev phân tích và sửa lỗi. Thực hành nào đã giúp thực hiện được điều này?",
      options: [
        "A. Quản lý rủi ro (Risk management)",
        "B. Giám sát & kiểm soát (Monitoring & control)",
        "C. Tiếp cận toàn đội (Whole-team approach)",
        "D. Quản lý cấu hình (Configuration management)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-5.4.1): Quản lý cấu hình (configuration management) định danh, kiểm soát và lưu vết các mục cấu hình theo từng mốc phiên bản (baseline), cho phép khôi phục đúng tập mã nguồn/tài nguyên của bản phát hành cũ để tái hiện và sửa lỗi.",
      mnemonic: "Khôi phục đúng tệp theo số phiên bản/baseline => Configuration management!"
    },
    {
      id: "istqb_d_38",
      chapter: 5,
      section: "5.5.1",
      lo: "FL-5.5.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q38)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Báo cáo lỗi hệ thống mượn sách (Severity: High, Priority: trống, Env: Windows 10/Chrome) nói rằng bấm 'Book Return' sách không được ghi nhận đã trả, Attachments trống.\n\nHành động nào CÓ KHẢ NĂNG NHẤT giúp lập trình viên tái hiện hỏng hóc một cách nhanh chóng?",
      options: [
        "A. Bổ sung vào mục Description thông tin lỗi xảy ra với người dùng nào và cuốn sách nào",
        "B. Điền giá trị còn thiếu cho trường Priority (độ ưu tiên)",
        "C. Đính kèm memory dump và database snapshot sau từng bước thao tác",
        "D. Chạy lại cùng ca kiểm thử trên nhiều môi trường khác và tạo riêng từng báo cáo lỗi"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.5.1): Ghi rõ đúng tài khoản người dùng và mã cuốn sách bị lỗi giúp lập trình viên dùng lại đúng dữ liệu đầu vào để tái hiện nhanh hỏng hóc. Điền Priority không giúp tái hiện; đính memory dump/DB snapshot sau MỌI bước gây nhiễu và tốn thời gian đọc; tách báo cáo sang môi trường khác không giải quyết môi trường hiện tại.",
      mnemonic: "Tái hiện nhanh bug = Cung cấp đúng dữ liệu (user/book ID) gây lỗi!"
    },
    {
      id: "istqb_d_39",
      chapter: 6,
      section: "6.1.1",
      lo: "FL-6.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q39)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Cho các nhóm công cụ kiểm thử:\ni. Công cụ cộng tác (Collaboration tools)\nii. Công cụ DevOps (DevOps tools)\niii. Công cụ quản lý (Management tools)\niv. Công cụ kiểm thử phi chức năng (Non-functional testing tools)\nv. Công cụ thiết kế và triển khai kiểm thử\n\nCặp nhóm công cụ nào có NHIỀU KHẢ NĂNG hỗ trợ THỰC THI kiểm thử (test execution) nhất?",
      options: [
        "A. i, v",
        "B. ii, iv",
        "C. i, iii, v",
        "D. ii, iii, iv"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-6.1.1): DevOps tools (ii) hỗ trợ CI/CD và pipeline chạy kiểm thử tự động (như component test); Non-functional testing tools (iv) hỗ trợ thực thi kiểm thử phi chức năng khó làm tay (như tải/hiệu năng). Collaboration lo giao tiếp; Management lo quản lý tiến trình; Design/implementation lo sinh test case/data.",
      mnemonic: "Hỗ trợ Test execution => DevOps tools (CI/CD) + Non-functional testing tools!"
    },
    {
      id: "istqb_d_40",
      chapter: 6,
      section: "6.2.1",
      lo: "FL-6.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set D v1.5 (Q40)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Điều nào sau đây CÓ NHIỀU KHẢ NĂNG là một RỦI RO của tự động hóa kiểm thử (test automation)?",
      options: [
        "A. Phát hiện thêm các khiếm khuyết có mức độ nghiêm trọng cao",
        "B. Cung cấp các thước đo quá phức tạp để con người tự tính toán",
        "C. Không tương thích với nền tảng phát triển phần mềm hiện tại",
        "D. Giảm đáng kể thời gian thực thi toàn bộ bộ kiểm thử tự động"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-6.2.1): Nếu công cụ tự động hóa không tương thích với nền tảng phát triển thì sẽ không thể tích hợp để gửi đầu vào và nhận kết quả từ đối tượng kiểm thử — đây là một rủi ro điển hình. Ba phương án còn lại đều là lợi ích của tự động hóa.",
      mnemonic: "Rủi ro automation = Không tương thích nền tảng (development platform)!"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
