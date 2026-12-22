/**
 * ĐỀ THI THỬ ISTQB CTFL v4.0.1 — NĂM 2024 (Cấp 3/6: Thực Chiến v4.0.1)
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 * Phân bổ đáp án đúng A/B/C/D đều 10/10/10/10 (25%).
 */
(function (global) {
  'use strict';

  global.CTFL_QUESTIONS_EXAM_2024 = [
  {
    "id": "e24_c1_01",
    "chapter": 1,
    "section": "1.1.1",
    "kLevel": "K1",
    "difficulty": "easy",
    "scenario": "Trong dự án phát triển cổng dịch vụ công trực tuyến, mục tiêu nào sau đây phản ánh đúng bản chất của kiểm thử theo ISTQB CTFL v4.0.1?",
    "options": [
      "A. Đánh giá chất lượng sản phẩm công việc và cung cấp thông tin hỗ trợ quyết định",
      "B. Thay thế trách nhiệm thẩm định nghiệp vụ của chủ sở hữu sản phẩm (Product Owner)",
      "C. Chứng minh chắc chắn hệ thống không còn lỗi nào khi bàn giao cho người dân",
      "D. Sửa trực tiếp các khiếm khuyết trong mã nguồn để rút ngắn vòng lặp phát hành"
    ],
    "correct": 0,
    "explanation": "Mục 1.1.1 nêu rõ kiểm thử nhằm đánh giá sản phẩm công việc, kích hoạt hỏng hóc/tìm khiếm khuyết, giảm rủi ro chất lượng và cung cấp thông tin khách quan cho các bên liên quan ra quyết định. Không thể chứng minh hết lỗi (Nguyên lý 1) và không sửa code (đó là Debugging).",
    "mnemonic": "Test = Đánh giá sản phẩm + Giảm rủi ro + Cung cấp thông tin quyết định."
  },
  {
    "id": "e24_c1_02",
    "chapter": 1,
    "section": "1.2.2",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một công ty ban hành chuẩn viết User Story và tự động kiểm tra quy trình duyệt mã trước khi gộp nhánh (merge), đồng thời tổ chức đội Tester chạy kiểm thử hệ thống trước ngày phát hành. Nhận định nào mô tả ĐÚNG mối quan hệ QA và QC?",
    "options": [
      "A. Chỉ kiểm thử hệ thống mới thuộc trách nhiệm chung của toàn bộ nhóm phát triển",
      "B. Chuẩn quy trình là QA (phòng ngừa); kiểm thử hệ thống là QC (khắc phục)",
      "C. Chuẩn quy trình là QC hướng sản phẩm; kiểm thử hệ thống là QA hướng quy trình",
      "D. Cả hai hoạt động đều là gỡ lỗi (debugging) vì cùng mục tiêu nâng cao chất lượng"
    ],
    "correct": 1,
    "explanation": "QA (Quality Assurance) hướng quy trình và mang tính phòng ngừa (ban hành chuẩn, kiểm tra tuân thủ quy trình). QC (Quality Control) hướng sản phẩm và mang tính khắc phục, trong đó Kiểm thử (Testing) là hình thức chính của QC.",
    "mnemonic": "QA = Quy trình, phòng ngừa | QC/Testing = Sản phẩm, phát hiện để khắc phục."
  },
  {
    "id": "e24_c1_03",
    "chapter": 1,
    "section": "1.2.3",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một kỹ sư mới chưa quen múi giờ UTC nên lập trình câu truy vấn lọc hóa đơn thiếu chuyển đổi giờ. Hôm nay kế toán xuất báo cáo tháng 12 bị hụt mất các giao dịch phát sinh từ 00:00 đến 06:59 ngày đầu tháng. Khái niệm nào là 'khiếm khuyết' (defect)?",
    "options": [
      "A. Sự nhầm lẫn của kỹ sư khi giả định máy chủ cơ sở dữ liệu chạy giờ địa phương",
      "B. Việc kỹ sư thiếu kiến thức về xử lý múi giờ UTC trong dự án quốc tế",
      "C. Đoạn mã truy vấn thiếu logic chuyển đổi múi giờ UTC trong kho mã nguồn",
      "D. Báo cáo tháng 12 bị thiếu các hóa đơn phát sinh sáng sớm ngày đầu tháng"
    ],
    "correct": 2,
    "explanation": "Thiếu kiến thức là nguyên nhân gốc rễ (Root cause); sự nhầm lẫn là sai sót con người (Error/Mistake); đoạn mã sai là khiếm khuyết (Defect/Bug); báo cáo xuất thiếu dữ liệu khi chạy là hỏng hóc (Failure).",
    "mnemonic": "Defect nằm tĩnh trong code/tài liệu; Failure xuất hiện khi chạy phần mềm."
  },
  {
    "id": "e24_c1_04",
    "chapter": 1,
    "section": "1.3.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một nhóm Agile chạy cùng 150 kịch bản tự động trên giao diện cũ qua 10 Sprint liên tiếp và mọi bài đều báo PASS, nhưng khách hàng vẫn liên tục gặp lỗi khi thao tác trên luồng giỏ hàng mới ra mắt. Nguyên lý nào bị vi phạm trực tiếp?",
    "options": [
      "A. Kiểm thử phụ thuộc vào ngữ cảnh của dự án phần mềm và loại hình ứng dụng",
      "B. Các sự cố nghiêm trọng luôn có xu hướng tập trung vào số ít mô-đun cốt lõi",
      "C. Ảo tưởng về việc không có khiếm khuyết dù hệ thống đáp ứng đúng đặc tả cũ",
      "D. Các bài kiểm thử bị thoái hóa nếu lặp lại y nguyên mà không cập nhật mới"
    ],
    "correct": 3,
    "explanation": "Nguyên lý 5 (Tests wear out / Pesticide paradox): Bộ test chạy lặp lại không thay đổi sẽ dần mất khả năng tìm lỗi mới, đặc biệt khi tính năng mới được bổ sung. Cần rà soát, cập nhật và viết thêm test case mới.",
    "mnemonic": "Test chạy mãi một bộ mà không đổi = Tests wear out (Nhờn thuốc)."
  },
  {
    "id": "e24_c1_05",
    "chapter": 1,
    "section": "1.4.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Dự án phát triển phần mềm y tế cấp độ an toàn cao phải tuân thủ nghiêm quy định cơ quan quản lý và có yêu cầu thay đổi rất ít. Yếu tố ngữ cảnh nào sau đây ảnh hưởng MẠNH NHẤT đến việc lựa chọn quy trình kiểm thử chặt chẽ?",
    "options": [
      "A. Mong muốn rút ngắn toàn bộ tài liệu truy vết xuống chỉ còn ghi chú trên thẻ sticky",
      "B. Lĩnh vực ứng dụng rủi ro cao và các ràng buộc pháp lý, quy chuẩn bắt buộc",
      "C. Việc nhóm kiểm thử muốn thử nghiệm mô hình báo cáo trực quan trên bảng Kanban",
      "D. Sở thích cá nhân của lập trình viên muốn viết thêm nhiều kiểm thử tự động UI"
    ],
    "correct": 1,
    "explanation": "Theo mục 1.4.2 (Test process in context), lĩnh vực ứng dụng, mức độ rủi ro sản phẩm và các ràng buộc pháp lý/tuân thủ (regulatory constraints) quyết định mức độ chính thức, tài liệu hóa và truy vết bắt buộc của quy trình kiểm thử.",
    "mnemonic": "Ngữ cảnh (Context): Y tế/Hàng không/Ngân hàng => Quy trình chặt + Truy vết đầy đủ."
  },
  {
    "id": "e24_c1_06",
    "chapter": 1,
    "section": "1.4.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong dự án sử dụng quy trình kiểm thử đầy đủ, sản phẩm kiểm thử (testware) nào được tạo ra ở giai đoạn 'Triển khai kiểm thử' (Test implementation) chứ KHÔNG phải 'Thiết kế kiểm thử' (Test design)?",
    "options": [
      "A. Danh sách các điều kiện kiểm thử đã được ưu tiên hóa theo rủi ro sản phẩm",
      "B. Kế hoạch kiểm thử tổng thể bao gồm tiêu chí bắt đầu và tiêu chí kết thúc",
      "C. Bộ dữ liệu kiểm thử cụ thể, thủ tục kiểm thử và lịch trình thực thi test",
      "D. Các báo cáo hoàn tất kiểm thử tổng kết bài học kinh nghiệm sau khi phát hành"
    ],
    "correct": 2,
    "explanation": "Theo mục 1.4.3: Test analysis tạo Test conditions; Test design tạo Test cases & thiết kế môi trường; Test implementation tạo Test procedures, automated scripts, test suites, test execution schedule và chuẩn bị test data cụ thể sẵn sàng chạy.",
    "mnemonic": "Design = Test Case & Thiết kế dữ liệu | Implementation = Script + Procedure + Lịch chạy."
  },
  {
    "id": "e24_c1_07",
    "chapter": 1,
    "section": "1.5.1",
    "kLevel": "K1",
    "difficulty": "easy",
    "scenario": "Thực hành tốt nào thể hiện đúng kỹ năng 'Tư duy phản biện' và 'Tư duy tò mò nghề nghiệp' của một kiểm thử viên theo mục 1.5.1?",
    "options": [
      "A. Chỉ chạy đúng các bước ghi sẵn trong kịch bản mà không để ý hành vi bất thường khác",
      "B. Giữ kín mọi phát hiện lỗi nhỏ cho tới sát ngày ra mắt để tổng hợp một lần",
      "C. Chấp nhận ngay mọi giả định của tác giả tài liệu để tránh gây kéo dài cuộc họp",
      "D. Chủ động đặt câu hỏi về các trường hợp biên và nghi vấn các giả định ẩn trong yêu cầu"
    ],
    "correct": 3,
    "explanation": "Mục 1.5.1 nêu các kỹ năng thiết yếu gồm tư duy phản biện/hoài nghi chuyên nghiệp (professional pessimism/curiosity), đặt câu hỏi kiểm chứng giả định ẩn và chú ý đến chi tiết bất thường trong khi kiểm thử.",
    "mnemonic": "Tester giỏi = Tò mò nghề nghiệp + Phản biện khách quan + Giao tiếp xây dựng."
  },
  {
    "id": "e24_c1_08",
    "chapter": 1,
    "section": "1.5.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một nhóm áp dụng cách tiếp cận Toàn nhóm (Whole-team approach) phát hiện kiểm thử viên duy nhất của nhóm sắp nghỉ phép 2 tuần đúng lúc bàn giao tính năng phức tạp. Cách xử lý nào phù hợp NHẤT với tinh thần Whole-team?",
    "options": [
      "A. Chuyển giao kiến thức và để các thành viên có kỹ năng phù hợp cùng hỗ trợ kiểm thử",
      "B. Bỏ qua kiểm thử hệ thống và để khách hàng cuối tự kiểm tra trên môi trường thật",
      "C. Hoãn toàn bộ mọi hoạt động kiểm thử cho tới khi kiểm thử viên quay trở lại làm việc",
      "D. Tuyển gấp một kiểm thử viên thuê ngoài hoàn toàn không biết nghiệp vụ vào chạy thay"
    ],
    "correct": 0,
    "explanation": "Trong Whole-team approach (mục 1.5.2), chất lượng là trách nhiệm chung của cả nhóm; mọi thành viên có năng lực phù hợp có thể hỗ trợ nhiệm vụ kiểm thử (như pairing, review, thực thi test) để duy trì tiến độ và giảm rủi ro phụ thuộc đơn lẻ.",
    "mnemonic": "Whole-team = Chia sẻ trách nhiệm + Chuyển giao chéo kỹ năng (Cross-skill)."
  },
  {
    "id": "e24_c2_01",
    "chapter": 2,
    "section": "2.1.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Khi lựa chọn mô hình vòng đời phát triển phần mềm (SDLC), việc chuyển từ mô hình thác nước (Waterfall) sang mô hình tăng trưởng (Incremental) tác động TRỰC TIẾP nhất đến hoạt động kiểm thử nào?",
    "options": [
      "A. Chuyển toàn bộ kiểm thử tĩnh sang thực hiện sau khi bản cuối cùng đã vận hành",
      "B. Loại bỏ hoàn toàn nhu cầu lập kế hoạch kiểm thử và đánh giá tiêu chí thoát",
      "C. Nhu cầu kiểm thử hồi quy tăng lên ở mỗi bản tăng trưởng khi tích hợp thêm tính năng",
      "D. Ngăn cản việc áp dụng các kỹ thuật kiểm thử hộp đen ở cấp độ hệ thống"
    ],
    "correct": 2,
    "explanation": "Trong mô hình tăng trưởng/lặp, mã nguồn liên tục được bổ sung và sửa đổi qua từng vòng, do đó nguy cơ phá vỡ tính năng cũ cao hơn nhiều và đòi hỏi kiểm thử hồi quy liên tục (thường kết hợp tự động hóa).",
    "mnemonic": "Incremental/Iterative => Mở rộng liên tục => Hồi quy (Regression) tăng mạnh."
  },
  {
    "id": "e24_c2_02",
    "chapter": 2,
    "section": "2.1.2",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Cả nhóm phát triển gồm Product Owner, lập trình viên và kiểm thử viên cùng họp thảo luận tiêu chí chấp nhận và viết các ca kiểm thử chấp nhận TRƯỚC khi bắt đầu code User Story mới. Họ đang áp dụng thực hành nào?",
    "options": [
      "A. Kiểm thử thăm dò theo phiên cố định (Session-based Exploratory Testing)",
      "B. Kiểm thử chấp nhận vận hành (Operational Acceptance Testing - OAT)",
      "C. Kiểm thử hồi quy tự động hóa ở tầng giao diện người dùng (UI Regression)",
      "D. Phát triển hướng kiểm thử chấp nhận (ATDD)"
    ],
    "correct": 3,
    "explanation": "ATDD (Acceptance Test-Driven Development) là phương pháp test-first dựa trên sự cộng tác của bộ ba nghiệp vụ - phát triển - kiểm thử để thống nhất và viết kiểm thử chấp nhận trước khi hiện thực tính năng.",
    "mnemonic": "Bộ ba cùng viết test chấp nhận TRƯỚC khi code = ATDD."
  },
  {
    "id": "e24_c2_03",
    "chapter": 2,
    "section": "2.1.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Hành động nào sau đây KHÔNG phải là ví dụ đúng về cách tiếp cận Dịch chuyển sang trái (Shift-Left)?",
    "options": [
      "A. Chờ triển khai xong toàn bộ hệ thống lên Production rồi mới kiểm thử hiệu năng",
      "B. Viết các ca kiểm thử thành phần và API ngay trước khi lập trình hàm nghiệp vụ",
      "C. Tích hợp quét phân tích mã tĩnh tự động vào mọi yêu cầu gộp nhánh (Pull Request)",
      "D. Rà soát đặc tả yêu cầu sớm cùng đại diện nghiệp vụ để loại bỏ điểm mơ hồ"
    ],
    "correct": 0,
    "explanation": "Đợi triển khai xong mới kiểm thử hiệu năng là kiểm thử muộn (trái ngược Shift-Left). Shift-Left khuyến khích kiểm thử phi chức năng sớm từ giai đoạn thiết kế hoặc cấp độ thành phần, review sớm, test-first và static analysis sớm.",
    "mnemonic": "Shift-Left = Làm sớm hơn; Đợi đến Production mới test = Shift-Right quá muộn."
  },
  {
    "id": "e24_c2_04",
    "chapter": 2,
    "section": "2.1.5",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong buổi họp Cải tiến (Retrospective) cuối Sprint, nhóm nhận ra nhiều lỗi đến từ việc tiêu chí chấp nhận thiếu các trường hợp ngoại lệ. Kết quả mong đợi chuẩn xác nhất của buổi họp này là gì?",
    "options": [
      "A. Ghi nhận danh sách các lỗi cá nhân để chuyển sang phòng nhân sự đánh giá KPI",
      "B. Chốt các hành động cải tiến cụ thể, ví dụ áp dụng checklist khi làm mịn backlog",
      "C. Yêu cầu Product Owner chịu hoàn toàn trách nhiệm viết toàn bộ kịch bản tự động",
      "D. Hủy bỏ các buổi rà soát tài liệu trong Sprint sau để tăng tốc độ lập trình"
    ],
    "correct": 1,
    "explanation": "Mục tiêu chính của Retrospective (mục 2.1.5) là học hỏi từ thực tế, tạo ra các hành động cải tiến cụ thể cho quy trình, chất lượng cơ sở kiểm thử và sự phối hợp trong các vòng lặp tiếp theo.",
    "mnemonic": "Retrospective hiệu quả = Hành động cải tiến cụ thể (Action items) cho Sprint sau."
  },
  {
    "id": "e24_c2_05",
    "chapter": 2,
    "section": "2.2.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Đội kiểm thử đang kiểm tra luồng nghiệp vụ hoàn chỉnh trên môi trường giả lập sát thật, bao gồm đặt hàng, áp mã khuyến mãi và trừ tồn kho trong cùng một ứng dụng bán lẻ trước khi đấu nối sang cổng thanh toán ngân hàng bên ngoài. Đây là cấp độ kiểm thử nào?",
    "options": [
      "A. Kiểm thử chấp nhận người dùng (User acceptance testing - UAT)",
      "B. Kiểm thử tích hợp hệ thống (System integration testing)",
      "C. Kiểm thử tích hợp thành phần (Component integration testing)",
      "D. Kiểm thử hệ thống (System testing)"
    ],
    "correct": 3,
    "explanation": "Kiểm thử hệ thống (System testing) đánh giá hành vi và năng lực tổng thể đầu-cuối của một hệ thống/sản phẩm hoàn chỉnh (thường với các dịch vụ ngoài được giả lập/stub). Khi kết nối thực tế sang cổng ngân hàng bên ngoài mới là System integration testing.",
    "mnemonic": "Toàn app nội bộ với service ngoài giả lập = System; Đấu nối hệ thống ngoài thật = System Integration."
  },
  {
    "id": "e24_c2_06",
    "chapter": 2,
    "section": "2.3",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một doanh nghiệp nâng cấp hệ quản trị cơ sở dữ liệu từ PostgreSQL 12 lên PostgreSQL 16 mà không thay đổi bất kỳ giao diện hay quy tắc nghiệp vụ nào. Yếu tố kích hoạt kiểm thử bảo trì (maintenance trigger) nào đang xảy ra?",
    "options": [
      "A. Di chuyển / Chuyển đổi nền tảng (Migration)",
      "B. Ngừng hoạt động hệ thống (Retirement)",
      "C. Sửa đổi khẩn cấp tính năng nghiệp vụ (Modification)",
      "D. Thay thế hoàn toàn kiểm thử hồi quy bằng phân tích tĩnh"
    ],
    "correct": 0,
    "explanation": "Chuyển đổi hoặc nâng cấp môi trường vận hành, nền tảng, hệ điều hành hoặc hệ quản trị cơ sở dữ liệu sang phiên bản mới là yếu tố kích hoạt Di chuyển (Migration) trong mục 2.3.",
    "mnemonic": "Đổi OS / DB / Cloud nhưng giữ nguyên nghiệp vụ = Migration (Di chuyển)."
  },
  {
    "id": "e24_c3_01",
    "chapter": 3,
    "section": "3.1.2",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một dự án fintech phát hiện lỗ hổng SQL Injection tiềm ẩn trong một nhánh mã xử lý giao dịch hiếm gặp nhờ công cụ phân tích mã tĩnh trước khi chạy kiểm thử động. Điểm mạnh nào của kiểm thử tĩnh được minh họa?",
    "options": [
      "A. Đo được chính xác thời gian phản hồi thực tế của truy vấn cơ sở dữ liệu dưới tải cao",
      "B. Có thể tìm thấy lỗi bảo mật hoặc mã hiếm chạy tới mà kiểm thử động dễ bỏ sót",
      "C. Hoàn toàn loại bỏ nhu cầu chạy kiểm thử thâm nhập bảo mật ở môi trường Staging",
      "D. Chứng minh được câu lệnh SQL đó hoạt động nhanh hơn yêu cầu phi chức năng cam kết"
    ],
    "correct": 1,
    "explanation": "Kiểm thử tĩnh (đặc biệt static analysis) quét toàn bộ đường dẫn mã mà không cần dựng kịch bản kích hoạt thực thi, nên bắt rất tốt lỗi ở các nhánh hiếm chạy tới, biến thừa, lỗ hổng bảo mật mẫu và vi phạm chuẩn mã.",
    "mnemonic": "Static Analysis = Quét toàn bộ mã kể cả nhánh hiếm chạy, không cần thực thi."
  },
  {
    "id": "e24_c3_02",
    "chapter": 3,
    "section": "3.2.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong quy trình duyệt chính thức (formal review process), hoạt động nào đảm bảo mọi người duyệt đều nhận đủ sản phẩm công việc, tài liệu liên quan và hiểu rõ vai trò cũng như mục tiêu trước khi tự đọc độc lập?",
    "options": [
      "A. Sửa lỗi và báo cáo (Fixing and reporting)",
      "B. Giao tiếp và phân tích (Communication and analysis)",
      "C. Khởi động duyệt (Review initiation)",
      "D. Duyệt cá nhân (Individual review)"
    ],
    "correct": 2,
    "explanation": "Theo mục 3.2.2, bước 2 'Khởi động duyệt' (Review initiation) đảm bảo mọi người tham gia có quyền truy cập vào sản phẩm công việc cần duyệt, hiểu rõ vai trò, trách nhiệm và mục tiêu duyệt trước khi bước vào bước 3 'Duyệt cá nhân'.",
    "mnemonic": "Initiation = Phát tài liệu + Làm rõ vai trò/mục tiêu trước khi tự đọc."
  },
  {
    "id": "e24_c3_03",
    "chapter": 3,
    "section": "3.2.3",
    "kLevel": "K1",
    "difficulty": "easy",
    "scenario": "Trong một buổi duyệt (review), ai chịu trách nhiệm cuối cùng về việc quyết định sản phẩm công việc nào sẽ được duyệt, phân bổ thời gian và cấp phát ngân sách nhân sự?",
    "options": [
      "A. Quản lý (Manager)",
      "B. Người đọc (Reader)",
      "C. Thư ký (Scribe / Recorder)",
      "D. Người duyệt kỹ thuật (Reviewer)"
    ],
    "correct": 0,
    "explanation": "Theo mục 3.2.3, Quản lý (Manager) quyết định cái gì cần duyệt, bố trí nguồn lực như con người và thời gian. Review Leader chịu trách nhiệm tổ chức tổng thể buổi duyệt; Moderator điều hành cuộc họp.",
    "mnemonic": "Manager = Chọn tài liệu duyệt + Cấp người & thời gian."
  },
  {
    "id": "e24_c3_04",
    "chapter": 3,
    "section": "3.2.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Nhóm thiết kế phần mềm muốn phổ biến tài liệu kiến trúc mới cho 8 thành viên mới gia nhập và đồng thời thu thập các câu hỏi nhanh mà không cần thu thập số liệu (metrics) hay quy trình chuẩn bị nghiêm ngặt. Loại hình duyệt nào phù hợp NHẤT?",
    "options": [
      "A. Phân tích mã tĩnh tự động (Automated static analysis)",
      "B. Thanh tra chính thức (Inspection)",
      "C. Duyệt dẫn dắt (Walkthrough)",
      "D. Kiểm thử hộp trắng tĩnh (Static white-box testing)"
    ],
    "correct": 2,
    "explanation": "Walkthrough (Duyệt dẫn dắt) do Tác giả dẫn dắt, rất hiệu quả để chia sẻ kiến thức, đào tạo nhóm mới, giải thích thiết kế và thu thập phản hồi mà không cần độ chính thức cao hay thu thập metrics như Inspection.",
    "mnemonic": "Đào tạo / Chia sẻ kiến thức do Tác giả dẫn dắt = Walkthrough."
  },
  {
    "id": "e24_c4_01",
    "chapter": 4,
    "section": "4.2.1",
    "kLevel": "K3",
    "difficulty": "normal",
    "scenario": "Hệ thống chấm điểm học bổng nhận điểm GPA (số thực làm tròn 0.1) từ 0.0 đến 4.0: dưới 2.5 không đủ điều kiện; từ 2.5 đến 3.1 đạt Khuyến khích; từ 3.2 đến 3.6 đạt Khá; từ 3.7 đến 4.0 đạt Xuất sắc. Giá trị < 0.0 hoặc > 4.0 báo lỗi. Cần tối thiểu bao nhiêu ca kiểm thử để đạt 100% độ bao phủ phân vùng tương đương (gồm cả hợp lệ và không hợp lệ)?",
    "options": [
      "A. 5 ca kiểm thử",
      "B. 6 ca kiểm thử",
      "C. 7 ca kiểm thử",
      "D. 4 ca kiểm thử"
    ],
    "correct": 1,
    "explanation": "Có 4 phân vùng hợp lệ ([0.0..2.4], [2.5..3.1], [3.2..3.6], [3.7..4.0]) và 2 phân vùng không hợp lệ (< 0.0 và > 4.0). Tổng cộng = 6 phân vùng => tối thiểu 6 ca kiểm thử (lưu ý tách riêng 2 giá trị không hợp lệ).",
    "mnemonic": "Đếm đủ Hợp lệ + Không hợp lệ; ở đây 4 hợp lệ + 2 không hợp lệ = 6 vùng."
  },
  {
    "id": "e24_c4_02",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "normal",
    "scenario": "Một trường số nguyên nhập số lượng vé đặt tối đa cho phép từ 1 đến 10 vé (bao gồm 1 và 10). Nhóm đã chạy các ca kiểm thử với giá trị: 0, 1, 5, 10, 11. Độ bao phủ Phân tích giá trị biên 3 giá trị (3-value BVA) của phân vùng hợp lệ [1..10] hiện đạt bao nhiêu phần trăm?",
    "options": [
      "A. 100% (6/6 giá trị)",
      "B. 83.3% (5/6 giá trị)",
      "C. 50.0% (3/6 giá trị)",
      "D. 66.7% (4/6 giá trị)"
    ],
    "correct": 3,
    "explanation": "BVA 3 giá trị cho [1..10] gồm 6 điểm: {0, 1, 2} cho biên dưới và {9, 10, 11} cho biên trên. Đã chạy {0, 1, 10, 11} (số 5 không phải giá trị biên) nên phủ được 4/6 = 66.7%.",
    "mnemonic": "BVA 3 giá trị cho [1..10] là {0,1,2,9,10,11}. Giá trị giữa (5) KHÔNG tính vào BVA!"
  },
  {
    "id": "e24_c4_03",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Ứng dụng ngân hàng quy định số tiền chuyển khoản tối thiểu 10.000đ và tối đa 50.000.000đ (bước nhảy 1.000đ). Bộ giá trị nào đạt 100% độ bao phủ 2-value BVA cho hai biên này?",
    "options": [
      "A. 9.000; 10.000; 11.000; 49.999.000; 50.000.000; 50.001.000",
      "B. 9.000; 10.000; 50.000.000; 50.001.000",
      "C. 9.999; 10.000; 50.000.000; 50.000.001",
      "D. 10.000; 11.000; 49.999.000; 50.000.000"
    ],
    "correct": 1,
    "explanation": "Với bước nhảy (đơn vị độ chính xác) là 1.000đ, giá trị lân cận ngoài biên gần nhất của 10.000 là 9.000 (không phải 9.999), và của 50.000.000 là 50.001.000. Vì vậy 2-value BVA là {9.000, 10.000, 50.000.000, 50.001.000}.",
    "mnemonic": "Coi chừng đơn vị bước nhảy (step): step 1.000 => lân cận là ±1.000, không phải ±1!"
  },
  {
    "id": "e24_c4_04",
    "chapter": 4,
    "section": "4.2.3",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Chức năng xét duyệt hoàn tiền dựa trên 3 điều kiện nhị phân: C1 (Còn hạn 30 ngày), C2 (Chưa sử dụng), C3 (Có hóa đơn gốc). Quy tắc: Nếu hết hạn (C1=F) -> Từ chối bất kể C2, C3; Nếu còn hạn nhưng đã sử dụng (C1=T, C2=F) -> Từ chối bất kể C3; Chỉ hoàn tiền khi cả C1, C2, C3 đều đúng; Còn lại (C1=T, C2=T, C3=F) -> Đổi sản phẩm. Bảng quyết định rút gọn có bao nhiêu cột?",
    "options": [
      "A. 5 cột",
      "B. 8 cột",
      "C. 3 cột",
      "D. 4 cột"
    ],
    "correct": 3,
    "explanation": "Rút gọn từ 8 cột: (F, -, -) -> Từ chối; (T, F, -) -> Từ chối; (T, T, T) -> Hoàn tiền; (T, T, F) -> Đổi sản phẩm. Tổng cộng 4 cột quy tắc (lưu ý không gộp được C1=F với C1=T,C2=F thành một cột duy nhất chỉ dùng '-').",
    "mnemonic": "Kiểm tra rút gọn từng nhánh: (F,-,-), (T,F,-), (T,T,T), (T,T,F) = 4 cột."
  },
  {
    "id": "e24_c4_05",
    "chapter": 4,
    "section": "4.2.4",
    "kLevel": "K3",
    "difficulty": "normal",
    "scenario": "Một trình phát nhạc có 3 trạng thái: STOPPED, PLAYING, PAUSED. Các chuyển đổi hợp lệ: STOPPED --(Play)--> PLAYING; PLAYING --(Pause)--> PAUSED; PAUSED --(Play)--> PLAYING; PLAYING --(Stop)--> STOPPED; PAUSED --(Stop)--> STOPPED. Bắt đầu ở STOPPED, chuỗi sự kiện nào sau đây đạt 100% bao phủ mọi chuyển đổi hợp lệ (0-switch)?",
    "options": [
      "A. Play -> Pause -> Stop -> Play -> Pause -> Play -> Stop",
      "B. Play -> Pause -> Stop -> Play -> Stop",
      "C. Play -> Pause -> Play -> Stop",
      "D. Play -> Stop -> Play -> Pause -> Stop"
    ],
    "correct": 0,
    "explanation": "Có 5 chuyển đổi hợp lệ: (1) S->Pl, (2) Pl->Pa, (3) Pa->Pl, (4) Pl->S, (5) Pa->S. Chuỗi `Play -> Pause -> Stop -> Play -> Pause -> Play -> Stop` đi qua: S-(Play)->Pl-(Pause)->Pa-(Stop)->S-(Play)->Pl-(Pause)->Pa-(Play)->Pl-(Stop)->S => phủ đủ cả 5 chuyển đổi! Các chuỗi khác đều thiếu Pa->S hoặc Pa->Pl.",
    "mnemonic": "Đánh dấu tick từng mũi tên một trên giấy; đủ 5/5 mũi tên mới đạt 100%."
  },
  {
    "id": "e24_c4_06",
    "chapter": 4,
    "section": "4.2.4",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong bảng trạng thái (State table), nếu ô giao nhau giữa trạng thái 'ĐÃ ĐÓNG (CLOSED)' và sự kiện 'THANH TOÁN (PAY)' để trống (hoặc ghi N/A), điều đó thể hiện gì?",
    "options": [
      "A. Một lỗi chính tả trong sơ đồ luồng dữ liệu cần xóa ngay khỏi tài liệu yêu cầu",
      "B. Điều kiện tiên quyết bắt buộc phải chạy trước khi khởi tạo phiên đăng nhập mới",
      "C. Một chuyển đổi không hợp lệ cần kiểm thử xem hệ thống có chặn đúng cách không",
      "D. Một chuyển đổi hợp lệ quay vòng về chính trạng thái ĐÃ ĐÓNG như ban đầu"
    ],
    "correct": 2,
    "explanation": "Theo mục 4.2.4, các ô trống trong bảng trạng thái đại diện cho các chuyển đổi không hợp lệ (invalid transitions), giúp kiểm thử viên viết test âm tính nhằm xác nhận hệ thống từ chối sự kiện trái phép.",
    "mnemonic": "Ô trống trong State Table = Chuyển đổi Không hợp lệ (Invalid Transition)."
  },
  {
    "id": "e24_c4_07",
    "chapter": 4,
    "section": "4.3.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Xét đoạn mã giả:\n1: IF (tuoi >= 18) THEN\n2:   loai = \"Lon\"\n3: ELSE\n4:   loai = \"Nho\"\n5: END IF\n6: IF (laVip == true) THEN\n7:   giam = 10\n8: END IF\nSố ca kiểm thử tối thiểu để đạt 100% Bao phủ câu lệnh (Statement) và 100% Bao phủ nhánh (Branch) lần lượt là:",
    "options": [
      "A. 2 cho Statement; 3 cho Branch",
      "B. 2 cho Statement; 4 cho Branch",
      "C. 2 cho Statement; 2 cho Branch",
      "D. 1 cho Statement; 2 cho Branch"
    ],
    "correct": 2,
    "explanation": "Ca 1: (tuoi=20, laVip=true) chạy qua dòng 2 (IF1-True) và dòng 7 (IF2-True). Ca 2: (tuoi=15, laVip=false) chạy qua dòng 4 (IF1-False) và bỏ qua dòng 7 (IF2-False). Chỉ 2 ca này đã đi qua mọi câu lệnh VÀ cả 4 nhánh (T/F của cả 2 IF)!",
    "mnemonic": "Hai khối IF độc lập: ghép cặp (T,T) và (F,F) => chỉ cần 2 ca là phủ hết cả Branch!"
  },
  {
    "id": "e24_c4_08",
    "chapter": 4,
    "section": "4.3.3",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Vì sao ngay cả khi đã đạt 100% độ bao phủ nhánh (Branch Coverage), kiểm thử hộp trắng vẫn KHÔNG thể đảm bảo phát hiện được yêu cầu nghiệp vụ bị bỏ quên?",
    "options": [
      "A. Vì kiểm thử hộp trắng chỉ đo lường dựa trên mã nguồn thực tế đã được viết ra",
      "B. Vì kiểm thử hộp trắng không bao giờ chạy được trên môi trường tích hợp liên tục",
      "C. Vì các nhánh lệnh bên trong hàm luôn chứa lỗi ở điều kiện vòng lặp vô hạn",
      "D. Vì độ bao phủ nhánh không thể kết hợp với kiểm thử hộp đen trong cùng dự án"
    ],
    "correct": 0,
    "explanation": "Theo mục 4.3.3, điểm yếu cố hữu của hộp trắng là không phát hiện được lỗi thiếu sót (defects of omission) — tức những yêu cầu đáng lẽ phải có nhưng lập trình viên chưa từng viết mã để thực hiện.",
    "mnemonic": "Code chưa viết => không có nhánh để đo => Hộp trắng mù trước lỗi thiếu yêu cầu!"
  },
  {
    "id": "e24_c4_09",
    "chapter": 4,
    "section": "4.4.2",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong kiểm thử thăm dò (Exploratory testing), điều nào giúp quản lý hiệu quả các phiên kiểm thử giới hạn thời gian (session-based testing)?",
    "options": [
      "A. Chỉ giao cho những kiểm thử viên mới vào nghề chưa nắm bất kỳ nghiệp vụ nào",
      "B. Chạy lại cùng một danh sách giá trị biên cố định mà không thay đổi hướng khám phá",
      "C. Viết sẵn từng bước bấm chuột chi tiết cho toàn bộ 200 ca kiểm thử trước khi chạy",
      "D. Sử dụng Điều lệ kiểm thử (Test Charter) và ghi nhận biên bản phiên (debriefing)"
    ],
    "correct": 3,
    "explanation": "Session-based Exploratory testing dùng Test Charter làm kim chỉ nam định hướng mục tiêu khám phá trong khung giờ cố định (time-box), sau đó tổng kết phiên (debriefing) để ghi nhận lỗi, rủi ro và ý tưởng tiếp theo.",
    "mnemonic": "Exploratory chuyên nghiệp = Test Charter + Time-box + Debriefing."
  },
  {
    "id": "e24_c4_10",
    "chapter": 4,
    "section": "4.5.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "User Story: 'Là nhân viên kế toán, tôi muốn xuất báo cáo thuế theo chuẩn XML, CSV và PDF để nộp cho cơ quan nhà nước trong vòng 2 phút; câu chuyện này dự kiến tốn 3 Sprint để hoàn thành.' Chữ cái nào trong tiêu chí INVEST bị vi phạm rõ rệt nhất?",
    "options": [
      "A. V — Valuable (Mang lại giá trị cho người dùng)",
      "B. S — Small (Đủ nhỏ để hoàn thành trong một vòng lặp)",
      "C. N — Negotiable (Có thể thương lượng linh hoạt)",
      "D. T — Testable (Có thể kiểm thử được)"
    ],
    "correct": 1,
    "explanation": "Một User Story cần 3 Sprint mới xong là quá lớn (nên tách nhỏ thành nhiều Story theo từng định dạng XML/CSV/PDF). Tiêu chí 'Small' (S) trong INVEST yêu cầu Story đủ nhỏ để hoàn thành gọn trong một Iteration/Sprint.",
    "mnemonic": "Tốn nhiều Sprint để hoàn tất => Vi phạm 'S' (Small) trong INVEST."
  },
  {
    "id": "e24_c4_11",
    "chapter": 4,
    "section": "4.5.2",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Khi nào cách viết Tiêu chí chấp nhận theo 'Hướng quy tắc' (Rule-oriented, ví dụ bảng ánh xạ hoặc danh sách gạch đầu dòng) thường phù hợp HƠN so với 'Hướng kịch bản' (Given/When/Then)?",
    "options": [
      "A. Khi mô tả chi tiết luồng người dùng bấm nút tuần tự qua nhiều màn hình giao diện",
      "B. Khi nhóm cần tự động hóa trực tiếp câu lệnh SQL bằng công cụ quản lý cấu hình",
      "C. Khi cần viết các kiểm thử đơn vị hộp trắng cho giải thuật sắp xếp mảng số nguyên",
      "D. Khi nghiệp vụ chứa nhiều ràng buộc, công thức hoặc bảng kết hợp đầu vào-đầu ra"
    ],
    "correct": 3,
    "explanation": "Mục 4.5.2 nêu rằng dạng Rule-oriented (như gạch đầu dòng quy tắc hoặc decision table mapping) rất gọn và rõ cho các yêu cầu dựa trên luật tính toán, phân quyền hay ràng buộc dữ liệu phức tạp thay vì dài dòng lặp lại nhiều Given/When/Then.",
    "mnemonic": "Luồng thao tác => Given/When/Then; Bảng luật/Ràng buộc => Rule-oriented."
  },
  {
    "id": "e24_c5_01",
    "chapter": 5,
    "section": "5.1.1",
    "kLevel": "K1",
    "difficulty": "easy",
    "scenario": "Nội dung nào sau đây thường KHÔNG nằm trong một Kế hoạch kiểm thử (Test Plan) theo mục 5.1.1?",
    "options": [
      "A. Các tiêu chí đầu vào/đầu ra và chỉ số báo cáo tiến độ kiểm thử đã thống nhất",
      "B. Danh sách chi tiết các dòng mã nguồn bị sửa đổi trong từng commit của dự án",
      "C. Ngữ cảnh kiểm thử, phạm vi, các giả định và ràng buộc của hoạt động kiểm thử",
      "D. Lịch trình kiểm thử, ngân sách và cách sắp xếp thứ tự ưu tiên các ca kiểm thử"
    ],
    "correct": 1,
    "explanation": "Test Plan tập trung vào chiến lược, phạm vi, ngữ cảnh, nguồn lực, lịch trình, tiêu chí và giao tiếp báo cáo. Chi tiết dòng code sửa đổi từng commit thuộc về hệ thống quản lý mã nguồn/cấu hình (Git/CM).",
    "mnemonic": "Test Plan = Chiến lược, Phạm vi, Rủi ro, Lịch, Tiêu chí; KHÔNG chứa diff code."
  },
  {
    "id": "e24_c5_02",
    "chapter": 5,
    "section": "5.1.2",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một kiểm thử viên tham gia sâu vào việc định nghĩa quy trình CI/CD, xây dựng hạ tầng môi trường kiểm thử tự động và hỗ trợ Dev viết kiểm thử thành phần trên Sprint. Đóng góp này phản ánh đúng mục nào trong chương 5?",
    "options": [
      "A. Hoạt động thanh tra chính thức (Inspection) cho tài liệu hợp đồng thương mại",
      "B. Quy trình đóng băng thay đổi khẩn cấp trong quản lý cấu hình dự án",
      "C. Vai trò hỗ trợ kiểm thử của Tester trong môi trường DevOps/Agile (mục 5.1.2)",
      "D. Kỹ thuật ngoại suy rủi ro dự án dựa trên tỷ lệ lỗi của các năm tài chính cũ"
    ],
    "correct": 2,
    "explanation": "Mục 5.1.2 nhấn mạnh sự đóng góp của kiểm thử viên trong việc lập kế hoạch lặp/phát hành (iteration and release planning), tham gia thảo luận User Story, xác định rủi ro, thiết kế testability và hỗ trợ tích hợp kiểm thử vào CI/CD.",
    "mnemonic": "Tester trong Agile/DevOps = Tham gia từ lập kế hoạch Sprint, phân tích rủi ro đến CI/CD."
  },
  {
    "id": "e24_c5_03",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K3",
    "difficulty": "normal",
    "scenario": "Đội dự án sử dụng Ước lượng 3 điểm (Three-point estimation) cho gói kiểm thử bảo mật với các con số: Lạc quan nhất O = 12 giờ, Khả dĩ nhất M = 21 giờ, Bi quan nhất P = 42 giờ. Giá trị ước lượng kỳ vọng E và độ lệch chuẩn SD lần lượt là:",
    "options": [
      "A. E = 23 giờ; SD = 5 giờ",
      "B. E = 21 giờ; SD = 5 giờ",
      "C. E = 25 giờ; SD = 5 giờ",
      "D. E = 23 giờ; SD = 6 giờ"
    ],
    "correct": 0,
    "explanation": "E = (O + 4M + P) / 6 = (12 + 4×21 + 42) / 6 = (12 + 84 + 42) / 6 = 138 / 6 = 23 giờ. SD = (P - O) / 6 = (42 - 12) / 6 = 30 / 6 = 5 giờ. (Lưu ý trung bình cộng (12+21+42)/3 = 25 là bẫy!).",
    "mnemonic": "Tránh bẫy chia 3: luôn dùng E = (O + 4M + P) / 6 và SD = (P - O) / 6."
  },
  {
    "id": "e24_c5_04",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Sau 3 Sprint đầu tiên, nhóm đo được tốc độ trung bình mỗi Sprint hoàn thành kiểm thử 18 Story Point với 2 kiểm thử viên. Dựa vào xu hướng thực tế đó của CHÍNH dự án hiện tại, Test Manager ước lượng 90 Story Point còn lại cần khoảng 5 Sprint. Đây là kỹ thuật ước lượng nào?",
    "options": [
      "A. Ngoại suy (Extrapolation) dựa trên dữ liệu đo được từ dự án hiện tại",
      "B. Ước lượng dựa trên tỷ lệ lịch sử (Estimation based on ratios)",
      "C. Wideband Delphi thông qua buổi Planning Poker lặp lại nhiều vòng",
      "D. Ước lượng 3 điểm (Three-point estimation) dựa trên phân phối Beta"
    ],
    "correct": 0,
    "explanation": "Khác với Ratios (dùng tỷ lệ từ các dự án TRƯỚC ĐÂY/chuẩn ngành), Ngoại suy (Extrapolation) thu thập số liệu càng sớm càng tốt trong CHÍNH dự án hiện tại để dự phóng nỗ lực cho phần công việc còn lại.",
    "mnemonic": "Dữ liệu dự án CŨ = Ratios; Xu hướng dự án HIỆN TẠI = Extrapolation."
  },
  {
    "id": "e24_c5_05",
    "chapter": 5,
    "section": "5.1.5",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Bốn ca kiểm thử có độ ưu tiên theo yêu cầu giảm dần: TC-A (Rất cao), TC-B (Cao), TC-C (Trung bình), TC-D (Thấp). Ràng buộc phụ thuộc: TC-A cần kết quả từ TC-C; TC-C cần kết quả từ TC-D; TC-B không phụ thuộc ai. Thứ tự thực thi hợp lý nhất để ưu tiên cao nhất sớm nhất là gì?",
    "options": [
      "A. TC-D -> TC-C -> TC-A -> TC-B",
      "B. TC-A -> TC-B -> TC-C -> TC-D",
      "C. TC-B -> TC-C -> TC-D -> TC-A",
      "D. TC-B -> TC-D -> TC-C -> TC-A"
    ],
    "correct": 3,
    "explanation": "Xét ràng buộc: TC-A chỉ chạy được sau chuỗi D -> C -> A. Còn TC-B không bị chặn nên có thể chạy ngay đầu tiên (độ ưu tiên Cao), sau đó chạy chuỗi phụ thuộc D -> C -> A để hoàn thành TC-A sớm nhất có thể. Do đó: TC-B -> TC-D -> TC-C -> TC-A (chạy D có ưu tiên Thấp trước B là chưa tối ưu bằng!).",
    "mnemonic": "Chạy ca ưu tiên cao không phụ thuộc trước (B), rồi mở khóa chuỗi phụ thuộc (D→C→A)."
  },
  {
    "id": "e24_c5_06",
    "chapter": 5,
    "section": "5.1.7",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong mô hình 4 Góc phần tư kiểm thử (Testing Quadrants), các bài kiểm thử bảo mật (Security testing), kiểm thử hiệu năng tải cao (Load testing) và kiểm thử khả năng mở rộng thuộc góc phần tư nào?",
    "options": [
      "A. Q3 — Hướng nghiệp vụ, phản biện sản phẩm",
      "B. Q1 — Hướng công nghệ, hỗ trợ nhóm phát triển",
      "C. Q4 — Hướng công nghệ, phản biện sản phẩm",
      "D. Q2 — Hướng nghiệp vụ, hỗ trợ nhóm phát triển"
    ],
    "correct": 2,
    "explanation": "Góc phần tư Q4 (Technology-facing, Critique the product) chứa các kiểm thử phi chức năng đòi hỏi công cụ kỹ thuật chuyên dụng như hiệu năng, tải, độ tin cậy, bảo mật và khả năng tương thích.",
    "mnemonic": "Q4 = Công nghệ + Phản biện = Hiệu năng, Tải, Bảo mật (cần công cụ)."
  },
  {
    "id": "e24_c5_07",
    "chapter": 5,
    "section": "5.2.2",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Hai chuyên gia kiểm thử của dự án bị điều động khẩn cấp sang hỗ trợ một hợp đồng khác trong 3 tuần khiến tiến độ kiểm thử có nguy cơ trễ hạn phát hành. Đây là loại rủi ro nào?",
    "options": [
      "A. Rủi ro bảo mật ứng dụng người dùng cuối (Product security risk)",
      "B. Rủi ro dự án (Project risk) liên quan đến nhân sự và lịch trình",
      "C. Rủi ro phi chức năng về hiệu năng của máy chủ triển khai",
      "D. Rủi ro chất lượng chức năng sản phẩm (Product functional risk)"
    ],
    "correct": 1,
    "explanation": "Thiếu hụt nhân sự, trễ lịch trình, cắt giảm ngân sách hay chậm bàn giao môi trường là Rủi ro dự án (Project risk) — tác động đến tiến độ và năng lực thực hiện dự án chứ không trực tiếp là khiếm khuyết trong sản phẩm.",
    "mnemonic": "Nhân sự / Ngân sách / Tiến độ / Môi trường = Project Risk."
  },
  {
    "id": "e24_c5_08",
    "chapter": 5,
    "section": "5.3.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một nhóm sắp đóng đợt phát hành nhưng phát hiện vẫn còn 2 khiếm khuyết mức nghiêm trọng vừa (Medium) đã được khách hàng chấp nhận tạm hoãn sang bản vá sau. Tài liệu nào nên ghi rõ các khiếm khuyết tồn đọng và rủi ro còn lại (residual risks) này?",
    "options": [
      "A. Danh sách câu hỏi dùng trong buổi họp cải tiến quy trình hằng tuần",
      "B. Báo cáo hoàn tất kiểm thử (Test completion report) của đợt phát hành",
      "C. Biểu đồ Burndown của Sprint đầu tiên trong giai đoạn phân tích yêu cầu",
      "D. Tài liệu kế hoạch kiểm thử đơn vị (Unit test plan) của các lập trình viên"
    ],
    "correct": 1,
    "explanation": "Mục 5.3.2 nêu rõ Báo cáo hoàn tất kiểm thử (Test completion report) tổng hợp kết quả kiểm thử, so sánh với kế hoạch, liệt kê các thay đổi, lỗi chưa giải quyết (defects prevented/deferred), rủi ro tồn đọng (residual risks) và bài học kinh nghiệm.",
    "mnemonic": "Lỗi hoãn lại & Rủi ro còn sót => Phải nêu rõ trong Test Completion Report."
  },
  {
    "id": "e24_c5_09",
    "chapter": 5,
    "section": "5.5",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Lỗi chính tả tên thương hiệu xuất hiện ngay giữa màn hình trang chủ công khai trước ngày chiến dịch truyền thông toàn quốc. Xét theo cách phân biệt chuẩn giữa Mức độ nghiêm trọng (Severity) và Độ ưu tiên (Priority), đánh giá nào là hợp lý NHẤT?",
    "options": [
      "A. Mức độ nghiêm trọng (Severity) thấp, Độ ưu tiên (Priority) cao",
      "B. Mức độ nghiêm trọng (Severity) cao, Độ ưu tiên (Priority) thấp",
      "C. Cả Mức độ nghiêm trọng và Độ ưu tiên đều bắt buộc ở mức rất thấp",
      "D. Không cần lập báo cáo lỗi vì đây không phải hỏng hóc chức năng"
    ],
    "correct": 0,
    "explanation": "Lỗi chính tả không làm hỏng chức năng hay mất dữ liệu nên Severity (tác động kỹ thuật) thấp, nhưng vì ảnh hưởng lớn đến uy tín thương hiệu ngay sát ngày ra mắt nên Priority (mức khẩn cấp cần sửa theo kinh doanh) rất cao.",
    "mnemonic": "Severity = Hỏng nặng cỡ nào (kỹ thuật); Priority = Cần sửa gấp cỡ nào (kinh doanh)."
  },
  {
    "id": "e24_c6_01",
    "chapter": 6,
    "section": "6.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Một công cụ kiểm thử cho phép kiểm thử viên chụp ảnh đối tượng, tự động chạy lại các kịch bản hồi quy và đo xem bao nhiêu phần trăm câu lệnh cùng nhánh điều kiện trong mã nguồn đã được thực thi. Nhóm công cụ nào đang được mô tả?",
    "options": [
      "A. Công cụ phân tích tĩnh và kiểm tra quy chuẩn định dạng mã nguồn",
      "B. Công cụ mô phỏng tải hiệu năng và rà quét lỗ hổng bảo mật mạng",
      "C. Công cụ quản lý yêu cầu và theo dõi vòng đời khiếm khuyết",
      "D. Công cụ thực thi kiểm thử và đo độ bao phủ (Test execution & coverage tools)"
    ],
    "correct": 3,
    "explanation": "Theo mục 6.1, nhóm Test execution and coverage tools tự động hóa việc thực thi các kịch bản kiểm thử và đo lường các mức độ bao phủ (statement, branch coverage) đạt được trong lúc chạy.",
    "mnemonic": "Chạy tự động + Đo % câu lệnh/nhánh khi chạy = Test Execution & Coverage Tools."
  },
  {
    "id": "e24_c6_02",
    "chapter": 6,
    "section": "6.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Tổ chức quyết định mua bộ công cụ tự động hóa giao diện đắt tiền và kỳ vọng cắt giảm 80% nhân sự kiểm thử ngay tháng đầu tiên. Ba tháng sau, đội ngũ bỏ dở vì kịch bản liên tục hỏng mỗi khi giao diện đổi nhẹ. Bài học rút ra là gì?",
    "options": [
      "A. Tự động hóa giao diện không bao giờ nên được dùng cho các bài kiểm thử hồi quy",
      "B. Nên thuê thêm nhân viên thủ công chỉ để ghi chép lại kết quả lỗi của công cụ",
      "C. Cần thực tế về lợi ích và dự trù kỹ chi phí xây dựng, bảo trì kịch bản tự động",
      "D. Giải pháp tốt nhất là tắt hoàn toàn các khẳng định kiểm tra (assertions) bị lỗi"
    ],
    "correct": 2,
    "explanation": "Mục 6.2 cảnh báo rủi ro kỳ vọng phi thực tế vào công cụ và đánh giá thấp nỗ lực bảo trì (maintenance) liên tục đối với kịch bản kiểm thử tự động khi phần mềm tiến hóa.",
    "mnemonic": "Lập ngân sách Automation phải tính cả chi phí Bảo trì + Đào tạo kỹ năng."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
