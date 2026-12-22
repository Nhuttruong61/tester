/**
 * ISTQB® CTFL v4.0 — OFFICIAL SAMPLE EXAM SET B (Version 1.7, Release April 1, 2025)
 * Nguồn chính thức: https://istqb.org/?sdm_process_download=1&download_id=3359 (Questions)
 *                  https://istqb.org/?sdm_process_download=1&download_id=3365 (Answers)
 * © International Software Testing Qualifications Board (ISTQB®) — Bản dịch Việt–Anh phục vụ học tập phi thương mại.
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 */
(function (global) {
  'use strict';

  global.CTFL_OFFICIAL_SET_B = [
    {
      id: "istqb_b_01",
      chapter: 1,
      section: "1.2.1",
      lo: "FL-1.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q1)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ví dụ nào sau đây cho thấy lý do tại sao kiểm thử (testing) là cần thiết?",
      options: [
        "A. Kiểm thử động làm hỏng đối tượng theo các cách người dùng không bao giờ gặp",
        "B. Kiểm thử tĩnh giúp lập trình viên phát hiện hỏng hóc sớm hơn kiểm thử động",
        "C. Phân tích tĩnh chứng minh với khách hàng phần không xuất dữ liệu đã sẵn sàng",
        "D. Duyệt tài liệu nâng chất lượng đặc tả và giảm thay đổi ở sản phẩm phái sinh"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-1.2.1): Reviews là hình thức kiểm thử tĩnh áp dụng từ đầu SDLC giúp tìm và sửa khiếm khuyết sớm trong yêu cầu, giảm phải làm lại ở thiết kế và mã nguồn. Bẫy thuật ngữ: kiểm thử tĩnh tìm 'defects', KHÔNG tìm 'failures' (hỏng hóc); kiểm thử lỗi không thể xảy ra với user không hiệu quả.",
      mnemonic: "Review yêu cầu sớm = Giảm sửa lại thiết kế & code về sau."
    },
    {
      id: "istqb_b_02",
      chapter: 1,
      section: "1.2.2",
      lo: "FL-1.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q2)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Phát biểu nào sau đây về Đảm bảo chất lượng (QA) và Kiểm soát chất lượng (QC) là ĐÚNG?",
      options: [
        "A. QA được thực hiện như một phần của kiểm thử (testing)",
        "B. Kiểm thử (testing) được thực hiện như một phần của QC",
        "C. Kiểm thử chỉ là một tên gọi khác đồng nghĩa hoàn toàn với QC",
        "D. Kiểm thử được thực hiện như một phần bên trong của QA"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.2.2): QC hướng sản phẩm nhằm tìm và sửa lỗi, trong đó kiểm thử (testing) là một phần quan trọng (bên cạnh các phương pháp hình thức như model checking, mô phỏng). QA hướng quy trình mang tính phòng ngừa.",
      mnemonic: "Testing ∈ QC (nhưng Testing ≠ QC vì QC còn gồm kỹ thuật khác)."
    },
    {
      id: "istqb_b_03",
      chapter: 1,
      section: "1.3.1",
      lo: "FL-1.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q3)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Một trong các nguyên lý kiểm thử nêu rằng 'không thể kiểm thử vét cạn'. Ví dụ nào sau đây thể hiện việc áp dụng nguyên lý này trong thực tế?",
      options: [
        "A. Tạo ca kiểm thử bao phủ mọi giá trị đầu ra được đặc tả của chương trình",
        "B. Ghi lại toàn bộ biến thể đầu vào có thể và xếp thứ tự ưu tiên theo mức độ",
        "C. Bắt đầu kiểm thử càng sớm càng tốt bằng rà soát và kiểm thử tĩnh khác",
        "D. Dùng phân vùng tương đương và phân tích giá trị biên để tạo ca kiểm thử"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-1.3.1): EP và BVA là cách tiếp cận có hệ thống giúp chọn một tập con hữu hạn từ vô số tổ hợp đầu vào khả dĩ. Ghi lại MỌI biến thể đầu vào hay thử MỌI đầu ra đều bất khả thi; kiểm thử sớm thuộc Nguyên lý 3.",
      mnemonic: "Không vét cạn được => Dùng EP / BVA / Risk-based để chọn tập hữu hạn!"
    },
    {
      id: "istqb_b_04",
      chapter: 1,
      section: "1.4.1",
      lo: "FL-1.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q4)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Hoạt động kiểm thử nào làm việc trực tiếp với yêu cầu dữ liệu kiểm thử (test data requirements), điều kiện kiểm thử (test conditions), yêu cầu môi trường (test environment requirements) và ca kiểm thử (test cases)?",
      options: [
        "A. Thiết kế kiểm thử (Test design)",
        "B. Thực thi kiểm thử (Test execution)",
        "C. Phân tích kiểm thử (Test analysis)",
        "D. Triển khai kiểm thử (Test implementation)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.1): Test design chuyển các test conditions thành test cases và xác định test data requirements cùng test environment requirements (cũng như test charter). Implementation xây dựng test procedures, scripts, test data thực tế và môi trường.",
      mnemonic: "Test data/environment REQUIREMENTS + Test cases = Test Design!"
    },
    {
      id: "istqb_b_05",
      chapter: 1,
      section: "1.4.2",
      lo: "FL-1.4.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q5)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Yếu tố nào sau đây có khả năng CAO NHẤT tác động đến cách thực hiện kiểm thử đối với một đối tượng kiểm thử cụ thể?",
      options: [
        "A. Mức độ kinh nghiệm trung bình của đội ngũ tiếp thị (marketing) trong công ty",
        "B. Việc người dùng biết rằng một hệ thống mới đang được xây dựng cho họ",
        "C. Số năm kinh nghiệm chuyên môn của các thành viên trong đội kiểm thử",
        "D. Cơ cấu tổ chức nội bộ của người dùng cuối với ứng dụng nghe nhạc thương mại"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.2): Kinh nghiệm và năng lực kỹ thuật của đội kiểm thử (kỹ năng dùng công cụ, nhận diện dạng lỗi) tác động trực tiếp đến chiến lược và cách thực hiện kiểm thử.",
      mnemonic: "Yếu tố ngữ cảnh trực tiếp: Năng lực & kinh nghiệm đội kiểm thử!"
    },
    {
      id: "istqb_b_06",
      chapter: 1,
      section: "1.4.4",
      lo: "FL-1.4.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q6)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Phát biểu nào sau đây là ví dụ ĐÚNG về giá trị của khả năng truy vết (traceability)?",
      options: [
        "A. Truy vết giữa rủi ro đã giảm thiểu và ca test PASS giúp tính rủi ro tồn đọng",
        "B. Truy vết giữa yêu cầu người dùng và kết quả test giúp đo tiến độ theo mục tiêu",
        "C. Truy vết giữa tester và ca test FAIL giúp đánh giá chính xác trình độ tester",
        "D. Truy vết giữa rủi ro nhận diện và điều kiện test giúp chọn rủi ro nào đáng test"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.4.4): Truy vết giữa yêu cầu người dùng và kết quả kiểm thử cho biết yêu cầu nào đã được kiểm thử và tiến độ dự án so với mục tiêu nghiệp vụ. Muốn tính rủi ro tồn đọng cần truy vết TẤT CẢ rủi ro (không chỉ rủi ro đã giảm thiểu); không dùng test fail để chấm điểm tester.",
      mnemonic: "Requirements ↔ Test Results = Đo tiến độ theo mục tiêu kinh doanh!"
    },
    {
      id: "istqb_b_07",
      chapter: 1,
      section: "1.5.1",
      lo: "FL-1.5.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q7)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Tình huống nào sau đây là ví dụ sát nhất về việc kiểm thử viên sử dụng kỹ năng chung (generic skill) khi kiểm thử?",
      options: [
        "A. Am hiểu nhiều trò chơi điện tử giúp tester dễ thân thiết hơn với một dev",
        "B. Tester từng là phi công nên hiểu rõ tiêu chí chấp nhận hệ thống lái trực thăng",
        "C. Tester từng lập trình nên dùng kỹ năng code để giao tiếp tốt hơn với BA",
        "D. Tester cẩn thận thiết kế hết ca kiểm thử trước khi mở phiên exploratory test"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.1): Kiến thức nghiệp vụ (domain knowledge) giúp hiểu và trao đổi hiệu quả với người dùng và đại diện nghiệp vụ — cựu phi công hiểu rõ tiêu chí chấp nhận trực thăng là ví dụ kinh điển! Exploratory test không viết sẵn test case chi tiết trước phiên.",
      mnemonic: "Cựu phi công kiểm thử trực thăng = Domain knowledge (generic skill)."
    },
    {
      id: "istqb_b_08",
      chapter: 1,
      section: "1.5.2",
      lo: "FL-1.5.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q8)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Đâu là một lợi thế của cách tiếp cận toàn nhóm (whole-team approach)?",
      options: [
        "A. Cho phép mọi thành viên đảm nhận bất kỳ vai trò nào vào bất kỳ lúc nào",
        "B. Chỉ cần duy nhất một nhóm để hỗ trợ toàn bộ dự án phát triển quy mô lớn",
        "C. Đặt đại diện nghiệp vụ tham gia mọi quyết định kỹ thuật cùng lập trình viên",
        "D. Tạo ra sức mạnh tổng hợp (team synergy) mang lại lợi ích cho cả dự án"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-1.5.2): Tận dụng đa dạng kỹ năng giúp nâng cao động lực nhóm, thúc đẩy giao tiếp/hợp tác và tạo sức mạnh tổng hợp (synergy). Thành viên chỉ làm vai trò khi đủ kỹ năng cần thiết, và PO không cần dự mọi quyết định kỹ thuật không liên quan nghiệp vụ.",
      mnemonic: "Whole-team approach => Team synergy có lợi cho toàn dự án."
    },
    {
      id: "istqb_b_09",
      chapter: 2,
      section: "2.1.1",
      lo: "FL-2.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q9)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào sau đây về mô hình vòng đời phát triển phần mềm (SDLC) được chọn là ĐÚNG?",
      options: [
        "A. Trong Agile, tự động hóa system test thay thế hoàn toàn nhu cầu hồi quy",
        "B. Trong mô hình tuần tự, kiểm thử động thường chỉ diễn ra ở giai đoạn muộn",
        "C. Trong mô hình lặp, kiểm thử thành phần thường do dev chạy thủ công bằng tay",
        "D. Trong mô hình tăng trưởng, static làm ở đợt đầu và dynamic làm ở đợt sau"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.1): Ở mô hình tuần tự, giai đoạn đầu chưa có mã để chạy nên chỉ làm kiểm thử tĩnh (và chuẩn bị test); kiểm thử động chỉ chạy ở giai đoạn muộn khi có code. Ở mô hình tăng trưởng/lặp, MỖI bản tăng trưởng đều có cả kiểm thử tĩnh và động.",
      mnemonic: "Tuần tự = Động ở giai đoạn muộn (tĩnh vẫn sớm!)."
    },
    {
      id: "istqb_b_10",
      chapter: 2,
      section: "2.1.2",
      lo: "FL-2.1.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q10)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Thực hành kiểm thử tốt nào sau đây áp dụng cho TẤT CẢ các mô hình vòng đời phát triển phần mềm (SDLC)?",
      options: [
        "A. Kiểm thử viên nên duyệt sản phẩm công việc ở giai đoạn phát triển tiếp theo",
        "B. Kiểm thử viên nên duyệt sản phẩm công việc ngay khi có bản nháp (drafts)",
        "C. Kiểm thử viên nên duyệt sản phẩm trước khi phân tích và thiết kế bắt đầu",
        "D. Kiểm thử viên nên duyệt sản phẩm công việc ngay sau khi chúng đã xuất bản"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.2): Kiểm thử viên nên rà soát sản phẩm công việc ngay khi có bản nháp (drafts available) nhằm phát hiện sớm lỗi theo tinh thần shift-left, thay vì chờ sang pha sau hay chờ xuất bản chính thức.",
      mnemonic: "Duyệt ngay khi có bản nháp (drafts) — đừng chờ xuất bản!"
    },
    {
      id: "istqb_b_11",
      chapter: 2,
      section: "2.1.3",
      lo: "FL-2.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q11)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Phương pháp nào sau đây là ví dụ của cách tiếp cận phát triển 'kiểm thử trước' (test-first approach)?",
      options: [
        "A. Test-Driven Development (TDD)",
        "B. Coverage-Driven Development (CDD)",
        "C. Quality-Driven Development (QDD)",
        "D. Feature-Driven Development (FDD)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.3): TDD (Test-Driven Development) là ví dụ kinh điển của test-first (cùng với ATDD và BDD). FDD là phương pháp phát triển Agile theo tính năng, không phải test-first.",
      mnemonic: "Test-First chuẩn ISTQB = TDD, ATDD, BDD."
    },
    {
      id: "istqb_b_12",
      chapter: 2,
      section: "2.1.4",
      lo: "FL-2.1.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q12)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào sau đây về DevOps là ĐÚNG?",
      options: [
        "A. CI giúp dev đẩy code nhanh mà không cần hoàn tất kiểm thử thành phần",
        "B. Để phát hành thường xuyên hơn, cần nhiều hồi quy tự động để giảm rủi ro",
        "C. Để đối xử công bằng Dev và Ops, tester dồn hết công sức sang shift-right",
        "D. Để tăng hợp tác Dev–Test–Ops, kiểm thử bắt buộc tự động 100% không manual"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-2.1.4): DevOps đẩy nhanh tần suất cập nhật nhờ số lượng lớn bài kiểm thử hồi quy tự động giảm rủi ro lỗi dây chuyền. Dev vẫn phải hoàn tất unit test khi đưa code vào CI; không thể bỏ hết manual testing.",
      mnemonic: "DevOps phát hành liên tục => Cần nhiều Automated Regression Tests!"
    },
    {
      id: "istqb_b_13",
      chapter: 2,
      section: "2.2.1",
      lo: "FL-2.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q13)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Hoạt động nào sau đây có khả năng CAO NHẤT thuộc cấp độ Kiểm thử hệ thống (System testing)?",
      options: [
        "A. Kiểm thử bảo mật hệ thống quản lý tín dụng bởi đội kiểm thử độc lập",
        "B. Kiểm thử giao diện hệ thống đổi tiền với hệ thống ngân hàng bên ngoài",
        "C. Kiểm thử Beta hệ thống học từ xa do các nhà phát triển khóa học chạy",
        "D. Kiểm thử tương tác giữa giao diện người dùng và DB của app nhân sự"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-2.2.1): System testing đánh giá toàn bộ hệ thống (gồm cả phi chức năng như bảo mật), thường do đội kiểm thử độc lập thực hiện. Đấu nối ngân hàng ngoài = System Integration; Beta = Acceptance; UI↔DB nội bộ = Component Integration.",
      mnemonic: "Test toàn hệ thống (gồm Security) bởi team độc lập = System Testing."
    },
    {
      id: "istqb_b_14",
      chapter: 2,
      section: "2.2.3",
      lo: "FL-2.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q14)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào sau đây là ĐÚNG về kiểm thử hồi quy (regression) và kiểm thử xác nhận (confirmation)?",
      options: [
        "A. Test hồi quy tăng dần theo dự án, còn test xác nhận giảm dần theo dự án",
        "B. Test hồi quy tạo khi sửa lỗi, còn test xác nhận chạy mỗi khi nâng cấp app",
        "C. Hồi quy kiểm tra môi trường giữ nguyên; xác nhận kiểm tra code đã sửa đổi",
        "D. Hồi quy tìm tác dụng phụ ở phần không đổi; xác nhận kiểm tra mã đã sửa"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-2.2.3): Regression testing đảm bảo thay đổi không gây ảnh hưởng xấu tới phần mềm KHÔNG đổi; Confirmation testing xác minh khiếm khuyết đã được sửa đúng ở phần thay đổi.",
      mnemonic: "Regression = Phần KHÔNG đổi | Confirmation = Phần ĐÃ sửa."
    },
    {
      id: "istqb_b_15",
      chapter: 3,
      section: "3.1.3",
      lo: "FL-3.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q15)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Khiếm khuyết nào sau đây có thể tìm được bằng Kiểm thử tĩnh nhưng KHÔNG tìm được bằng Kiểm thử động?",
      options: [
        "A. Giao diện người dùng thiếu tính khả dụng (lack of usability)",
        "B. Đoạn mã nguồn không có đường dẫn nào có thể chạy tới (unreachable code)",
        "C. Thời gian phản hồi chậm đối với phần lớn người dùng dự kiến",
        "D. Các tính năng bắt buộc theo yêu cầu chưa được cài đặt trong mã nguồn"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-3.1.3): Review/static analysis phát hiện trực tiếp mã chết không thể chạm tới (unreachable code). Kiểm thử động chỉ chạy được mã chạm tới được, nên không thể chứng minh một đoạn code là unreachable nếu không chạy mọi tổ hợp.",
      mnemonic: "Unreachable/Dead code = Static thấy, Dynamic không chứng minh được!"
    },
    {
      id: "istqb_b_16",
      chapter: 3,
      section: "3.2.1",
      lo: "FL-3.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q16)",
      kLevel: "K1",
      difficulty: "easy",
      scenario: "Lợi ích nào sau đây đến từ việc thu thập phản hồi sớm và thường xuyên của các bên liên quan?",
      options: [
        "A. Quản lý biết được lập trình viên nào đang có năng suất làm việc kém nhất",
        "B. Cho phép quản lý dự án xếp thứ tự ưu tiên tương tác với từng bên liên quan",
        "C. Tạo điều kiện trao đổi sớm về các vấn đề chất lượng tiềm ẩn trong sản phẩm",
        "D. Người dùng cuối hiểu rõ hơn lý do tại sao việc bàn giao sản phẩm bị chậm"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.1): Phản hồi sớm và thường xuyên tạo điều kiện truyền đạt sớm các vấn đề chất lượng tiềm ẩn, tránh hiểu lầm yêu cầu và giảm làm lại tốn kém.",
      mnemonic: "Early feedback = Trao đổi sớm các vấn đề chất lượng tiềm ẩn."
    },
    {
      id: "istqb_b_17",
      chapter: 3,
      section: "3.2.2",
      lo: "FL-3.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q17)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ghép mô tả công việc (1–4) với hoạt động quy trình duyệt (A–D):\n1. Chọn đặc tính chất lượng cần đánh giá và tiêu chí kết thúc\n2. Mọi người được cấp quyền truy cập vào sản phẩm công việc\n3. Nhận diện các điểm bất thường trong sản phẩm công việc\n4. Thảo luận các điểm bất thường đã ghi nhận\nA: Duyệt cá nhân | B: Khởi động duyệt | C: Lập kế hoạch | D: Giao tiếp & phân tích",
      options: [
        "A. 1B, 2C, 3D, 4A",
        "B. 1B, 2D, 3C, 4A",
        "C. 1C, 2A, 3B, 4D",
        "D. 1C, 2B, 3A, 4D"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.2): (1) Lập kế hoạch = C; (2) Khởi động duyệt = B; (3) Duyệt cá nhân = A; (4) Giao tiếp và phân tích = D. Vậy 1C, 2B, 3A, 4D.",
      mnemonic: "1C (Plan) • 2B (Initiation) • 3A (Individual) • 4D (Discuss)."
    },
    {
      id: "istqb_b_18",
      chapter: 3,
      section: "3.2.3",
      lo: "FL-3.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q18)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Ghép vai trò buổi duyệt (1–4) với trách nhiệm tương ứng (A–D):\n1. Thư ký (Scribe) | 2. Trưởng nhóm duyệt (Review leader) | 3. Điều phối viên (Facilitator) | 4. Quản lý (Manager)\nA: Đảm bảo cuộc họp hiệu quả & môi trường an toàn\nB: Ghi chép quyết định và điểm bất thường mới\nC: Quyết định duyệt gì & cấp nhân sự, thời gian\nD: Chịu trách nhiệm tổng thể tổ chức thời gian, địa điểm",
      options: [
        "A. 1A, 2B, 3D, 4C",
        "B. 1A, 2C, 3B, 4D",
        "C. 1B, 2D, 3A, 4C",
        "D. 1B, 2D, 3C, 4A"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-3.2.3): Scribe ghi chép (1B); Review leader tổ chức tổng thể (2D); Facilitator điều hành cuộc họp an toàn (3A); Manager quyết định phạm vi & cấp nguồn lực (4C).",
      mnemonic: "Scribe=1B • Leader=2D • Facilitator=3A • Manager=4C."
    },
    {
      id: "istqb_b_19",
      chapter: 4,
      section: "4.1.1",
      lo: "FL-4.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q19)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào mô tả ĐÚNG NHẤT sự khác biệt giữa kiểm thử bảng quyết định (decision table) và kiểm thử nhánh (branch testing)?",
      options: [
        "A. Bảng quyết định lấy từ lệnh rẽ nhánh trong code; nhánh lấy từ luồng điều khiển",
        "B. Bảng quyết định lấy từ đặc tả nghiệp vụ; nhánh dựa trên dự đoán lỗi trong mã",
        "C. Bảng quyết định lấy từ luồng điều khiển; nhánh lấy từ đặc tả nghiệp vụ hệ thống",
        "D. Bảng quyết định độc lập cách cài đặt; nhánh chỉ tạo sau thiết kế/viết mã"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.1.1): Decision table testing là hộp đen nên độc lập với cách lập trình bên trong; Branch testing là hộp trắng nên dựa vào cấu trúc bên trong và chỉ thiết kế được sau khi có thiết kế hoặc mã nguồn.",
      mnemonic: "Decision table = Hộp đen (độc lập code); Branch = Hộp trắng (cần thiết kế/code)."
    },
    {
      id: "istqb_b_20",
      chapter: 4,
      section: "4.2.1",
      lo: "FL-4.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q20)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Chuỗi rửa xe TestWash cấp thẻ đếm số lượt rửa (ban đầu = 0). Khi vào rửa, bộ đếm tăng thêm 1 (lượt hiện tại):\n• Cứ mỗi lượt thứ 10: giảm giá 10%\n• Cứ mỗi lượt thứ 20: giảm thêm 40% nữa (tổng giảm 50%)\nBộ dữ liệu đầu vào nào đạt độ bao phủ phân vùng tương đương (EP) CAO NHẤT?",
      options: [
        "A. 19, 20, 30",
        "B. 11, 12, 20",
        "C. 1, 10, 50",
        "D. 10, 29, 30, 31"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.1): Có 3 phân vùng hợp lệ: Không giảm (VD: 19), Giảm 10% (bội 10 không chia hết 20, VD: 30), và Giảm 50% (bội 20, VD: 20). Chỉ bộ {19, 20, 30} phủ đủ cả 3/3 = 100%! (Lưu ý 50 chỉ chia hết cho 10, không chia hết cho 20!).",
      mnemonic: "Bẫy: 50 không phải bội 20! Chỉ {19, 20, 30} đủ 0% / 50% / 10%!"
    },
    {
      id: "istqb_b_21",
      chapter: 4,
      section: "4.2.2",
      lo: "FL-4.2.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q21)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Biểu mẫu kiểm tra độ dài mật khẩu (ban đầu rỗng = 0): hợp lệ từ 6 đến 12 ký tự (bao gồm 6 và 12). Bộ test hiện có đã đạt 100% 2-value BVA. Nhóm muốn nâng lên 100% 3-value BVA do rủi ro cao. Cần THÊM những độ dài mật khẩu nào?",
      options: [
        "A. 4, 5, 13, 14",
        "B. 7, 11",
        "C. 1, 5, 13",
        "D. 1, 4, 7, 11, 14"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.2): 3 phân vùng là {0..5}, {6..12}, {13..}. Đáng chú ý biên dưới của vùng quá ngắn là 0 (password rỗng!), nên tập 3-value BVA đầy đủ là {0, 1, 4, 5, 6, 7, 11, 12, 13, 14}. Trừ đi 2-value BVA đã chạy {0, 5, 6, 12, 13}, ta còn thiếu đúng {1, 4, 7, 11, 14}!",
      mnemonic: "Đừng quên biên 0 (rỗng) => 3-value thêm cả 1! Đáp án: 1, 4, 7, 11, 14."
    },
    {
      id: "istqb_b_22",
      chapter: 4,
      section: "4.2.3",
      lo: "FL-4.2.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q22)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Bảng quyết định nguy cơ xơ vữa động mạch:\n• R1: Cholesterol ≤124, Huyết áp ≤140 -> Rất thấp\n• R2: Cholesterol ≤124, Huyết áp >140 -> Thấp\n• R3: Cholesterol 125–200, Huyết áp ≤140 -> Trung bình\n• R4: Cholesterol 125–200, Huyết áp >140 -> Cao\n• R5: Cholesterol ≥201, Huyết áp bất kỳ (–) -> Rất cao\nCác ca đã thiết kế:\nTC1(125, 141) | TC2(200, 201) | TC3(124, 201) | TC4(109, 200) | TC5(201, 140)\nĐộ bao phủ bảng quyết định đạt bao nhiêu phần trăm?",
      options: [
        "A. 40%",
        "B. 60%",
        "C. 80%",
        "D. 100%"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.3): TC1 và TC2 đều rơi vào R4; TC3 và TC4 đều rơi vào R2; TC5 rơi vào R5. Chỉ có 3/5 cột được phủ (R2, R4, R5) => 60%!",
      mnemonic: "Ánh xạ từng TC: TC1,2→R4 | TC3,4→R2 | TC5→R5 => 3/5 = 60%."
    },
    {
      id: "istqb_b_23",
      chapter: 4,
      section: "4.2.4",
      lo: "FL-4.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q23)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Hệ thống lưu trữ chứa tối đa 3 phần tử (N = số phần tử hiện tại), sơ đồ chuyển đổi trạng thái gồm 5 chuyển đổi hợp lệ:\n• E1: START --(Add / N:=1)--> NOT FULL\n• E2: NOT FULL --(Add [N<2] / N:=N+1)--> NOT FULL\n• E3: NOT FULL --(Remove [N>0] / N:=N-1)--> NOT FULL\n• E4: NOT FULL --(Add [N=2] / N:=N+1)--> FULL\n• E5: FULL --(Remove / N:=N-1)--> NOT FULL\nChuỗi sự kiện nào đạt độ bao phủ chuyển đổi hợp lệ CAO NHẤT?",
      options: [
        "A. Add, Remove, Add, Add, Add",
        "B. Add, Add, Add, Add, Remove, Remove",
        "C. Add, Add, Add, Remove, Remove",
        "D. Add, Add, Add, Remove, Add"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.2.4): Chuỗi 'Add, Add, Add, Remove, Remove' đi qua lần lượt E1 (N=1) → E2 (N=2) → E4 (N=3, FULL) → E5 (N=2, NOT FULL) → E3 (N=1, NOT FULL) = 5/5 (100%)! Chuỗi đầu bỏ qua E2 (4/5); chuỗi hai không hợp lệ vì Add thứ 4 ở FULL; chuỗi cuối thiếu E3 (4/5).",
      mnemonic: "E1→E2→E4→E5→E3 = Add, Add, Add, Remove, Remove (5/5 = 100%)."
    },
    {
      id: "istqb_b_24",
      chapter: 4,
      section: "4.3.1",
      lo: "FL-4.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q24)",
      kLevel: "K2",
      difficulty: "hard",
      scenario: "Bạn chạy hai ca kiểm thử T1 và T2 trên cùng một đoạn mã. T1 đạt 40% bao phủ câu lệnh (statement coverage) và T2 đạt 65%. Phát biểu nào sau đây BẮT BUỘC ĐÚNG?",
      options: [
        "A. Bộ gồm cả T1 và T2 chắc chắn đạt tổng cộng 105% độ bao phủ câu lệnh",
        "B. Phải tồn tại ít nhất một câu lệnh được chạy bởi cả T1 lẫn T2",
        "C. Ít nhất 5% số câu lệnh trong đoạn mã là các lệnh không thể thực thi",
        "D. Bộ gồm cả T1 và T2 chắc chắn đạt 100% độ bao phủ nhánh (branch coverage)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.1): Độ bao phủ tối đa là 100%. Nếu T1 và T2 rời nhau hoàn toàn thì tổng là 40% + 65% = 105% (vô lý!). Do đó ít nhất 5% số câu lệnh thực thi được (ít nhất 1 câu lệnh) phải được chạy chung bởi cả T1 và T2.",
      mnemonic: "Nguyên lý chuồng bồ câu: 40% + 65% > 100% => Giao nhau ≥ 5%!"
    },
    {
      id: "istqb_b_25",
      chapter: 4,
      section: "4.3.2",
      lo: "FL-4.3.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q25)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Định nghĩa công thức độ bao phủ nhánh: BCov = (X / Y) × 100%. X và Y đại diện cho đại lượng nào?",
      options: [
        "A. X = số kết quả quyết định đã chạy; Y = tổng số kết quả quyết định trong mã",
        "B. X = số nhánh có điều kiện đã chạy; Y = tổng số nhánh trong mã nguồn",
        "C. X = số nhánh đã chạy bởi các ca test; Y = tổng số nhánh trong mã nguồn",
        "D. X = số nhánh có điều kiện đã chạy; Y = tổng số kết quả quyết định trong mã"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-4.3.2): Một nhánh (branch) gồm cả chuyển đổi vô điều kiện (đường thẳng) lẫn có điều kiện (decision outcome). Do đó BCov đếm TẤT CẢ các nhánh (cả vô điều kiện và có điều kiện), không chỉ nhánh có điều kiện!",
      mnemonic: "Branch = Cả nhánh vô điều kiện + có điều kiện (KHÔNG chỉ conditional!)."
    },
    {
      id: "istqb_b_26",
      chapter: 4,
      section: "4.4.2",
      lo: "FL-4.4.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q26 — Select TWO)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "HAI phát biểu nào đưa ra lý do TỐT NHẤT để sử dụng kiểm thử thăm dò (exploratory testing)?\n(1) Kiểm thử viên không được cấp đủ thời gian để thiết kế và thực thi test\n(2) Chiến lược kiểm thử bắt buộc dùng các kỹ thuật hộp đen chính thức\n(3) Đặc tả được viết bằng ngôn ngữ hình thức xử lý được bằng công cụ\n(4) Kiểm thử viên thuộc nhóm Agile và có kỹ năng lập trình tốt\n(5) Kiểm thử viên giàu kinh nghiệm nghiệp vụ và kỹ năng phân tích tốt",
      options: [
        "A. (1) và (5)",
        "B. (1) và (4)",
        "C. (2) và (5)",
        "D. (3) và (4)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.2 — gốc: a, e): Exploratory hữu ích nhất khi áp lực thời gian lớn / thiếu đặc tả (1) và phát huy hiệu quả tối đa khi tester có kinh nghiệm nghiệp vụ, tư duy phân tích, tò mò (5). Kỹ năng code không phải điều kiện cốt lõi của exploratory.",
      mnemonic: "Exploratory = Thời gian gấp (1) + Giàu nghiệp vụ & phân tích (5)."
    },
    {
      id: "istqb_b_27",
      chapter: 4,
      section: "4.4.3",
      lo: "FL-4.4.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q27)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào phù hợp NHẤT làm một mục (item) trong danh sách kiểm tra của kiểm thử dựa trên checklist (checklist-based testing)?",
      options: [
        "A. 'Lập trình viên đã mắc một sai sót khi cài đặt mã nguồn'",
        "B. 'Độ bao phủ câu lệnh đạt được vượt quá mức 85%'",
        "C. 'Chương trình chạy đúng về cả chức năng lẫn phi chức năng'",
        "D. 'Thông báo lỗi được viết bằng ngôn ngữ người dùng dễ hiểu'"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.4.3): Checklist cần chứa các điều kiện kiểm thử cụ thể có thể kiểm chứng được bởi con người (như thông báo lỗi dễ hiểu). Ý nói về lập trình viên mắc sai sót quá chung chung; ý đạt 85% câu lệnh là tiêu chí thoát (exit criteria); ý chạy đúng cả chức năng lẫn phi chức năng quá rộng như mục tiêu kiểm thử.",
      mnemonic: "Checklist item phải cụ thể, kiểm chứng được (không quá chung chung hay là exit criteria)."
    },
    {
      id: "istqb_b_28",
      chapter: 4,
      section: "4.5.2",
      lo: "FL-4.5.2",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q28)",
      kLevel: "K2",
      difficulty: "easy",
      scenario: "Xét tiêu chí chấp nhận:\n'Given người dùng đã đăng nhập và ở trang chủ,\nWhen người dùng bấm nút \"Add Item\",\nThen biểu mẫu \"Create Item\" hiển thị,\nAnd người dùng có thể nhập tên và giá cho mặt hàng mới.'\nTiêu chí này viết theo định dạng nào?",
      options: [
        "A. Hướng quy tắc (Rule-oriented)",
        "B. Hướng kịch bản (Scenario-oriented)",
        "C. Hướng sản phẩm (Product-oriented)",
        "D. Hướng quy trình (Process-oriented)"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.2): Cấu trúc Given/When/Then mô tả một kịch bản cụ thể cần xác minh nên là định dạng Scenario-oriented (Hướng kịch bản).",
      mnemonic: "Given/When/Then = Scenario-oriented!"
    },
    {
      id: "istqb_b_29",
      chapter: 4,
      section: "4.5.3",
      lo: "FL-4.5.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q29)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "User Story: 'Là khách hàng đã đăng ký, tôi muốn xem lại các đơn hàng trước đây trên website công ty để theo dõi lịch sử mua sắm.'\nCa kiểm thử nào sau đây KHÔNG liên quan tới User Story này?",
      options: [
        "A. Đăng nhập, bấm 'xem lịch sử đơn' -> hiện ngày, mã đơn và tổng tiền",
        "B. Bấm vào một đơn trong danh sách -> hiện chi tiết sản phẩm, giá, số lượng",
        "C. Bấm nút 'Sắp xếp tăng dần' -> danh sách đơn sắp theo mã đơn tăng dần",
        "D. Khách chưa đăng ký đăng ký tài khoản email mới -> hệ thống tạo tài khoản"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-4.5.3): Ca kiểm thử đăng ký tài khoản mới nằm ngoài phạm vi User Story (vốn chỉ yêu cầu khách đã đăng ký xem lịch sử đơn hàng).",
      mnemonic: "Đăng ký mới ≠ Xem lịch sử đơn hàng!"
    },
    {
      id: "istqb_b_30",
      chapter: 5,
      section: "5.1.3",
      lo: "FL-5.1.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q30)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ba bước đầu của đường ống DevOps:\n(1) Phát triển mã nguồn\n(2) Đưa mã vào hệ quản lý phiên bản và merge vào nhánh 'test'\n(3) Thực thi kiểm thử thành phần cho mã vừa đưa vào\nTiêu chí nào phù hợp NHẤT làm tiêu chí đầu vào (entry criterion) cho bước (2)?",
      options: [
        "A. Phân tích mã tĩnh không báo cảnh báo nghiêm trọng cao cho mã gửi lên",
        "B. Hệ thống quản lý phiên bản không báo xung đột khi merge vào nhánh 'test'",
        "C. Các bài kiểm thử thành phần đã biên dịch xong và sẵn sàng để thực thi",
        "D. Độ bao phủ câu lệnh (statement coverage) đạt tối thiểu từ 80% trở lên"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.3): Quét static analysis sạch cảnh báo nghiêm trọng phải kiểm tra TRƯỚC khi nộp code vào repo (entry cho bước 2). Kiểm tra merge conflict chỉ có sau khi chạy bước 2; biên dịch unit test là entry cho bước 3; đạt 80% coverage là exit cho bước 3.",
      mnemonic: "Entry bước 2 (trước commit/merge) = Static analysis pass!"
    },
    {
      id: "istqb_b_31",
      chapter: 5,
      section: "5.1.4",
      lo: "FL-5.1.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q31)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Ước lượng theo tỷ lệ (Ratios) từ dữ liệu trung bình của 4 dự án cũ tương tự:\n• P1: Dev $800,000 | Test $40,000\n• P2: Dev $1,200,000 | Test $130,000\n• P3: Dev $600,000 | Test $70,000\n• P4: Dev $1,000,000 | Test $120,000\nDự án mới ước tính Dev tốn $800,000. Chi phí Test ước lượng bằng bao nhiêu?",
      options: [
        "A. $40,000",
        "B. $80,000",
        "C. $81,250",
        "D. $82,500"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.4): Trung bình Dev = (800k+1200k+600k+1000k)/4 = $900,000. Trung bình Test = (40k+130k+70k+120k)/4 = $90,000. Tỷ lệ Test/Dev = 90k/900k = 10%. Với dự án mới Dev = $800,000 => Test = 10% × $800,000 = $80,000! (Bẫy $81,250 là lấy trung bình của các tỷ lệ từng dự án thay vì tỷ lệ của trung bình theo đề yêu cầu).",
      mnemonic: "Avg Dev = 900k, Avg Test = 90k => 10% × 800k = $80,000!"
    },
    {
      id: "istqb_b_32",
      chapter: 5,
      section: "5.1.5",
      lo: "FL-5.1.5",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q32)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Ứng dụng mua sắm có 7 ca kiểm thử và ưu tiên (số nhỏ = cao hơn):\n• TC1 (SEARCH A, p=4) | TC2 (SEARCH B, p=4)\n• TC3 (VIEW A, p=3) | TC4 (VIEW B, p=2)\n• TC5 (ADD A, p=3) | TC6 (ADD B, p=1)\n• TC7 (ORDER, p=5)\nPhụ thuộc: mỗi sản phẩm phải SEARCH → VIEW → ADD; ORDER chỉ chạy sau cùng (sau ADD). Ca nào chạy ở vị trí THỨ TƯ?",
      options: [
        "A. TC3",
        "B. TC1",
        "C. TC7",
        "D. TC2"
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.5): Luồng sản phẩm B có ưu tiên cao hơn (TC6=1, TC4=2) nên chạy trước: TC2 → TC4 → TC6. Tiếp theo vì ORDER (TC7=5) có ưu tiên thấp hơn các ca còn lại của sản phẩm A (TC3=3, TC5=3, TC1=4), ta chạy luồng A trước: TC1 → TC3 → TC5 → TC7. Vậy ca THỨ TƯ là TC1!",
      mnemonic: "Chuỗi đầy đủ: TC2 → TC4 → TC6 → [TC1] → TC3 → TC5 → TC7."
    },
    {
      id: "istqb_b_33",
      chapter: 5,
      section: "5.1.7",
      lo: "FL-5.1.7",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q33)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Theo mô hình 4 góc phần tư kiểm thử (testing quadrants), loại nào thuộc góc phần tư Q1 ('hướng công nghệ' và 'hỗ trợ nhóm')?",
      options: [
        "A. Kiểm thử khả dụng (Usability testing)",
        "B. Kiểm thử chức năng (Functional testing)",
        "C. Kiểm thử chấp nhận người dùng (UAT)",
        "D. Kiểm thử tích hợp thành phần (Component integration testing)"
      ],
      correct: 3,
      explanation: "Đáp án đúng theo ISTQB (FL-5.1.7): Q1 chứa unit/component và component integration tests (hướng công nghệ, hỗ trợ nhóm). Usability và UAT thuộc Q3; Functional thuộc Q2.",
      mnemonic: "Q1 = Component & Component Integration Testing."
    },
    {
      id: "istqb_b_34",
      chapter: 5,
      section: "5.2.4",
      lo: "FL-5.2.4",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q34)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ghép 4 rủi ro với biện pháp xử lý phù hợp:\n1. Vòng lặp kém tối ưu gây phản hồi hệ thống lâu\n2. Người tiêu dùng thay đổi sở thích thị hiếu\n3. Ngập lụt phòng máy chủ trung tâm dữ liệu\n4. Bệnh nhân trên một ngưỡng tuổi nhận báo cáo sai\nA: Chấp nhận | B: Test hiệu năng | C: Phân tích giá trị biên (BVA) | D: Chuyển giao",
      options: [
        "A. 1C, 2D, 3A, 4B",
        "B. 1B, 2D, 3A, 4C",
        "C. 1B, 2A, 3D, 4C",
        "D. 1C, 2A, 3D, 4B"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-5.2.4): Phản hồi chậm = Test hiệu năng (1B); đổi thị hiếu nằm ngoài kiểm soát = Chấp nhận (2A); ngập phòng máy chủ = Chuyển giao qua bảo hiểm (3D); ngưỡng tuổi = BVA (4C).",
      mnemonic: "1B (Perf) • 2A (Accept) • 3D (Transfer) • 4C (BVA)."
    },
    {
      id: "istqb_b_35",
      chapter: 5,
      section: "5.3.1",
      lo: "FL-5.3.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q35)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Chỉ số nào sau đây là 'chỉ số chất lượng sản phẩm' (product quality metric)?",
      options: [
        "A. Thời gian trung bình đến khi hỏng hóc (Mean time to failure - MTTF)",
        "B. Tổng số lượng khiếm khuyết tìm thấy trong đợt kiểm thử",
        "C. Tỷ lệ phần trăm độ bao phủ yêu cầu nghiệp vụ (Requirements coverage)",
        "D. Tỷ lệ phần trăm phát hiện khiếm khuyết (Defect detection percentage)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.3.1): MTTF đo độ trưởng thành/độ tin cậy (maturity/reliability) nên là product quality metric. Số lỗi và DDP là defect metrics; requirements coverage là coverage metric.",
      mnemonic: "MTTF = Product Quality Metric!"
    },
    {
      id: "istqb_b_36",
      chapter: 5,
      section: "5.3.3",
      lo: "FL-5.3.3",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q36)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Bạn thuộc đội kiểm thử Agile/DevOps đặt tại Bắc Mỹ nhưng làm sản phẩm cho khách hàng ở Châu Âu (lệch múi giờ xa). Cách nào ít hiệu quả NHẤT để trao đổi tiến độ kiểm thử với khách hàng?",
      options: [
        "A. Gặp mặt trao đổi trực tiếp (Face-to-face)",
        "B. Bảng theo dõi trực quan trực tuyến (Dashboards)",
        "C. Thư điện tử (Email)",
        "D. Họp trực tuyến qua video (Video conferencing)"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.3.3): Do khách hàng ở châu lục và múi giờ khác nhau, gặp mặt trực tiếp (face-to-face) là khó khả thi và ít hiệu quả nhất so với dashboard, email hoặc video call.",
      mnemonic: "Khác châu lục & múi giờ => Face-to-face kém khả thi nhất."
    },
    {
      id: "istqb_b_37",
      chapter: 5,
      section: "5.4.1",
      lo: "FL-5.4.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q37)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Phát biểu nào mô tả ĐÚNG NHẤT ví dụ về cách Quản lý cấu hình (CM) hỗ trợ kiểm thử?",
      options: [
        "A. Từ mã phiên bản môi trường, công cụ CM truy xuất đúng phiên bản thư viện/stub",
        "B. Từ dữ liệu giá trị đầu vào, công cụ CM tự thực thi test case và đo độ phủ",
        "C. Từ ngày mua bản quyền phần mềm, công cụ CM tự cảnh báo khi sắp hết hạn",
        "D. Từ số phiên bản ca kiểm thử, công cụ CM tự sinh dữ liệu kiểm thử phù hợp"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-5.4.1): CM ghi nhận từng hạng mục cấu hình phức tạp (như môi trường test), các thành phần cấu thành (thư viện, stub, driver), quan hệ và phiên bản của chúng. CM không chạy test, không đo coverage, không sinh test data hay quản lý hạn license.",
      mnemonic: "CM = Ghi nhận cấu thành, quan hệ & phiên bản của item phức tạp."
    },
    {
      id: "istqb_b_38",
      chapter: 5,
      section: "5.5.1",
      lo: "FL-5.5.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q38)",
      kLevel: "K3",
      difficulty: "hard",
      scenario: "Bạn kiểm thử hàm sắp xếp tăng dần. Nhật ký thực thi (log) ghi:\n• TC1: Input: 3 | Output: 3 | PASS\n• TC2: Input: 3 11 6 5 | Output: 3 5 6 11 | PASS\n• TC3: Input: 8 7 3 7 1 | Output: 1 3 7 8 | FAIL\n• TC4: Input: -2 -2 -2 -3 -3 | Output: -3 -2 | FAIL\n• TC5: Input: 0 -2 0 3 4 4 | Output: -2 0 3 4 | FAIL\nMô tả nào TỐT NHẤT để đưa vào báo cáo lỗi cho lập trình viên?",
      options: [
        "A. Hệ thống sắp xếp lỗi nhiều bộ số. Tham chiếu: TC3, TC4, TC5.",
        "B. Hệ thống có vẻ bỏ qua các số trùng lặp khi sắp xếp. Tham chiếu: TC3, TC4, TC5.",
        "C. Hệ thống sắp xếp lỗi các số âm. Tham chiếu: TC4, TC5.",
        "D. TC3, TC4 và TC5 có lỗi dữ liệu trùng nhau nên cần sửa lại ca test."
      ],
      correct: 1,
      explanation: "Đáp án đúng theo ISTQB (FL-5.5.1): Nhìn TC3 (mất số 7 thứ hai), TC4 (mất -2, -3 lặp), TC5 (mất 0, 4 lặp) — hệ thống vẫn sắp xếp đúng thứ tự cả số âm (TC5 có -2 đứng trước 0!), vấn đề chính là loại bỏ mất phần tử trùng lặp!",
      mnemonic: "So sánh đầu vào/ra: mọi số lặp đều biến mất => Bỏ qua duplicates!"
    },
    {
      id: "istqb_b_39",
      chapter: 6,
      section: "6.1.1",
      lo: "FL-6.1.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q39)",
      kLevel: "K2",
      difficulty: "normal",
      scenario: "Ghép mô tả (1–4) với nhóm công cụ kiểm thử (A–D):\n1. Hỗ trợ theo dõi luồng công việc (workflow tracking)\n2. Tạo thuận lợi cho giao tiếp nhóm\n3. Máy ảo (virtual machines)\n4. Hỗ trợ buổi duyệt tài liệu (reviews)\nA: Static testing | B: Scalability & deployment | C: DevOps | D: Collaboration",
      options: [
        "A. 1A, 2B, 3C, 4D",
        "B. 1B, 2D, 3C, 4A",
        "C. 1C, 2D, 3B, 4A",
        "D. 1D, 2C, 3A, 4B"
      ],
      correct: 2,
      explanation: "Đáp án đúng theo ISTQB (FL-6.1.1): Workflow tracking = DevOps (1C); Giao tiếp = Collaboration (2D); Virtual machines = Scalability & deployment standardization (3B); Reviews = Static testing (4A).",
      mnemonic: "1C (DevOps) • 2D (Collab) • 3B (VM/Deploy) • 4A (Static)."
    },
    {
      id: "istqb_b_40",
      chapter: 6,
      section: "6.2.1",
      lo: "FL-6.2.1",
      source: "ISTQB CTFL v4.0 Sample Exam Set B v1.7 (Q40)",
      kLevel: "K1",
      difficulty: "normal",
      scenario: "Điều nào sau đây có khả năng CAO NHẤT là lợi ích của tự động hóa kiểm thử?",
      options: [
        "A. Cung cấp các thước đo độ bao phủ quá phức tạp để con người tự tính",
        "B. Chia sẻ một phần trách nhiệm kiểm thử sang cho nhà cung cấp công cụ",
        "C. Loại bỏ hoàn toàn nhu cầu tư duy phản biện khi phân tích kết quả test",
        "D. Tự động sinh đủ các ca kiểm thử chỉ từ việc phân tích mã chương trình"
      ],
      correct: 0,
      explanation: "Đáp án đúng theo ISTQB (FL-6.2.1): Công cụ đo độ bao phủ hộp trắng cung cấp số liệu khách quan quá phức tạp nếu làm tay. Trách nhiệm kiểm thử vẫn thuộc nhóm dự án (không chia cho vendor); vẫn cần tư duy phản biện; không thể sinh oracle/test hoàn chỉnh chỉ từ code vì code không nêu kết quả mong đợi.",
      mnemonic: "Lợi ích Automation = Đo coverage phức tạp mà con người khó tự tính tay!"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
