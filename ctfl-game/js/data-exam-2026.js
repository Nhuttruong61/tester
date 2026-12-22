/**
 * ĐỀ THI THỬ ISTQB CTFL v4.0.1 — NĂM 2026 (Cấp 5/6: Rất Khó — Đa Bẫy & Kết Hợp)
 * Ma trận chuẩn: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2 (Tổng: 40 câu)
 * Phân bổ đáp án đúng A/B/C/D đều 10/10/10/10 (25%).
 */
(function (global) {
  'use strict';

  global.CTFL_QUESTIONS_EXAM_2026 = [
  {
    "id": "e26_c1_01",
    "chapter": 1,
    "section": "1.1.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 mệnh đề về mục tiêu kiểm thử theo mục 1.1.1:\n(I) Kiểm thử luôn bao gồm việc thực thi mã nguồn động trên môi trường Staging.\n(II) Kiểm thử cung cấp thông tin khách quan cho các bên liên quan ra quyết định.\n(III) Kiểm thử nhằm xác minh yêu cầu đã quy định và thẩm định nhu cầu người dùng.\n(IV) Kiểm thử có trách nhiệm chẩn đoán nguyên nhân gốc rễ và trực tiếp sửa mã nguồn.\nTổ hợp nào gồm các mệnh đề ĐÚNG?",
    "options": [
      "A. Chỉ (II) và (III)",
      "B. (I), (II) và (III)",
      "C. (II), (III) và (IV)",
      "D. Chỉ (I) và (II)"
    ],
    "correct": 0,
    "explanation": "(I) sai vì kiểm thử gồm cả kiểm thử tĩnh không chạy code. (IV) sai vì chẩn đoán nguyên nhân và sửa mã nguồn là Debugging. Chỉ (II) và (III) đúng chuẩn mục 1.1.1.",
    "mnemonic": "Kiểm thử ≠ Chỉ chạy động; Kiểm thử ≠ Sửa code (Debugging)."
  },
  {
    "id": "e26_c1_02",
    "chapter": 1,
    "section": "1.2.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Phát biểu nào sau đây thể hiện ĐÚNG vai trò ĐÓNG GÓP GIÁN TIẾP của kiểm thử đối với sự thành công của dự án?",
    "options": [
      "A. Cung cấp số liệu đánh giá chất lượng trực tiếp giúp lãnh đạo quyết định phát hành",
      "B. Giúp phát hiện khiếm khuyết để đội phát triển sửa, nâng chất lượng đối tượng test",
      "C. Đảm bảo phần mềm được xuất xưởng sớm hơn so với kế hoạch khi cắt bỏ mọi kiểm thử",
      "D. Thay thế hoàn toàn vai trò của quản lý sản phẩm trong việc định nghĩa yêu cầu mới"
    ],
    "correct": 1,
    "explanation": "Mục 1.2.1 phân biệt tinh vi: TRỰC TIẾP = đánh giá chất lượng đối tượng kiểm thử ở các giai đoạn SDLC; GIÁN TIẾP = tạo ra đối tượng chất lượng cao hơn nhờ phát hiện defect để hoạt động debugging loại bỏ chúng (lựa chọn cung cấp số liệu quyết định phát hành là đóng góp TRỰC TIẾP — bẫy đảo chiều!).",
    "mnemonic": "Trực tiếp = Đánh giá chất lượng; Gián tiếp = Tìm lỗi để sửa làm sản phẩm tốt hơn."
  },
  {
    "id": "e26_c1_03",
    "chapter": 1,
    "section": "1.3.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Hãy ghép từng tình huống thực tế (1-4) với nguyên lý kiểm thử phù hợp (a-d):\n1. 80% lỗi nghiêm trọng nằm ở 2 mô-đun cốt lõi.\n2. Giao diện đẹp, 0 lỗi theo đặc tả nhưng khách hàng vẫn rời bỏ.\n3. Kiểm thử phần mềm máy bay khắt khe hơn web tin tức nội bộ.\n4. Đầu vào có 30 trường nên không thể thử hết mọi tổ hợp.",
    "options": [
      "A. 1b - 2c - 3d - 4a (a:Vét cạn, b:Phân cụm, c:Ngữ cảnh, d:Ảo tưởng)",
      "B. 1d - 2b - 3c - 4a (a:Vét cạn, b:Phân cụm, c:Ngữ cảnh, d:Ảo tưởng)",
      "C. 1b - 2d - 3c - 4a (a:Vét cạn, b:Phân cụm, c:Ngữ cảnh, d:Ảo tưởng)",
      "D. 1a - 2c - 3b - 4d (a:Vét cạn, b:Phân cụm, c:Ngữ cảnh, d:Ảo tưởng)"
    ],
    "correct": 2,
    "explanation": "1 = Phân cụm lỗi (b); 2 = Ảo tưởng không có lỗi (d); 3 = Phụ thuộc ngữ cảnh (c); 4 = Không thể kiểm thử vét cạn (a). Tổ hợp đúng là 1b - 2d - 3c - 4a.",
    "mnemonic": "80/20=Phân cụm | 0 bug vẫn fail=Ảo tưởng | Máy bay≠Web=Ngữ cảnh | Quá nhiều tổ hợp=Vét cạn."
  },
  {
    "id": "e26_c1_04",
    "chapter": 1,
    "section": "1.4.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét danh sách các sản phẩm kiểm thử (testware):\n(I) Báo cáo khiếm khuyết (Defect reports)\n(II) Dữ liệu kiểm thử đã tạo sẵn (Test data)\n(III) Các điều kiện kiểm thử ưu tiên hóa (Test conditions)\n(IV) Lịch trình thực thi kiểm thử (Test execution schedule)\nCác testware nào là đầu ra chính của hoạt động 'Triển khai kiểm thử' (Test implementation)?",
    "options": [
      "A. Chỉ (I), (II) và (IV)",
      "B. Chỉ (II), (III) và (IV)",
      "C. Chỉ (I) và (III)",
      "D. Chỉ (II) và (IV)"
    ],
    "correct": 3,
    "explanation": "Theo mục 1.4.3: (I) Defect reports thuộc Test execution; (III) Test conditions thuộc Test analysis; còn (II) Test data và (IV) Test execution schedule là đầu ra điển hình của Test implementation.",
    "mnemonic": "Implementation = Procedures + Suites + Scripts + Test Data + Execution Schedule."
  },
  {
    "id": "e26_c1_05",
    "chapter": 1,
    "section": "1.4.4",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong buổi kiểm toán tuân thủ tiêu chuẩn an toàn, kiểm toán viên cần chứng minh rằng mọi yêu cầu bảo mật đều có ít nhất một ca kiểm thử đã thực thi và có báo cáo kết quả tương ứng. Cơ chế nào trực tiếp chứng minh điều này?",
    "options": [
      "A. Lập kế hoạch kiểm thử theo kỹ thuật ước lượng dựa trên tỷ lệ dự án cũ",
      "B. Duy trì khả năng truy vết hai chiều giữa cơ sở kiểm thử, ca test và kết quả",
      "C. Thực hiện kiểm thử thăm dò tự do không ghi chép điều lệ hay nhật ký phiên",
      "D. Chỉ sử dụng bộ kịch bản tự động UI để thay thế toàn bộ quy trình kiểm thử tĩnh"
    ],
    "correct": 1,
    "explanation": "Khả năng truy vết (Traceability) liên kết trực tiếp từng yêu cầu (test basis) ↔ test conditions ↔ test cases ↔ test results ↔ defects, giúp chứng minh độ bao phủ và vượt qua kiểm toán (audits).",
    "mnemonic": "Chứng minh bao phủ yêu cầu khi Audit => Ma trận Truy vết (Traceability)."
  },
  {
    "id": "e26_c1_06",
    "chapter": 1,
    "section": "1.4.5",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong một tổ chức linh hoạt (Agile), ai có thể đảm nhận vai trò 'Quản lý kiểm thử' (Test management role) thay vì chỉ một chức danh Test Manager cố định?",
    "options": [
      "A. Chỉ duy nhất giám đốc nhân sự hoặc kế toán trưởng của tổ chức dự án",
      "B. Chỉ bắt buộc thuộc về nhân viên kiểm thử độc lập của bên thứ ba thuê ngoài",
      "C. Một thành viên nhóm, cả nhóm chia sẻ hoặc Scrum Master/Product Owner tùy bối cảnh",
      "D. Tuyệt đối không ai được đảm nhận vai trò này trong các dự án theo Agile"
    ],
    "correct": 2,
    "explanation": "Mục 1.4.5 nhấn mạnh 'Test management' là một VAI TRÒ (role), không nhất thiết là chức danh cố định: trong Agile có thể do nhóm tự chia sẻ, hoặc một chuyên gia/PO/Scrum Master/PM thực hiện tùy ngữ cảnh.",
    "mnemonic": "Test Management là VAI TRÒ (có thể chia sẻ), KHÔNG nhất thiết phải là chức danh!"
  },
  {
    "id": "e26_c1_07",
    "chapter": 1,
    "section": "1.5.1",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Tập hợp nào sau đây chứa ĐÚNG các kỹ năng chung (generic skills) hữu ích cho kiểm thử viên được nêu trong mục 1.5.1?",
    "options": [
      "A. Thiết kế đồ họa quảng cáo, thương lượng hợp đồng thuê ngoài và bán hàng trực tiếp",
      "B. Độc lập tuyệt đối, tránh giao tiếp trực tiếp và phủ quyết mọi quyết định thiết kế",
      "C. Lập trình hợp ngữ tầng nhân, quản trị phần cứng mạng và kế toán kiểm toán",
      "D. Giao tiếp, tư duy phản biện, tỉ mỉ chi tiết, hiểu nghiệp vụ và làm việc nhóm"
    ],
    "correct": 3,
    "explanation": "Mục 1.5.1 liệt kê: kiến thức kiểm thử, sự tỉ mỉ/chú ý chi tiết, kỹ năng giao tiếp tốt, tư duy phân tích/phản biện/sáng tạo, kiến thức kỹ thuật và hiểu biết lĩnh vực nghiệp vụ (domain knowledge).",
    "mnemonic": "Kỹ năng Tester: Kiểm thử + Tỉ mỉ + Giao tiếp + Phản biện + Kỹ thuật + Nghiệp vụ."
  },
  {
    "id": "e26_c1_08",
    "chapter": 1,
    "section": "1.5.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Hãy sắp xếp các mức độ độc lập trong kiểm thử từ THẤP NHẤT đến CAO NHẤT theo mục 1.5.3:\n(1) Kiểm thử viên nằm trong cùng nhóm phát triển.\n(2) Chính lập trình viên tự kiểm thử mã do mình viết.\n(3) Nhóm kiểm thử chuyên trách độc lập thuộc cùng tổ chức.\n(4) Kiểm thử viên thuộc tổ chức bên ngoài (third-party).",
    "options": [
      "A. (2) -> (1) -> (3) -> (4)",
      "B. (1) -> (2) -> (3) -> (4)",
      "C. (2) -> (3) -> (1) -> (4)",
      "D. (1) -> (3) -> (2) -> (4)"
    ],
    "correct": 0,
    "explanation": "Thứ tự độc lập tăng dần chuẩn mục 1.5.3: thấp nhất = chính tác giả tự test (2) → đồng nghiệp/tester trong cùng nhóm (1) → nhóm test độc lập nội bộ (3) → kiểm thử viên bên ngoài tổ chức (4).",
    "mnemonic": "Tự test (thấp) -> Trong nhóm -> Độc lập nội bộ -> Bên thứ 3 (cao nhất)."
  },
  {
    "id": "e26_c2_01",
    "chapter": 2,
    "section": "2.1.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 mệnh đề về tác động của mô hình SDLC đến kiểm thử:\n(I) Trong mô hình tuần tự, kiểm thử viên không thể tham gia duyệt tài liệu yêu cầu.\n(II) Trong mô hình lặp/tăng trưởng, cần tài liệu hóa nhẹ nhưng tăng kiểm thử hồi quy.\n(III) Chọn mô hình SDLC phù hợp ảnh hưởng trực tiếp tới thời điểm và mức độ chính thức của kiểm thử.\n(IV) Trong Agile, mọi hoạt động kiểm thử chỉ diễn ra duy nhất ở Sprint cuối cùng trước khi phát hành.\nTổ hợp nào ĐÚNG?",
    "options": [
      "A. (II), (III) và (IV)",
      "B. Chỉ (I) và (IV)",
      "C. Chỉ (II) và (III)",
      "D. (I), (II) và (III)"
    ],
    "correct": 2,
    "explanation": "(I) sai vì mô hình tuần tự vẫn làm kiểm thử tĩnh/review yêu cầu sớm được. (IV) sai vì Agile kiểm thử liên tục mỗi Sprint. (II) và (III) đúng chuẩn mục 2.1.1.",
    "mnemonic": "Tuần tự vẫn review sớm được; Agile kiểm thử mỗi Sprint, không dồn cuối."
  },
  {
    "id": "e26_c2_02",
    "chapter": 2,
    "section": "2.1.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Mục tiêu nào KHÔNG phải lợi ích trực tiếp của cách tiếp cận Shift-Left (mục 2.1.3)?",
    "options": [
      "A. Cải thiện hiểu biết chung giữa nghiệp vụ, lập trình viên và kiểm thử viên",
      "B. Giảm chi phí sửa lỗi nhờ phát hiện khiếm khuyết sớm hơn trong vòng đời dự án",
      "C. Tăng tốc phản hồi chất lượng và ngăn ngừa lỗi yêu cầu lọt xuống giai đoạn code",
      "D. Đảm bảo giảm ngay 100% chi phí đào tạo và chuẩn bị ban đầu cho toàn bộ nhóm"
    ],
    "correct": 3,
    "explanation": "Mục 2.1.3 chỉ rõ Shift-Left thậm chí đòi hỏi ĐẦU TƯ thêm thời gian, nỗ lực và đào tạo ban đầu (để học review sớm, TDD/BDD, CI static analysis) rồi mới tiết kiệm lớn về sau — không bao giờ giảm 100% chi phí đào tạo ban đầu!",
    "mnemonic": "Shift-Left tốn đầu tư ban đầu để lãi lớn về sau, KHÔNG miễn phí đào tạo!"
  },
  {
    "id": "e26_c2_03",
    "chapter": 2,
    "section": "2.1.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Đội phát triển đang chuyển sang mô hình DevOps. Thách thức tiềm ẩn nào được đề cập trong mục 2.1.4 cần chuẩn bị trước?",
    "options": [
      "A. Chi phí thiết lập và bảo trì đường ống CI/CD cùng hạ tầng môi trường tự động",
      "B. Không thể thực hiện bất kỳ kiểm thử hồi quy nào sau khi triển khai tự động",
      "C. Bắt buộc phải tách biệt nhóm kiểm thử sang làm việc độc lập ngoài quy trình DevOps",
      "D. Không còn khả năng chạy kiểm thử phi chức năng hoặc phân tích tĩnh mã nguồn"
    ],
    "correct": 0,
    "explanation": "Mục 2.1.4 nêu rõ các thách thức của DevOps gồm: định nghĩa và thiết lập đường ống giao hàng (delivery pipeline), giới thiệu và bảo trì công cụ CI/CD, cùng chi phí đầu tư thiết lập và duy trì kiểm thử tự động.",
    "mnemonic": "Thách thức DevOps = Dựng Pipeline + Công cụ CI/CD + Chi phí bảo trì Auto Test."
  },
  {
    "id": "e26_c2_04",
    "chapter": 2,
    "section": "2.2.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Cặp ghép nào giữa tình huống kiểm thử và cấp độ/hình thức kiểm thử là CHÍNH XÁC?",
    "options": [
      "A. Kiểm tra giao tiếp giữa class AuthService và lớp Cache nội bộ -> System Integration",
      "B. Kiểm tra khôi phục sao lưu DB trước khi lên thật bởi đội Ops -> Operational Acceptance",
      "C. Kiểm tra một hàm tính chiết khấu bằng mock đối tượng phụ thuộc -> System Testing",
      "D. Khách hàng thật thử nghiệm app tại văn phòng công ty khách -> Alpha Testing"
    ],
    "correct": 1,
    "explanation": "AuthService↔Cache nội bộ là Component Integration; hàm cô lập dùng mock là Component/Unit; khách hàng thử tại văn phòng khách là Beta (Alpha là tại nhà phát triển). Đội Ops kiểm tra sao lưu/khôi phục DB là đúng chuẩn Operational Acceptance (OAT)!",
    "mnemonic": "Ops test Backup/Restore = OAT | Class↔Class = Comp Integ | Nhà Khách = Beta."
  },
  {
    "id": "e26_c2_05",
    "chapter": 2,
    "section": "2.2.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Phát biểu nào sau đây về mối quan hệ giữa Cấp độ kiểm thử (Test levels) và Loại kiểm thử (Test types) là ĐÚNG?",
    "options": [
      "A. Kiểm thử chức năng không bao giờ được dùng tại cấp độ Tích hợp thành phần",
      "B. Kiểm thử phi chức năng chỉ có thể chạy ở cấp độ Hệ thống và Chấp nhận cuối",
      "C. Kiểm thử hộp trắng chỉ tồn tại duy nhất ở cấp độ Kiểm thử thành phần (Unit)",
      "D. Cả 4 loại test (chức năng, phi chức năng, hộp đen, hộp trắng) đều áp dụng ở mọi cấp độ"
    ],
    "correct": 3,
    "explanation": "Mục 2.2.2 nhấn mạnh cả Functional, Non-functional, Black-box và White-box đều có thể áp dụng ở TẤT CẢ các cấp độ kiểm thử (ví dụ đo hiệu năng 1 hàm ở Component, hay kiểm thử cấu trúc API ở System Integration).",
    "mnemonic": "4 loại test (Func/Non-func/Black/White) áp dụng được ở MỌI cấp độ!"
  },
  {
    "id": "e26_c2_06",
    "chapter": 2,
    "section": "2.2.3",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Lý do nào khiến Kiểm thử hồi quy (Regression testing) là ứng cử viên hàng đầu cho tự động hóa kiểm thử?",
    "options": [
      "A. Vì bộ kiểm thử hồi quy thường phải chạy lặp lại nhiều lần sau mỗi thay đổi mã nguồn",
      "B. Vì kiểm thử hồi quy chỉ cần chạy duy nhất một lần trước khi đóng ngừng hệ thống cũ",
      "C. Vì kiểm thử hồi quy không bao giờ cần phải cập nhật khi nghiệp vụ sản phẩm thay đổi",
      "D. Vì kiểm thử hồi quy chỉ tập trung xác nhận đúng một khiếm khuyết vừa được vá xong"
    ],
    "correct": 0,
    "explanation": "Mục 2.2.3 giải thích do bộ kiểm thử hồi quy được thực thi lặp đi lặp lại mỗi khi có bản sửa đổi/cập nhật (và phình to theo thời gian), nên tự động hóa hồi quy giúp tiết kiệm thời gian và phản hồi nhanh.",
    "mnemonic": "Chạy lặp lại liên tục => Regression Test là ứng viên số 1 cho Automation."
  },
  {
    "id": "e26_c3_01",
    "chapter": 3,
    "section": "3.2.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Ghép đúng các hoạt động của quy trình duyệt (1-4) với đầu ra/nhiệm vụ chính (a-d):\n1. Lập kế hoạch (Planning)\n2. Duyệt cá nhân (Individual review)\n3. Giao tiếp & phân tích\n4. Sửa lỗi & báo cáo",
    "options": [
      "A. 1c - 2a - 3b - 4d (a:ghi bất thường cá nhân, b:đóng lỗi & metrics, c:phạm vi/exit criteria, d:thảo luận phân loại)",
      "B. 1c - 2a - 3d - 4b (a:ghi bất thường cá nhân, b:đóng lỗi & metrics, c:phạm vi/exit criteria, d:thảo luận phân loại)",
      "C. 1a - 2c - 3d - 4b (a:ghi bất thường cá nhân, b:đóng lỗi & metrics, c:phạm vi/exit criteria, d:thảo luận phân loại)",
      "D. 1c - 2d - 3a - 4b (a:ghi bất thường cá nhân, b:đóng lỗi & metrics, c:phạm vi/exit criteria, d:thảo luận phân loại)"
    ],
    "correct": 1,
    "explanation": "1. Planning = xác định phạm vi, mục tiêu, exit criteria (c); 2. Individual review = tự đọc và ghi bất thường (a); 3. Communication & analysis = họp phân tích, phân loại lỗi & quyết định trạng thái (d); 4. Fixing & reporting = sửa lỗi, xác nhận và báo cáo metrics (b).",
    "mnemonic": "1.Plan(Phạm vi) -> 3.Cá nhân(Ghi lỗi) -> 4.Họp(Phân loại) -> 5.Sửa & Báo cáo."
  },
  {
    "id": "e26_c3_02",
    "chapter": 3,
    "section": "3.2.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong một buổi Thanh tra (Inspection) chính thức, hành vi nào sau đây VI PHẠM quy tắc vai trò của ISTQB CTFL v4.0.1?",
    "options": [
      "A. Quản lý (Manager) quyết định phạm vi cần thanh tra và phê duyệt phân bổ thời gian",
      "B. Thư ký (Scribe) ghi chép đầy đủ các điểm bất thường và quyết định trong buổi họp",
      "C. Tác giả (Author) kiêm luôn vai trò Trưởng nhóm duyệt (Review Leader) và Thư ký",
      "D. Điều phối viên (Moderator) tạm ngắt tranh luận kéo dài để đảm bảo tiến độ buổi họp"
    ],
    "correct": 2,
    "explanation": "Theo mục 3.2.4, trong Inspection, Tác giả (Author) TUYỆT ĐỐI KHÔNG được đảm nhận vai trò Review Leader (hoặc Moderator), Reader hay Scribe để đảm bảo tính khách quan.",
    "mnemonic": "Trong Inspection: Author CẤM làm Review Leader / Reader / Scribe!"
  },
  {
    "id": "e26_c3_03",
    "chapter": 3,
    "section": "3.2.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 đặc điểm của loại hình duyệt:\n(I) Luôn do Tác giả (Author) dẫn dắt chính.\n(II) Không bắt buộc phải theo quy trình chính thức định sẵn.\n(III) Mục tiêu chính thường là tìm lỗi nhanh, không cần thu thập số liệu.\n(IV) Có thể dùng hình thức hai đồng nghiệp ngồi duyệt chéo (buddy check).\nCác đặc điểm (II), (III) và (IV) mô tả chính xác nhất loại hình nào?",
    "options": [
      "A. Duyệt không chính thức (Informal review)",
      "B. Duyệt dẫn dắt (Walkthrough)",
      "C. Thanh tra chính thức (Inspection)",
      "D. Duyệt kỹ thuật (Technical review)"
    ],
    "correct": 0,
    "explanation": "Duyệt không chính thức (Informal review) không tuân thủ quy trình định nghĩa cứng, không cần xuất biên bản chính thức, thường dùng buddy check/pair review để phát hiện lỗi nhanh và rẻ. Walkthrough mới luôn do Author dẫn dắt (mệnh đề I).",
    "mnemonic": "Buddy check / Không quy trình cứng / Không metrics = Informal Review."
  },
  {
    "id": "e26_c3_04",
    "chapter": 3,
    "section": "3.1.3",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Loại lỗi nào sau đây thường KHÓ phát hiện nhất nếu chỉ dựa vào Kiểm thử tĩnh mà không chạy Kiểm thử động?",
    "options": [
      "A. Tài liệu yêu cầu mâu thuẫn giữa phần thanh toán và phần hoàn tiền đơn hàng",
      "B. Biến khai báo sai quy chuẩn đặt tên và thiếu chú thích đầu hàm theo quy định",
      "C. Hệ thống giảm hiệu năng đột ngột sau 12 giờ chạy liên tục do tranh chấp khóa DB",
      "D. Đoạn mã thừa (dead code) không bao giờ có luồng điều khiển nào chạm tới"
    ],
    "correct": 2,
    "explanation": "Các lỗi phụ thuộc môi trường vận hành, tải thực tế, tranh chấp khóa DB (deadlock/contention) hay rò rỉ tài nguyên qua thời gian dài khó lộ rõ chỉ qua đọc tĩnh, mà cần kiểm thử động (đặc biệt load/soak testing).",
    "mnemonic": "Tranh chấp DB / Timeout / Memory leak theo thời gian => Sở trường Kiểm thử Động."
  },
  {
    "id": "e26_c4_01",
    "chapter": 4,
    "section": "4.2.1",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Form đăng ký gồm 2 trường độc lập: Tuổi (hợp lệ: 18–65; <18 lỗi; >65 lỗi) và Mã quốc gia (hợp lệ: 'VN' hoặc 'US'; khác lỗi). Để đạt 100% bao phủ phân vùng tương đương (EP) bao gồm CẢ hợp lệ và không hợp lệ mà TRÁNH che khuất lỗi (defect masking), số ca kiểm thử TỐI THIỂU cần dùng là bao nhiêu?",
    "options": [
      "A. 4 ca kiểm thử",
      "B. 5 ca kiểm thử",
      "C. 6 ca kiểm thử",
      "D. 3 ca kiểm thử"
    ],
    "correct": 1,
    "explanation": "Phân tích cẩn thận! Tuổi có 1 vùng hợp lệ [18..65] và 2 vùng không hợp lệ (<18, >65). Mã QG có 2 vùng hợp lệ ('VN', 'US') và 1 vùng không hợp lệ (khác). Ghép vùng hợp lệ trước: Ca 1=(25,'VN'), Ca 2=(30,'US') — đã phủ đủ 3 vùng hợp lệ! Sau đó tách RIÊNG 3 vùng không hợp lệ (mỗi ca chỉ 1 lỗi để tránh che khuất lỗi): Ca 3=(15,'VN'), Ca 4=(70,'VN'), Ca 5=(25,'JP'). Tổng cộng = 5 ca kiểm thử tối thiểu!",
    "mnemonic": "Hợp lệ được GỘP chung (max số vùng hợp lệ = 2); Không hợp lệ phải TÁCH RIÊNG (+3) = 5!"
  },
  {
    "id": "e26_c4_02",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Một ứng dụng y tế nhận chỉ số nồng độ đường huyết (số thập phân 1 chữ số sau dấu phẩy, bước nhảy 0.1) hợp lệ trong đoạn [3.9, 6.4] mmol/L. Giá trị < 3.9 là Hạ đường huyết; > 6.4 là Tăng đường huyết. Bộ giá trị nào đạt ĐÚNG 100% 3-value BVA cho khoảng hợp lệ [3.9, 6.4]?",
    "options": [
      "A. 3.8; 3.9; 6.4; 6.5",
      "B. 2.9; 3.9; 4.9; 5.4; 6.4; 7.4",
      "C. 3.89; 3.9; 3.91; 6.39; 6.4; 6.41",
      "D. 3.8; 3.9; 4.0; 6.3; 6.4; 6.5"
    ],
    "correct": 3,
    "explanation": "Bước nhảy là 0.1 (1 chữ số thập phân) => biên dưới 3.9 lấy {3.8, 3.9, 4.0} và biên trên 6.4 lấy {6.3, 6.4, 6.5}. Bộ 4 giá trị là 2-value BVA; các bộ còn lại sai bước nhảy (dùng 1.0 hoặc 0.01).",
    "mnemonic": "3-value BVA với độ chính xác 0.1: lấy [b-0.1, b, b+0.1] ở mỗi biên!"
  },
  {
    "id": "e26_c4_03",
    "chapter": 4,
    "section": "4.2.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Hệ thống chia thuế suất theo thu nhập năm (số nguyên triệu đồng): 0–100 (0%), 101–250 (10%), 251–500 (20%). Ngoài khoảng 0..500 bị từ chối. Tập 2-value BVA ĐẦY ĐỦ cho toàn bộ các biên gồm bao nhiêu giá trị phân biệt?",
    "options": [
      "A. 6 giá trị",
      "B. 8 giá trị",
      "C. 10 giá trị",
      "D. 12 giá trị"
    ],
    "correct": 1,
    "explanation": "Tập 2-value BVA gồm tất cả cặp giá trị sát nhau qua từng ranh giới: (-1, 0), (100, 101), (250, 251), (500, 501). Tổng cộng = 8 giá trị phân biệt!",
    "mnemonic": "k phân vùng liền kề có k+1 ranh giới => 2-value BVA = 2 × (k+1). Với k=3 => 8 điểm."
  },
  {
    "id": "e26_c4_04",
    "chapter": 4,
    "section": "4.2.3",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Một cổng đặt vé áp dụng 3 điều kiện nhị phân: C1 (Thành viên), C2 (Đặt trước >= 14 ngày), C3 (Ví đối tác).\n- C1=T và C2=T: giảm 20% bất kể C3.\n- C1=T, C2=F, C3=T: giảm 15%.\n- C1=T, C2=F, C3=F: giảm 10%.\n- C1=F và C2=T: giảm 5% bất kể C3.\n- C1=F và C2=F: giảm 0% bất kể C3.\nBảng quyết định rút gọn tối ưu (collapsed decision table) có bao nhiêu cột?",
    "options": [
      "A. 6 cột",
      "B. 8 cột",
      "C. 4 cột",
      "D. 5 cột"
    ],
    "correct": 3,
    "explanation": "Mỗi mức giảm (20%, 15%, 10%, 5%, 0%) tạo thành một cột độc lập không thể gộp chéo: (T,T,-)=20%; (T,F,T)=15%; (T,F,F)=10%; (F,T,-)=5%; (F,F,-)=0%. Tổng số hàng phủ = 2+1+1+2+2 = 8. Vậy bảng rút gọn có đúng 5 cột!",
    "mnemonic": "Kiểm tra tổng phủ bằng 2^3=8 hàng: (T,T,-), (T,F,T), (T,F,F), (F,T,-), (F,F,-) = 5 cột."
  },
  {
    "id": "e26_c4_05",
    "chapter": 4,
    "section": "4.2.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Một quy trình phê duyệt nghỉ phép có 4 trạng thái: DRAFT -> PENDING (Submit) -> APPROVED (Approve) hoặc REJECTED (Reject). Từ PENDING có thể quay về DRAFT (Withdraw). Từ REJECTED có thể sửa và gửi lại PENDING (Resubmit). APPROVED là trạng thái cuối. Số ca kiểm thử tối thiểu bắt đầu từ DRAFT để bao phủ 100% các chuyển đổi hợp lệ (0-switch) là bao nhiêu?",
    "options": [
      "A. 1 ca kiểm thử duy nhất",
      "B. 2 ca kiểm thử",
      "C. 3 ca kiểm thử",
      "D. 4 ca kiểm thử"
    ],
    "correct": 0,
    "explanation": "KIỂM TRA KỸ! Có 5 chuyển đổi hợp lệ: (1) D->P, (2) P->D, (3) P->R, (4) R->P, (5) P->A. Đi 1 đường duy nhất bắt đầu từ DRAFT: DRAFT --(Submit)--> PENDING --(Withdraw)--> DRAFT --(Submit)--> PENDING --(Reject)--> REJECTED --(Resubmit)--> PENDING --(Approve)--> APPROVED! Chỉ ĐÚNG 1 ca kiểm thử (chuỗi) đi qua trọn 5/5 chuyển đổi hợp lệ (vì cả vòng D-P-D và P-R-P đều quay về được trước khi thoát ở APPROVED)!",
    "mnemonic": "Bẫy siêu hay! Nếu có chu trình quay lại (loops), 1 đường dài có thể quét sạch mọi mũi tên!"
  },
  {
    "id": "e26_c4_06",
    "chapter": 4,
    "section": "4.2.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Với cùng máy trạng thái có vòng lặp: LOCKED --(SaiPIN)--> LOCKED (tối đa 2 lần) rồi sang BLOCKED; từ LOCKED --(ĐúngPIN)--> OPEN --(Khóa)--> LOCKED. Khi thiết kế ca kiểm thử để bao phủ 100% 'tất cả chuyển đổi hợp lệ' (valid transitions) so với 'tất cả trạng thái' (all states), phát biểu nào ĐÚNG?",
    "options": [
      "A. Mọi bộ test đạt 100% bao phủ trạng thái đều tự động đạt 100% chuyển đổi hợp lệ",
      "B. Đạt 100% chuyển đổi hợp lệ có thể bỏ sót trạng thái BLOCKED nếu không có lỗi PIN",
      "C. Đạt 100% chuyển đổi hợp lệ đòi hỏi kiểm thử cả nhánh OPEN->LOCKED (quay lui)",
      "D. Bao phủ tất cả trạng thái luôn đòi hỏi nhiều ca kiểm thử hơn chuyển đổi hợp lệ"
    ],
    "correct": 2,
    "explanation": "Nếu chỉ đi LOCKED->OPEN và LOCKED->BLOCKED thì đã đủ 100% All States (LOCKED, OPEN, BLOCKED) nhưng BỎ SÓT chuyển đổi quay lui OPEN->LOCKED. Còn 100% Valid Transitions bắt buộc phải đi qua cả mũi tên OPEN->LOCKED!",
    "mnemonic": "All States có thể bỏ sót mũi tên quay về; Valid Transitions (0-switch) bắt buộc phủ hết."
  },
  {
    "id": "e26_c4_07",
    "chapter": 4,
    "section": "4.3.2",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Xét đoạn mã giả:\n1: READ a, b\n2: IF (a > 0) THEN\n3:   IF (b > 0) THEN\n4:     PRINT \"A\"\n5:   ELSE\n6:     PRINT \"B\"\n7:   END IF\n8: END IF\nSố ca kiểm thử tối thiểu để đạt 100% Bao phủ câu lệnh (Statement) và 100% Bao phủ nhánh (Branch) lần lượt là:",
    "options": [
      "A. 2 cho Statement; 4 cho Branch",
      "B. 2 cho Statement; 2 cho Branch",
      "C. 2 cho Statement; 3 cho Branch",
      "D. 3 cho Statement; 3 cho Branch"
    ],
    "correct": 2,
    "explanation": "Statement: Ca1=(a=1, b=1) chạy dòng 4; Ca2=(a=1, b=-1) chạy dòng 6 => 2 ca là phủ 100% mọi câu lệnh thực thi! Nhưng khi đó nhánh False của IF ngoài (a <= 0) CHƯA được chạy! Để đạt 100% Branch cần thêm Ca3=(a=-1, b=1) => tổng 3 ca cho Branch Coverage!",
    "mnemonic": "IF lồng IF: Statement cần 2 (vào A và vào B); Branch cần 3 (thêm nhánh bỏ qua IF ngoài)!"
  },
  {
    "id": "e26_c4_08",
    "chapter": 4,
    "section": "4.3.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Một hàm có 10 câu lệnh thực thi được, trong đó 2 câu lệnh nằm trong nhánh điều kiện `if (false)` không bao giờ chạy tới (dead code). Nếu bộ kiểm thử chạy qua cả 8 câu lệnh còn lại, tỷ lệ Statement Coverage đo được là bao nhiêu và hàm có ý nghĩa gì?",
    "options": [
      "A. 80%; không thể đạt 100% Statement Coverage nếu không loại bỏ hoặc sửa dead code",
      "B. 50%; vì một câu lệnh không khả thi luôn làm mất một nửa tổng số nhánh điều khiển",
      "C. 80%; kiểm thử động đã giúp phát hiện chính xác nguyên nhân đoạn mã bị chết",
      "D. 100%; vì công cụ luôn tự động loại bỏ các nhánh không khả thi khỏi mẫu số"
    ],
    "correct": 0,
    "explanation": "Statement coverage = số câu lệnh đã chạy / tổng số câu lệnh thực thi được = 8 / 10 = 80%. Không thể đạt 100% cho tới khi dead code được kiểm thử tĩnh phát hiện và gỡ bỏ/sửa điều kiện.",
    "mnemonic": "Mã chết (dead code) khiến mẫu số vẫn còn lệnh không tới được => không đạt 100%."
  },
  {
    "id": "e26_c4_09",
    "chapter": 4,
    "section": "4.4.3",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "So với bộ ca kiểm thử kịch bản chi tiết từng bước, đâu là ưu và nhược điểm thực tế của Kiểm thử dựa trên danh mục (Checklist-based testing)?",
    "options": [
      "A. Chỉ áp dụng được cho mã nguồn hộp trắng thay vì yêu cầu hoặc giao diện người dùng",
      "B. Không cần cập nhật hay rà soát định kỳ vì lỗi phần mềm hiếm khi thay đổi theo thời gian",
      "C. Tự động đảm bảo tính lặp lại cao hơn kịch bản chi tiết và không phụ thuộc kinh nghiệm",
      "D. Linh hoạt, nhanh gọn nhưng độ bao phủ khó tái lập nhất quán giữa các kiểm thử viên"
    ],
    "correct": 3,
    "explanation": "Checklist-based testing (mục 4.4.3) linh hoạt, dễ triển khai nhanh, nhưng do không ghi cứng bước chi tiết nên các tester khác nhau có thể diễn giải khác nhau — khả năng tái lập thấp hơn scripted test.",
    "mnemonic": "Checklist = Nhanh & linh hoạt, nhưng tái lập thấp hơn test script chi tiết."
  },
  {
    "id": "e26_c4_10",
    "chapter": 4,
    "section": "4.5.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Trong kỹ thuật Viết User Story cộng tác (mục 4.5.1), nhận định nào ĐÚNG về vai trò của 'Conversation' trong mô hình 3 C's?",
    "options": [
      "A. Nó thay thế hoàn toàn nhu cầu viết tiêu chí chấp nhận (Confirmation) cho User Story",
      "B. Nó giúp các bên thống nhất cách sử dụng phần mềm và phơi bày các giả định ẩn sớm",
      "C. Nó chỉ diễn ra giữa kiểm thử viên và khách hàng sau khi lập trình xong tính năng",
      "D. Nó bắt buộc phải được ghi lại thành biên bản thanh tra chính thức dài nhiều trang"
    ],
    "correct": 1,
    "explanation": "3 C's gồm Card (ghi tóm tắt), Conversation (cuộc trao đổi để hiểu cách dùng thực tế và làm rõ yêu cầu/giả định) và Confirmation (tiêu chí chấp nhận để xác minh). Conversation là cầu nối sống động chứ không thay thế Confirmation.",
    "mnemonic": "Card = Tóm tắt | Conversation = Làm rõ hiểu biết | Confirmation = Tiêu chí chấp nhận."
  },
  {
    "id": "e26_c4_11",
    "chapter": 4,
    "section": "4.5.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Tình huống nào sau đây là một Tiêu chí chấp nhận (Acceptance Criteria) kém chất lượng nhất?",
    "options": [
      "A. GIVEN thẻ hết hạn, WHEN nhấn 'Trả tiền', THEN hiện lỗi 'Thẻ không hợp lệ'",
      "B. Mật khẩu phải dài 8–16 ký tự và chứa ít nhất 1 chữ hoa cùng 1 chữ số",
      "C. Khi giỏ hàng rỗng, nút 'Thanh toán' phải bị vô hiệu hóa trên màn hình",
      "D. Giao diện thanh toán phải thật đẹp, hiện đại và xử lý nhanh theo cảm nhận"
    ],
    "correct": 3,
    "explanation": "Tiêu chí C mơ hồ ('đẹp, hiện đại, nhanh theo cảm nhận'), không đo lường được và vi phạm tính Testable trong INVEST, khác với A/B (rule-oriented rõ ràng) và D (scenario-oriented rõ ràng).",
    "mnemonic": "Tiêu chí chấp nhận tốt phải đo lường và kiểm chứng được (Testable)!"
  },
  {
    "id": "e26_c5_01",
    "chapter": 5,
    "section": "5.1.3",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Giám đốc ép nhóm phát hành sớm dù còn 15 ca kiểm thử rủi ro cao chưa chạy và 2 lỗi nghiêm trọng đang mở. Điều khoản nào trong Kế hoạch kiểm thử giúp nhóm xử lý minh bạch, chuyên nghiệp tình huống này?",
    "options": [
      "A. Danh mục chi tiết các công cụ phân tích mã tĩnh từng chạy ở giai đoạn đơn vị",
      "B. Quy tắc miễn trừ (waiver) tiêu chí thoát kèm chấp nhận rủi ro bằng văn bản",
      "C. Quy trình phỏng vấn tuyển dụng kiểm thử viên mới cho các dự án năm sau",
      "D. Định nghĩa rõ ràng về Tiêu chí đầu vào (Entry criteria / DoR) của Sprint đầu"
    ],
    "correct": 1,
    "explanation": "Mục 5.1.3 nêu rõ tiêu chí thoát (Exit criteria) quyết định khi nào dừng test; nếu áp lực thời gian buộc bỏ qua chưa đạt, cần quyết định chính thức chấp nhận rủi ro tồn đọng (waiver/sign-off từ stakeholder).",
    "mnemonic": "Không đạt Exit Criteria mà vẫn release => Phải ghi nhận chấp nhận rủi ro chính thức!"
  },
  {
    "id": "e26_c5_02",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Dự án cũ tốn tổng cộng 1.200 giờ công phát triển và 480 giờ công kiểm thử. Dự án mới có quy mô tương tự ước tính cần 1.500 giờ phát triển. Sau 2 Sprint đầu của dự án mới, nhóm đã hoàn thành 10% phạm vi và tiêu tốn thực tế 66 giờ kiểm thử. Nếu dùng (1) Ratios và (2) Extrapolation thì ước lượng tổng giờ kiểm thử lần lượt là:",
    "options": [
      "A. (1) 660 giờ; (2) 600 giờ",
      "B. (1) 600 giờ; (2) 550 giờ",
      "C. (1) 600 giờ; (2) 660 giờ",
      "D. (1) 480 giờ; (2) 600 giờ"
    ],
    "correct": 2,
    "explanation": "(1) Ratios từ dự án cũ: Test/Dev = 480/1200 = 0.4 (40%) => 1500 × 0.4 = 600 giờ. (2) Extrapolation từ dự án hiện tại: 10% tốn 66 giờ => 100% dự kiến 66 / 0.1 = 660 giờ.",
    "mnemonic": "Ratios = 480/1200 × 1500 = 600 | Extrapolation = 66 / 10% = 660."
  },
  {
    "id": "e26_c5_03",
    "chapter": 5,
    "section": "5.1.4",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Ba chuyên gia ước lượng một hạng mục kiểm thử tích hợp API bằng Ước lượng 3 điểm: O = 10 ngày, M = 16 ngày, P = 34 ngày. Khoảng ước lượng ứng với độ tin cậy E ± 1×SD là:",
    "options": [
      "A. 14 đến 22 ngày",
      "B. 13 đến 21 ngày",
      "C. 14 đến 20 ngày",
      "D. 10 đến 34 ngày"
    ],
    "correct": 0,
    "explanation": "E = (10 + 4×16 + 34) / 6 = (10 + 64 + 34) / 6 = 108 / 6 = 18 ngày. SD = (34 - 10) / 6 = 24 / 6 = 4 ngày. Khoảng E ± 1×SD = 18 ± 4 = [14, 22] ngày!",
    "mnemonic": "E = 18, SD = 4 => E-SD = 14, E+SD = 22."
  },
  {
    "id": "e26_c5_04",
    "chapter": 5,
    "section": "5.1.5",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Áp dụng chiến lược ưu tiên theo 'Độ bao phủ bổ sung' (Additional coverage prioritization) cho 5 yêu cầu R1..R5:\n- TC1 phủ {R1, R2, R3}\n- TC2 phủ {R2, R3, R4}\n- TC3 phủ {R4, R5}\n- TC4 phủ {R1, R5}\nNếu TC1 chạy đầu tiên (vì phủ 3 yêu cầu đầu), ca kiểm thử nào được ưu tiên chạy THỨ HAI?",
    "options": [
      "A. TC3 (thêm cả R4 và R5 — 2 yêu cầu mới)",
      "B. TC4 (chỉ thêm R5 — 1 yêu cầu mới)",
      "C. TC2 hoặc TC4 đều như nhau vì cả hai đều có tổng 3 hoặc 2 yêu cầu",
      "D. TC2 (chỉ thêm R4 — 1 yêu cầu mới)"
    ],
    "correct": 0,
    "explanation": "Sau khi chạy TC1 đã phủ {R1, R2, R3}, còn chưa phủ {R4, R5}. Xét phần MỚI thêm vào của từng ca còn lại: TC2 thêm {R4} (+1); TC3 thêm {R4, R5} (+2); TC4 thêm {R5} (+1). Do đó TC3 mang lại độ bao phủ bổ sung lớn nhất và được chọn thứ hai!",
    "mnemonic": "Additional coverage = Chọn ca phủ được nhiều phần CHƯA PHỦ nhất (TC3: +2)."
  },
  {
    "id": "e26_c5_05",
    "chapter": 5,
    "section": "5.1.7",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Ghép 4 Góc phần tư kiểm thử (Q1–Q4) với ví dụ tiêu biểu:\n1. Kiểm thử đơn vị (Unit tests)\n2. Kiểm thử thăm dò (Exploratory testing)\n3. Kiểm thử hiệu năng tải (Load testing)\n4. Kiểm thử chức năng theo kịch bản BDD",
    "options": [
      "A. Q1:4 - Q2:1 - Q3:2 - Q4:3",
      "B. Q1:1 - Q2:2 - Q3:4 - Q4:3",
      "C. Q1:3 - Q2:4 - Q3:2 - Q4:1",
      "D. Q1:1 - Q2:4 - Q3:2 - Q4:3"
    ],
    "correct": 3,
    "explanation": "Q1 (Tech, Support) = Unit tests (1); Q2 (Business, Support) = BDD/Functional (4); Q3 (Business, Critique) = Exploratory/UAT (2); Q4 (Tech, Critique) = Load/Security (3).",
    "mnemonic": "Q1=Unit | Q2=BDD/Story | Q3=Exploratory/UAT | Q4=Load/Security."
  },
  {
    "id": "e26_c5_06",
    "chapter": 5,
    "section": "5.2.1",
    "kLevel": "K3",
    "difficulty": "hard",
    "scenario": "Xét ma trận rủi ro sản phẩm (Risk Level = Likelihood × Impact, thang điểm 1..5):\n- R1 (Lỗi làm tròn lãi suất): Likelihood=3, Impact=5\n- R2 (Chậm tải ảnh banner): Likelihood=5, Impact=2\n- R3 (Sập thanh toán giờ cao điểm): Likelihood=4, Impact=4\n- R4 (Lỗi lệch font ở trang FAQ): Likelihood=4, Impact=1\nThứ tự ưu tiên kiểm thử từ cao xuống thấp đúng nhất là:",
    "options": [
      "A. R2 -> R3 -> R1 -> R4",
      "B. R3 -> R2 -> R1 -> R4",
      "C. R3 -> R1 -> R2 -> R4",
      "D. R1 -> R3 -> R2 -> R4"
    ],
    "correct": 2,
    "explanation": "Tính điểm rủi ro (L × I): R3 = 4×4 = 16; R1 = 3×5 = 15; R2 = 5×2 = 10; R4 = 4×1 = 4. Do đó thứ tự giảm dần là R3 (16) -> R1 (15) -> R2 (10) -> R4 (4).",
    "mnemonic": "Nhân Likelihood × Impact trước rồi xếp giảm dần: 16 > 15 > 10 > 4."
  },
  {
    "id": "e26_c5_07",
    "chapter": 5,
    "section": "5.2.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Sau khi chạy kiểm thử đầy đủ, một mô-đun vẫn còn rủi ro sự cố nhỏ vào dịp lễ lớn. Nhóm soạn sẵn quy trình chuyển hướng lưu lượng sang máy chủ dự phòng để giảm thiệt hại NẾU sự cố thật sự xảy ra. Đây là hành động gì?",
    "options": [
      "A. Giảm thiểu rủi ro (Risk mitigation) nhằm giảm xác suất lỗi xảy ra trước phát hành",
      "B. Lập kế hoạch dự phòng (Contingency plan) để giảm tác động nếu rủi ro xảy ra",
      "C. Chuyển giao rủi ro (Risk transfer) cho nhà cung cấp dịch vụ bên thứ ba",
      "D. Nhận diện rủi ro (Risk identification) trong giai đoạn đầu phân tích yêu cầu"
    ],
    "correct": 1,
    "explanation": "Contingency plan (kế hoạch dự phòng) không ngăn rủi ro xảy ra mà chuẩn bị kịch bản ứng phó (fallback/workaround/failover) nhằm giảm thiểu thiệt hại NẾU rủi ro biến thành sự cố thật.",
    "mnemonic": "Mitigation = Ngừa trước khi xảy ra | Contingency = Ứng phó NẾU nó xảy ra."
  },
  {
    "id": "e26_c5_08",
    "chapter": 5,
    "section": "5.4",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Kiểm thử viên báo cáo lỗi màn hình thanh toán ở bản build v2.4.1, nhưng lập trình viên chạy lại trên máy mình ở nhánh mới nhất v2.5.0 thì không thấy lỗi và đóng ticket 'Không tái hiện được'. Thực hành quản lý nào bị xem nhẹ nhất?",
    "options": [
      "A. Kỹ thuật ước lượng 3 điểm PERT đối với công sức xử lý các ticket lỗi",
      "B. Quản lý cấu hình (CM) đối với phiên bản đối tượng test và môi trường tái hiện",
      "C. Việc sử dụng kỹ thuật phân tích giá trị biên 3 giá trị cho đầu vào thanh toán",
      "D. Tổ chức buổi duyệt dẫn dắt (Walkthrough) tài liệu hướng dẫn người dùng cuối"
    ],
    "correct": 1,
    "explanation": "Quản lý cấu hình (Configuration Management - mục 5.4) bảo đảm định danh chính xác phiên bản mã nguồn, bản build, cấu hình và môi trường giữa Tester và Dev để kết quả kiểm thử có thể tái lập đúng trên cùng đường cơ sở (baseline).",
    "mnemonic": "Works on my machine khác version => Thiếu Quản lý cấu hình (CM / Baseline)!"
  },
  {
    "id": "e26_c5_09",
    "chapter": 5,
    "section": "5.5",
    "kLevel": "K2",
    "difficulty": "normal",
    "scenario": "Trong một báo cáo lỗi (Defect Report) theo mục 5.5, thông tin nào sau đây giúp phân loại xu hướng lỗi và cải tiến quy trình kiểm thử về lâu dài?",
    "options": [
      "A. Trạng thái đóng mở, phân loại nguồn gốc, giai đoạn phát hiện và mức nghiêm trọng",
      "B. Mật khẩu tài khoản quản trị hệ thống thật để lập trình viên vào trực tiếp xem log",
      "C. Lời nhận xét cảm tính về thái độ làm việc của nhóm phát triển trong buổi họp",
      "D. Tên đầy đủ người quản lý trực tiếp của lập trình viên viết ra tính năng lỗi"
    ],
    "correct": 0,
    "explanation": "Phân loại lỗi có cấu trúc (status, origin/root cause, phase introduced/detected, severity/priority, component) cho phép phân tích xu hướng (defect trend analysis) phục vụ cải tiến quy trình; tuyệt đối không ghi mật khẩu thật hay chỉ trích cá nhân.",
    "mnemonic": "Dữ liệu thống kê lỗi sạch (Loại + Giai đoạn + Severity) => Cải tiến quy trình."
  },
  {
    "id": "e26_c6_01",
    "chapter": 6,
    "section": "6.1",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Xét 4 mệnh đề về công cụ kiểm thử theo mục 6.1:\n(I) Công cụ kiểm thử tĩnh hỗ trợ kiểm tra chuẩn mã và đo độ phức tạp mà không chạy mã.\n(II) Công cụ chuẩn bị dữ liệu có thể ẩn danh hóa dữ liệu nhạy cảm phục vụ môi trường test.\n(III) Công cụ DevOps giúp quản lý đường ống CI/CD và cấp phát môi trường kiểm thử tự động.\n(IV) Công cụ quản lý kiểm thử chuyên dùng để tạo tải hàng chục ngàn user ảo đồng thời.\nTổ hợp nào ĐÚNG?",
    "options": [
      "A. (II), (III) và (IV)",
      "B. Cả (I), (II), (III) và (IV)",
      "C. Chỉ (I) và (II)",
      "D. (I), (II) và (III)"
    ],
    "correct": 3,
    "explanation": "(IV) sai vì tạo tải người dùng ảo là công cụ kiểm thử phi chức năng (performance/load testing tool), không phải công cụ quản lý kiểm thử. (I), (II) và (III) đều đúng chuẩn mục 6.1.",
    "mnemonic": "Quản lý ≠ Tạo tải; Tạo tải = Non-functional Performance Tool."
  },
  {
    "id": "e26_c6_02",
    "chapter": 6,
    "section": "6.2",
    "kLevel": "K2",
    "difficulty": "hard",
    "scenario": "Khi áp dụng tự động hóa kiểm thử, nhận định nào phản ánh ĐÚNG rủi ro liên quan đến 'Phụ thuộc quá mức' và 'Nhà cung cấp'?",
    "options": [
      "A. Công cụ mã nguồn mở luôn đảm bảo có đội ngũ hỗ trợ thương mại cam kết 24/7",
      "B. Nên chỉ dùng công cụ tự đóng gói độc quyền để không phải cập nhật thư viện mới",
      "C. Tin tưởng tuyệt đối vào kết quả xanh CI có thể bỏ lọt lỗi ngoài kịch bản lập trình",
      "D. Mọi dự án phần mềm đều nên tự động hóa 100% kiểm thử ngay từ ngày khởi động"
    ],
    "correct": 2,
    "explanation": "Mục 6.2 cảnh báo phụ thuộc quá mức vào công cụ (over-reliance) khiến nhóm lơ là kiểm thử thăm dò và tư duy phản biện của con người. Ngoài ra mã nguồn mở không mặc nhiên có SLA hỗ trợ 24/7 và không nên auto 100%.",
    "mnemonic": "CI xanh ≠ Hết lỗi! Đừng bỏ quên tư duy phản biện & kiểm thử thăm dò."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
