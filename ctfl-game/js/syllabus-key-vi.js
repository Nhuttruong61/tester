// ISTQB CTFL v4.0.1 - Bản Tóm Tắt Dạng Key Thi Cử (Phủ đủ 6 Chương, 22 Mục, 64/64 Mục tiêu học tập FL)
window.CTFL_SYLLABUS_KEY_VI = Object.assign({
  version: 'v4.0.1-VI-KEY',
  sections: {
    '1.1': {
      chapterId: 1,
      code: '1.1',
      title: 'Kiểm thử là gì? (What is Testing?)',
      oneLiner: 'Kiểm thử gồm cả Tĩnh & Động, vừa Xác minh (Verification) vừa Thẩm định (Validation), và tách biệt hoàn toàn với Gỡ lỗi (Debugging).',
      cards: [
        {
          fl: 'FL-1.1.1',
          kLevel: 'K1',
          title: 'Bản chất & 9 Mục tiêu Kiểm thử điển hình (Test Objectives)',
          keys: [
            { term: 'Định nghĩa cốt lõi', desc: 'Tập hợp hoạt động tìm khiếm khuyết (defects) và đánh giá chất lượng đối tượng kiểm thử (test objects) — KHÔNG chỉ là chạy test (executing tests).' },
            { term: 'Verification vs Validation', desc: 'Verification (Xác minh) = làm đúng đặc tả yêu cầu; Validation (Thẩm định) = đáp ứng đúng nhu cầu thực tế của người dùng & stakeholders.' },
            { term: 'Static vs Dynamic', desc: 'Dynamic (Động) = CÓ thực thi phần mềm; Static (Tĩnh) = KHÔNG chạy phần mềm (reviews + static analysis).' },
            { term: '9 Mục tiêu điển hình', desc: '(1) Đánh giá work products • (2) Gây hỏng hóc & tìm defects • (3) Đạt độ bao phủ (coverage) • (4) Giảm mức rủi ro • (5) Xác minh đúng yêu cầu • (6) Tuân thủ hợp đồng/pháp lý/chế tài • (7) Cung cấp thông tin cho stakeholder quyết định • (8) Tạo sự tự tin (confidence) • (9) Thẩm định hoạt động đúng mong đợi.' }
          ],
          traps: [
            'Mục tiêu kiểm thử KHÔNG cố định mà thay đổi theo ngữ cảnh: sản phẩm công việc, cấp độ kiểm thử, rủi ro, SDLC và bối cảnh kinh doanh (ví dụ: time to market).'
          ]
        },
        {
          fl: 'FL-1.1.2',
          kLevel: 'K2',
          title: 'Phân biệt Kiểm thử (Testing) và Gỡ lỗi (Debugging)',
          keys: [
            { term: 'Hai hoạt động tách biệt', desc: 'Tester thực hiện Testing (tìm lỗi); Developer thực hiện Debugging (phân tích nguyên nhân & sửa code).' },
            { term: 'Sau khi Dev sửa xong', desc: 'Chạy Confirmation testing (xác nhận lỗi cũ đã hết) rồi chạy Regression testing (đảm bảo không phát sinh lỗi ở chỗ khác).' }
          ],
          table: {
            headers: ['Loại kiểm thử', 'Vai trò của Testing', 'Quy trình Debugging của Dev'],
            rows: [
              ['Kiểm thử Động (Dynamic)', 'Kích hoạt hỏng hóc (trigger failures) khi chạy phần mềm.', '3 bước: (1) Tái hiện failure → (2) Chẩn đoán tìm defect → (3) Sửa defect.'],
              ['Kiểm thử Tĩnh (Static)', 'Trực tiếp tìm thấy khiếm khuyết (defect) trên tài liệu/code.', 'Chỉ cần Sửa defect (KHÔNG cần tái hiện hay chẩn đoán).']
            ]
          },
          traps: [
            'Kiểm thử tĩnh KHÔNG THỂ gây ra hỏng hóc (cannot cause failures).',
            'Confirmation testing tốt nhất nên do chính người đã chạy bài test ban đầu thực hiện.'
          ]
        }
      ]
    },
    '1.2': {
      chapterId: 1,
      code: '1.2',
      title: 'Tại sao Kiểm thử là cần thiết? (Why is Testing Necessary?)',
      oneLiner: 'Testing là hình thức QC (khắc phục, hướng sản phẩm), khác QA (phòng ngừa, hướng quy trình); lỗi đi theo chuỗi Root Cause → Error → Defect → Failure.',
      cards: [
        {
          fl: 'FL-1.2.1',
          kLevel: 'K2',
          title: '4 Đóng góp của Kiểm thử vào Thành công Dự án',
          keys: [
            { term: '1. Gián tiếp nâng chất lượng', desc: 'Phát hiện defect hiệu quả chi phí để Dev gỡ bỏ → gián tiếp (indirectly) tạo sản phẩm chất lượng cao.' },
            { term: '2. Trực tiếp đánh giá chất lượng', desc: 'Đo chất lượng đối tượng kiểm thử ở các pha SDLC → làm căn cứ cho quyết định phát hành (release decision).' },
            { term: '3. Đại diện gián tiếp cho User', desc: 'Tester mang góc nhìn nhu cầu người dùng xuyên suốt dự án khi không thể huy động nhóm user thật tham gia liên tục.' },
            { term: '4. Tuân thủ quy định', desc: 'Đáp ứng yêu cầu hợp đồng (contractual), pháp lý (legal) hoặc tiêu chuẩn chế tài (regulatory).' }
          ]
        },
        {
          fl: 'FL-1.2.2',
          kLevel: 'K1',
          title: 'Phân biệt Kiểm thử / QC và Đảm bảo Chất lượng (QA)',
          keys: [
            { term: 'Các hình thức QC khác', desc: 'Ngoài Testing, QC còn gồm: phương pháp hình thức (formal methods), mô phỏng (simulation) và tạo mẫu (prototyping).' },
            { term: 'Dùng chung Test Results', desc: 'Testing dùng kết quả để sửa defect; QA dùng kết quả làm phản hồi đánh giá hiệu quả quy trình.' }
          ],
          table: {
            headers: ['Tiêu chí', 'Testing / QC (Kiểm soát chất lượng)', 'QA (Đảm bảo chất lượng)'],
            rows: [
              ['Hướng tiếp cận', 'Hướng sản phẩm (Product-oriented)', 'Hướng quy trình (Process-oriented)'],
              ['Tính chất', 'Khắc phục (Corrective) — phát hiện & sửa lỗi', 'Phòng ngừa (Preventive) — xây dựng & cải tiến quy trình'],
              ['Phạm vi trách nhiệm', 'Nhóm kiểm thử / các bên tham gia kiểm thử', 'Trách nhiệm của TẤT CẢ mọi người; áp dụng cho cả quy trình Dev & Test']
            ]
          },
          traps: [
            'Testing ≠ QA. Testing là một hình thức chính của QC (Quality Control), không phải QA.'
          ]
        },
        {
          fl: 'FL-1.2.3',
          kLevel: 'K2',
          title: 'Chuỗi nhân quả: Root Cause → Error → Defect → Failure',
          keys: [
            { term: 'Root Cause (Nguyên nhân gốc)', desc: 'Lý do sâu xa gây ra vấn đề (ví dụ: thiếu đào tạo, áp lực tiến độ, quy trình kém) → xác định bằng Root Cause Analysis để phòng ngừa tái diễn.' },
            { term: 'Error / Mistake (Sai sót)', desc: 'Hành động sai của con người (do mệt mỏi, áp lực, thiếu kiến thức, hệ thống phức tạp).' },
            { term: 'Defect / Bug / Fault (Khiếm khuyết)', desc: 'Lỗi nằm trong code, tài liệu yêu cầu, test script hoặc build file do Error tạo ra.' },
            { term: 'Failure (Hỏng hóc)', desc: 'Hệ thống chạy sai hoặc không làm được việc mong đợi khi thực thi Defect (hoặc do yếu tố môi trường).' }
          ],
          traps: [
            'KHÔNG phải mọi Defect chạy lên đều gây Failure (có lỗi chỉ nổ ở điều kiện cụ thể hoặc không bao giờ lộ).',
            'Failure cũng có thể do ĐIỀU KIỆN MÔI TRƯỜNG (bức xạ, nhiễu điện từ làm hỏng firmware) mà không do Error của con người.'
          ]
        }
      ]
    },
    '1.3': {
      chapterId: 1,
      code: '1.3',
      title: '7 Nguyên lý Kiểm thử (Seven Testing Principles)',
      oneLiner: '7 quy luật bất biến của kiểm thử: không chứng minh sạch lỗi, không vét cạn, test sớm, lỗi tụ cụm 80/20, bài test mòn dần, tùy ngữ cảnh, tránh ảo tưởng không lỗi.',
      cards: [
        {
          fl: 'FL-1.3.1',
          kLevel: 'K2',
          title: 'Giải thích 7 Nguyên lý Kiểm thử (ISTQB)',
          keys: [
            { term: '1. Hiện diện, không phải vắng mặt', desc: 'Testing chứng minh CÓ lỗi (presence), KHÔNG THỂ chứng minh không còn lỗi (absence / correctness).' },
            { term: '2. Vét cạn là bất khả thi', desc: 'Exhaustive testing bất khả thi (trừ case tầm thường) → dùng kỹ thuật test, ưu tiên test case và kiểm thử dựa trên rủi ro.' },
            { term: '3. Kiểm thử sớm tiết kiệm', desc: 'Early testing (cả static & dynamic càng sớm càng tốt) chặn lỗi lan sang tài liệu sau → giảm mạnh chi phí chất lượng.' },
            { term: '4. Lỗi tập trung theo cụm', desc: 'Defects cluster together (nguyên lý Pareto 80/20): số ít module chứa đa số lỗi → là đầu vào quan trọng cho risk-based testing.' },
            { term: '5. Bài test bị hao mòn (Tests wear out)', desc: 'Trước gọi là Pesticide Paradox: lặp mãi cùng bộ test sẽ hết tìm ra lỗi mới → phải sửa/viết thêm test & data mới.' },
            { term: '6. Phụ thuộc ngữ cảnh', desc: 'Context dependent: không có công thức chung duy nhất (test app ngân hàng khác test game/Web).' },
            { term: '7. Ảo tưởng không có lỗi', desc: 'Absence-of-defects fallacy: sửa sạch 100% defect theo spec (Verification) vẫn thất bại nếu hệ thống không đúng nhu cầu user (thiếu Validation).' }
          ],
          traps: [
            'Ngoại lệ của Nguyên lý 5 (Tests wear out): lặp lại bộ test cũ VẪN CÓ ÍCH trong kiểm thử hồi quy tự động (automated regression testing).'
          ]
        }
      ]
    },
    '1.4': {
      chapterId: 1,
      code: '1.4',
      title: 'Hoạt động Kiểm thử, Testware, Truy vết & Vai trò',
      oneLiner: 'Tiến trình gồm 7 nhóm hoạt động gắn với Testware tương ứng, phụ thuộc ngữ cảnh, được kết nối bằng Truy vết 2 chiều và chia làm 2 vai trò chính.',
      cards: [
        {
          fl: 'FL-1.4.1',
          kLevel: 'K2',
          title: '7 Hoạt động Kiểm thử chính & Nhiệm vụ cốt lõi',
          keys: [
            { term: '1. Lập kế hoạch (Planning)', desc: 'Xác định mục tiêu kiểm thử (objectives) và chọn cách tiếp cận phù hợp trong ràng buộc dự án.' },
            { term: '2. Giám sát & Kiểm soát (Monitoring & Control)', desc: 'Monitoring = theo dõi & so sánh tiến độ với kế hoạch; Control = hành động điều chỉnh để đạt mục tiêu.' },
            { term: '3. Phân tích (Analysis — "WHAT to test")', desc: 'Phân tích test basis tìm testable features, định nghĩa & ưu tiên test conditions, phát hiện lỗi trong test basis & đánh giá khả năng kiểm thử (testability).' },
            { term: '4. Thiết kế (Design — "HOW to test")', desc: 'Biến test conditions thành test cases & testware (test charter), xác định coverage items, yêu cầu test data & test environment.' },
            { term: '5. Triển khai (Implementation)', desc: 'Tạo/thu thập test data, tổ chức test case thành test procedures & test suites, viết manual/automated scripts, lập lịch chạy, dựng & kiểm tra môi trường.' },
            { term: '6. Thực thi (Execution)', desc: 'Chạy test theo lịch (thủ công/tự động), ghi test logs, so sánh actual vs expected, phân tích bất thường & báo lỗi.' },
            { term: '7. Hoàn tất (Completion)', desc: 'Tại mốc (milestone/release/hết iteration): tạo change request cho lỗi còn tồn, lưu trữ/bàn giao testware, đóng môi trường, rút lessons learned & xuất báo cáo hoàn tất.' }
          ],
          traps: [
            'Phân biệt cặp kinh điển: Test Analysis trả lời "Test CÁI GÌ (What)?" ; Test Design trả lời "Test NHƯ THẾ NÀO (How)?".',
            'Các hoạt động có thể chạy lặp đi lặp lại hoặc song song, KHÔNG bắt buộc tuần tự cứng.'
          ]
        },
        {
          fl: 'FL-1.4.2',
          kLevel: 'K2',
          title: 'Các yếu tố Ngữ cảnh tác động lên Tiến trình Kiểm thử',
          keys: [
            { term: '8 yếu tố ngữ cảnh', desc: 'Stakeholders • Thành viên nhóm (kỹ năng/kinh nghiệm) • Lĩnh vực kinh doanh (rủi ro/pháp lý) • Yếu tố kỹ thuật (kiến trúc/công nghệ) • Ràng buộc dự án (phạm vi/thời gian/ngân sách) • Yếu tố tổ chức (cơ cấu/chính sách) • Mô hình SDLC • Công cụ sẵn có.' },
            { term: 'Ảnh hưởng trực tiếp đến', desc: 'Chiến lược kiểm thử, kỹ thuật chọn dùng, mức độ tự động hóa, độ bao phủ yêu cầu, mức chi tiết của testware và cách báo cáo.' }
          ]
        },
        {
          fl: 'FL-1.4.3',
          kLevel: 'K2',
          title: 'Bảng ánh xạ 7 Hoạt động → Sản phẩm Kiểm thử (Testware)',
          keys: [
            { term: 'Lưu ý Mục môi trường', desc: 'Test environment items (stubs, drivers, simulators, service virtualizations) là sản phẩm của bước TRIỂN KHAI (Implementation).' },
            { term: 'Lưu ý Lỗi trong Test Basis', desc: 'Defect reports về khiếm khuyết trong cơ sở kiểm thử được tạo ngay từ bước PHÂN TÍCH (Analysis) nếu không sửa trực tiếp.' }
          ],
          table: {
            headers: ['Hoạt động', 'Testware đầu ra điển hình'],
            rows: [
              ['Planning', 'Test plan, test schedule, risk register, entry & exit criteria'],
              ['Monitoring & Control', 'Test progress reports, control directives documentation, risk information'],
              ['Analysis', '(Prioritized) test conditions (vd: acceptance criteria), defect reports trong test basis'],
              ['Design', '(Prioritized) test cases, test charters, coverage items, test data requirements, test env requirements'],
              ['Implementation', 'Test procedures, manual/automated test scripts, test suites, test data, test execution schedule, test env items (stubs, drivers, simulators)'],
              ['Execution', 'Test logs, defect reports'],
              ['Completion', 'Test completion report, action items cải tiến, lessons learned, change requests (product backlog items)']
            ]
          }
        },
        {
          fl: 'FL-1.4.4',
          kLevel: 'K2',
          title: 'Giá trị của Khả năng Truy vết (Traceability)',
          keys: [
            { term: 'Truy vết 2 chiều', desc: 'Liên kết giữa Test basis ↔ Testware (conditions, risks, test cases) ↔ Test results ↔ Defects.' },
            { term: '4 Giá trị cốt lõi', desc: '(1) Đánh giá độ bao phủ (coverage/KPIs) & rủi ro còn lại (residual risk) • (2) Phân tích tác động thay đổi (impact analysis) • (3) Hỗ trợ kiểm toán (audits) & quản trị IT • (4) Giúp báo cáo tiến độ/hoàn tất dễ hiểu với stakeholders.' }
          ]
        },
        {
          fl: 'FL-1.4.5',
          kLevel: 'K2',
          title: 'So sánh 2 Vai trò chính trong Kiểm thử',
          keys: [
            { term: 'Tính linh hoạt phân vai', desc: 'Nhiều người có thể giữ vai trò ở thời điểm khác nhau, hoặc 1 người kiêm cả hai (vd: trong Agile, nhóm tự xử lý một phần nhiệm vụ quản lý).' }
          ],
          table: {
            headers: ['Vai trò', 'Trọng tâm trách nhiệm', 'Hoạt động chủ đạo'],
            rows: [
              ['Quản lý kiểm thử (Test Management Role)', 'Chịu trách nhiệm tổng thể tiến trình, nhóm test & dẫn dắt hoạt động test.', 'Planning, Monitoring, Control, Completion'],
              ['Kiểm thử viên (Testing Role)', 'Chịu trách nhiệm khía cạnh kỹ thuật (engineering/technical) của kiểm thử.', 'Analysis, Design, Implementation, Execution']
            ]
          },
          traps: [
            'Trong Agile, các tác vụ quản lý kiểm thử trong nhóm do chính nhóm xử lý; nhưng hoạt động quản lý kiểm thử LIÊN NHÓM (multi-team) thường do Test Manager bên ngoài nhóm đảm trách.'
          ]
        }
      ]
    },
    '1.5': {
      chapterId: 1,
      code: '1.5',
      title: 'Kỹ năng Thiết yếu, Toàn nhóm & Tính Độc lập',
      oneLiner: 'Tester giỏi cần 6 kỹ năng + giao tiếp mang tính xây dựng; Agile chuộng Toàn nhóm (Whole-team), còn dự án rủi ro cao cần phối hợp nhiều mức Độc lập.',
      cards: [
        {
          fl: 'FL-1.5.1',
          kLevel: 'K2',
          title: '6 Kỹ năng chung & Tâm lý Giao tiếp của Tester',
          keys: [
            { term: '1. Kiến thức kiểm thử', desc: 'Tăng TÍNH HIỆU QUẢ (effectiveness — làm đúng việc, tìm nhiều lỗi nhờ kỹ thuật test).' },
            { term: '2. Kỹ lưỡng, tò mò, có phương pháp', desc: 'Phát hiện những khiếm khuyết ẩn sâu, khó tìm.' },
            { term: '3. Giao tiếp tốt & lắng nghe chủ động', desc: 'Tester hay là "người mang tin xấu" (dễ gặp confirmation bias / bị đổ lỗi) → phải báo lỗi MANG TÍNH XÂY DỰNG (constructive), không chỉ trích cá nhân.' },
            { term: '4. Tư duy phân tích, phản biện, sáng tạo', desc: 'Tăng TÍNH HIỆU QUẢ (effectiveness) khi đặt câu hỏi & thiết kế test.' },
            { term: '5. Kiến thức kỹ thuật (Technical)', desc: 'Tăng HIỆU SUẤT (efficiency — làm nhanh hơn nhờ công cụ).' },
            { term: '6. Kiến thức nghiệp vụ (Domain)', desc: 'Hiểu & giao tiếp trôi chảy với end-user / đại diện nghiệp vụ.' }
          ]
        },
        {
          fl: 'FL-1.5.2',
          kLevel: 'K1',
          title: 'Cách tiếp cận Toàn nhóm (Whole-Team Approach)',
          keys: [
            { term: 'Bản chất (từ XP)', desc: 'MỌI THÀNH VIÊN đều chịu trách nhiệm chất lượng; ai có kỹ năng phù hợp đều có thể tham gia việc test.' },
            { term: 'Ưu điểm chính', desc: 'Ngồi chung (co-location vật lý/ảo) giúp tăng giao tiếp, cộng tác, động lực nhóm & sức mạnh tổng hợp (synergy); tester chuyển giao kiến thức test cho Dev & BA.' },
            { term: 'Giới hạn ngữ cảnh', desc: 'KHÔNG phải lúc nào cũng phù hợp (ví dụ: hệ thống an toàn sinh mạng safety-critical đòi hỏi tính độc lập kiểm thử cao).' }
          ]
        },
        {
          fl: 'FL-1.5.3',
          kLevel: 'K2',
          title: '4 Cấp độ Độc lập Kiểm thử — Lợi ích & Hạn chế',
          keys: [
            { term: '4 cấp độ tăng dần', desc: '(1) Không độc lập: chính tác giả tự test → (2) Độc lập ít: đồng nghiệp cùng nhóm → (3) Độc lập cao: nhóm QA/test riêng trong công ty → (4) Rất cao: bên thứ 3 ngoài công ty.' },
            { term: 'Thực hành tốt nhất', desc: 'Kết hợp nhiều cấp độ: Dev test Unit/Component Integration; nhóm test độc lập test System/System Integration; User/BA test Acceptance.' }
          ],
          table: {
            headers: ['Lợi ích (Benefits)', 'Hạn chế (Drawbacks)'],
            rows: [
              ['Thiên kiến nhận thức (cognitive bias) khác tác giả → tìm được loại lỗi Dev hay bỏ sót.', 'Dễ bị cô lập (isolated) khỏi nhóm Dev, thiếu giao tiếp/cộng tác.'],
              ['Có thể phản biện, kiểm chứng các giả định ngầm của bên liên quan.', 'Dễ tạo quan hệ đối đầu; Dev giảm ý thức trách nhiệm chất lượng; Tester bị xem là nút thắt cổ chai (bottleneck).']
            ]
          },
          traps: [
            'Tính độc lập KHÔNG thay thế được sự quen thuộc code (familiarity) — Dev vẫn rất giỏi tự tìm lỗi trong code của mình.'
          ]
        }
      ]
    },
    '2.1': {
      chapterId: 2,
      code: '2.1',
      title: 'Kiểm thử trong Ngữ cảnh SDLC, Shift-Left & DevOps',
      oneLiner: 'SDLC quyết định cách tổ chức test; mọi SDLC đều cần 4 thực hành tốt + Shift-Left sớm + Test-First (TDD/ATDD/BDD) + Retrospectives cải tiến.',
      cards: [
        {
          fl: 'FL-2.1.1',
          kLevel: 'K2',
          title: 'Tác động của SDLC lên Hoạt động Kiểm thử',
          keys: [
            { term: '5 yếu tố bị tác động bởi SDLC', desc: 'Phạm vi & thời điểm test • Độ chi tiết tài liệu • Kỹ thuật & cách tiếp cận • Mức độ tự động hóa • Vai trò & trách nhiệm tester.' }
          ],
          table: {
            headers: ['Mô hình SDLC', 'Đặc điểm kiểm thử'],
            rows: [
              ['Tuần tự (Waterfall, V-Model)', 'Đầu dự án: review requirement, phân tích & thiết kế test. Thực thi động diễn ra MUỘN vì code hoàn thành muộn.'],
              ['Lặp & Tăng trưởng (Spiral, UP)', 'Mỗi vòng lặp ra prototype/increment → chạy CẢ static & dynamic ở mọi level. Cần phản hồi nhanh & regression sâu rộng.'],
              ['Agile (Scrum, Kanban, XP)', 'Chấp nhận thay đổi liên tục → tài liệu gọn nhẹ (lightweight), tự động hóa regression mạnh; test thủ công thiên về kỹ thuật kinh nghiệm (exploratory).']
            ]
          }
        },
        {
          fl: 'FL-2.1.2',
          kLevel: 'K1',
          title: '4 Thực hành Kiểm thử Tốt áp dụng cho MỌI SDLC',
          keys: [
            { term: '1. Đối xứng Dev – Test', desc: 'Mỗi hoạt động phát triển đều có hoạt động kiểm thử tương ứng (chịu sự kiểm soát chất lượng QC).' },
            { term: '2. Mục tiêu riêng từng cấp độ', desc: 'Mỗi test level có mục tiêu riêng để bao phủ toàn diện mà tránh dư thừa/trùng lặp (redundancy).' },
            { term: '3. Phân tích/Thiết kế sớm', desc: 'Bắt đầu thiết kế test ngay trong pha phát triển tương ứng (tuân thủ nguyên lý Early Testing).' },
            { term: '4. Tham gia Review bản nháp', desc: 'Tester review tài liệu ngay từ bản nháp (drafts) để hỗ trợ Shift Left.' }
          ]
        },
        {
          fl: 'FL-2.1.3',
          kLevel: 'K1',
          title: '3 Cách tiếp cận Test-First (Kiểm thử dẫn dắt Phát triển)',
          table: {
            headers: ['Cách tiếp cận', 'Định nghĩa & Cách làm'],
            rows: [
              ['TDD (Test-Driven Development)', 'Viết Unit/code test trước → viết code vừa đủ pass test → tái cấu trúc (refactor) cả test và code.'],
              ['ATDD (Acceptance Test-Driven Dev)', 'Viết test từ tiêu chí chấp nhận (acceptance criteria) như phần của thiết kế hệ thống trước khi code tính năng.'],
              ['BDD (Behavior-Driven Dev)', 'Mô tả hành vi mong đợi bằng ngôn ngữ tự nhiên (Given/When/Then) dễ hiểu cho stakeholders → tự động hóa thành test chạy được.']
            ]
          },
          keys: [
            { term: 'Điểm chung của cả 3', desc: 'Đều viết test TRƯỚC khi viết code (hiện thực hóa Early Testing & Shift Left) và duy trì thành bộ test tự động lâu dài cho refactoring.' }
          ]
        },
        {
          fl: 'FL-2.1.4',
          kLevel: 'K2',
          title: 'DevOps & CI/CD — Lợi ích và Thách thức cho Kiểm thử',
          keys: [
            { term: 'Bản chất DevOps', desc: 'Tạo sức mạnh tổng hợp (synergy) giữa Dev (gồm Test) và Operations qua chuyển đổi văn hóa, tự chủ nhóm, toolchain tích hợp & CI/CD pipeline.' }
          ],
          table: {
            headers: ['Lợi ích (Benefits)', 'Rủi ro & Thách thức (Risks/Challenges)'],
            rows: [
              ['Phản hồi nhanh chất lượng code & tác động thay đổi.', 'Phải thiết kế, dựng và bảo trì đường ống DevOps (delivery pipeline).'],
              ['CI thúc đẩy Shift Left (Dev nộp code kèm unit test & static analysis).', 'Phải đầu tư và bảo trì hệ thống công cụ CI/CD.'],
              ['Tự động dựng môi trường test ổn định; tăng khả năng quan sát phi chức năng (hiệu năng, tin cậy).', 'Test automation tốn nhiều nguồn lực, khó thiết lập và bảo trì liên tục.'],
              ['Giảm test thủ công lặp lại & giảm rủi ro hồi quy nhờ regression tự động quy mô lớn.', 'KHÔNG bỏ được test thủ công: vẫn cần kiểm thử thủ công từ góc nhìn người dùng!']
            ]
          }
        },
        {
          fl: 'FL-2.1.5',
          kLevel: 'K2',
          title: 'Dịch trái (Shift Left) — Khái niệm & 5 Cách thực hiện',
          keys: [
            { term: 'Bản chất Shift Left', desc: 'Đưa hoạt động kiểm thử về SỚM HƠN trong SDLC (không đợi code xong hết mới test), NHƯNG KHÔNG có nghĩa là bỏ test ở giai đoạn muộn.' },
            { term: '5 Cách thực hiện chuẩn', desc: '(1) Review đặc tả từ góc độ tester (tìm mơ hồ, thiếu, mâu thuẫn) • (2) Viết test case trước khi code & chạy với test harness • (3) Dùng CI/CD kèm component test tự động • (4) Chạy phân tích tĩnh trước khi test động • (5) Đẩy kiểm thử phi chức năng xuống sớm từ cấp độ Component khi khả thi.' }
          ],
          traps: [
            'Shift Left có thể tốn THÊM công sức/chi phí/đào tạo ở giai đoạn ĐẦU, nhưng tiết kiệm lớn ở giai đoạn SAU; cần sự đồng thuận (buy-in) của stakeholders.'
          ]
        },
        {
          fl: 'FL-2.1.6',
          kLevel: 'K2',
          title: 'Họp Nhìn lại (Retrospectives) & Cải tiến Quy trình',
          keys: [
            { term: 'Khi nào & Ai tham gia', desc: 'Cuối iteration / mốc release / cuối dự án. Gồm cả Tester, Dev, Architect, PO, BA (không chỉ riêng Tester).' },
            { term: '3 Câu hỏi cốt lõi', desc: '(1) Điều gì đã thành công cần giữ? • (2) Điều gì chưa tốt cần cải thiện? • (3) Làm sao triển khai & duy trì cải tiến đó?' },
            { term: 'Lợi ích cho Kiểm thử', desc: 'Tăng hiệu quả/hiệu suất test • Nâng chất lượng testware • Gắn kết nhóm & học hỏi • Cải thiện test basis • Hợp tác Dev–Tester tốt hơn.' }
          ],
          traps: [
            'Kết quả phải được ghi lại (thường vào Test Completion Report) và bắt buộc phải THEO DÕI THỰC HIỆN (followed up) các action items.',
            'Người dùng cuối (end users) hiếm khi tham dự hoặc nhận báo cáo retrospective, nên retrospective ít khi làm tăng hiểu biết quy trình nội bộ của end users.'
          ]
        }
      ]
    },
    '2.2': {
      chapterId: 2,
      code: '2.2',
      title: '5 Cấp độ Kiểm thử, 4 Loại Kiểm thử, Xác nhận & Hồi quy',
      oneLiner: 'Cấp độ (Test Level) trả lời "Test ở giai đoạn/quy mô nào"; Loại (Test Type) trả lời "Test đặc tính gì" và hầu hết áp dụng được ở mọi cấp độ.',
      cards: [
        {
          fl: 'FL-2.2.1',
          kLevel: 'K2',
          title: '5 Cấp độ Kiểm thử (Test Levels trong CTFL v4.0.1)',
          keys: [
            { term: '5 thuộc tính phân biệt Level', desc: 'Đối tượng kiểm thử (Test object) • Mục tiêu (Objectives) • Cơ sở kiểm thử (Test basis) • Khiếm khuyết/hỏng hóc • Cách tiếp cận & trách nhiệm.' }
          ],
          table: {
            headers: ['Cấp độ', 'Trọng tâm & Đặc trưng chính'],
            rows: [
              ['1. Component (Unit)', 'Kiểm thử từng thành phần CÔ LẬP (in isolation); dùng test harness/unit framework; thường do Dev làm trong môi trường dev.'],
              ['2. Component Integration', 'Kiểm thử giao diện & tương tác GIỮA các thành phần; dùng chiến lược bottom-up, top-down hoặc big-bang.'],
              ['3. System', 'Kiểm thử hành vi tổng thể cả hệ thống (E2E chức năng + phi chức năng trên môi trường đại diện); thường do nhóm test độc lập làm theo đặc tả hệ thống.'],
              ['4. System Integration', 'Kiểm thử giao diện giữa hệ thống của ta với HỆ THỐNG KHÁC & dịch vụ bên ngoài; môi trường càng giống thực tế càng tốt.'],
              ['5. Acceptance', 'Thẩm định (Validation) & chứng minh sẵn sàng triển khai; lý tưởng do USER dự kiến làm. Gồm: UAT, Operational (OAT), Contractual & Regulatory, Alpha (tại nơi phát triển) & Beta (tại môi trường khách hàng).']
            ]
          },
          traps: [
            'CTFL v4.0.1 tách rõ Tích hợp thành 2 cấp riêng: Component Integration và System Integration (tổng cộng 5 cấp độ).',
            'Trong tuần tự, Exit criteria của cấp trước thường là Entry criteria của cấp sau; các cấp độ có thể gối đầu (overlap) về thời gian.'
          ]
        },
        {
          fl: 'FL-2.2.2',
          kLevel: 'K2',
          title: '4 Loại Kiểm thử (Test Types) & 8 Đặc tính ISO/IEC 25010',
          keys: [
            { term: 'Phân biệt Test Type vs Level', desc: 'Test Type tập trung vào đặc tính chất lượng cụ thể; hầu hết cả 4 loại đều chạy được ở MỌI cấp độ kiểm thử (trọng tâm khác nhau tùy cấp).' }
          ],
          table: {
            headers: ['Loại kiểm thử', 'Định nghĩa & Trọng tâm'],
            rows: [
              ['Functional (Chức năng)', 'Kiểm tra hệ thống LÀM CÁI GÌ ("what"): tính đầy đủ (completeness), đúng đắn (correctness), phù hợp (appropriateness).'],
              ['Non-functional (Phi chức năng)', 'Kiểm tra hệ thống HOẠT ĐỘNG TỐT THẾ NÀO ("how well") theo 8 đặc tính ISO 25010: Hiệu suất (Performance efficiency), Tương thích (Compatibility), Khả dụng (Usability/Interaction), Tin cậy (Reliability), Bảo mật (Security), Bảo trì (Maintainability), Khả chuyển (Portability/Flexibility), An toàn (Safety).'],
              ['Black-box (Hộp đen)', 'Dựa trên đặc tả hành vi, KHÔNG nhìn cấu trúc bên trong.'],
              ['White-box (Hộp trắng)', 'Dựa trên cấu trúc/triển khai bên trong (code, kiến trúc, workflow, data flow) để đo độ bao phủ cấu trúc.']
            ]
          },
          traps: [
            'Cả 4 Test Types đều có thể áp dụng ở TẤT CẢ các Test Levels; test phi chức năng nên bắt đầu sớm (thậm chí từ review hoặc component test).'
          ]
        },
        {
          fl: 'FL-2.2.3',
          kLevel: 'K2',
          title: 'Kiểm thử Xác nhận (Confirmation) vs Hồi quy (Regression)',
          keys: [
            { term: 'Khi sửa lỗi / đổi tính năng', desc: 'Bắt buộc phối hợp cả Confirmation (xác nhận sửa đúng) và Regression (không phát sinh lỗi lây) ở mọi cấp độ liên quan.' }
          ],
          table: {
            headers: ['Tiêu chí', 'Confirmation Testing', 'Regression Testing'],
            rows: [
              ['Mục đích', 'Xác nhận khiếm khuyết ban đầu ĐÃ ĐƯỢC SỬA thành công.', 'Đảm bảo thay đổi (hoặc bản sửa lỗi) KHÔNG gây hậu quả bất lợi (side effects) cho phần khác.'],
              ['Phạm vi', 'Chạy lại test từng fail (hoặc thêm test bao phủ chỗ sửa; eo hẹp thì chạy bước tái hiện).', 'Chạy lại trên cùng thành phần, thành phần khác, hệ thống liên kết hoặc môi trường. Nên làm Impact Analysis trước.'],
              ['Tự động hóa', 'Tùy trường hợp.', 'Ứng cử viên SỐ 1 cho tự động hóa & CI/CD vì chạy lặp lại nhiều lần và bộ test phình to dần.']
            ]
          }
        }
      ]
    },
    '2.3': {
      chapterId: 2,
      code: '2.3',
      title: 'Kiểm thử Bảo trì (Maintenance Testing)',
      oneLiner: 'Diễn ra trên hệ thống đang chạy (có kế hoạch hoặc hotfix) do 3 tác nhân: Sửa đổi (Modification), Chuyển đổi môi trường (Migration), Nghỉ hưu (Retirement).',
      cards: [
        {
          fl: 'FL-2.3.1',
          kLevel: 'K2',
          title: 'Phạm vi, Phân tích tác động & 3 Tác nhân Bảo trì',
          keys: [
            { term: 'Gồm 2 việc khi bảo trì', desc: 'Đánh giá phần thay đổi chạy đúng + kiểm tra hồi quy (regression) ở phần KHÔNG đổi.' },
            { term: 'Impact Analysis', desc: 'Phân tích tác động TRƯỚC khi sửa để quyết định có nên sửa hay không dựa trên hệ lụy tiềm ẩn.' },
            { term: '3 yếu tố quyết định phạm vi', desc: '(1) Mức độ rủi ro của thay đổi • (2) Kích thước hệ thống hiện tại • (3) Kích thước của thay đổi.' },
            { term: '3 Tác nhân (Triggers)', desc: '1. Modification (sửa lỗi, nâng cấp có kế hoạch, vá nóng hotfix) • 2. Migration/Upgrade (đổi nền tảng + test data conversion) • 3. Retirement (ngừng hệ thống → test lưu trữ data archiving & thủ tục khôi phục/truy xuất restore/retrieval).' }
          ],
          traps: [
            'BẪY ĐỀ THI: Phân biệt Maintenance testing (kiểm thử bảo trì khi sửa/di trú/ngừng hệ thống đang chạy) ≠ Maintainability testing (kiểm thử phi chức năng đo độ dễ sửa code). Bật tùy chọn ngôn ngữ có sẵn hoặc phát triển tính năng mới ở dự án mới KHÔNG phải trigger bảo trì.'
          ]
        }
      ]
    },
    '3.1': {
      chapterId: 3,
      code: '3.1',
      title: 'Cơ bản về Kiểm thử Tĩnh (Static Testing Basics)',
      oneLiner: 'Kiểm thử tĩnh KHÔNG chạy code (gồm Review thủ công & Static Analysis bằng tool), giúp tìm trực tiếp defect cực sớm với chi phí thấp.',
      cards: [
        {
          fl: 'FL-3.1.1',
          kLevel: 'K1',
          title: 'Sản phẩm Công việc nào Kiểm tra được bằng Kiểm thử Tĩnh?',
          keys: [
            { term: 'Hầu hết mọi Work Product', desc: 'Yêu cầu, mã nguồn, test plan, test case, backlog items, test charter, hợp đồng, mô hình (models)...' },
            { term: 'Điều kiện cho Review', desc: 'Bất kỳ tài liệu nào con người ĐỌC & HIỂU được.' },
            { term: 'Điều kiện cho Static Analysis', desc: 'Sản phẩm phải có CẤU TRÚC / cú pháp hình thức (code, model, văn bản chuẩn cú pháp); cũng gồm kiểm tra chính tả, độ dễ đọc.' },
            { term: 'Ngoại lệ KHÔNG phù hợp', desc: 'Sản phẩm khó diễn giải bởi người hoặc bị cấm phân tích (ví dụ: mã thực thi nhị phân của bên thứ 3 — 3rd party executable vì lý do pháp lý).' }
          ]
        },
        {
          fl: 'FL-3.1.2',
          kLevel: 'K2',
          title: 'Giá trị của Kiểm thử Tĩnh (Value of Static Testing)',
          keys: [
            { term: 'Sớm & Rẻ', desc: 'Tìm lỗi ngay đầu SDLC với ít công sức hơn (không cần viết test case) → giảm tổng chi phí sửa lỗi muộn.' },
            { term: 'Tìm lỗi Động bỏ sót', desc: 'Bắt được mã chết (unreachable code), sai mẫu thiết kế, lỗi trong tài liệu không thể thực thi.' },
            { term: 'Hỗ trợ cả Validation & Giao tiếp', desc: 'Stakeholder duyệt yêu cầu để đảm bảo đúng nhu cầu thực tế và tạo hiểu biết chung (shared understanding).' }
          ]
        },
        {
          fl: 'FL-3.1.3',
          kLevel: 'K2',
          title: 'So sánh Kiểm thử Tĩnh vs Kiểm thử Động',
          keys: [
            { term: 'Nguyên tắc cốt lõi', desc: 'Static tìm trực tiếp Defect trên tài liệu/code không cần chạy; Dynamic chạy code để kích hoạt Failure rồi mới truy ra Defect.' }
          ],
          table: {
            headers: ['Tiêu chí', 'Kiểm thử Tĩnh (Static)', 'Kiểm thử Động (Dynamic)'],
            rows: [
              ['Thực thi phần mềm', 'KHÔNG chạy đối tượng kiểm thử.', 'BẮT BUỘC thực thi phần mềm.'],
              ['Cách tìm lỗi', 'Tìm TRỰC TIẾP khiếm khuyết (defects).', 'Gây HỎNG HÓC (failures) rồi phân tích truy ra defect.'],
              ['Đối tượng áp dụng', 'Cả tài liệu KHÔNG thực thi được & code.', 'Chỉ sản phẩm THỰC THI được.'],
              ['Đặc tính đo lường', 'Đo chất lượng không phụ thuộc chạy code (vd: khả năng bảo trì).', 'Đo chất lượng phụ thuộc thực thi (vd: hiệu năng, tải).'],
              ['Lỗi dễ tìm hơn', 'Lỗi yêu cầu (mơ hồ/mâu thuẫn), kiến trúc DB kém, biến chưa khai báo, dead code, sai coding standard, sai tham số giao diện, buffer overflow, thiếu test coverage.', 'Lỗi chỉ bộc lộ khi chạy thực tế với dữ liệu/tải/luồng thời gian thực.']
            ]
          },
          traps: [
            'Static và Dynamic BỔ TRỢ cho nhau (complement each other), không cái nào thay thế hoàn toàn cái nào.'
          ]
        }
      ]
    },
    '3.2': {
      chapterId: 3,
      code: '3.2',
      title: 'Phản hồi Sớm, Quy trình Duyệt, Vai trò & 4 Loại Review',
      oneLiner: 'Quy trình duyệt gồm 5 bước chuẩn và 6 vai trò; mức độ trang trọng tăng dần từ Informal → Walkthrough → Technical Review → Inspection.',
      cards: [
        {
          fl: 'FL-3.2.1',
          kLevel: 'K1',
          title: 'Lợi ích Phản hồi Sớm & Thường xuyên từ Stakeholders',
          keys: [
            { term: 'Tránh thảm họa dự án', desc: 'Ngăn hiểu lầm yêu cầu, tránh làm lại tốn kém (costly rework), trễ hạn, đổ lỗi (blame games) và thất bại dự án.' },
            { term: 'Tập trung đúng giá trị', desc: 'Hiểu thay đổi sớm giúp nhóm tập trung tính năng mang lại giá trị cao nhất và giảm đúng rủi ro.' }
          ]
        },
        {
          fl: 'FL-3.2.2',
          kLevel: 'K2',
          title: '5 Hoạt động của Quy trình Duyệt (Review Process — ISO/IEC 20246)',
          keys: [
            { term: '1. Lập kế hoạch (Planning)', desc: 'Chốt phạm vi, mục đích, tài liệu cần duyệt, đặc tính cần kiểm, tiêu chí kết thúc (exit criteria), công sức & thời gian.' },
            { term: '2. Khởi động (Review initiation)', desc: 'Phát tài liệu/truy cập cho mọi người, đảm bảo hiểu rõ vai trò & sẵn sàng nguyên liệu.' },
            { term: '3. Duyệt cá nhân (Individual review)', desc: 'Từng reviewer tự xem trước (dùng checklist, scenario...), ghi nhận điểm bất thường (anomalies), khuyến nghị & câu hỏi.' },
            { term: '4. Giao tiếp & Phân tích (Communication & Analysis)', desc: 'Họp duyệt để phân tích mọi anomaly (vì không phải anomaly nào cũng là defect!), gán trạng thái, chủ sở hữu, chốt mức chất lượng & hành động tiếp theo.' },
            { term: '5. Sửa lỗi & Báo cáo (Fixing & Reporting)', desc: 'Tạo defect report cho từng defect để theo dõi khắc phục → đạt exit criteria thì nghiệm thu & báo cáo kết quả.' }
          ],
          traps: [
            'Tài liệu lớn có thể chạy quy trình duyệt NHIỀU LẦN cho từng phần; review càng chính thức thì càng đầy đủ các nhiệm vụ trên.'
          ]
        },
        {
          fl: 'FL-3.2.3',
          kLevel: 'K1',
          title: '6 Vai trò & Trách nhiệm trong Buổi Duyệt',
          keys: [
            { term: 'Phân biệt nhanh 2 cặp dễ nhầm', desc: 'Manager (cấp ngân sách/thời gian) vs Review Leader (điều phối tổng thể lịch/nhân sự); Moderator (điều hành buổi họp) vs Scribe (ghi chép lỗi & quyết định).' }
          ],
          table: {
            headers: ['Vai trò (Role)', 'Trách nhiệm cốt lõi'],
            rows: [
              ['Manager (Quản lý)', 'Quyết định CÁI GÌ được duyệt & cấp nguồn lực (nhân sự, thời gian).'],
              ['Author (Tác giả)', 'Tạo ra và sửa sản phẩm công việc đang được duyệt.'],
              ['Review Leader (Trưởng nhóm duyệt)', 'Chịu trách nhiệm TỔNG THỂ: chọn người tham gia, sắp xếp thời gian & địa điểm.'],
              ['Moderator / Facilitator (Điều phối viên)', 'Điều hành buổi họp hiệu quả, hòa giải, quản lý thời gian, tạo môi trường an toàn phát biểu tự do.'],
              ['Reviewer (Người duyệt)', 'Thực hiện duyệt để tìm bất thường (đồng nghiệp, SME chuyên môn, hoặc stakeholder).'],
              ['Scribe / Recorder (Thư ký)', 'Tổng hợp anomalies & ghi biên bản các quyết định, lỗi mới trong cuộc họp.']
            ]
          }
        },
        {
          fl: 'FL-3.2.4',
          kLevel: 'K2',
          title: 'So sánh 4 Loại hình Duyệt (Review Types)',
          keys: [
            { term: 'Thang trang trọng tăng dần', desc: 'Informal → Walkthrough → Technical Review → Inspection (cùng 1 tài liệu có thể duyệt không chính thức trước rồi duyệt chính thức sau).' }
          ],
          table: {
            headers: ['Loại Duyệt', 'Ai dẫn dắt?', 'Mục tiêu chính & Đặc điểm'],
            rows: [
              ['1. Informal Review (Không chính thức)', 'Không quy trình cứng', 'Tìm nhanh bất thường; KHÔNG bắt buộc biên bản tài liệu chính thức.'],
              ['2. Walkthrough (Duyệt dẫn dắt)', 'Author (Tác giả) dẫn dắt', 'Đánh giá chất lượng, đào tạo/chia sẻ cho reviewers, tạo ý tưởng, đạt đồng thuận; duyệt cá nhân trước là tùy chọn.'],
              ['3. Technical Review (Duyệt kỹ thuật)', 'Moderator (Điều phối viên)', 'Người duyệt có chuyên môn kỹ thuật; mục tiêu chính là ĐỒNG THUẬN & QUYẾT ĐỊNH KỸ THUẬT + tìm lỗi.'],
              ['4. Inspection (Thanh tra)', 'KHÔNG phải Author', 'Chính thức NHẤT, theo đủ 5 bước; mục tiêu chính tìm TỐI ĐA anomalies; thu thập metrics cải tiến quy trình & SDLC.']
            ]
          },
          traps: [
            'BẪY KINH ĐIỂN: Trong Inspection (Thanh tra), Tác giả (Author) TUYỆT ĐỐI KHÔNG ĐƯỢC làm Review Leader, Scribe (hoặc Moderator).',
            'Trong Walkthrough, chính Tác giả (Author) là người dẫn dắt buổi duyệt!'
          ]
        },
        {
          fl: 'FL-3.2.5',
          kLevel: 'K1',
          title: 'Các Yếu tố Thành công cho Buổi Duyệt',
          keys: [
            { term: 'Quy tắc vàng về mục tiêu', desc: 'Xác định mục tiêu rõ & exit criteria đo lường được. KHÔNG BAO GIỜ lấy việc đánh giá năng lực cá nhân người tham gia làm mục tiêu!' },
            { term: 'Tổ chức & Văn hóa', desc: 'Chọn đúng loại review • Chia tài liệu thành PHẦN NHỎ (small chunks) để không mất tập trung • Đủ thời gian chuẩn bị • Đào tạo vai trò • Điều phối tốt • Quản lý hỗ trợ • Văn hóa học hỏi.' }
          ]
        }
      ]
    },
    '4.1': {
      chapterId: 4,
      code: '4.1',
      title: 'Tổng quan 3 Nhóm Kỹ thuật Kiểm thử',
      oneLiner: 'Hộp đen dựa vào đặc tả hành vi; Hộp trắng dựa vào cấu trúc code bên trong; Kinh nghiệm tận dụng kỹ năng Tester để bổ trợ hai nhóm trên.',
      cards: [
        {
          fl: 'FL-4.1.1',
          kLevel: 'K2',
          title: 'Phân biệt Hộp đen vs Hộp trắng vs Kinh nghiệm',
          keys: [
            { term: 'Vai trò chung', desc: 'Hỗ trợ phân tích (test cái gì) và thiết kế (test như thế nào) để tạo tập test case nhỏ gọn nhưng đủ (tính điều kiện, coverage items, test data).' }
          ],
          table: {
            headers: ['Nhóm kỹ thuật', 'Cơ sở thiết kế test', 'Đặc trưng & Khi nào dùng'],
            rows: [
              ['Black-box (Hộp đen / Dựa đặc tả)', 'Hành vi đã quy định trong tài liệu đặc tả, không nhìn code.', 'Test case ĐỘC LẬP với cách code; đổi code mà hành vi giữ nguyên thì test vẫn dùng được.'],
              ['White-box (Hộp trắng / Dựa cấu trúc)', 'Cấu trúc bên trong & xử lý (code, đồ thị điều khiển, luồng dữ liệu).', 'Phụ thuộc thiết kế/code → chỉ viết được SAU KHI có thiết kế hoặc cài đặt.'],
              ['Experience-based (Dựa kinh nghiệm)', 'Kiến thức, trực giác, lịch sử lỗi của Tester.', 'Phụ thuộc mạnh kỹ năng Tester; BỔ TRỢ để bắt lỗi mà Black-box & White-box bỏ sót.']
            ]
          },
          traps: [
            'Điểm khác biệt CHÍNH giữa Black-box và Experience-based là CƠ SỞ KIỂM THỬ (Test Basis: đặc tả vs kinh nghiệm Tester) — cả hai đều dùng được ở mọi cấp độ và mọi SDLC. Không tồn tại nhóm kỹ thuật chuẩn tên "Risk-based test techniques"!'
          ]
        }
      ]
    },
    '4.2': {
      chapterId: 4,
      code: '4.2',
      title: '4 Kỹ thuật Hộp đen Trọng tâm Thi K3 (EP, BVA, Decision Table, State)',
      oneLiner: 'Phần ăn điểm nhiều nhất đề thi (K3): đếm phân vùng EP, tính điểm biên BVA 2 & 3 giá trị, rút gọn/đếm bảng quyết định, và đếm chuyển đổi trạng thái.',
      cards: [
        {
          fl: 'FL-4.2.1',
          kLevel: 'K3',
          title: 'Phân vùng Tương đương (Equivalence Partitioning — EP)',
          keys: [
            { term: 'Nguyên lý', desc: 'Chia dữ liệu (input, output, cấu hình, thời gian...) thành các tập KHÔNG GIAO NHAU, KHÁC RỖNG mà mọi phần tử cùng tập được xử lý như nhau → 1 giá trị đại diện mỗi phân vùng là đủ.' },
            { term: 'Valid vs Invalid', desc: 'Phân vùng hợp lệ (Valid) + Phân vùng không hợp lệ (Invalid). Với nhiều tham số, tiêu chí tối thiểu là Each Choice (mỗi phân vùng của mỗi tham số chạy ≥ 1 lần, không xét tổ hợp).' }
          ],
          formula: 'EP Coverage (%) = (Số phân vùng đã chạy ≥ 1 lần / Tổng số phân vùng đã xác định) × 100%',
          traps: [
            'MẸO THI K3 (Errata v4.0.1): Các phân vùng KHÔNG HỢP LỆ (Invalid) PHẢI được test RIÊNG LẺ từng cái một (in isolation) để tránh che khuất lỗi (defect masking)!'
          ]
        },
        {
          fl: 'FL-4.2.2',
          kLevel: 'K3',
          title: 'Phân tích Giá trị Biên (Boundary Value Analysis — BVA 2 & 3 giá trị)',
          keys: [
            { term: 'Điều kiện áp dụng', desc: 'CHỈ dùng cho các phân vùng CÓ THỨ TỰ (ordered partitions) — các phần tử nằm giữa min và max đều thuộc cùng phân vùng.' },
            { term: 'Tại sao BVA 3 giá trị mạnh hơn?', desc: 'Ví dụ code viết nhầm `if (x <= 10)` thành `if (x = 10)`: BVA 2 giá trị chỉ test {10, 11} nên SÓT lỗi; BVA 3 giá trị có thêm x = 9 nên BẮT ĐƯỢC.' }
          ],
          formula: 'Với đoạn số nguyên [Min .. Max]:\n• 2-value BVA (2 điểm/biên): { Min-1, Min, Max, Max+1 } → 4 điểm\n• 3-value BVA (3 điểm/biên): { Min-1, Min, Min+1, Max-1, Max, Max+1 } → 6 điểm\nCoverage (%) = (Số giá trị biên [và lân cận nếu là 3-value] đã chạy / Tổng mục bao phủ) × 100%',
          traps: [
            'Đọc kỹ đề là số nguyên (bước nhảy 1) hay số thập phân 0.01 (bước nhảy 0.01) để lấy đúng láng giềng sát nhất!',
            'Không dùng BVA cho phân vùng rời rạc không có thứ tự (vd: màu Đỏ/Xanh/Vàng).'
          ]
        },
        {
          fl: 'FL-4.2.3',
          kLevel: 'K3',
          title: 'Kiểm thử Bảng Quyết định (Decision Table Testing)',
          keys: [
            { term: '2 loại bảng', desc: 'Limited-entry (Boolean T/F) và Extended-entry (nhận nhiều giá trị/khoảng).' },
            { term: 'Ký hiệu chuẩn', desc: 'Điều kiện: T (True), F (False), "-" (Irrelevant — không ảnh hưởng), N/A (Infeasible — bất khả thi). Hành động: X (xảy ra), Trống (không xảy ra).' },
            { term: 'Đơn giản hóa & Tối thiểu hóa', desc: 'Xóa cột bất khả thi (infeasible); gộp các cột có cùng hành động bằng dấu "-" ở điều kiện không ảnh hưởng (minimized/collapsed table).' }
          ],
          formula: 'Bảng đầy đủ với N điều kiện Boolean có 2^N cột.\nDecision Table Coverage (%) = (Số cột KHẢ THI đã chạy / Tổng số cột KHẢ THI) × 100%',
          traps: [
            'Khi đề hỏi độ bao phủ 100%: chỉ tính các cột KHẢ THI (feasible columns), loại bỏ cột bất khả thi!',
            'Bẫy bảng quyết định: MÂU THUẪN (contradiction) = 1 tổ hợp khớp >= 2 cột có hành động khác nhau; THIẾU SÓT (omission) = 1 tổ hợp không khớp cột nào.'
          ]
        },
        {
          fl: 'FL-4.2.4',
          kLevel: 'K3',
          title: 'Kiểm thử Chuyển đổi Trạng thái (State Transition Testing)',
          keys: [
            { term: 'Cú pháp chuyển đổi', desc: 'event [guard condition] / action (điều kiện canh & hành động có thể lược bỏ).' },
            { term: 'State Diagram vs State Table', desc: 'Biểu đồ chỉ vẽ chuyển đổi HỢP LỆ; Bảng trạng thái (hàng = State, cột = Event) lộ rõ chuyển đổi KHÔNG HỢP LỆ (ô trống / empty cells).' },
            { term: '3 mức độ bao phủ (yếu → mạnh)', desc: '1. All states coverage (yếu nhất) → 2. Valid transitions / 0-switch coverage (phổ biến nhất) → 3. All transitions coverage (cả hợp lệ + thử chuyển đổi không hợp lệ, bắt buộc cho safety-critical).' }
          ],
          formula: '100% All transitions (hợp lệ + không hợp lệ) ⊃ 100% Valid transitions (0-switch) ⊃ 100% All states',
          traps: [
            'Khi kiểm thử chuyển đổi KHÔNG hợp lệ trong All transitions, mỗi test case chỉ nên thử MỘT chuyển đổi không hợp lệ để tránh defect masking!'
          ]
        }
      ]
    },
    '4.3': {
      chapterId: 4,
      code: '4.3',
      title: 'Kiểm thử Hộp trắng (Câu lệnh, Nhánh & Giá trị)',
      oneLiner: 'Quy tắc vàng thi cử: 100% Branch Coverage LUÔN đảm bảo 100% Statement Coverage, nhưng ngược lại thì KHÔNG.',
      cards: [
        {
          fl: 'FL-4.3.1',
          kLevel: 'K2',
          title: 'Kiểm thử Câu lệnh (Statement Testing & Coverage)',
          keys: [
            { term: 'Mục bao phủ', desc: 'Các câu lệnh thực thi được (executable statements).' },
            { term: 'Giới hạn', desc: '100% statement coverage vẫn có thể SÓT lỗi phụ thuộc dữ liệu (vd: chia cho 0) và SÓT nhánh ẩn (vd: lệnh IF không có ELSE).' }
          ],
          formula: 'Statement Coverage (%) = (Số câu lệnh đã chạy / Tổng số câu lệnh thực thi được) × 100%',
          traps: [
            '100% statement coverage nghĩa là mọi câu lệnh thực thi đã chạy >= 1 lần, nhưng KHÔNG đảm bảo 100% branch coverage và KHÔNG chắc chắn kích hoạt mọi failure (vd: x = y/z chỉ hỏng khi z = 0).'
          ]
        },
        {
          fl: 'FL-4.3.2',
          kLevel: 'K2',
          title: 'Kiểm thử Nhánh (Branch Testing & Coverage)',
          keys: [
            { term: 'Khái niệm Nhánh (Branch)', desc: 'Sự chuyển giao quyền điều khiển giữa 2 nút trong CFG, gồm cả nhánh VÔ ĐIỀU KIỆN (chạy thẳng) và CÓ ĐIỀU KIỆN (True/False của IF, switch/case, loop).' },
            { term: 'Quan hệ bao hàm (Subsumption)', desc: '100% Branch Coverage LUÔN ĐẢM BẢO 100% Statement Coverage — KHÔNG có chiều ngược lại!' },
            { term: 'Giới hạn', desc: '100% nhánh vẫn có thể sót lỗi cần chạy đúng một tổ hợp đường dẫn cụ thể (path).' }
          ],
          formula: 'Branch Coverage (%) = (Số nhánh đã chạy / Tổng số nhánh) × 100%',
          traps: [
            'Mục bao phủ (coverage items) của Branch Testing là SỐ CẠNH (edges) của đồ thị luồng điều khiển (CFG) — gồm cả nhánh vô điều kiện — KHÔNG phải số nút (nodes)!'
          ]
        },
        {
          fl: 'FL-4.3.3',
          kLevel: 'K2',
          title: 'Giá trị & Điểm yếu của Kiểm thử Hộp trắng',
          keys: [
            { term: 'Điểm mạnh cốt lõi', desc: 'Xét toàn bộ code triển khai → tìm được lỗi ngay cả khi tài liệu đặc tả mơ hồ/lỗi thời/thiếu (bắt được code thừa / code of commission); cung cấp thước đo bao phủ khách quan.' },
            { term: 'Điểm yếu cốt lõi', desc: 'KHÔNG phát hiện được yêu cầu bị Dev quên viết code (khiếm khuyết do bỏ sót — defects of omission).' },
            { term: 'Dùng trong Static Testing', desc: 'Áp dụng được ở kiểm thử tĩnh (dry run code, mã giả pseudocode chưa chạy được).' }
          ],
          traps: [
            'White-box hỗ trợ Black-box bằng cách đo độ phủ mã nguồn thực tế của bộ test hộp đen; Branch coverage KHÔNG bao hàm (subsume) Black-box!'
          ]
        }
      ]
    },
    '4.4': {
      chapterId: 4,
      code: '4.4',
      title: '3 Kỹ thuật Dựa trên Kinh nghiệm (Experience-Based)',
      oneLiner: 'Dùng kinh nghiệm & trực giác Tester để bổ trợ hộp đen/hộp trắng: Đoán lỗi (Error Guessing), Khám phá (Exploratory) và Danh sách kiểm tra (Checklist).',
      cards: [
        {
          fl: 'FL-4.4.1',
          kLevel: 'K2',
          title: 'Đoán lỗi (Error Guessing) & Tấn công lỗi (Fault Attacks)',
          keys: [
            { term: 'Error Guessing', desc: 'Dự đoán lỗi dựa trên hành vi quá khứ của app, sai sót Dev hay mắc (input, output, logic, tính toán, giao diện, dữ liệu) và lỗi từ hệ thống tương tự.' },
            { term: 'Fault Attacks (Tấn công lỗi)', desc: 'Cách làm CÓ PHƯƠNG PHÁP của Error Guessing: lập danh sách các lỗi tiềm ẩn rồi thiết kế test đánh thẳng vào từng lỗi.' }
          ],
          traps: [
            'Error guessing dự đoán Error (sai sót), Defect (khiếm khuyết) và Failure (hỏng hóc) — KHÔNG dự đoán các sự kiện nguyên nhân gốc rễ bên ngoài (root cause như dev bỏ lỡ hội thảo).'
          ]
        },
        {
          fl: 'FL-4.4.2',
          kLevel: 'K2',
          title: 'Kiểm thử Khám phá (Exploratory Testing)',
          keys: [
            { term: 'Đặc trưng', desc: 'Thiết kế + Thực thi + Đánh giá diễn ra ĐỒNG THỜI trong lúc học hiểu hệ thống.' },
            { term: 'Session-based testing', desc: 'Chạy theo phiên giới hạn thời gian (time-boxed), dẫn đường bởi Điều lệ kiểm thử (Test Charter), ghi chép test session sheet và kết thúc bằng họp báo cáo (debriefing).' },
            { term: 'Khi nào cực kỳ hữu ích', desc: 'Khi ít/thiếu đặc tả hoặc áp lực thời gian gấp; hiệu quả nhất với Tester nhiều kinh nghiệm, am hiểu nghiệp vụ & tò mò sáng tạo.' }
          ]
        },
        {
          fl: 'FL-4.4.3',
          kLevel: 'K2',
          title: 'Kiểm thử Dựa trên Danh sách kiểm tra (Checklist-Based)',
          keys: [
            { term: 'Cách viết Checklist', desc: 'Thường viết dạng câu hỏi kiểm tra được trực tiếp từng mục (chức năng & phi chức năng). KHÔNG đưa vào những thứ đã automate được, tiêu chí Entry/Exit hoặc ý quá chung chung.' },
            { term: 'Bảo trì định kỳ', desc: 'Phải cập nhật thường xuyên (thêm mẫu lỗi nghiêm trọng mới, tránh checklist quá dài) để chống hao mòn hiệu quả (wear out).' },
            { term: 'Checklist mức cao (High-level)', desc: 'Cho độ bao phủ tiềm năng LỚN hơn nhưng khả năng lặp lại (repeatability) THẤP hơn.' }
          ]
        }
      ]
    },
    '4.5': {
      chapterId: 4,
      code: '4.5',
      title: 'Kiểm thử Cộng tác (User Story 3C, INVEST, Acceptance Criteria, ATDD)',
      oneLiner: 'Khác với các kỹ thuật tìm lỗi, cách tiếp cận cộng tác hướng tới NGĂN NGỪA lỗi (defect avoidance) qua giao tiếp 3 góc nhìn (Business, Dev, Test).',
      cards: [
        {
          fl: 'FL-4.5.1',
          kLevel: 'K2',
          title: 'Viết User Story Cộng tác: 3 C\'s & INVEST',
          keys: [
            { term: '3 C\'s của User Story', desc: 'Card (Thẻ mô tả) • Conversation (Cuộc trò chuyện giải thích cách dùng) • Confirmation (Tiêu chí chấp nhận).' },
            { term: 'Mẫu câu chuẩn', desc: '"As a [role], I want [goal], so that I can [business value]" + Acceptance Criteria.' },
            { term: '6 chữ INVEST', desc: 'Independent (Độc lập) • Negotiable (Thương lượng được) • Valuable (Có giá trị) • Estimable (Ước lượng được) • Small (Nhỏ gọn) • Testable (Kiểm thử được).' },
            { term: '3 góc nhìn cộng tác', desc: 'Business + Development + Testing (Three Amigos) dùng brainstorming, mind mapping để có tầm nhìn chung.' }
          ]
        },
        {
          fl: 'FL-4.5.2',
          kLevel: 'K2',
          title: 'Tiêu chí Chấp nhận (Acceptance Criteria — AC)',
          keys: [
            { term: '5 Công dụng của AC', desc: 'Chốt phạm vi story • Tạo đồng thuận • Mô tả cả kịch bản tích cực (positive) & tiêu cực (negative) • Làm cơ sở test chấp nhận • Giúp ước lượng & lập kế hoạch.' },
            { term: '2 Định dạng phổ biến', desc: '1. Hướng kịch bản (Scenario-oriented): Given [tiên quyết] / When [hành động] / Then [kết quả]. • 2. Hướng quy tắc (Rule-oriented): gạch đầu dòng quy tắc hoặc bảng input-output.' }
          ]
        },
        {
          fl: 'FL-4.5.3',
          kLevel: 'K3',
          title: 'Phát triển Hướng Kiểm thử Chấp nhận (ATDD)',
          keys: [
            { term: 'Quy trình ATDD', desc: '(1) Specification Workshop (bộ ba phân tích & chốt AC, dọn sạch thiếu sót/mơ hồ) → (2) Tạo ca kiểm thử/ví dụ từ AC trước khi code → (3) Dev code & tự động hóa thành Executable Requirements.' },
            { term: 'Thứ tự & Phạm vi Test Case (K3)', desc: 'Viết Positive tests trước → Negative tests → Non-functional (hiệu năng, khả dụng). Test case PHẢI bao phủ đủ user story, KHÔNG vượt ra ngoài phạm vi story, và KHÔNG trùng lặp 2 test cho cùng 1 đặc tính!' }
          ],
          traps: [
            'BẪY ĐỀ K3 ATDD: Loại bỏ đáp án nào viết test vượt quá phạm vi của User Story hoặc thiếu kịch bản negative/ngoại lệ.'
          ]
        }
      ]
    },
    '5.1': {
      chapterId: 5,
      code: '5.1',
      title: 'Lập kế hoạch, Tiêu chí Vào/Ra, Ước lượng K3, Ưu tiên, Kim tự tháp & Q1–Q4',
      oneLiner: 'Chương trọng số cao thứ 2 (9/40 câu): nắm chắc DoR/DoD, 4 kỹ thuật ước lượng (công thức PERT), 3 chiến lược ưu tiên + phụ thuộc, Test Pyramid và 4 Góc phần tư Marick.',
      cards: [
        {
          fl: 'FL-5.1.1',
          kLevel: 'K2',
          title: 'Mục đích & 7 Nội dung điển hình của Test Plan',
          keys: [
            { term: '4 Mục đích', desc: 'Ghi nhận cách đạt mục tiêu & lịch trình • Đảm bảo đáp ứng tiêu chí • Phương tiện giao tiếp • Chứng minh tuân thủ Test Policy & Test Strategy (hoặc giải thích chỗ sai lệch).' },
            { term: '7 Nhóm nội dung', desc: 'Ngữ cảnh (scope, objectives, test basis) • Giả định & ràng buộc • Stakeholders • Giao tiếp & mẫu tài liệu • Risk register • Test approach (levels, types, techniques, entry/exit, metrics, env, data, độc lập...) • Ngân sách & lịch trình.' }
          ]
        },
        {
          fl: 'FL-5.1.2',
          kLevel: 'K1',
          title: 'Đóng góp của Tester trong Release vs Iteration Planning',
          keys: [
            { term: '2 tầng lập kế hoạch Agile', desc: 'Release Planning lập kế hoạch dài hạn cho cả đợt phát hành; Iteration Planning đi sâu từng sprint/vòng lặp đơn lẻ.' }
          ],
          table: {
            headers: ['Loại lập kế hoạch (Agile)', 'Tầm nhìn & Đóng góp của Tester'],
            rows: [
              ['Release Planning (Kế hoạch phát hành)', 'Nhìn tới đợt phát hành & Product Backlog: viết user story/AC test được, phân tích rủi ro dự án & chất lượng, ước lượng công sức theo story, chốt test approach & test plan cho bản phát hành.'],
              ['Iteration Planning (Kế hoạch vòng lặp)', 'Nhìn tới cuối 1 vòng lặp & Iteration Backlog: phân tích rủi ro chi tiết từng story, đánh giá testability, tách story thành test tasks, ước lượng từng task, làm mịn yêu cầu chức năng & phi chức năng.']
            ]
          }
        },
        {
          fl: 'FL-5.1.3',
          kLevel: 'K2',
          title: 'Tiêu chí Bắt đầu (Entry / DoR) vs Tiêu chí Kết thúc (Exit / DoD)',
          keys: [
            { term: 'Thiết lập theo từng Level', desc: 'Entry & Exit criteria phải định nghĩa riêng cho mỗi test level, thay đổi tùy theo test objectives.' }
          ],
          table: {
            headers: ['Tiêu chí', 'Entry Criteria (Agile: DoR)', 'Exit Criteria (Agile: DoD)'],
            rows: [
              ['Ý nghĩa', 'Điều kiện tiên quyết ĐỂ BẮT ĐẦU hoạt động.', 'Điều kiện PHẢI ĐẠT ĐỂ KẾT THÚC hoạt động/phát hành.'],
              ['Ví dụ điển hình', 'Đủ nhân lực/tool/môi trường/data/ngân sách; sẵn testware (test basis, stories, test cases); chất lượng đầu vào đạt (pass smoke tests).', 'Độ kỹ lưỡng (coverage đạt, defect mở/mật độ lỗi dưới ngưỡng, số fail); tiêu chí Có/Không (đã chạy hết plan, đã làm static, báo hết lỗi, automate xong regression).']
            ]
          },
          traps: [
            'Hết thời gian hoặc cạn ngân sách VẪN LÀ tiêu chí kết thúc HỢP LỆ nếu stakeholders rà soát & chấp nhận rủi ro go-live!'
          ]
        },
        {
          fl: 'FL-5.1.4',
          kLevel: 'K3',
          title: '4 Kỹ thuật Ước lượng Nỗ lực Kiểm thử (K3 Tính toán)',
          keys: [
            { term: 'Nguyên tắc ước lượng', desc: 'Mọi ước lượng đều dựa trên giả định & có sai số; chia nhỏ task lớn thành task nhỏ (WBS) sẽ ước lượng chính xác hơn.' }
          ],
          table: {
            headers: ['Kỹ thuật', 'Nhóm', 'Cách tính & Ứng dụng'],
            rows: [
              ['1. Tỷ lệ (Ratios)', 'Metrics-based', 'Dùng tỷ lệ lịch sử của tổ chức (vd: Dev:Test = 3:2, Dev = 600 ngày → Test = 600 × 2/3 = 400 ngày).'],
              ['2. Ngoại suy (Extrapolation)', 'Metrics-based', 'Đo sớm ngay trong dự án hiện tại rồi ngoại suy (vd: lấy trung bình 3 sprint gần nhất) — hợp SDLC lặp.'],
              ['3. Wideband Delphi / Planning Poker', 'Expert-based', 'Chuyên gia ước lượng ĐỘC LẬP → thảo luận điểm lệch → ước lượng lại độc lập đến khi đồng thuận (Agile dùng bài Planning Poker).'],
              ['4. Ước lượng 3 điểm (Three-Point / PERT)', 'Expert-based', 'Chuyên gia cho 3 số: Lạc quan nhất (a), Khả dĩ nhất (m), Bi quan nhất (b) → tính trung bình trọng số E & độ lệch SD.']
            ]
          },
          formula: 'Công thức 3 điểm:  E = (a + 4m + b) / 6    |    Độ lệch chuẩn SD = (b − a) / 6    (Khoảng tin cậy: E ± SD)'
        },
        {
          fl: 'FL-5.1.5',
          kLevel: 'K3',
          title: '3 Chiến lược Ưu tiên Ca kiểm thử & Quy tắc Phụ thuộc',
          keys: [
            { term: '1. Theo Rủi ro (Risk-based)', desc: 'Ca kiểm thử bao phủ rủi ro cao nhất chạy trước.' },
            { term: '2. Theo Độ bao phủ (Coverage-based)', desc: 'Chạy ca đạt coverage cao nhất trước (hoặc Additional coverage: ca tiếp theo là ca TĂNG THÊM nhiều phần chưa phủ nhất).' },
            { term: '3. Theo Yêu cầu (Requirements-based)', desc: 'Theo độ ưu tiên yêu cầu do stakeholders định.' }
          ],
          traps: [
            'BẪY ĐỀ K3 KINH ĐIỂN: Nếu ca kiểm thử ưu tiên CAO bị phụ thuộc kỹ thuật/dữ liệu vào ca ưu tiên THẤP → ca ưu tiên THẤP BẮT BUỘC phải chạy TRƯỚC! Cũng phải xét tính sẵn có của môi trường/tool/nhân sự.'
          ]
        },
        {
          fl: 'FL-5.1.6',
          kLevel: 'K1',
          title: 'Kim tự tháp Kiểm thử (Test Pyramid)',
          keys: [
            { term: 'Tầng đáy (Unit / Component)', desc: 'Số lượng NHIỀU nhất, độ mịn (granularity) cao, cô lập cao, chạy CỰC NHANH.' },
            { term: 'Tầng giữa (Service / API / Integration)', desc: 'Số lượng trung bình, kiểm thử tương tác & dịch vụ.' },
            { term: 'Tầng đỉnh (UI / End-to-End)', desc: 'Số lượng ÍT nhất, phức tạp, ít cô lập (phụ thuộc nhiều thành phần) và chạy CHẬM nhất.' }
          ]
        },
        {
          fl: 'FL-5.1.7',
          kLevel: 'K2',
          title: '4 Góc phần tư Kiểm thử (Testing Quadrants Q1–Q4)',
          keys: [
            { term: '2 trục của Brian Marick', desc: 'Trục 1: Hướng Công nghệ vs Hướng Nghiệp vụ • Trục 2: Hỗ trợ nhóm (định hướng phát triển) vs Phê bình sản phẩm (đo lường hành vi).' }
          ],
          table: {
            headers: ['Góc phần tư', 'Trục phân loại', 'Nội dung & Tự động hóa'],
            rows: [
              ['Q1', 'Hướng Công nghệ + Hỗ trợ nhóm', 'Unit/Component test, Component Integration test — Tự động hóa trong CI.'],
              ['Q2', 'Hướng Nghiệp vụ + Hỗ trợ nhóm', 'Functional test, User Story, Examples, API test, UX prototype, Simulations — Thủ công hoặc Tự động.'],
              ['Q3', 'Hướng Nghiệp vụ + Phê bình sản phẩm', 'Exploratory testing, Usability testing, UAT — Hướng người dùng, thường THỦ CÔNG.'],
              ['Q4', 'Hướng Công nghệ + Phê bình sản phẩm', 'Smoke tests & Non-functional tests (Hiệu năng, Tải, Bảo mật — TRỪ Usability) — Thường TỰ ĐỘNG HÓA bằng tool.']
            ]
          },
          traps: [
            'BẪY ĐỀ THI: Usability là kiểm thử phi chức năng nhưng nằm ở Q3 (Hướng nghiệp vụ, Thủ công), KHÔNG nằm ở Q4!'
          ]
        }
      ]
    },
    '5.2': {
      chapterId: 5,
      code: '5.2',
      title: 'Quản lý Rủi ro (Project vs Product Risk, Phân tích & Kiểm soát)',
      oneLiner: 'Risk Level = Likelihood × Impact. Phân tích rủi ro (Identification + Assessment) quyết định mức độ kỹ lưỡng khi test; Kiểm soát rủi ro (Mitigation + Monitoring) giúp hạ rủi ro.',
      cards: [
        {
          fl: 'FL-5.2.1',
          kLevel: 'K1',
          title: 'Định nghĩa Rủi ro & 2 Thuộc tính đo lường',
          keys: [
            { term: 'Rủi ro (Risk)', desc: 'Sự kiện/tình huống tiềm ẩn nếu xảy ra sẽ gây hậu quả bất lợi (adverse effect).' },
            { term: '2 Thuộc tính', desc: 'Khả năng xảy ra (Risk Likelihood: 0 < p < 1) và Mức độ tác động/thiệt hại (Risk Impact / Harm).' }
          ],
          formula: 'Risk Level = Risk Likelihood × Risk Impact',
          traps: [
            'Bẫy công thức ngược: Risk Level = Likelihood × Impact ⇒ Risk Impact = Risk Level / Likelihood (vd: $1,000 / 50% = $2,000 — đừng nhân nhầm thành $500!).'
          ]
        },
        {
          fl: 'FL-5.2.2',
          kLevel: 'K2',
          title: 'Phân biệt Rủi ro Dự án (Project) vs Rủi ro Sản phẩm (Product)',
          keys: [
            { term: 'Mẹo phân biệt nhanh', desc: 'Hỏi "Nó làm hỏng lịch/chi phí quản lý hay làm phần mềm chạy sai/chậm/lộ bảo mật?" → Quản lý = Project Risk; Chất lượng app = Product Risk.' }
          ],
          table: {
            headers: ['Loại rủi ro', 'Bản chất & Ví dụ hay ra thi'],
            rows: [
              ['Project Risks (Rủi ro Dự án)', 'Ảnh hưởng tiến độ, ngân sách, phạm vi quản lý dự án: thiếu nhân sự/kỹ năng, giao môi trường chậm, ước lượng sai, cắt ngân sách, phình phạm vi (scope creep), bên thứ 3 giao trễ/phá sản.'],
              ['Product Risks (Rủi ro Sản phẩm)', 'Ảnh hưởng đặc tính chất lượng phần mềm (ISO 25010): tính toán sai, thiếu tính năng, lỗi runtime, phản hồi chậm, UX kém, lỗ hổng bảo mật → gây mất doanh thu, phạt pháp lý, tai nạn.']
            ]
          },
          traps: [
            'Kiến trúc kém (poor architecture) và phản hồi quá chậm là PRODUCT RISK (chất lượng SP); còn trượt phạm vi (scope creep), cắt chi phí và tool kém là PROJECT RISK.'
          ]
        },
        {
          fl: 'FL-5.2.3',
          kLevel: 'K2',
          title: 'Phân tích Rủi ro Sản phẩm & Tác động đến Kiểm thử',
          keys: [
            { term: '2 Bước Phân tích', desc: '(1) Nhận diện rủi ro (brainstorming, workshop, phỏng vấn, biểu đồ nhân quả) → (2) Đánh giá rủi ro (phân loại, tính Likelihood/Impact/Level định lượng hoặc ma trận định tính, xếp ưu tiên).' },
            { term: 'Tác động đến Kiểm thử', desc: 'Quyết định: Phạm vi test • Cấp độ & loại test cần chọn • Kỹ thuật & mức độ bao phủ • Ước lượng công sức • Thứ tự ưu tiên chạy trước • Hoạt động phi kiểm thử giảm rủi ro.' }
          ],
          traps: [
            'Giám sát rủi ro (monitoring) và triển khai biện pháp giảm thiểu (mitigation) thuộc KIỂM SOÁT RỦI RO (Risk Control), KHÔNG thuộc Phân tích rủi ro (Risk Analysis); phân tích rủi ro không tự sinh coverage items.'
          ]
        },
        {
          fl: 'FL-5.2.4',
          kLevel: 'K2',
          title: 'Kiểm soát Rủi ro Sản phẩm (Mitigation + Monitoring)',
          keys: [
            { term: '4 Tùy chọn ứng phó', desc: 'Giảm thiểu bằng kiểm thử (Mitigation by testing) • Chấp nhận rủi ro (Acceptance) • Chuyển giao rủi ro (Transfer, vd: bảo hiểm/thuê ngoài) • Kế hoạch dự phòng (Contingency plan).' },
            { term: 'Hành động giảm thiểu bằng Testing', desc: 'Chọn tester đúng kỹ năng • Chọn mức độc lập phù hợp • Review & Static analysis • Chọn kỹ thuật & mức coverage phù hợp • Chọn đúng test type • Chạy dynamic & regression test.' }
          ]
        }
      ]
    },
    '5.3': {
      chapterId: 5,
      code: '5.3',
      title: 'Giám sát, Kiểm soát, Hoàn tất, 7 Nhóm Metrics & Báo cáo',
      oneLiner: 'Monitoring thu thập metrics; Control phát chỉ thị điều chỉnh; Completion đóng mốc với Test Completion Report.',
      cards: [
        {
          fl: 'FL-5.3.1',
          kLevel: 'K1',
          title: '7 Nhóm Số liệu Đo lường Kiểm thử (Test Metrics)',
          keys: [
            { term: '1. Tiến độ dự án', desc: '% hoàn thành công việc (task completion), mức dùng nguồn lực, công sức test.' },
            { term: '2. Tiến độ kiểm thử', desc: 'Tiến độ viết test/chuẩn bị môi trường; số test case run/not run, passed/failed, thời gian chạy.' },
            { term: '3. Chất lượng sản phẩm', desc: 'Tính sẵn sàng (availability), thời gian phản hồi (response time), MTTF.' },
            { term: '4. Khiếm khuyết (Defects)', desc: 'Số lượng & ưu tiên lỗi tìm/sửa, mật độ lỗi (defect density), DDP (Defect Detection Percentage).' },
            { term: '5. Rủi ro (Risk)', desc: 'Mức độ rủi ro còn lại (residual risk level).' },
            { term: '6. Độ bao phủ (Coverage)', desc: 'Độ bao phủ yêu cầu (requirements coverage), độ bao phủ mã nguồn (code coverage).' },
            { term: '7. Chi phí (Cost)', desc: 'Chi phí kiểm thử (cost of testing), chi phí chất lượng của tổ chức (cost of quality).' }
          ]
        },
        {
          fl: 'FL-5.3.2',
          kLevel: 'K2',
          title: 'So sánh Báo cáo Tiến độ (Progress) vs Báo cáo Hoàn tất (Completion)',
          keys: [
            { term: 'Khác biệt mục đích', desc: 'Progress Report phát hành liên tục để điều phối giữa chừng; Completion Report chốt sổ chất lượng & rút bài học khi đóng mốc.' }
          ],
          table: {
            headers: ['Tiêu chí', 'Test Progress Report (Status Report)', 'Test Completion Report'],
            rows: [
              ['Tần suất', 'Định kỳ (hàng ngày, hàng tuần, mỗi sprint) để hỗ trợ Test Control liên tục.', 'Tạo MỘT LẦN khi kết thúc mốc (dự án, test level, test type, release).'],
              ['Nội dung chính', 'Kỳ báo cáo • Tiến độ & sai lệch • Trở ngại (impediments) & cách xử lý tạm • Metrics • Rủi ro mới/thay đổi • Kế hoạch kỳ tới.', 'Tóm tắt kiểm thử • Đánh giá chất lượng vs kế hoạch & Exit criteria • Sai lệch lịch/chi phí • Trở ngại • Metrics tổng hợp • Rủi ro chưa giảm & Lỗi chưa sửa • Lessons learned.']
            ]
          },
          traps: [
            'Test Progress Report là đầu vào chính của Monitoring/Control và Test Completion (KHÔNG phải Design/Analysis). Chi tiết các bước tái hiện từng lỗi thuộc Defect Report, KHÔNG thuộc Test Report!'
          ]
        },
        {
          fl: 'FL-5.3.3',
          kLevel: 'K2',
          title: '5 Kênh Truyền đạt Trạng thái Kiểm thử',
          keys: [
            { term: '5 Cách truyền đạt', desc: '(1) Giao tiếp trực tiếp bằng lời (Verbal) • (2) Bảng thông tin (Dashboards: CI/CD, task board, burn-down chart) • (3) Kênh điện tử (email, chat) • (4) Tài liệu trực tuyến (Online docs) • (5) Báo cáo chính thức (Formal reports) — chọn kênh tùy văn hóa, stakeholder & đội ngũ phân tán.' }
          ]
        }
      ]
    },
    '5.4': {
      chapterId: 5,
      code: '5.4',
      title: 'Quản lý Cấu hình (Configuration Management — CM)',
      oneLiner: 'CM gán định danh duy nhất, kiểm soát phiên bản và khóa Baseline cho mọi testware & phần mềm để kiểm thử luôn tái lập được (reproducible).',
      cards: [
        {
          fl: 'FL-5.4.1',
          kLevel: 'K2',
          title: 'Cách Quản lý Cấu hình (CM) hỗ trợ Kiểm thử',
          keys: [
            { term: 'Configuration Items', desc: 'Coi test plan, strategy, test conditions, test cases, scripts, logs, reports và test items là các hạng mục cấu hình.' },
            { term: 'Baseline & Change Control', desc: 'Sản phẩm đã duyệt thành Baseline — chỉ đổi qua quy trình kiểm soát thay đổi chính thức; luôn có thể revert về baseline cũ để tái hiện kết quả.' },
            { term: '4 Cam kết của CM', desc: 'Định danh duy nhất (uniquely identified) • Kiểm soát phiên bản (version controlled) • Theo dõi thay đổi (tracked) • Liên kết truy vết & tham chiếu rõ ràng không mơ hồ.' }
          ],
          traps: [
            'BẪY PHÂN BIỆT: Gán và theo dõi TRẠNG THÁI LỖI (defect status) thuộc Quản lý Khiếm khuyết (Defect Management), KHÔNG phải Quản lý Cấu hình (Configuration Management).'
          ]
        }
      ]
    },
    '5.5': {
      chapterId: 5,
      code: '5.5',
      title: 'Quản lý Khiếm khuyết (Defect Management & Báo cáo Lỗi K3)',
      oneLiner: 'Quy trình xử lý defect từ ghi nhận tới đóng; nắm chắc các trường bắt buộc trong Defect Report cho câu hỏi tình huống K3.',
      cards: [
        {
          fl: 'FL-5.5.1',
          kLevel: 'K3',
          title: 'Quy trình & Các trường Bắt buộc của Defect Report (K3)',
          keys: [
            { term: 'Luồng xử lý tối thiểu', desc: 'Log (ghi nhận) → Analyze & Classify (phân tích/phân loại) → Decide response (sửa hay giữ nguyên) → Close (đóng).' },
            { term: '3 Mục tiêu báo cáo lỗi', desc: 'Cung cấp đủ thông tin để xử lý • Theo dõi chất lượng sản phẩm • Gợi ý cải tiến quy trình Dev & Test.' },
            { term: 'Các trường chuẩn (Thi K3)', desc: 'ID duy nhất • Tiêu đề ngắn gọn • Ngày phát hiện, tổ chức, tác giả & vai trò • Định danh test object (version) & test environment • Ngữ cảnh (test case, pha SDLC, kỹ thuật/data) • Mô tả failure + các bước tái hiện + log/DB dump/screenshot • Expected vs Actual results • Severity (mức độ nghiêm trọng/tác động) • Priority (độ ưu tiên sửa) • Trạng thái (open, deferred, duplicate, waiting fix, awaiting confirmation, re-opened, closed, rejected) • Tham chiếu (test case ID).' }
          ],
          traps: [
            'BẪY K3: Câu hỏi K3 hay cho 1 bản nháp Defect Report và hỏi THIẾU trường nào quan trọng nhất để Dev tái hiện (thường là thiếu Expected/Actual result, Environment/Build version hoặc Steps to reproduce), hoặc lẫn lộn giữa Severity (tác động kỹ thuật/nghiệp vụ) và Priority (mức độ gấp phải sửa trước).',
            'Bẫy tái hiện nhanh: với lỗi web/UI cần ghi rõ môi trường (trình duyệt, phiên bản, OS/thiết bị) và dữ liệu đầu vào cụ thể (user/record nào lỗi); KHÔNG đính memory dump/DB snapshot sau MỌI bước vì gây nhiễu và kéo dài thời gian đọc.'
          ]
        }
      ]
    },
    '6.1': {
      chapterId: 6,
      code: '6.1',
      title: 'Phân loại Công cụ Hỗ trợ Kiểm thử (Test Tools)',
      oneLiner: 'Công cụ hỗ trợ mọi khâu kiểm thử — kể cả bảng tính Excel cũng được coi là công cụ kiểm thử nếu dùng hỗ trợ việc test.',
      cards: [
        {
          fl: 'FL-6.1.1',
          kLevel: 'K2',
          title: 'Các Nhóm Công cụ Kiểm thử chính & Vai trò',
          keys: [
            { term: 'Phạm vi khái niệm', desc: 'Mọi công cụ hỗ trợ hoạt động test đều tính — kể cả bảng tính Excel, máy ảo hay Docker.' }
          ],
          table: {
            headers: ['Nhóm công cụ', 'Hỗ trợ công việc gì?'],
            rows: [
              ['Quản lý kiểm thử (Test Management)', 'Quản lý SDLC, requirements, test cases, defects, cấu hình & báo cáo tiến độ.'],
              ['Kiểm thử tĩnh (Static Testing)', 'Hỗ trợ reviews và phân tích tĩnh mã nguồn/tài liệu.'],
              ['Thiết kế & Triển khai (Design & Impl.)', 'Sinh tự động test cases, chuẩn bị/ẩn danh test data và test procedures.'],
              ['Thực thi & Bao phủ (Execution & Coverage)', 'Chạy kịch bản test tự động (test harness) và đo statement/branch coverage.'],
              ['Phi chức năng (Non-functional)', 'Test tải, hiệu năng, bảo mật — những việc thủ công khó hoặc không làm nổi.'],
              ['DevOps & Cộng tác (Collaboration)', 'CI/CD pipeline, automated build, theo dõi luồng việc và công cụ giao tiếp.'],
              ['Mở rộng & Chuẩn hóa (Scalability)', 'Máy ảo (VMs), containers (Docker) và các tool hỗ trợ khác (vd: Excel/Spreadsheets).']
            ]
          },
          traps: [
            'Tổ chức ca kiểm thử + lỗi + cấu hình thuộc Test Management tools (Defect Management tool chỉ lo lỗi). Hai nhóm hỗ trợ THỰC THI kiểm thử (test execution) nổi bật: DevOps tools (CI/CD) và Non-functional testing tools.'
          ]
        }
      ]
    },
    '6.2': {
      chapterId: 6,
      code: '6.2',
      title: 'Lợi ích và Rủi ro của Tự động hóa Kiểm thử',
      oneLiner: 'Mua công cụ chưa chắc thành công — cần công sức triển khai, đào tạo & bảo trì kịch bản; tuyệt đối không để tool thay thế tư duy phản biện của người test.',
      cards: [
        {
          fl: 'FL-6.2.1',
          kLevel: 'K1',
          title: 'Lợi ích vs Rủi ro của Tự động hóa Kiểm thử',
          keys: [
            { term: 'Điều kiện thành công', desc: 'Chỉ mua tool chưa đủ — cần đầu tư công sức triển khai, đào tạo & bảo trì test scripts; tuyệt đối không bỏ qua tư duy phản biện của con người.' }
          ],
          table: {
            headers: ['Lợi ích tiềm năng (Benefits)', 'Rủi ro tiềm ẩn (Risks)'],
            rows: [
              ['Tiết kiệm thời gian nhờ giảm việc lặp lại (regression, nhập liệu, so sánh kết quả, check coding standard).', 'Kỳ vọng phi thực tế vào tính năng & sự dễ dùng của công cụ.'],
              ['Ngăn lỗi thao tác thủ công nhờ tính nhất quán & lặp lại chính xác.', 'Ước lượng sai thời gian, chi phí, công sức đưa tool vào & BẢO TRÌ test scripts.'],
              ['Đánh giá khách quan (vd: coverage) và đo các chỉ số phức tạp.', 'Dùng tool khi kiểm thử thủ công phù hợp hơn; ỷ lại tool mà bỏ tư duy phản biện.'],
              ['Dễ tổng hợp báo cáo (biểu đồ, tiến độ, tỷ lệ lỗi, thời lượng chạy).', 'Phụ thuộc nhà cung cấp (phá sản/ngừng hỗ trợ) hoặc Open-Source bị bỏ rơi / phải update quá nhiều.'],
              ['Rút ngắn thời gian chạy test → phản hồi sớm, ra thị trường nhanh hơn; Tester rảnh tay thiết kế test sâu hơn.', 'Không tương thích với nền tảng phát triển hoặc không đạt tiêu chuẩn an toàn/pháp lý.']
            ]
          },
          traps: [
            'Không công cụ nào tự sinh test case mà bỏ qua test basis; đo độ phủ khách quan KHÔNG tự làm tăng độ phủ; không tương thích nền tảng phát triển (incompatibility with dev platform) là RỦI RO điển hình của automation.'
          ]
        }
      ]
    }
  }
}, {
  getSection(code) {
    const key = String(code || '').trim();
    return this.sections[key] || null;
  },
  getChapterSections(chapterId) {
    const cid = Number(chapterId);
    return Object.keys(this.sections)
      .map((k) => this.sections[k])
      .filter((sec) => sec && sec.chapterId === cid)
      .sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
  },
  getAllFlCodes() {
    const codes = [];
    Object.keys(this.sections).forEach((k) => {
      const sec = this.sections[k];
      if (!sec || !Array.isArray(sec.cards)) return;
      sec.cards.forEach((c) => {
        if (c && c.fl) codes.push(c.fl);
      });
    });
    return codes;
  },
  getSearchText(code) {
    const sec = this.getSection(code);
    if (!sec) return '';
    const parts = [sec.code, sec.title, sec.oneLiner];
    (sec.cards || []).forEach((c) => {
      parts.push(c.fl, c.kLevel, c.title, c.formula || '');
      (c.keys || []).forEach((item) => parts.push(item.term, item.desc));
      if (c.table) {
        parts.push((c.table.headers || []).join(' '));
        (c.table.rows || []).forEach((r) => parts.push(r.join(' ')));
      }
      (c.traps || []).forEach((t) => parts.push(t));
    });
    return parts.filter(Boolean).join(' ').toLowerCase();
  }
});
