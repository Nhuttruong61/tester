/**
 * DANH MỤC 10 ĐỀ THI THỬ ISTQB CTFL v4.0 / v4.0.1:
 *  - 4 Bộ Đề Mẫu Chính Thức từ istqb.org (Set A v1.7, Set B v1.7, Set C v1.6, Set D v1.5 — 160 câu)
 *  - 6 Bộ Đề Tự Luyện tăng dần độ khó & bẫy từ Giáo trình v4.0.1 (Cấp 1 -> Cấp 6 — 240 câu)
 * Đảm bảo:
 *  - 10 bộ đề hoàn toàn KHÔNG TRÙNG NHAU (10 × 40 = 400 câu độc lập)
 *  - Đúng chuẩn ma trận ISTQB CTFL v4.0.1: Ch1: 8 | Ch2: 6 | Ch3: 4 | Ch4: 11 | Ch5: 9 | Ch6: 2
 *  - Ghi rõ nguồn gốc minh bạch: Đề chính thức (istqb.org) tách biệt với Đề tự luyện biên soạn mới.
 */
(function (global) {
  'use strict';

  const EXAM_WEIGHTS = { 1: 8, 2: 6, 3: 4, 4: 11, 5: 9, 6: 2 };

  function idsFromBank(arr) {
    return Array.isArray(arr) ? arr.map((q) => q && q.id).filter(Boolean) : [];
  }

  const MOCK_EXAMS = [
    // =========================================================================
    // 4 BỘ ĐỀ MẪU CHÍNH THỨC ISTQB.ORG (CTFL v4.0)
    // =========================================================================
    {
      id: 'istqb_v4_set_a',
      category: 'official',
      year: 'v1.7',
      code: 'ISTQB SET A',
      badge: 'CHÍNH THỨC ISTQB.ORG',
      title: 'Đề Mẫu Chính Thức ISTQB — Set A (v1.7)',
      subtitle: 'Tải trực tiếp từ istqb.org • Phát hành 01/04/2025 • Bản dịch Việt–Anh',
      difficultyLevel: 2,
      difficultyLabel: 'Chuẩn Quốc Tế • Set A',
      tierClass: 'tier-official',
      trapLevel: 'Chuẩn đề mẫu ISTQB v4.0',
      description: 'Nguyên bản 40 câu chính thức kèm mã Learning Objective (FL-x.x.x), giữ nguyên câu chọn 2 đáp án & bài toán K3 chuẩn hội đồng ISTQB.',
      questionIds: idsFromBank(global.CTFL_OFFICIAL_SET_A)
    },
    {
      id: 'istqb_v4_set_b',
      category: 'official',
      year: 'v1.7',
      code: 'ISTQB SET B',
      badge: 'CHÍNH THỨC ISTQB.ORG',
      title: 'Đề Mẫu Chính Thức ISTQB — Set B (v1.7)',
      subtitle: 'Tải trực tiếp từ istqb.org • Phát hành 01/04/2025 • Bản dịch Việt–Anh',
      difficultyLevel: 3,
      difficultyLabel: 'Chuẩn Quốc Tế • Set B',
      tierClass: 'tier-official',
      trapLevel: 'Chuẩn đề mẫu ISTQB v4.0',
      description: 'Đề chính thức Set B nổi bật với bài ước lượng tỷ lệ (Ratios), sơ đồ lịch chạy phụ thuộc, và phân tích bảng quyết định/biên chuẩn mực.',
      questionIds: idsFromBank(global.CTFL_OFFICIAL_SET_B)
    },
    {
      id: 'istqb_v4_set_c',
      category: 'official',
      year: 'v1.6',
      code: 'ISTQB SET C',
      badge: 'CHÍNH THỨC ISTQB.ORG',
      title: 'Đề Mẫu Chính Thức ISTQB — Set C (v1.6)',
      subtitle: 'Tải trực tiếp từ istqb.org • Phát hành 25/03/2025 • Bản dịch Việt–Anh',
      difficultyLevel: 3,
      difficultyLabel: 'Chuẩn Quốc Tế • Set C',
      tierClass: 'tier-official',
      trapLevel: 'Chuẩn đề mẫu ISTQB v4.0',
      description: 'Bao gồm sơ đồ trạng thái, đồ thị luồng điều khiển (Branch coverage), mô hình ngoại suy E(5) và phát hiện mâu thuẫn bảng quyết định.',
      questionIds: idsFromBank(global.CTFL_OFFICIAL_SET_C)
    },
    {
      id: 'istqb_v4_set_d',
      category: 'official',
      year: 'v1.5',
      code: 'ISTQB SET D',
      badge: 'CHÍNH THỨC ISTQB.ORG',
      title: 'Đề Mẫu Chính Thức ISTQB — Set D (v1.5)',
      subtitle: 'Tải trực tiếp từ istqb.org • Phát hành 02/05/2025 • Bản dịch Việt–Anh',
      difficultyLevel: 4,
      difficultyLabel: 'Chuẩn Quốc Tế • Set D',
      tierClass: 'tier-official',
      trapLevel: 'Chuẩn đề mẫu ISTQB v4.0',
      description: 'Bộ đề mẫu mới nhất với 3 câu chọn 2 đáp án, bài 3-point estimation nhân 4 ca, additional coverage prioritization và rủi ro sản phẩm.',
      questionIds: idsFromBank(global.CTFL_OFFICIAL_SET_D)
    },

    // =========================================================================
    // 6 BỘ ĐỀ TỰ LUYỆN BIÊN SOẠN MỚI (TĂNG DẦN ĐỘ KHÓ & MẬT ĐỘ BẪY)
    // =========================================================================
    {
      id: 'exam_2022',
      category: 'practice',
      year: '2022',
      code: 'LUYỆN-01',
      title: 'Đề Luyện Cấp 1 — Nền Tảng Chuẩn Hóa',
      subtitle: 'Khởi động làm quen cấu trúc đề 40 câu & thuật ngữ cốt lõi',
      difficultyLevel: 1,
      difficultyLabel: 'Cấp 1/6 • Dễ – Cơ bản',
      tierClass: 'tier-1',
      trapLevel: 'Thấp (Bẫy nhận biết)',
      description: 'Tự biên soạn bám giáo trình v4.0.1: khái niệm nền tảng K1/K2, 7 nguyên lý kiểm thử, vai trò cơ bản và cân bằng độ dài phương án.',
      questionIds: [
        'q1_01', 'q1_05', 'q1_17', 'q1_16', 'q1_02', 'q1_03', 'q1_04', 'q1_06',
        'q2_02', 'q2_05', 'q2_10', 'q2_15', 'q2_01', 'q2_03',
        'q3_01', 'q3_05', 'q3_09', 'q3_10',
        'q4_01', 'q4_12', 'q4_15', 'q4_18', 'q4_21', 'q4_03', 'q4_10', 'q4_13', 'q4_14', 'q4_16', 'q4_17',
        'q5_10', 'q5_01', 'q5_05', 'q5_08', 'q5_15', 'q5_18', 'q5_02', 'q5_03', 'q5_07',
        'q6_05', 'q6_06'
      ]
    },
    {
      id: 'exam_2023',
      category: 'practice',
      year: '2023',
      code: 'LUYỆN-02',
      title: 'Đề Luyện Cấp 2 — Chuẩn Quốc Tế v4.0',
      subtitle: 'Tình huống thực tế kết hợp K3 cơ bản (EP, BVA, PERT, Phụ thuộc)',
      difficultyLevel: 2,
      difficultyLabel: 'Cấp 2/6 • Trung bình',
      tierClass: 'tier-2',
      trapLevel: 'Vừa (Bẫy phân biệt)',
      description: 'Không trùng câu với các đề khác; bắt đầu tăng các bài tính toán K3 và tình huống phân biệt khái niệm dễ nhầm trong v4.0.1.',
      questionIds: [
        'q1_07', 'q1_08', 'q1_09', 'q1_10', 'q1_11', 'q1_12', 'q1_13', 'q1_14',
        'q2_04', 'q2_06', 'q2_07', 'q2_08', 'q2_09', 'q2_11',
        'q3_14', 'q3_02', 'q3_03', 'q3_04',
        'q4_19', 'q4_20', 'q4_22', 'q4_02', 'q4_04', 'q4_07', 'q4_08', 'q4_09', 'q4_05', 'q4_06', 'q4_11',
        'q5_09', 'q5_11', 'q5_12', 'q5_13', 'q5_14', 'q5_16', 'q5_04', 'q5_17', 'q5_06',
        'q6_01', 'q6_02'
      ]
    },
    {
      id: 'exam_2024',
      category: 'practice',
      year: '2024',
      code: 'LUYỆN-03',
      title: 'Đề Luyện Cấp 3 — Thực Chiến v4.0.1',
      subtitle: 'Tăng cường Shift-Left, Whole-Team, Test Quadrants & K3 thực chiến',
      difficultyLevel: 3,
      difficultyLabel: 'Cấp 3/6 • Khá khó',
      tierClass: 'tier-3',
      trapLevel: 'Khá cao (Bẫy bước nhảy & ngữ cảnh)',
      description: 'Bám sát trọng tâm v4.0.1 mới: bước nhảy tiền tệ 1.000đ trong BVA, phân loại Ratios vs Extrapolation, lỗi phụ thuộc lịch chạy.',
      questionIds: idsFromBank(global.CTFL_QUESTIONS_EXAM_2024)
    },
    {
      id: 'exam_2025',
      category: 'practice',
      year: '2025',
      code: 'LUYỆN-04',
      title: 'Đề Luyện Cấp 4 — Bẫy Thuật Ngữ & Phủ Định',
      subtitle: 'Xoáy sâu câu hỏi KHÔNG đúng / NGOẠI TRỪ & đảo cặp khái niệm',
      difficultyLevel: 4,
      difficultyLabel: 'Cấp 4/6 • Khó',
      tierClass: 'tier-4',
      trapLevel: 'Cao (Bẫy phủ định & đáp án nhiễu dài)',
      description: '0 câu dễ. Đánh mạnh vào Verification vs Validation, Confirmation vs Regression, Static vs Dynamic, DoR vs DoD, E + 2×SD.',
      questionIds: idsFromBank(global.CTFL_QUESTIONS_EXAM_2025)
    },
    {
      id: 'exam_2026',
      category: 'practice',
      year: '2026',
      code: 'LUYỆN-05',
      title: 'Đề Luyện Cấp 5 — Nâng Cao & Đa Bẫy',
      subtitle: 'Câu hỏi kết hợp đa mệnh đề (I, II, III, IV), ghép cặp & K3 nhiều bước',
      difficultyLevel: 5,
      difficultyLabel: 'Cấp 5/6 • Rất khó',
      tierClass: 'tier-5',
      trapLevel: 'Rất cao (Đa bẫy & kết hợp)',
      description: 'BVA số thập phân 0.1, EP nhiều biến chống defect masking, IF lồng IF, chu trình State Transition, Ratios & Extrapolation song song.',
      questionIds: idsFromBank(global.CTFL_QUESTIONS_EXAM_2026)
    },
    {
      id: 'exam_hardcore',
      category: 'practice',
      year: 'VIP',
      code: 'HARDCORE',
      title: 'Đề Luyện Cấp 6 — Sát Thủ Bẫy ISTQB',
      subtitle: 'Các edge case sâu nhất của Giáo trình v4.0.1 — thử thách thủ khoa',
      difficultyLevel: 6,
      difficultyLabel: 'Cấp 6/6 • Cực khó',
      tierClass: 'tier-6',
      trapLevel: 'Cực đại (Edge case & bẫy ngắn/dài)',
      description: '100% câu mức độ khó nhất: 3-value BVA bắt lỗi toán tử "=", vòng lặp WHILE n=1, bảng đa giá trị 3×2×2, rủi ro tồn đọng & bão từ môi trường.',
      questionIds: idsFromBank(global.CTFL_QUESTIONS_EXAM_HARDCORE)
    }
  ];

  function buildDefaultPool() {
    return []
      .concat(Array.isArray(global.CTFL_QUESTIONS_123) ? global.CTFL_QUESTIONS_123 : [])
      .concat(Array.isArray(global.CTFL_QUESTIONS_456) ? global.CTFL_QUESTIONS_456 : [])
      .concat(Array.isArray(global.CTFL_QUESTIONS_EXAM_2024) ? global.CTFL_QUESTIONS_EXAM_2024 : [])
      .concat(Array.isArray(global.CTFL_QUESTIONS_EXAM_2025) ? global.CTFL_QUESTIONS_EXAM_2025 : [])
      .concat(Array.isArray(global.CTFL_QUESTIONS_EXAM_2026) ? global.CTFL_QUESTIONS_EXAM_2026 : [])
      .concat(Array.isArray(global.CTFL_QUESTIONS_EXAM_HARDCORE) ? global.CTFL_QUESTIONS_EXAM_HARDCORE : [])
      .concat(Array.isArray(global.CTFL_OFFICIAL_SET_A) ? global.CTFL_OFFICIAL_SET_A : [])
      .concat(Array.isArray(global.CTFL_OFFICIAL_SET_B) ? global.CTFL_OFFICIAL_SET_B : [])
      .concat(Array.isArray(global.CTFL_OFFICIAL_SET_C) ? global.CTFL_OFFICIAL_SET_C : [])
      .concat(Array.isArray(global.CTFL_OFFICIAL_SET_D) ? global.CTFL_OFFICIAL_SET_D : []);
  }

  function getAllExams() {
    return MOCK_EXAMS.slice();
  }

  function getOfficialExams() {
    return MOCK_EXAMS.filter((e) => e.category === 'official');
  }

  function getPracticeExams() {
    return MOCK_EXAMS.filter((e) => e.category !== 'official');
  }

  function getExamById(examId) {
    return MOCK_EXAMS.find((e) => e.id === examId) || null;
  }

  function resolveExamQuestions(examId, pool) {
    const exam = getExamById(examId);
    if (!exam) return [];
    const sourcePool = Array.isArray(pool) && pool.length ? pool : buildDefaultPool();
    const map = new Map();
    sourcePool.forEach((q) => {
      if (q && q.id && !map.has(q.id)) {
        map.set(q.id, q);
      }
    });
    return exam.questionIds.map((id) => map.get(id)).filter(Boolean);
  }

  function getExamStats(examId, pool) {
    const qs = resolveExamQuestions(examId, pool);
    const byChap = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    let easyCount = 0;
    let normalCount = 0;
    let hardCount = 0;
    let k3Count = 0;
    qs.forEach((q) => {
      byChap[q.chapter] = (byChap[q.chapter] || 0) + 1;
      if (q.difficulty === 'easy') easyCount++;
      else if (q.difficulty === 'hard') hardCount++;
      else normalCount++;
      if (q.kLevel === 'K3') k3Count++;
    });
    const exactMatrix = Object.keys(EXAM_WEIGHTS).every((ch) => byChap[Number(ch)] === EXAM_WEIGHTS[Number(ch)]);
    return { total: qs.length, byChap, easyCount, normalCount, hardCount, k3Count, exactMatrix };
  }

  global.CTFL_MOCK_EXAMS = MOCK_EXAMS;
  global.CTFLMockExamsHelper = {
    EXAM_WEIGHTS,
    getAllExams,
    getOfficialExams,
    getPracticeExams,
    getExamById,
    resolveExamQuestions,
    getExamStats
  };
})(typeof window !== 'undefined' ? window : globalThis);
