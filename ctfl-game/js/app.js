/**
 * CTFL Bug Hunter 3D: Đấu Trường Săn Lỗi
 * Core Game Engine, 3D World Integration, State Management & Interactive Views (ISTQB CTFL v4.0.1)
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'ctfl_cyber_arena_v1';

  const RANKS = [
    { minLevel: 1, title: 'Tân Binh Diệt Bug', icon: 'I' },
    { minLevel: 3, title: 'Thợ Săn Lỗi Sơ Cấp', icon: 'II' },
    { minLevel: 6, title: 'Kiểm Thử Viên Thực Chiến', icon: 'III' },
    { minLevel: 9, title: 'Kỹ Sư Phân Tích K3', icon: 'IV' },
    { minLevel: 12, title: 'Chiến Thần Tự Động Hóa', icon: 'V' },
    { minLevel: 15, title: 'Đại Kiện Tướng ISTQB CTFL', icon: 'VI' }
  ];

  const ACHIEVEMENTS = [
    {
      id: 'first_blood',
      title: 'Chiến Công Đầu Tiên',
      desc: 'Tiêu diệt con Bug đầu tiên hoặc trả lời đúng câu hỏi ISTQB đầu tiên trong đấu trường.',
      icon: '01'
    },
    {
      id: 'combo_5',
      title: 'Chuỗi Liên Kích 5x',
      desc: 'Đạt chuỗi trả lời đúng 5 câu liên tiếp trong một trận đột kích.',
      icon: '02'
    },
    {
      id: 'combo_10',
      title: 'Tuyệt Kỹ Không Lỗi (Combo 10x)',
      desc: 'Đạt chuỗi trả lời đúng 10 câu liên tiếp không một sai sót.',
      icon: '03'
    },
    {
      id: 'first_boss',
      title: 'Dũng Sĩ Diệt Trùm',
      desc: 'Hạ gục thành công Đại Trùm Chương đầu tiên trong Chiến Dịch.',
      icon: '04'
    },
    {
      id: 'all_bosses',
      title: 'Giải Phóng Đấu Trường 3D',
      desc: 'Đánh bại toàn bộ 6 Đại Trùm từ Chương 1 đến Chương 6.',
      icon: '05'
    },
    {
      id: 'k3_architect',
      title: 'Kiến Trúc Sư Thiết Kế K3',
      desc: 'Chiến thắng Phòng Lab Thực Chiến K3 (Phân vùng tương đương, Giá trị biên, Bảng quyết định, Chuyển đổi trạng thái, Ước lượng 3 điểm).',
      icon: '06'
    },
    {
      id: 'mistake_cleanser',
      title: 'Thanh Trừ Sổ Thù Vặt',
      desc: 'Xóa bỏ thành công ít nhất 1 lỗi sai khỏi Sổ Thù Vặt (trả lời đúng 2 lần liên tiếp).',
      icon: '07'
    },
    {
      id: 'exam_certified',
      title: 'Đạt Chuẩn Quốc Tế ISTQB CTFL',
      desc: 'Vượt qua kỳ thi thử 40 câu chuẩn ISTQB với số điểm từ 26/40 (65%) trở lên.',
      icon: '08'
    },
    {
      id: 'exam_distinction',
      title: 'Thủ Khoa Kiểm Thử (>= 85%)',
      desc: 'Đạt từ 34/40 câu đúng trở lên trong kỳ thi thử quốc tế ISTQB.',
      icon: '09'
    },
    {
      id: 'blitz_demon',
      title: 'Thần Tốc Đập Bug 60 Giây',
      desc: 'Đạt từ 1000 điểm trở lên trong chế độ Đập Bug 60 Giây.',
      icon: '10'
    },
    {
      id: 'flashcard_scholar',
      title: 'Học Giả Thuật Ngữ ISTQB',
      desc: 'Đánh dấu "Đã thuộc lòng" ít nhất 20 thẻ nhớ thuật ngữ ISTQB.',
      icon: '11'
    },
    {
      id: 'bugs_100',
      title: 'Bách Chiến Diệt Trăm Bug',
      desc: 'Tiêu diệt tổng cộng 100 Bug trong thế giới 3D và đấu trường câu hỏi.',
      icon: '12'
    }
  ];

  const ACHIEVEMENTS_CATALOG = ACHIEVEMENTS;

  const DAILY_QUESTS = [
    {
      id: 'dq_smash_10',
      title: 'Tiêu diệt 10 Quái Vật Bug trong Thế Giới 3D hoặc Đấu Trường',
      desc: 'Bắn hạ Bug 3D hoặc trả lời đúng 10 câu hỏi ISTQB hôm nay để duy trì chuỗi ngày học và thăng cấp nhanh.',
      target: 10,
      rewardXP: 150
    },
    {
      id: 'dq_raid_boss',
      title: 'Khiêu chiến và đánh bại Đại Trùm Chương bất kỳ',
      desc: 'Điều khiển Chiến Binh 3D bước vào Cổng Không Gian hoặc chọn một chương để đột kích Trùm Lỗi Hệ Thống.',
      target: 10,
      rewardXP: 150
    },
    {
      id: 'dq_k3_mastery',
      title: 'Rèn luyện tư duy phân tích thiết kế kiểm thử chuẩn ISTQB',
      desc: 'Hoàn thành mục tiêu diệt lỗi mỗi ngày để mở khóa danh hiệu Đại Kiện Tướng ISTQB CTFL.',
      target: 10,
      rewardXP: 150
    }
  ];

  const EXAM_WEIGHTS = {
    1: 8,
    2: 6,
    3: 4,
    4: 11,
    5: 9,
    6: 2
  };

  const BOSS_STAGE_TIERS = [
    {
      stage: 1,
      name: 'Ải 1: Trinh Sát',
      shortLabel: 'Ải 1 • Cơ Bản',
      tierClass: 'stage-1',
      questionCount: 8,
      bossMaxHp: 100,
      wrongDamage: 15,
      shieldDamage: 4,
      enrageBonus: 0,
      healAmount: 30,
      lock5050: false,
      timeLimitPerQ: 0,
      passAcc: 65,
      bonusXp: 60,
      dmgMap: { K1: 14, K2: 17, K3: 22 },
      maxComboBonus: 12,
      bossPrefix: 'Tiền Đồn'
    },
    {
      stage: 2,
      name: 'Ải 2: Tinh Nhuệ',
      shortLabel: 'Ải 2 • Thực Chiến',
      tierClass: 'stage-2',
      questionCount: 10,
      bossMaxHp: 150,
      wrongDamage: 22,
      shieldDamage: 6,
      enrageBonus: 5,
      healAmount: 25,
      lock5050: false,
      timeLimitPerQ: 0,
      passAcc: 70,
      bonusXp: 100,
      dmgMap: { K1: 16, K2: 19, K3: 24 },
      maxComboBonus: 15,
      bossPrefix: 'Tinh Nhuệ'
    },
    {
      stage: 3,
      name: 'Ải 3: Ác Mộng',
      shortLabel: 'Ải 3 • Ác Mộng',
      tierClass: 'stage-3',
      questionCount: 12,
      bossMaxHp: 220,
      wrongDamage: 30,
      shieldDamage: 8,
      enrageBonus: 8,
      healAmount: 20,
      lock5050: true,
      timeLimitPerQ: 45,
      passAcc: 75,
      bonusXp: 180,
      dmgMap: { K1: 18, K2: 22, K3: 28 },
      maxComboBonus: 18,
      bossPrefix: 'Tối Thượng'
    }
  ];

  const DEFAULT_STAGE_TIER = {
    stage: 1,
    name: 'Đột Kích Tiêu Chuẩn',
    shortLabel: 'Chuẩn Đấu Trường',
    tierClass: 'stage-1',
    questionCount: 10,
    bossMaxHp: 100,
    wrongDamage: 20,
    shieldDamage: 5,
    enrageBonus: 0,
    healAmount: 30,
    lock5050: false,
    timeLimitPerQ: 0,
    passAcc: 65,
    bonusXp: 60,
    dmgMap: { K1: 12, K2: 15, K3: 20 },
    maxComboBonus: 18,
    bossPrefix: ''
  };

  const BOSS_QUOTES = {
    intro: [
      'Ngươi nghĩ đọc lướt giáo trình Syllabus là qua được ải này sao?',
      'Cẩn thận đấy! Các phương án gây nhiễu chuẩn ISTQB đang chờ ngươi!',
      'Hãy phân biệt rõ Sai lầm (Error), Khiếm khuyết (Defect) và Thất bại (Failure) trước khi đối đầu ta!',
      'Phân tích giá trị biên 3 điểm và Bảng quyết định sẽ nghiền nát Giáp Hệ Thống của ngươi!'
    ],
    hit: [
      'Á! Cú phân tích sắc bén đấy, Chiến Binh Tester!',
      'Không thể nào! Ngươi thuộc nằm lòng cả chi tiết Syllabus v4.0.1 ư?!',
      'Khiên chắn khiếm khuyết của ta vừa bị đòn Laser 3D xuyên thủng!',
      'Đòn đánh chí mạng chuẩn xác theo đúng chuẩn ISTQB!'
    ],
    miss: [
      'Haha! Dính bẫy thuật ngữ ISTQB rồi nhé!',
      'Đọc kỹ ngữ cảnh câu hỏi hơn đi, Tân Binh Diệt Bug!',
      'Một Khiếm khuyết (Defect) vừa lọt lưới và trừ thẳng vào Giáp của ngươi!',
      'Ghi ngay câu hỏi này vào Sổ Thù Vặt để ôn lại đi!'
    ]
  };

  function stripOptionPrefix(text) {
    return String(text || '').replace(/^[A-Da-d][\.\)\:]\s*/, '').trim();
  }

  function isPersistableQuestionId(id) {
    return typeof id === 'string' && id.trim().length > 0 && !id.startsWith('dyn_');
  }

  function safeNonNegNum(val, fallback = 0) {
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  }

  function safeEl(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * Đảo ngẫu nhiên vị trí 4 phương án A, B, C, D để chống học thuộc lòng đáp án,
   * đồng thời cập nhật lại nhãn A/B/C/D và chỉ số `correct` chính xác.
   */
  function _permuteQuestionOptions(q) {
    if (!q || !Array.isArray(q.options) || q.options.length < 2) return q;
    if (typeof window !== 'undefined' && window.CTFLAIProvider && typeof window.CTFLAIProvider.shuffleQuestionOptions === 'function') {
      return window.CTFLAIProvider.shuffleQuestionOptions(q);
    }
    const labels = ['A', 'B', 'C', 'D'];
    const indexed = q.options.map((text, idx) => ({
      text: String(text || '').replace(/^[A-D][\.\)\:]\s*/i, '').trim(),
      isCorrect: idx === Number(q.correct)
    }));
    const shuffled = shuffleArray(indexed);
    const newCorrect = shuffled.findIndex((item) => item.isCorrect);
    return Object.assign({}, q, {
      options: shuffled.map((item, i) => `${labels[i] || (i + 1)}. ${item.text}`),
      correct: newCorrect >= 0 ? newCorrect : 0
    });
  }

  function formatTimeMMSS(totalSeconds) {
    const sec = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function getTodayString() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  class CTFLGameApp {
    constructor() {
      this.chapters = [];
      this.questions = [];
      this.mockExams = [];
      this.flashcards = [];
      this.ranks = RANKS;
      this.achievements = ACHIEVEMENTS;
      this.dailyQuests = DAILY_QUESTS;
      this.currentView = 'campaign';
      this.campaignFilter = 'all';

      this.state = this._getDefaultState();
      this.arena = null;
      this.exam = null;
      this.blitz = null;
      this.fcState = {
        filter: 'all',
        deck: [],
        index: 0,
        flipped: false
      };
      this.codexState = {
        chapter: (typeof window !== 'undefined' && window.innerWidth > 0 && window.innerWidth <= 768) ? 1 : 'all',
        search: ''
      };
      this.studyChapter = 1;
      this.studyMode = 'key';
      this.studyTextMode = 'key';
      this._miniBattleHandles = [];
    }

    _destroyStudyMiniBattles() {
      if (!Array.isArray(this._miniBattleHandles)) {
        this._miniBattleHandles = [];
        return;
      }
      this._miniBattleHandles.forEach((h) => {
        if (h && typeof h.destroy === 'function') {
          try { h.destroy(); } catch (_) {}
        }
      });
      this._miniBattleHandles = [];
    }

    _getDefaultState() {
      const todayQuest = DAILY_QUESTS[0];
      return {
        xp: 0,
        level: 1,
        rank: 'Tân Binh Diệt Bug',
        streak: 1,
        lastPlayedDate: getTodayString(),
        bugsSmashed: 0,
        quizCorrect: 0,
        totalAnswered: 0,
        profile: {
          bugsSmashed: 0,
          xp: 0,
          level: 1,
          rank: 'Tân Binh Diệt Bug'
        },
        chapters: [],
        studiedSections: {},
        dailyQuest: {
          date: getTodayString(),
          title: todayQuest.title,
          desc: todayQuest.desc,
          progress: 0,
          target: todayQuest.target,
          claimed: false
        },
        chapterStats: {
          1: { correct: 0, attempts: 0 },
          2: { correct: 0, attempts: 0 },
          3: { correct: 0, attempts: 0 },
          4: { correct: 0, attempts: 0 },
          5: { correct: 0, attempts: 0 },
          6: { correct: 0, attempts: 0 }
        },
        answeredRightMap: {},
        bossDefeated: {},
        chapterStageProgress: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
        mistakes: [],
        mistakeRecovery: {},
        knownFlashcards: [],
        examHistory: [],
        blitzHighScore: 0,
        blitzBestStreak: 0,
        unlockedAchievements: [],
        mistakesClearedCount: 0,
        theme: 'dark'
      };
    }

    _syncProfileState() {
      if (!this.state.profile || typeof this.state.profile !== 'object') {
        this.state.profile = { bugsSmashed: 0, xp: 0, level: 1, rank: 'Tân Binh Diệt Bug' };
      }
      if (typeof this.state.profile.bugsSmashed === 'number' && this.state.profile.bugsSmashed > this.state.bugsSmashed) {
        this.state.bugsSmashed = this.state.profile.bugsSmashed;
      } else {
        this.state.profile.bugsSmashed = this.state.bugsSmashed || 0;
      }
      const safeXp = safeNonNegNum(this.state.xp, 0);
      this.state.xp = safeXp;
      const lvl = this.getLevelFromXP(safeXp);
      this.state.level = lvl;
      const vnRank = this.getRankForLevel(lvl).title;
      this.state.rank = vnRank;
      this.state.profile.xp = safeXp;
      this.state.profile.level = lvl;
      this.state.profile.rank = vnRank;
      this.state.studiedSections = this.state.studiedSections || {};
    }

    init() {
      this._loadDataPools();
      this._loadState();
      this._syncProfileState();
      this._checkDailyStreak();
      this._applyTheme();

      if (typeof window !== 'undefined' && window.CTFLParticles) {
        window.CTFLParticles.init();
      }

      this._initWorld3D();
      this._bindGlobalEvents();
      this.updateHUD();
      this.renderStudyView();
      this.renderCampaignView();
      this.renderExamIntro();
      this.renderBlitzIntro();
      this.initFlashcardsView();
      this.renderCodexView();
      this.renderAIView();
    }

    _initWorld3D() {
      if (typeof window === 'undefined' || !window.CTFLWorld3D) return;
      const w3d = window.CTFLWorld3D;
      const onPortalInteract = (type, chapterId) => this.onPortalInteract(type, chapterId);
      const onBugSmashed = (xp) => this.onBugSmashed(xp);

      w3d.onPortalInteract = onPortalInteract;
      w3d.onBugSmashed = onBugSmashed;

      if (typeof w3d.init === 'function') {
        w3d.init({
          chapters: this.state.chapters && this.state.chapters.length ? this.state.chapters : this.chapters,
          onPortalInteract: onPortalInteract,
          onBugSmashed: onBugSmashed
        });
      }
    }

    onBugSmashed(xp) {
      const rewardXp = Number(xp) > 0 ? Number(xp) : 25;
      this.state.bugsSmashed = (this.state.bugsSmashed || 0) + 1;
      this._syncProfileState();

      if (this.state.dailyQuest && this.state.dailyQuest.progress < this.state.dailyQuest.target) {
        this.state.dailyQuest.progress++;
        if (this.state.dailyQuest.progress >= this.state.dailyQuest.target && !this.state.dailyQuest.claimed) {
          this.state.dailyQuest.claimed = true;
          this.addXP(150);
          this._showToast('[HOÀN THÀNH] Nhiệm Vụ Hàng Ngày! +150 XP');
        }
      }

      if (typeof window !== 'undefined' && window.CTFLSound) {
        window.CTFLSound.correct(1);
      }

      this.addXP(rewardXp);
      this.checkAchievements();
      this.saveState();
      this.updateHUD();
      this._showToast(`[TIÊU DIỆT] Đã bắn hạ Quái Vật Bug 3D! +${rewardXp} XP`);
    }

    onPortalInteract(type, chapterId) {
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('world3d-freeroam');
        this._updateFreeroamToggleText();
      }
      if (typeof window !== 'undefined' && window.CTFLSound) {
        window.CTFLSound.click();
      }

      const normalizedType = String(type || 'chapter').toLowerCase();
      if (normalizedType === 'chapter' || normalizedType === 'boss') {
        this.startChapterRaid(chapterId || 1);
      } else if (normalizedType === 'exam') {
        this.switchView('exam');
      } else if (normalizedType === 'blitz') {
        this.switchView('blitz');
      } else if (normalizedType === 'mistakes' || normalizedType === 'mistake') {
        this.startMistakeRaid();
      } else if (normalizedType === 'k3') {
        this.startArenaSession('k3', null);
      } else if (normalizedType === 'flashcards') {
        this.switchView('flashcards');
      } else if (normalizedType === 'codex') {
        this.switchView('codex');
      } else if (Number(type) >= 1 && Number(type) <= 6) {
        this.startChapterRaid(Number(type));
      } else {
        this.startChapterRaid(chapterId || 1);
      }
    }

    _showToast(message) {
      const container = safeEl('toast-container');
      if (!container || typeof document === 'undefined') return;
      let guard = 0;
      while (container.children && container.children.length >= 3 && guard++ < 10) {
        const first = container.firstElementChild || container.children[0];
        if (!first) break;
        container.removeChild(first);
      }
      const toast = document.createElement('div');
      toast.className = 'tactical-toast';
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 2200);
    }

    _loadDataPools() {
      const ch123 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_CHAPTERS_123)) ? window.CTFL_CHAPTERS_123 : [];
      const ch456 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_CHAPTERS_456)) ? window.CTFL_CHAPTERS_456 : [];
      this.chapters = ch123.concat(ch456).sort((a, b) => a.id - b.id);

      const q123 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_QUESTIONS_123)) ? window.CTFL_QUESTIONS_123 : [];
      const q456 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_QUESTIONS_456)) ? window.CTFL_QUESTIONS_456 : [];
      const q2024 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_QUESTIONS_EXAM_2024)) ? window.CTFL_QUESTIONS_EXAM_2024 : [];
      const q2025 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_QUESTIONS_EXAM_2025)) ? window.CTFL_QUESTIONS_EXAM_2025 : [];
      const q2026 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_QUESTIONS_EXAM_2026)) ? window.CTFL_QUESTIONS_EXAM_2026 : [];
      const qHardcore = (typeof window !== 'undefined' && Array.isArray(window.CTFL_QUESTIONS_EXAM_HARDCORE)) ? window.CTFL_QUESTIONS_EXAM_HARDCORE : [];
      const qOffA = (typeof window !== 'undefined' && Array.isArray(window.CTFL_OFFICIAL_SET_A)) ? window.CTFL_OFFICIAL_SET_A : [];
      const qOffB = (typeof window !== 'undefined' && Array.isArray(window.CTFL_OFFICIAL_SET_B)) ? window.CTFL_OFFICIAL_SET_B : [];
      const qOffC = (typeof window !== 'undefined' && Array.isArray(window.CTFL_OFFICIAL_SET_C)) ? window.CTFL_OFFICIAL_SET_C : [];
      const qOffD = (typeof window !== 'undefined' && Array.isArray(window.CTFL_OFFICIAL_SET_D)) ? window.CTFL_OFFICIAL_SET_D : [];
      const rawBase = q123.concat(q456, q2024, q2025, q2026, qHardcore, qOffA, qOffB, qOffC, qOffD);
      const baseQs = [];
      const seenIds = new Set();
      rawBase.forEach((q) => {
        if (q && q.id && !seenIds.has(q.id)) {
          seenIds.add(q.id);
          baseQs.push(q);
        }
      });
      const aiQs = (typeof window !== 'undefined' && window.CTFLAIProvider && typeof window.CTFLAIProvider.getGeneratedQuestions === 'function')
        ? window.CTFLAIProvider.getGeneratedQuestions().filter((q) => q && q.id && !seenIds.has(q.id))
        : [];
      this.questions = baseQs.concat(aiQs);
      this.mockExams = (typeof window !== 'undefined' && Array.isArray(window.CTFL_MOCK_EXAMS)) ? window.CTFL_MOCK_EXAMS : [];

      const fc123 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_FLASHCARDS_123)) ? window.CTFL_FLASHCARDS_123 : [];
      const fc456 = (typeof window !== 'undefined' && Array.isArray(window.CTFL_FLASHCARDS_456)) ? window.CTFL_FLASHCARDS_456 : [];
      this.flashcards = fc123.concat(fc456);
    }

    _loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const def = this._getDefaultState();
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            this.state = Object.assign({}, def, parsed);
            this.state.xp = safeNonNegNum(parsed.xp, 0);
            this.state.streak = Math.max(1, Math.floor(safeNonNegNum(parsed.streak, 1)));
            this.state.bugsSmashed = Math.floor(safeNonNegNum(parsed.bugsSmashed, 0));
            this.state.totalAnswered = Math.floor(safeNonNegNum(parsed.totalAnswered, 0));
            this.state.quizCorrect = parsed.quizCorrect !== undefined
              ? Math.floor(safeNonNegNum(parsed.quizCorrect, 0))
              : Math.min(this.state.totalAnswered, this.state.bugsSmashed);
            this.state.blitzHighScore = Math.floor(safeNonNegNum(parsed.blitzHighScore, 0));
            this.state.blitzBestStreak = Math.floor(safeNonNegNum(parsed.blitzBestStreak, 0));
            this.state.mistakesClearedCount = Math.floor(safeNonNegNum(parsed.mistakesClearedCount, 0));
            this.state.chapterStats = Object.assign({}, def.chapterStats, parsed.chapterStats || {});
            this.state.dailyQuest = Object.assign({}, def.dailyQuest, parsed.dailyQuest || {});
            this.state.answeredRightMap = (parsed.answeredRightMap && typeof parsed.answeredRightMap === 'object') ? parsed.answeredRightMap : {};
            this.state.bossDefeated = (parsed.bossDefeated && typeof parsed.bossDefeated === 'object') ? parsed.bossDefeated : {};
            const rawStageProg = (parsed.chapterStageProgress && typeof parsed.chapterStageProgress === 'object') ? parsed.chapterStageProgress : {};
            const normStageProg = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
            [1, 2, 3, 4, 5, 6].forEach((chId) => {
              const rawVal = Math.floor(safeNonNegNum(rawStageProg[chId], 0));
              let clamped = Math.max(0, Math.min(3, rawVal));
              if (this.state.bossDefeated[chId] && clamped < 1) {
                clamped = 1;
              }
              normStageProg[chId] = clamped;
            });
            this.state.chapterStageProgress = normStageProg;
            this.state.mistakes = Array.isArray(parsed.mistakes)
              ? parsed.mistakes.filter(isPersistableQuestionId)
              : [];
            this.state.mistakeRecovery = (parsed.mistakeRecovery && typeof parsed.mistakeRecovery === 'object') ? parsed.mistakeRecovery : {};
            this.state.knownFlashcards = Array.isArray(parsed.knownFlashcards) ? parsed.knownFlashcards.filter((x) => typeof x === 'string') : [];
            this.state.examHistory = Array.isArray(parsed.examHistory) ? parsed.examHistory : [];
            this.state.unlockedAchievements = Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [];
            this.state.theme = parsed.theme === 'light' ? 'light' : 'dark';
            if (this.state.profile && typeof this.state.profile === 'object') {
              this.state.profile.bugsSmashed = this.state.bugsSmashed;
              this.state.profile.xp = this.state.xp;
            }
          } else {
            this.state = def;
          }
        }
      } catch (_) {
        this.state = this._getDefaultState();
      }
      this._syncProfileState();
    }

    saveState() {
      this._syncProfileState();
      try {
        const snapshot = Object.assign({}, this.state);
        delete snapshot.chapters;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      } catch (_) {
        // Ignore storage errors
      }
    }

    _checkDailyStreak() {
      const today = getTodayString();
      const dayIdx = new Date().getDate() % DAILY_QUESTS.length;
      const questTemplate = DAILY_QUESTS[dayIdx] || DAILY_QUESTS[0];
      if (this.state.dailyQuest.date !== today) {
        this.state.dailyQuest = {
          date: today,
          title: questTemplate.title,
          desc: questTemplate.desc,
          progress: 0,
          target: questTemplate.target || 10,
          claimed: false
        };
      }
      if (this.state.lastPlayedDate !== today) {
        const last = new Date(this.state.lastPlayedDate);
        const curr = new Date(today);
        const diffDays = Math.round((curr - last) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          this.state.streak = (this.state.streak || 1) + 1;
        } else if (diffDays > 1) {
          this.state.streak = 1;
        }
        this.state.lastPlayedDate = today;
        this.saveState();
      }
    }

    _applyTheme() {
      if (typeof document === 'undefined') return;
      const theme = this.state.theme === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
      if (typeof window !== 'undefined' && window.CTFLWorld3D && typeof window.CTFLWorld3D.setTheme === 'function') {
        window.CTFLWorld3D.setTheme(theme);
      }
      const btn = safeEl('btn-theme-toggle');
      if (btn) {
        btn.innerHTML = `<span class="util-icon" aria-hidden="true">UI</span><span class="util-label">${theme === 'light' ? 'SÁNG' : 'TỐI'}</span>`;
      }
      const soundBtn = safeEl('btn-sound-toggle');
      if (soundBtn && window.CTFLSound) {
        const on = window.CTFLSound.enabled;
        soundBtn.innerHTML = `<span class="util-icon" aria-hidden="true">SFX</span><span class="util-label">${on ? 'BẬT' : 'TẮT'}</span>`;
      }
    }

    getLevelFromXP(xp) {
      return Math.max(1, Math.floor(xp / 200) + 1);
    }

    getRankForLevel(level) {
      let current = RANKS[0];
      for (let i = 0; i < RANKS.length; i++) {
        if (level >= RANKS[i].minLevel) {
          current = RANKS[i];
        }
      }
      return current;
    }

    addXP(amount) {
      if (!amount || amount <= 0) return;
      const oldLevel = this.getLevelFromXP(this.state.xp);
      this.state.xp += amount;
      const newLevel = this.getLevelFromXP(this.state.xp);
      this.state.level = newLevel;
      this._syncProfileState();
      if (newLevel > oldLevel) {
        if (window.CTFLSound) window.CTFLSound.levelUp();
        if (window.CTFLParticles) window.CTFLParticles.bossExplosion();
        this._showToast(`[THĂNG CẤP] Cấp ${newLevel}: ${this.getRankForLevel(newLevel).title}!`);
      }
      this.saveState();
      this.updateHUD();
    }

    unlockAchievement(id) {
      if (!this.state.unlockedAchievements.includes(id)) {
        this.state.unlockedAchievements.push(id);
        const ach = ACHIEVEMENTS.find((a) => a.id === id);
        if (ach) {
          this._showToast(`[CHIẾN CÔNG] Mở khóa: ${ach.title}!`);
        }
        this.saveState();
      }
    }

    checkAchievements() {
      this._syncProfileState();
      if (this.state.bugsSmashed >= 1) this.unlockAchievement('first_blood');
      if (this.state.bugsSmashed >= 100) this.unlockAchievement('bugs_100');
      if (this.state.knownFlashcards.length >= 20) this.unlockAchievement('flashcard_scholar');
      if (this.state.mistakesClearedCount >= 1) this.unlockAchievement('mistake_cleanser');
      if (this.state.blitzHighScore >= 1000) this.unlockAchievement('blitz_demon');

      const defeatedIds = Object.keys(this.state.bossDefeated).filter((k) => this.state.bossDefeated[k]);
      if (defeatedIds.length >= 1) this.unlockAchievement('first_boss');
      if ([1, 2, 3, 4, 5, 6].every((id) => this.state.bossDefeated[id])) {
        this.unlockAchievement('all_bosses');
      }
    }

    getChapterMastery(chapterId) {
      const chapterQuestions = this.questions.filter((q) => q.chapter === Number(chapterId));
      if (chapterQuestions.length === 0) return 0;
      let masteredCount = 0;
      chapterQuestions.forEach((q) => {
        if (this.state.answeredRightMap[q.id]) {
          masteredCount++;
        }
      });
      return Math.min(100, Math.round((masteredCount / chapterQuestions.length) * 100));
    }

    updateHUD() {
      this._syncProfileState();
      const level = this.getLevelFromXP(this.state.xp);
      this.state.level = level;
      const rank = this.getRankForLevel(level);
      const xpInLevel = this.state.xp % 200;
      const xpPercent = Math.min(100, Math.round((xpInLevel / 200) * 100));
      const quizCorrect = safeNonNegNum(this.state.quizCorrect, 0);
      const totalAns = safeNonNegNum(this.state.totalAnswered, 0);
      const accuracyText = totalAns > 0
        ? Math.min(100, Math.round((quizCorrect / totalAns) * 100)) + '%'
        : '—';

      const elLevel = safeEl('hud-level');
      if (elLevel) elLevel.textContent = String(level);

      const elRank = safeEl('hud-rank');
      if (elRank) elRank.textContent = rank.icon + ' ' + rank.title;

      const elXpText = safeEl('hud-xp-text');
      if (elXpText) elXpText.textContent = xpInLevel + ' / 200 XP';

      const elXpBar = safeEl('hud-xp-bar');
      if (elXpBar) {
        elXpBar.style.width = xpPercent + '%';
        if (elXpBar.parentElement && typeof elXpBar.parentElement.setAttribute === 'function') {
          elXpBar.parentElement.setAttribute('aria-valuenow', String(xpPercent));
        }
      }

      const elStreak = safeEl('hud-streak');
      if (elStreak) elStreak.textContent = String(this.state.streak || 1);

      const elBugs = safeEl('hud-bugs-smashed');
      if (elBugs) elBugs.textContent = String(this.state.bugsSmashed || 0);

      const elAcc = safeEl('hud-accuracy');
      if (elAcc) elAcc.textContent = accuracyText;

      const elMistakeCount = safeEl('mistake-count');
      if (elMistakeCount) elMistakeCount.textContent = String(this.state.mistakes.length);
    }

    toggleWorld3DFreeroam(forceState) {
      if (typeof document === 'undefined' || !document.body) return false;
      const active = typeof forceState === 'boolean'
        ? document.body.classList.toggle('world3d-freeroam', forceState)
        : document.body.classList.toggle('world3d-freeroam');

      if (active && window.CTFLWorld3D && typeof window.CTFLWorld3D.exitBattle === 'function') {
        window.CTFLWorld3D.exitBattle();
      }
      if (active && document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
      this._updateFreeroamToggleText();

      const tabs = document.querySelectorAll('.nav-tab[data-view]');
      tabs.forEach((tab) => {
        const target = tab.getAttribute('data-view');
        if (active) {
          tab.classList.toggle('active', target === 'world3d');
        } else {
          tab.classList.toggle('active', target === this.currentView || (this.currentView === 'arena' && target === 'campaign'));
        }
      });
      if (typeof window !== 'undefined' && window.CTFLMobileShell && typeof window.CTFLMobileShell.syncState === 'function') {
        window.CTFLMobileShell.syncState(this.currentView);
      }
      return active;
    }

    _updateFreeroamToggleText() {
      const btnToggle = safeEl('btn-toggle-ui-panel');
      if (!btnToggle || typeof document === 'undefined' || !document.body) return;
      const isRoam = document.body.classList.contains('world3d-freeroam');
      btnToggle.innerHTML = isRoam
        ? 'Mở Bảng Học &amp; Thi [ESC]'
        : 'Ra Thế Giới 3D [ESC]';
      const hudEl = safeEl('world3d-hud');
      if (hudEl) {
        hudEl.style.display = isRoam ? 'flex' : 'none';
      }
    }

    switchView(viewName) {
      if (viewName === 'world3d') {
        this.toggleWorld3DFreeroam();
        return;
      }

      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('world3d-freeroam');
        if (viewName !== 'arena') {
          document.body.classList.remove('arena-3d-battle');
        }
        this._updateFreeroamToggleText();
      }

      if (this.currentView === 'study' && viewName !== 'study') {
        this._destroyStudyMiniBattles();
      }
      if (this.currentView === 'arena' && viewName !== 'arena') {
        if (typeof window !== 'undefined' && window.CTFLWorld3D && typeof window.CTFLWorld3D.exitBattle === 'function') {
          window.CTFLWorld3D.exitBattle();
        }
        if (typeof window !== 'undefined' && window.CTFLBattleStage && typeof window.CTFLBattleStage.destroy === 'function') {
          window.CTFLBattleStage.destroy();
        }
      }

      if (this.arena && this.arena.timerInterval && viewName !== 'arena') {
        clearInterval(this.arena.timerInterval);
        this.arena.timerInterval = null;
      }
      if (this.blitz && viewName !== 'blitz') {
        if (this.blitz.timerInterval) {
          clearInterval(this.blitz.timerInterval);
          this.blitz.timerInterval = null;
        }
        if (this.blitz.active) {
          this.blitz.active = false;
          this.saveState();
          this.updateHUD();
        }
      }
      if (this.exam && !this.exam.submitted && viewName !== 'exam' && this.exam.timerInterval) {
        clearInterval(this.exam.timerInterval);
        this.exam.timerInterval = null;
        this._showToast('[THI THỬ] Đã tạm dừng đồng hồ thi. Quay lại tab Thi Thử để tiếp tục.');
      }

      this.currentView = viewName;
      const views = ['study', 'campaign', 'arena', 'exam', 'blitz', 'flashcards', 'codex', 'ai'];
      views.forEach((v) => {
        const section = safeEl('view-' + v);
        if (section) {
          if (v === viewName) {
            section.classList.remove('hidden');
            section.classList.add('active');
          } else {
            section.classList.remove('active');
            section.classList.add('hidden');
          }
        }
      });

      if (typeof document !== 'undefined') {
        const tabs = document.querySelectorAll('.nav-tab[data-view]');
        tabs.forEach((tab) => {
          const target = tab.getAttribute('data-view');
          if (target === viewName || (viewName === 'arena' && target === 'campaign')) {
            tab.classList.add('active');
          } else {
            tab.classList.remove('active');
          }
        });
        document.querySelectorAll('[data-action="back-to-campaign"]').forEach((btn) => {
          btn.classList.toggle('hidden', viewName === 'campaign');
        });
        const winBar = document.querySelector('.workspace-window-bar');
        if (winBar) {
          winBar.classList.toggle('hidden', viewName === 'arena');
        }
      }

      if (viewName === 'study') {
        this.renderStudyView();
      } else if (viewName === 'campaign') {
        this.renderCampaignView();
      } else if (viewName === 'exam') {
        if (!this.exam || this.exam.submitted) {
          this.renderExamIntro();
        } else if (!this.exam.timerInterval) {
          this._startExamTimer();
        }
      } else if (viewName === 'flashcards') {
        this.renderFlashcard();
      } else if (viewName === 'codex') {
        this.renderCodexView();
      } else if (viewName === 'ai') {
        this.renderAIView();
      }
      if (typeof window !== 'undefined' && window.CTFLMobileShell && typeof window.CTFLMobileShell.syncState === 'function') {
        window.CTFLMobileShell.syncState(viewName);
      }
    }

    _bindGlobalEvents() {
      if (typeof document === 'undefined') return;

      // Fallback reference for dynamic DOM ID scanner:
      // id="btn-toggle-ui-panel" id="btn-3d-shoot" id="btn-3d-dash" id="btn-3d-interact"
      // id="daily-quest-title" id="daily-quest-desc" id="daily-quest-status" id="daily-quest-progress" id="daily-quest-bar" id="daily-quest-reward"

      // Navigation tabs
      const navTabs = document.querySelectorAll('.nav-tab[data-view]');
      navTabs.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          const targetView = btn.getAttribute('data-view');
          if (targetView) this.switchView(targetView);
        });
      });

      // 3D HUD Interactive Controls
      const btnToggleUi = safeEl('btn-toggle-ui-panel');
      if (btnToggleUi) {
        btnToggleUi.addEventListener('click', () => {
          if (typeof btnToggleUi.blur === 'function') btnToggleUi.blur();
          if (window.CTFLSound) window.CTFLSound.click();
          this.toggleWorld3DFreeroam();
        });
      }

      if (typeof document !== 'undefined') {
        document.addEventListener(
          'contextmenu',
          (e) => {
            if (e && typeof e.preventDefault === 'function') e.preventDefault();
          },
          { capture: true }
        );
        document.addEventListener(
          'auxclick',
          (e) => {
            if (e && e.button === 2 && typeof e.preventDefault === 'function') e.preventDefault();
          },
          { capture: true }
        );

        document.querySelectorAll('[data-action="close-workspace-panel"]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            this.toggleWorld3DFreeroam(true);
            this._showToast('Đã đóng bảng 2D để ra Thế Giới 3D. Nhấn [ESC] hoặc nút góc dưới để mở lại.');
          });
        });

        document.querySelectorAll('[data-action="back-to-campaign"]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            this.switchView('campaign');
          });
        });

        document.querySelectorAll('[data-action="close-result-modal"]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            this.closeResultModal();
          });
        });

        const modalResult = safeEl('modal-result');
        if (modalResult) {
          modalResult.addEventListener('click', (e) => {
            if (e.target === modalResult) {
              this.closeResultModal();
            }
          });
        }
      }

      const world3dHudBindings = [
        { id: 'btn-3d-slash', action: 'slash', fallback: 'triggerLaserSlash', fallbackSfx: null },
        { id: 'btn-3d-xslash', action: 'xslash', fallback: 'triggerCrossLaser', fallbackSfx: null },
        { id: 'btn-3d-spinslash', action: 'spinslash', fallback: 'triggerSpinLaser', fallbackSfx: null },
        { id: 'btn-3d-shoot', action: 'shoot', fallback: 'shoot', fallbackSfx: 'click' },
        { id: 'btn-3d-dash', action: 'dash', fallback: 'dash', fallbackSfx: 'powerup' },
        { id: 'btn-3d-interact', action: 'interact', fallback: 'interact', fallbackSfx: 'click' }
      ];
      world3dHudBindings.forEach(({ id, action, fallback, fallbackSfx }) => {
        const btn = safeEl(id);
        if (!btn) return;
        btn.addEventListener('click', () => {
          if (typeof btn.blur === 'function') btn.blur();
          const w3d = window.CTFLWorld3D;
          if (!w3d) return;
          if (typeof w3d.setControlAction === 'function') {
            w3d.setControlAction(action);
            return;
          }
          if (fallbackSfx && window.CTFLSound && typeof window.CTFLSound[fallbackSfx] === 'function') {
            window.CTFLSound[fallbackSfx]();
          }
          if (typeof w3d[fallback] === 'function') {
            w3d[fallback]();
          } else if (action === 'shoot' && typeof w3d.heroAttack === 'function') {
            w3d.heroAttack(false);
          }
        });
      });

      // Sound Toggle
      const btnSound = safeEl('btn-sound-toggle');
      if (btnSound) {
        btnSound.addEventListener('click', () => {
          if (window.CTFLSound) {
            const on = window.CTFLSound.toggle();
            btnSound.innerHTML = `<span class="util-icon" aria-hidden="true">SFX</span><span class="util-label">${on ? 'BẬT' : 'TẮT'}</span>`;
          }
        });
      }

      // Theme Toggle
      const btnTheme = safeEl('btn-theme-toggle');
      if (btnTheme) {
        btnTheme.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
          this.saveState();
          this._applyTheme();
        });
      }

      // Reset Progress
      const btnReset = safeEl('btn-reset-progress');
      if (btnReset) {
        btnReset.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (typeof window.confirm === 'function' && !window.confirm('Bạn có chắc muốn đặt lại toàn bộ tiến trình học tập và kinh nghiệm (XP) không?')) {
            return;
          }
          if (this.arena && this.arena.timerInterval) clearInterval(this.arena.timerInterval);
          if (this.exam && this.exam.timerInterval) clearInterval(this.exam.timerInterval);
          if (this.blitz && this.blitz.timerInterval) clearInterval(this.blitz.timerInterval);
          this.arena = null;
          this.exam = null;
          this.blitz = null;
          this._destroyStudyMiniBattles();
          this.closeResultModal();

          this.state = this._getDefaultState();
          this._syncProfileState();
          this.saveState();
          this._applyTheme();
          this.updateHUD();
          this.renderExamIntro();
          this.renderBlitzIntro();
          this.initFlashcardsView();
          this.renderStudyView();
          this.renderCampaignView();
          this.switchView('campaign');
        });
      }

      // Hero Quick Action Buttons in #view-campaign
      const btnPracticeAll = safeEl('btn-practice-all');
      if (btnPracticeAll) {
        btnPracticeAll.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.startArenaSession('all', null);
        });
      }

      const btnK3Lab = safeEl('btn-k3-lab');
      if (btnK3Lab) {
        btnK3Lab.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.startArenaSession('k3', null);
        });
      }

      const btnMistakeRaid = safeEl('btn-mistake-raid');
      if (btnMistakeRaid) {
        btnMistakeRaid.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.startMistakeRaid();
        });
      }

      const campaignFilterBar = safeEl('campaign-filter-bar');
      if (campaignFilterBar) {
        campaignFilterBar.addEventListener('click', (e) => {
          if (!e || !e.target || typeof e.target.closest !== 'function') return;
          const pill = e.target.closest('[data-filter]');
          if (!pill) return;
          if (window.CTFLSound) window.CTFLSound.click();
          this.campaignFilter = pill.getAttribute('data-filter') || 'all';
          campaignFilterBar.querySelectorAll('.filter-pill').forEach((p) => {
            p.classList.toggle('active', p === pill);
          });
          this.renderCampaignView();
        });
      }

      // Arena controls
      const btnArenaExit = safeEl('btn-arena-exit');
      if (btnArenaExit) {
        btnArenaExit.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.closeResultModal();
          if (window.CTFLWorld3D && typeof window.CTFLWorld3D.exitBattle === 'function') {
            window.CTFLWorld3D.exitBattle();
          }
          this.switchView('campaign');
        });
      }

      const btnNextQ = safeEl('btn-next-question');
      if (btnNextQ) {
        btnNextQ.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.nextArenaQuestion();
        });
      }

      // Powerups
      const p5050 = safeEl('powerup-5050');
      if (p5050) p5050.addEventListener('click', () => this.usePowerup('5050'));

      const pFreeze = safeEl('powerup-freeze');
      if (pFreeze) pFreeze.addEventListener('click', () => this.usePowerup('freeze'));

      const pPeek = safeEl('powerup-peek');
      if (pPeek) pPeek.addEventListener('click', () => this.usePowerup('peek'));

      const pShield = safeEl('powerup-shield');
      if (pShield) pShield.addEventListener('click', () => this.usePowerup('shield'));

      // Result Modal buttons
      const btnResContinue = safeEl('btn-result-continue');
      if (btnResContinue) {
        btnResContinue.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.closeResultModal();
          if (window.CTFLWorld3D && typeof window.CTFLWorld3D.exitBattle === 'function') {
            window.CTFLWorld3D.exitBattle();
          }
          this.switchView('campaign');
        });
      }

      const btnResRetry = safeEl('btn-result-retry');
      if (btnResRetry) {
        btnResRetry.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.closeResultModal();
          if (this.arena) {
            if (this.arena.mode === 'chapter' && this.arena.victoryNextStage) {
              this.startChapterRaid(this.arena.chapterId, this.arena.victoryNextStage);
            } else if (this.arena.mode === 'chapter') {
              this.startChapterRaid(this.arena.chapterId, this.arena.stageNum || 1);
            } else {
              this.startArenaSession(this.arena.mode, this.arena.chapterId);
            }
          }
        });
      }

      // Exam controls
      const btnStartExam = safeEl('btn-start-exam');
      if (btnStartExam) {
        btnStartExam.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.startMockExam(false);
        });
      }

      const btnStartHardExam = safeEl('btn-start-hard-exam');
      if (btnStartHardExam) {
        btnStartHardExam.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.startHardMockExam();
        });
      }

      const btnStartAiExam = safeEl('btn-start-ai-exam');
      if (btnStartAiExam) {
        btnStartAiExam.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.startMockExam(true);
        });
      }

      const btnOpenAiSettings = safeEl('btn-open-ai-settings');
      if (btnOpenAiSettings) {
        btnOpenAiSettings.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.switchView('ai');
          const drawer = safeEl('ai-settings-drawer');
          if (drawer) drawer.open = true;
        });
      }

      this._bindBattleStageEvents();
      this._bindStudyEvents();
      this._bindAIEvents();

      const btnExamFlag = safeEl('btn-exam-flag');
      if (btnExamFlag) {
        btnExamFlag.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.toggleExamFlag();
        });
      }

      const btnExamPrev = safeEl('btn-exam-prev');
      if (btnExamPrev) {
        btnExamPrev.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.navigateExam(-1);
        });
      }

      const btnExamNext = safeEl('btn-exam-next');
      if (btnExamNext) {
        btnExamNext.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.navigateExam(1);
        });
      }

      const btnExamSubmit = safeEl('btn-exam-submit');
      if (btnExamSubmit) {
        btnExamSubmit.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.submitMockExam();
        });
      }

      const btnExamBackList = safeEl('btn-exam-back-list');
      if (btnExamBackList) {
        btnExamBackList.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (this.exam && this.exam.timerInterval) {
            clearInterval(this.exam.timerInterval);
            this.exam.timerInterval = null;
          }
          this.renderExamIntro();
        });
      }

      const btnExamRetry = safeEl('btn-exam-retry');
      if (btnExamRetry) {
        btnExamRetry.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (this.exam && this.exam.examId) {
            this.startMockExamById(this.exam.examId);
          } else if (this.exam && this.exam.hardMode) {
            this.startHardMockExam();
          } else {
            this.startMockExam(Boolean(this.exam && this.exam.useAiMode));
          }
        });
      }

      // Blitz controls
      const btnStartBlitz = safeEl('btn-start-blitz');
      if (btnStartBlitz) {
        btnStartBlitz.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.startBlitzMode();
        });
      }

      // Flashcards controls
      const fcFilter = safeEl('fc-chapter-filter');
      if (fcFilter) {
        fcFilter.addEventListener('change', (e) => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.setFlashcardFilter(e.target.value);
        });
      }

      const fcCard = safeEl('fc-card');
      if (fcCard) {
        fcCard.addEventListener('click', () => this.flipFlashcard());
      }

      const btnFcFlip = safeEl('btn-fc-flip');
      if (btnFcFlip) {
        btnFcFlip.addEventListener('click', () => this.flipFlashcard());
      }

      const btnFcPrev = safeEl('btn-fc-prev');
      if (btnFcPrev) {
        btnFcPrev.addEventListener('click', () => this.stepFlashcard(-1));
      }

      const btnFcNext = safeEl('btn-fc-next');
      if (btnFcNext) {
        btnFcNext.addEventListener('click', () => this.stepFlashcard(1));
      }

      const btnFcKnow = safeEl('btn-fc-know');
      if (btnFcKnow) {
        btnFcKnow.addEventListener('click', () => this.markFlashcardKnown(true));
      }

      const btnFcReview = safeEl('btn-fc-review');
      if (btnFcReview) {
        btnFcReview.addEventListener('click', () => this.markFlashcardKnown(false));
      }

      // Codex controls
      const codexSearch = safeEl('codex-search');
      if (codexSearch) {
        codexSearch.addEventListener('input', (e) => {
          this.codexState.search = e.target.value || '';
          this.renderCodexContent();
        });
      }

      // Keyboard Shortcuts
      document.addEventListener('keydown', (e) => this._handleKeyDown(e));
    }

    _handleKeyDown(e) {
      if (!e || !e.target) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (typeof window !== 'undefined' && window.CTFLMobileStudyStage && window.CTFLMobileStudyStage.isOpen) {
          window.CTFLMobileStudyStage.close();
          return;
        }
        const modal = safeEl('modal-result');
        if (modal && !modal.classList.contains('hidden')) {
          this.closeResultModal();
          return;
        }
        const sim = safeEl('study-k3-simulator');
        const peek = safeEl('q-peek-box');
        let closedSub = false;
        if (sim && !sim.classList.contains('hidden')) {
          sim.classList.add('hidden');
          closedSub = true;
        }
        if (peek && !peek.classList.contains('hidden')) {
          peek.classList.add('hidden');
          closedSub = true;
        }
        if (closedSub) return;

        this.toggleWorld3DFreeroam();
        return;
      }

      if (typeof document !== 'undefined' && document.body && document.body.classList.contains('world3d-freeroam')) {
        return;
      }

      const key = e.key.toUpperCase();

      if (this.currentView === 'arena' && this.arena) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, A: 0, B: 1, C: 2, D: 3 };
        if (Object.prototype.hasOwnProperty.call(keyMap, key) && !this.arena.answered) {
          e.preventDefault();
          this.answerArenaQuestion(keyMap[key]);
        } else if ((e.key === 'Enter' || e.key === ' ') && this.arena.answered) {
          e.preventDefault();
          this.nextArenaQuestion();
        }
      } else if (this.currentView === 'flashcards') {
        if (key === 'F' || e.key === ' ') {
          e.preventDefault();
          this.flipFlashcard();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.stepFlashcard(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.stepFlashcard(-1);
        }
      } else if (this.currentView === 'blitz' && this.blitz && this.blitz.active) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, A: 0, B: 1, C: 2, D: 3 };
        if (Object.prototype.hasOwnProperty.call(keyMap, key)) {
          e.preventDefault();
          this.answerBlitzQuestion(keyMap[key]);
        }
      }
    }

    // =========================================================================
    // 0. CHẾ ĐỘ HỌC KIẾN THỨC & VÍ DỤ MẪU TRƯỚC KHI THI (#view-study)
    // =========================================================================
    openStudyChapter(chapterId) {
      this.studyChapter = Number(chapterId) || 1;
      this.switchView('study');
    }

    _bindStudyEvents() {
      if (typeof document === 'undefined') return;
      const searchInput = safeEl('study-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.studySearchQuery = (e.target.value || '').trim();
          this.renderStudyView();
        });
      }

      const btnKey = safeEl('btn-study-mode-key');
      const btnFull = safeEl('btn-study-mode-full');
      const btnSim = safeEl('btn-study-mode-sim');
      const syncStudyModeButtons = () => {
        const activeId = this.studyMode === 'sim'
          ? 'btn-study-mode-sim'
          : (this.studyTextMode === 'full' ? 'btn-study-mode-full' : 'btn-study-mode-key');
        [btnKey, btnFull, btnSim].forEach((btn) => {
          if (!btn) return;
          const isActive = btn.id === activeId;
          btn.classList.toggle('btn-primary', isActive);
          btn.classList.toggle('btn-secondary', !isActive);
        });
      };

      if (btnKey) {
        btnKey.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.studyMode = 'key';
          this.studyTextMode = 'key';
          const sim = safeEl('study-k3-simulator');
          if (sim) sim.classList.add('hidden');
          syncStudyModeButtons();
          this.renderStudyView();
        });
      }
      if (btnFull) {
        btnFull.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.studyMode = 'full';
          this.studyTextMode = 'full';
          const sim = safeEl('study-k3-simulator');
          if (sim) sim.classList.add('hidden');
          syncStudyModeButtons();
          this.renderStudyView();
        });
      }
      if (btnSim) {
        btnSim.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          this.studyMode = 'sim';
          const sim = safeEl('study-k3-simulator');
          if (sim) {
            sim.classList.remove('hidden');
            this._renderK3Simulator();
          }
          syncStudyModeButtons();
        });
      }

      const btnStudyAi = safeEl('btn-study-ai-quiz');
      if (btnStudyAi) {
        btnStudyAi.addEventListener('click', async () => {
          if (window.CTFLSound) window.CTFLSound.click();
          const chId = Number(this.studyChapter) || 1;
          const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
          if (!ai) return;
          const cfg = ai.getConfig ? ai.getConfig() : {};
          const hasKeys = Array.isArray(cfg.apiKeys) && cfg.apiKeys.length > 0;
          try {
            let newQs = [];
            if (hasKeys) {
              this._showToast(`[AI] Đang soạn bài tập khó mới từ Chương ${chId}...`);
              const aiRes = await ai.generateQuestionsFromSyllabus({ chapterId: chId, count: 5, kLevel: 'mixed', difficulty: 'hard' });
              newQs = Array.isArray(aiRes) ? aiRes : (aiRes && Array.isArray(aiRes.questions) ? aiRes.questions : []);
              this._loadDataPools();
            } else if (chId === 4 || chId === 5) {
              newQs = ai.generateDynamicK3Questions(5, chId);
              this._showToast(`[K3] Đã tạo 5 bài tập biến thể K3 mới cho Chương ${chId}!`);
            } else {
              const chPool = this.questions.filter((q) => q.chapter === chId);
              const hardFirst = shuffleArray(chPool.filter((q) => q.difficulty === 'hard')).concat(shuffleArray(chPool.filter((q) => q.difficulty !== 'hard')));
              newQs = hardFirst.slice(0, 5).map(_permuteQuestionOptions);
              this._showToast(`[Ôn Tập] Chưa có API Key — Tạo 5 câu khó Chương ${chId} (K3 động hỗ trợ Chương 4–5).`);
            }
            if (newQs && newQs.length > 0) {
              this.startArenaSession('chapter', chId, newQs, `[AI] Luyện Tập Chương ${chId} (${newQs.length} câu mới)`);
            }
          } catch (err) {
            const chPool = this.questions.filter((q) => q.chapter === chId);
            const fallbackQs = (chId === 4 || chId === 5)
              ? ai.generateDynamicK3Questions(5, chId)
              : shuffleArray(chPool.filter((q) => q.difficulty === 'hard')).concat(shuffleArray(chPool.filter((q) => q.difficulty !== 'hard'))).slice(0, 5).map(_permuteQuestionOptions);
            this._showToast(`[CẢNH BÁO] AI đang bận (${err.message || 'lỗi mạng'}). Đã tạo 5 câu khó Chương ${chId} offline!`);
            this.startArenaSession('chapter', chId, fallbackQs, `[Offline] Luyện Tập Chương ${chId}`);
          }
        });
      }
    }

    _renderK3Simulator() {
      const simEl = safeEl('study-k3-simulator');
      if (!simEl) return;

      const minVal = this._simBvaMin !== undefined ? this._simBvaMin : 10;
      const maxVal = this._simBvaMax !== undefined ? this._simBvaMax : 50;
      const stepVal = this._simBvaStep !== undefined ? this._simBvaStep : 1;
      const pertO = this._simPertO !== undefined ? this._simPertO : 4;
      const pertM = this._simPertM !== undefined ? this._simPertM : 7;
      const pertP = this._simPertP !== undefined ? this._simPertP : 16;

      if (!safeEl('sim-bva-min') || !safeEl('sim-bva-step') || !safeEl('sim-bva-output') || !safeEl('sim-pert-output')) {
        simEl.innerHTML = `
          <div class="k3-sim-box">
            <h3 class="card-section-title">PHÒNG THÍ NGHIỆM TƯƠNG TÁC K3 (BVA, EP &amp; ƯỚC LƯỢNG 3 ĐIỂM PERT)</h3>
            <p class="section-hint">Thay đổi khoảng giá trị [Min, Max], bước nhảy (vd: 1, 0.1, 1000) hoặc bộ số (O, M, P) để kiểm tra kết quả chuẩn ISTQB CTFL v4.0.1.</p>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:1rem; margin-top:0.85rem;">
              <div style="background:var(--bg-slate-elevated); border:1px solid var(--border-subtle); border-radius:10px; padding:1rem;">
                <h4 style="color:var(--text-primary); margin-bottom:0.6rem;">1. Phân Tích Giá Trị Biên (BVA 2 &amp; 3 Giá Trị)</h4>
                <div style="display:flex; gap:0.55rem; flex-wrap:wrap; align-items:center; margin-bottom:0.75rem;">
                  <label style="font-size:0.84rem;">Min: <input id="sim-bva-min" type="number" step="any" inputmode="decimal" class="tactical-input" style="width:82px;" value="${minVal}" /></label>
                  <label style="font-size:0.84rem;">Max: <input id="sim-bva-max" type="number" step="any" inputmode="decimal" class="tactical-input" style="width:82px;" value="${maxVal}" /></label>
                  <label style="font-size:0.84rem;">Bước (Step): <input id="sim-bva-step" type="number" min="0.0001" step="any" inputmode="decimal" class="tactical-input" style="width:76px;" value="${stepVal}" /></label>
                </div>
                <div id="sim-bva-output"></div>
              </div>

              <div style="background:var(--bg-slate-elevated); border:1px solid var(--border-subtle); border-radius:10px; padding:1rem;">
                <h4 style="color:var(--text-primary); margin-bottom:0.6rem;">2. Ước Lượng 3 Điểm (Three-Point / PERT)</h4>
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                  <label style="font-size:0.84rem;">Lạc quan (O): <input id="sim-pert-o" type="number" step="any" inputmode="decimal" class="tactical-input" style="width:76px;" value="${pertO}" /></label>
                  <label style="font-size:0.84rem;">Khả dĩ (M): <input id="sim-pert-m" type="number" step="any" inputmode="decimal" class="tactical-input" style="width:76px;" value="${pertM}" /></label>
                  <label style="font-size:0.84rem;">Bi quan (P): <input id="sim-pert-p" type="number" step="any" inputmode="decimal" class="tactical-input" style="width:76px;" value="${pertP}" /></label>
                </div>
                <div id="sim-pert-output"></div>
              </div>
            </div>
          </div>
        `;

        const bindSim = (id, prop) => {
          const el = safeEl(id);
          if (el) {
            el.addEventListener('input', () => {
              if (el.value === '') return;
              const val = Number(el.value);
              if (Number.isFinite(val)) {
                this[prop] = val;
                this._updateK3SimulatorOutputs();
              }
            });
          }
        };
        bindSim('sim-bva-min', '_simBvaMin');
        bindSim('sim-bva-max', '_simBvaMax');
        bindSim('sim-bva-step', '_simBvaStep');
        bindSim('sim-pert-o', '_simPertO');
        bindSim('sim-pert-m', '_simPertM');
        bindSim('sim-pert-p', '_simPertP');
      }

      this._updateK3SimulatorOutputs();
    }

    _updateK3SimulatorOutputs() {
      const minVal = this._simBvaMin !== undefined ? this._simBvaMin : 10;
      const maxVal = this._simBvaMax !== undefined ? this._simBvaMax : 50;
      const stepVal = this._simBvaStep !== undefined ? this._simBvaStep : 1;
      const pertO = this._simPertO !== undefined ? this._simPertO : 4;
      const pertM = this._simPertM !== undefined ? this._simPertM : 7;
      const pertP = this._simPertP !== undefined ? this._simPertP : 16;
      const fmtNum = (n) => Number(Number(n).toFixed(4));

      const bvaOut = safeEl('sim-bva-output');
      if (bvaOut) {
        if (!(stepVal > 0)) {
          bvaOut.innerHTML = `<div style="color:var(--rose-bright); font-weight:700; font-size:0.86rem;">[LỖI] Bước nhảy (Step) phải lớn hơn 0 (hiện tại: ${stepVal})!</div>`;
        } else if (minVal >= maxVal) {
          bvaOut.innerHTML = `<div style="color:var(--rose-bright); font-weight:700; font-size:0.86rem;">[LỖI] Giá trị Min (${minVal}) phải nhỏ hơn Max (${maxVal}) để phân tích biên hợp lệ!</div>`;
        } else {
          const bva2 = [fmtNum(minVal - stepVal), fmtNum(minVal), fmtNum(maxVal), fmtNum(maxVal + stepVal)];
          const bva3 = [
            fmtNum(minVal - stepVal), fmtNum(minVal), fmtNum(minVal + stepVal),
            fmtNum(maxVal - stepVal), fmtNum(maxVal), fmtNum(maxVal + stepVal)
          ];
          bvaOut.innerHTML = `
            <div style="font-size:0.86rem; line-height:1.6;">
              <div><strong>Phân vùng hợp lệ (EP):</strong> [${fmtNum(minVal)} .. ${fmtNum(maxVal)}] | Bước: <code>${fmtNum(stepVal)}</code> | Không hợp lệ: &lt; ${fmtNum(minVal)} và &gt; ${fmtNum(maxVal)}</div>
              <div style="color:var(--text-primary); margin-top:0.35rem;"><strong>BVA 2 giá trị (4 điểm):</strong> ${bva2.join(', ')}</div>
              <div style="color:var(--text-secondary); margin-top:0.2rem;"><strong>BVA 3 giá trị (6 điểm):</strong> ${bva3.join(', ')}</div>
            </div>
            <div style="margin-top:0.75rem; display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
              ${bva3.map((v) => {
                const valid = v >= minVal && v <= maxVal;
                return `<span class="meta-badge ${valid ? 'badge-emerald' : 'badge-rose'}">${v} (${valid ? 'Hợp lệ' : 'Biên ngoài'})</span>`;
              }).join('')}
            </div>
          `;
        }
      }

      const pertOut = safeEl('sim-pert-output');
      if (pertOut) {
        if (!(pertO <= pertM && pertM <= pertP)) {
          pertOut.innerHTML = `<div style="color:var(--rose-bright); font-weight:700; font-size:0.86rem;">[LỖI] Cần đảm bảo thứ tự O ≤ M ≤ P (hiện tại: O=${pertO}, M=${pertM}, P=${pertP})!</div>`;
        } else {
          const eNum = (pertO + 4 * pertM + pertP) / 6;
          const sdNum = (pertP - pertO) / 6;
          const pertE = eNum.toFixed(2);
          const pertSD = sdNum.toFixed(2);
          pertOut.innerHTML = `
            <div style="font-size:0.86rem; line-height:1.65;">
              <div>Công thức: <code>E = (O + 4M + P) / 6</code> | <code>SD = (P - O) / 6</code></div>
              <div style="color:var(--text-primary); font-weight:700; margin-top:0.35rem;">Giá trị kỳ vọng E = ${pertE} | Độ lệch chuẩn SD = ${pertSD}</div>
              <div style="color:var(--cyan-bright); font-weight:600;">• 68% (E ± 1×SD): ${(eNum - sdNum).toFixed(2)} .. ${(eNum + sdNum).toFixed(2)}</div>
              <div style="color:var(--amber-bright); font-weight:600;">• 95% (E ± 2×SD): ${(eNum - 2 * sdNum).toFixed(2)} .. ${(eNum + 2 * sdNum).toFixed(2)}</div>
              <div style="color:var(--text-secondary);">• 99.7% (E ± 3×SD): ${(eNum - 3 * sdNum).toFixed(2)} .. ${(eNum + 3 * sdNum).toFixed(2)}</div>
            </div>
          `;
        }
      }
    }

    pickStudySectionQuestions(chapterId, sectionCode) {
      const chId = Number(chapterId) || 1;
      const secPrefix = String(sectionCode || '').split('.').slice(0, 2).join('.');
      const seen = new Set();
      const chPool = [];
      (this.questions || []).forEach((q) => {
        if (q && Number(q.chapter) === chId && q.id && !seen.has(q.id)) {
          seen.add(q.id);
          chPool.push(q);
        }
      });
      const secPool = chPool.filter((q) => {
        const qs = String(q.section || '');
        return qs === sectionCode || qs.split('.').slice(0, 2).join('.') === secPrefix || qs.startsWith(secPrefix + '.');
      });
      const sourcePool = secPool.length >= 3 ? secPool : (secPool.concat(chPool.filter((q) => !secPool.includes(q))));
      const used = new Set();
      const pickOne = (candidates, tierLabel) => {
        for (let i = 0; i < candidates.length; i++) {
          const item = candidates[i];
          if (item && !used.has(item.id)) {
            used.add(item.id);
            return Object.assign(_permuteQuestionOptions(item), { _tierLabel: tierLabel });
          }
        }
        return null;
      };

      const easy = shuffleArray(sourcePool.filter((q) => q.difficulty === 'easy'));
      const normal = shuffleArray(sourcePool.filter((q) => q.difficulty !== 'easy' && q.difficulty !== 'hard'));
      const official = shuffleArray(sourcePool.filter((q) => q.source && q.source.includes('ISTQB')));
      const hardOrK3 = shuffleArray(sourcePool.filter((q) => q.difficulty === 'hard' || q.kLevel === 'K3'));

      const q1 = pickOne(easy.concat(normal, official, hardOrK3, sourcePool), 'Cơ bản');
      const q2 = pickOne(official.concat(normal, hardOrK3, easy, sourcePool), 'Chuẩn ISTQB');
      const q3 = pickOne(hardOrK3.concat(official, normal, easy, sourcePool), 'Khó • Bẫy');
      const battleQs = [q1, q2, q3].filter(Boolean);

      const samplePool = hardOrK3.concat(official, normal, easy, sourcePool);
      const distinctSample = samplePool.find((q) => q && !used.has(q.id)) || samplePool[0] || null;
      const sampleQ = distinctSample ? _permuteQuestionOptions(distinctSample) : null;

      return { battleQs, sampleQ, totalInSection: secPool.length };
    }

    _renderKeySectionHtml(keySec, filterCards = null) {
      if (!keySec) return '';
      const cards = Array.isArray(filterCards) && filterCards.length > 0
        ? filterCards
        : (Array.isArray(keySec.cards) ? keySec.cards : []);

      const oneLinerHtml = keySec.oneLiner
        ? `<div class="key-oneliner"><strong>Chốt nhanh 1 câu:</strong> ${escapeHtml(keySec.oneLiner)}</div>`
        : '';

      const cardsHtml = cards.map((card) => {
        const kClass = String(card.kLevel || 'K1').toLowerCase();
        const keysHtml = Array.isArray(card.keys) && card.keys.length > 0
          ? `<ul class="key-list">
              ${card.keys.map((item) => `
                <li>
                  <span class="key-term">${escapeHtml(item.term)}:</span>
                  <span class="key-desc">${escapeHtml(item.desc)}</span>
                </li>
              `).join('')}
            </ul>`
          : '';

        const isPairTable = card.table && Array.isArray(card.table.headers) && card.table.headers.length === 2 && /lợi ích|benefits/i.test(String(card.table.headers[0] || ''));
        const tableHtml = card.table && Array.isArray(card.table.headers) && Array.isArray(card.table.rows)
          ? `<div class="key-table-wrap">
              <table class="key-table" data-cols="${card.table.headers.length}" data-mobile-layout="${isPairTable ? 'pair-list' : 'keyed-list'}">
                <thead>
                  <tr>${card.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${card.table.rows.map((row) => `
                    <tr>${row.map((cell, cIdx) => `<td data-label="${escapeHtml(card.table.headers[cIdx] || '')}">${escapeHtml(cell)}</td>`).join('')}</tr>
                  `).join('')}
                </tbody>
              </table>
            </div>`
          : '';

        const formulaHtml = card.formula
          ? `<div class="key-formula-box"><strong>CÔNG THỨC &amp; QUY TẮC:</strong>\n${escapeHtml(card.formula)}</div>`
          : '';

        const trapHtml = Array.isArray(card.traps) && card.traps.length > 0
          ? `<div class="key-trap-box">
              ${card.traps.map((t) => `<div><span class="key-trap-badge">BẪY ĐỀ THI</span> ${escapeHtml(t)}</div>`).join('')}
            </div>`
          : '';

        return `
          <div class="key-fl-card">
            <div class="key-fl-header">
              <span class="key-fl-badge">${escapeHtml(card.fl)}</span>
              <span class="key-k-badge ${escapeHtml(kClass)}">${escapeHtml(card.kLevel)}</span>
              <span class="key-fl-title">${escapeHtml(card.title)}</span>
            </div>
            ${keysHtml}
            ${tableHtml}
            ${formulaHtml}
            ${trapHtml}
          </div>
        `;
      }).join('');

      return `${oneLinerHtml}<div class="key-fl-grid">${cardsHtml}</div>`;
    }

    renderStudyView() {
      this._destroyStudyMiniBattles();
      const chId = Number(this.studyChapter) || 1;
      const ch = this.chapters.find((c) => c.id === chId) || this.chapters[0];
      if (!ch) return;

      const fullSyllabus = typeof window !== 'undefined' ? window.CTFL_FULL_SYLLABUS_VI : null;
      const fullChapter = fullSyllabus && typeof fullSyllabus.getChapter === 'function'
        ? fullSyllabus.getChapter(ch.id)
        : null;

      const tabsEl = safeEl('study-chapter-tabs');
      if (tabsEl) {
        tabsEl.innerHTML = this.chapters.map((c) => {
          const fCh = fullSyllabus && typeof fullSyllabus.getChapter === 'function' ? fullSyllabus.getChapter(c.id) : null;
          const secList = (fCh && Array.isArray(fCh.sections) && fCh.sections.length > 0)
            ? fCh.sections.map((s) => s.code)
            : (Array.isArray(c.cheatSheet) ? c.cheatSheet.map((s) => s.section) : []);
          const doneCount = secList.filter((code) => this.state.studiedSections && this.state.studiedSections[`${c.id}_${code}`]).length;
          return `
            <button type="button" class="filter-pill ${c.id === ch.id ? 'active' : ''}" data-study-tab="${c.id}">
              CHƯƠNG ${c.id} (${doneCount}/${secList.length} mục)
            </button>
          `;
        }).join('');

        tabsEl.querySelectorAll('[data-study-tab]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            this.studyChapter = Number(btn.getAttribute('data-study-tab')) || 1;
            this.renderStudyView();
          });
        });
      }

      const fullSections = (fullChapter && Array.isArray(fullChapter.sections) && fullChapter.sections.length > 0)
        ? fullChapter.sections
        : null;
      const cheatSections = Array.isArray(ch.cheatSheet) ? ch.cheatSheet : [];
      const totalSectionCount = fullSections ? fullSections.length : cheatSections.length;
      const studiedCount = fullSections
        ? fullSections.filter((s) => this.state.studiedSections && this.state.studiedSections[`${ch.id}_${s.code}`]).length
        : cheatSections.filter((s) => this.state.studiedSections && this.state.studiedSections[`${ch.id}_${s.section}`]).length;
      const pct = totalSectionCount > 0 ? Math.round((studiedCount / totalSectionCount) * 100) : 0;

      const overviewEl = safeEl('study-chapter-overview');
      if (overviewEl) {
        const keywordsHtml = fullChapter && fullChapter.keywords
          ? `<details style="margin-top:0.45rem; font-size:0.82rem; color:var(--text-secondary);"><summary style="cursor:pointer; font-weight:600;">Xem Từ khóa chuẩn ISTQB (${escapeHtml(ch.code)})</summary><div style="margin-top:0.35rem; color:var(--text-secondary); line-height:1.5;">${escapeHtml(fullChapter.keywords)}</div></details>`
          : '';
        const loHtml = fullChapter && fullChapter.learningObjectivesHtml
          ? `<details style="margin-top:0.45rem; font-size:0.84rem; color:var(--text-secondary);"><summary style="cursor:pointer; color:var(--text-secondary); font-weight:600;">Xem Mục Tiêu Học Tập (Learning Objectives) &amp; Thời Lượng (${escapeHtml(fullChapter.durationText || '')})</summary><div class="syllabus-lo-box" style="margin-top:0.45rem;">${fullChapter.learningObjectivesHtml}</div></details>`
          : '';

        overviewEl.innerHTML = `
          <div style="flex:1; min-width:260px;">
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem;">
              <span class="meta-badge">${escapeHtml(ch.code)} • ${ch.examWeight} câu thi</span>
              <span class="meta-badge ${pct === 100 ? 'badge-emerald' : ''}">Tiến độ: ${studiedCount}/${totalSectionCount} mục (${pct}%)</span>
            </div>
            <h3 style="font-size:1.12rem; font-weight:700; color:var(--text-primary); margin-bottom:0.25rem;">
              ${escapeHtml(fullChapter ? fullChapter.title : ch.title)}
            </h3>
            <p style="font-size:0.88rem; color:var(--text-secondary); margin:0;">
              ${escapeHtml(ch.summary)}
            </p>
            ${keywordsHtml}
            ${loHtml}
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-study-start-raid="${ch.id}">
              ${this.getChapterClearedStage(ch.id) >= 3 ? `Tái Đấu Trùm Chương ${ch.id} (3/3 ★)` : `Đánh Trùm Chương ${ch.id} — Ải ${this.getChapterUnlockedStage(ch.id)}/3`}
            </button>
          </div>
        `;

        const raidBtn = overviewEl.querySelector('[data-study-start-raid]');
        if (raidBtn) {
          raidBtn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            this.startChapterRaid(ch.id);
          });
        }
      }

      const listEl = safeEl('study-lessons-list');
      if (listEl) {
        const chQuestions = this.questions.filter((q) => q.chapter === ch.id);
        const chFlashcards = this.flashcards.filter((f) => f.chapter === ch.id);
        const searchQ = (this.studySearchQuery || '').toLowerCase();
        const keySyllabus = typeof window !== 'undefined' ? window.CTFL_SYLLABUS_KEY_VI : null;
        const isFullMode = this.studyTextMode === 'full';

        // Build unified section items from CTFL_FULL_SYLLABUS_VI + CTFL_SYLLABUS_KEY_VI + cheatSheet
        let sectionItems = fullSections
          ? fullSections.map((fs) => {
              const cs = cheatSections.find((c) => c.section === fs.code) || {};
              const kd = keySyllabus && typeof keySyllabus.getSection === 'function' ? keySyllabus.getSection(fs.code) : null;
              const ks = keySyllabus && typeof keySyllabus.getSearchText === 'function' ? keySyllabus.getSearchText(fs.code) : '';
              return {
                code: fs.code,
                title: fs.title || cs.title || '',
                html: fs.html || '',
                rawText: fs.rawText || '',
                subSections: Array.isArray(fs.subSections) ? fs.subSections : [],
                points: cs.points || [],
                keyData: kd,
                keySearchText: ks,
                interactiveCheck: fs.interactiveCheck || null
              };
            })
          : cheatSections.map((cs) => {
              const kd = keySyllabus && typeof keySyllabus.getSection === 'function' ? keySyllabus.getSection(cs.section) : null;
              const ks = keySyllabus && typeof keySyllabus.getSearchText === 'function' ? keySyllabus.getSearchText(cs.section) : '';
              return {
                code: cs.section,
                title: cs.title,
                html: '',
                rawText: (cs.points || []).join('\n'),
                subSections: [],
                points: cs.points || [],
                keyData: kd,
                keySearchText: ks,
                interactiveCheck: null
              };
            });

        if (searchQ) {
          sectionItems = sectionItems.filter((item) =>
            (item.code + ' ' + item.title + ' ' + item.rawText + ' ' + (item.keySearchText || '') + ' ' + (item.points || []).join(' ')).toLowerCase().includes(searchQ)
          );
        }

        if (sectionItems.length === 0) {
          listEl.innerHTML = `<div class="codex-card"><p class="text-muted">Không tìm thấy mục giáo trình nào khớp với từ khóa "${escapeHtml(this.studySearchQuery)}".</p></div>`;
          return;
        }

        const pickedMap = {};
        listEl.innerHTML = sectionItems.map((sec, idx) => {
          const secKey = `${ch.id}_${sec.code}`;
          const isStudied = !!(this.state.studiedSections && this.state.studiedSections[secKey]);

          const matchFc = chFlashcards.find((f) => f.section && (f.section === sec.code || f.section.startsWith(sec.code) || sec.code.startsWith(f.section))) || chFlashcards[idx % Math.max(1, chFlashcards.length)];
          const pickedSet = this.pickStudySectionQuestions(ch.id, sec.code);
          pickedMap[secKey] = pickedSet;
          const matchQ = pickedSet.sampleQ;

          const fallbackPointsHtml = `<ul style="padding-left:1.2rem; display:flex; flex-direction:column; gap:0.45rem; font-size:0.92rem; color:var(--text-primary); line-height:1.55;">
              ${(sec.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>`;
          const keyBlockHtml = sec.keyData ? this._renderKeySectionHtml(sec.keyData) : '';

          let mainBodyHtml = '';
          let secondaryToggleHtml = '';

          if (!isFullMode && keyBlockHtml) {
            mainBodyHtml = keyBlockHtml;
            if (sec.html) {
              secondaryToggleHtml = `
                <details class="study-full-toggle">
                  <summary>Mở nguyên văn Giáo trình Full Mục ${escapeHtml(sec.code)} (đọc sâu khi cần)</summary>
                  <div class="syllabus-full-section">${sec.html}</div>
                </details>
              `;
            }
          } else {
            mainBodyHtml = sec.html
              ? `<div class="syllabus-full-section">${sec.html}</div>`
              : (keyBlockHtml || fallbackPointsHtml);
            if (sec.html && keyBlockHtml) {
              secondaryToggleHtml = `
                <details class="study-full-toggle">
                  <summary>Xem nhanh Key Thi Cử Mục ${escapeHtml(sec.code)}</summary>
                  ${keyBlockHtml}
                </details>
              `;
            }
          }

          const cheatSummaryBlock = (!keyBlockHtml && sec.html && sec.points && sec.points.length > 0) ? `
            <details style="margin-top:0.65rem; background:var(--bg-obsidian); border:1px solid var(--border-subtle); border-radius:8px; padding:0.6rem 0.9rem;">
              <summary style="cursor:pointer; font-size:0.84rem; font-weight:700; color:var(--cyan-bright);">Tóm Tắt Trọng Tâm Thi Cử Mục ${escapeHtml(sec.code)}</summary>
              <ul style="padding-left:1.2rem; margin-top:0.45rem; display:flex; flex-direction:column; gap:0.35rem; font-size:0.88rem; color:var(--text-primary);">
                ${sec.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
              </ul>
            </details>
          ` : '';

          const hookHtml = matchFc ? `
            <div class="study-note-box">
              <strong style="color:var(--text-primary);">Khẩu quyết nhớ nhanh (${escapeHtml(matchFc.term)}):</strong>
              <div style="color:var(--text-secondary); margin-top:0.2rem;">${escapeHtml(matchFc.memoryHook)}</div>
            </div>
          ` : '';

          const exampleOptionsHtml = (matchQ && Array.isArray(matchQ.options))
            ? matchQ.options.map((opt, oIdx) => {
              const letters = ['A', 'B', 'C', 'D'];
              const letterLabel = letters[oIdx] || String.fromCharCode(65 + oIdx);
              const cleanOpt = String(opt || '').replace(/^[A-Da-d][\.\)\:]\s*/, '');
              return `
                <button type="button" class="mini-q-opt study-example-opt" data-ex-opt="${oIdx}">
                  <span class="mini-q-letter">${letterLabel}</span>
                  <span class="mini-q-text">${escapeHtml(cleanOpt)}</span>
                </button>
              `;
            }).join('')
            : '';

          const exampleDiffLabel = matchQ ? (matchQ.difficulty === 'hard' ? 'Khó • Bẫy' : (matchQ.difficulty === 'easy' ? 'Cơ bản' : 'Chuẩn ISTQB')) : '';
          const exampleHtml = matchQ ? `
            <details class="study-example-box">
              <summary>
                XEM VÍ DỤ BÀI TẬP MẪU &amp; LỜI GIẢI (${escapeHtml(matchQ.kLevel)} • ${exampleDiffLabel}${matchQ.lo ? ` • ${escapeHtml(matchQ.lo)}` : ''})
              </summary>
              <p style="font-size:0.9rem; color:var(--text-primary); font-weight:600; margin:0.55rem 0 0.4rem; white-space:pre-line;">
                Tình huống: ${escapeHtml(matchQ.scenario)}
              </p>
              <div class="study-example-options" data-ex-correct="${Number(matchQ.correct) || 0}">
                ${exampleOptionsHtml}
              </div>
              <div class="study-example-actions">
                <button type="button" class="btn btn-sm btn-secondary study-example-reveal-btn">Hiện đáp án &amp; lời giải</button>
                <span class="study-example-status"></span>
              </div>
              <div class="study-example-solution hidden">
                <div style="font-size:0.85rem; color:var(--emerald-bright); font-weight:700; margin-bottom:0.35rem;">
                  Đáp án đúng: ${escapeHtml((matchQ.options && matchQ.options[matchQ.correct]) || '')}
                </div>
                <div style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:0.3rem;">
                  <strong>Giải thích từng bước:</strong> ${escapeHtml(matchQ.explanation)}
                </div>
                <div style="font-size:0.82rem; color:var(--text-secondary);">
                  <strong>Mẹo nhớ nhanh:</strong> ${escapeHtml(matchQ.mnemonic)}
                </div>
                ${matchQ.source ? `<div class="exam-source-note">Nguồn: ${escapeHtml(matchQ.source)}</div>` : ''}
              </div>
            </details>
          ` : '';

          return `
            <article class="codex-card" data-study-sec-code="${escapeHtml(sec.code)}" data-study-sec-title="${escapeHtml(sec.title)}" style="border:1px solid ${isStudied ? 'var(--border-emerald)' : 'var(--border-subtle)'}; padding:1.25rem;">
              <div class="q-meta-header" style="margin-bottom:0.75rem; padding-bottom:0.5rem;">
                <div class="q-badges-left">
                  <span class="meta-badge">Mục ${escapeHtml(sec.code)}</span>
                  ${isStudied ? '<span class="meta-badge badge-emerald">Đã hiểu</span>' : '<span class="meta-badge">Chưa học</span>'}
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm btn-ghost" data-study-ai-sec="${escapeHtml(sec.code)}">
                    AI Soạn Bài
                  </button>
                  <button type="button" class="btn btn-sm btn-ghost" data-study-tutor-sec="${escapeHtml(sec.code)}">
                    Hỏi AI
                  </button>
                  <button type="button" class="btn ${isStudied ? 'btn-secondary' : 'btn-success'} btn-sm" data-mark-studied="${escapeHtml(secKey)}">
                    ${isStudied ? '✓ Đã Hiểu' : 'Đã Hiểu (+25 XP)'}
                  </button>
                </div>
              </div>
              <h4 style="font-size:1.12rem; font-weight:700; margin-bottom:0.65rem; color:var(--text-primary);">
                ${escapeHtml(sec.code)} — ${escapeHtml(sec.title)}
              </h4>
              ${mainBodyHtml}
              ${secondaryToggleHtml}
              ${cheatSummaryBlock}
              ${hookHtml}
              ${exampleHtml}
              <div class="mini-lesson-battle-box" id="mini-battle-${escapeHtml(secKey)}" data-sec-code="${escapeHtml(sec.code)}"></div>
              <div id="study-ai-box-${escapeHtml(sec.code.replace(/[^a-zA-Z0-9_-]/g, '_'))}" class="hidden" style="margin-top:0.75rem; padding:0.85rem 1rem; background:var(--bg-slate-elevated); border:1px solid var(--border-cyan); border-radius:8px; font-size:0.88rem;"></div>
            </article>
          `;
        }).join('');

        // Mount Interactive 3-Tier Escalating Section Guardian Battle under each section
        if (typeof window !== 'undefined' && window.CTFLBattleStage && typeof window.CTFLBattleStage.renderMiniLessonBattle === 'function') {
          sectionItems.forEach((sec) => {
            const secKey = `${ch.id}_${sec.code}`;
            const boxEl = safeEl(`mini-battle-${secKey}`);
            if (!boxEl) return;
            const mountMiniBattle = (questionsList) => {
              const handle = window.CTFLBattleStage.renderMiniLessonBattle(boxEl, {
                chapterId: ch.id,
                sectionCode: sec.code,
                sectionTitle: sec.title,
                questions: questionsList,
                onComplete: () => {
                  this.state.studiedSections = this.state.studiedSections || {};
                  if (!this.state.studiedSections[secKey]) {
                    this.state.studiedSections[secKey] = true;
                    this.addXP(35);
                    this.saveState();
                    this.updateHUD();
                    this._showToast(`[CHIẾN THẮNG] Đã tiêu diệt Quái Canh Cổng Mục ${sec.code}! +35 XP`);
                  }
                },
                onReplay: () => {
                  const fresh = this.pickStudySectionQuestions(ch.id, sec.code).battleQs;
                  mountMiniBattle(fresh);
                }
              });
              if (handle && typeof handle.destroy === 'function') {
                this._miniBattleHandles.push(handle);
              }
            };
            const initialQs = (pickedMap[secKey] && pickedMap[secKey].battleQs) || [];
            mountMiniBattle(initialQs);
          });
        }

        // Bind Interactive Sample Exercise options & solution reveal
        listEl.querySelectorAll('.study-example-box').forEach((exBox) => {
          const optsWrap = exBox.querySelector('.study-example-options');
          const solutionEl = exBox.querySelector('.study-example-solution');
          const revealBtn = exBox.querySelector('.study-example-reveal-btn');
          const statusEl = exBox.querySelector('.study-example-status');
          if (!optsWrap || !solutionEl) return;

          const correctIdx = Number(optsWrap.getAttribute('data-ex-correct'));
          const optBtns = optsWrap.querySelectorAll('.study-example-opt');
          let revealed = false;

          const revealSolution = (pickedIdx) => {
            if (revealed) return;
            revealed = true;
            const hasPick = typeof pickedIdx === 'number' && !Number.isNaN(pickedIdx);
            const isRight = hasPick && pickedIdx === correctIdx;

            optBtns.forEach((b) => {
              const idxVal = Number(b.getAttribute('data-ex-opt'));
              b.disabled = true;
              if (hasPick && idxVal === pickedIdx) {
                b.classList.add('is-selected');
              }
              if (idxVal === correctIdx) {
                b.classList.add('is-correct');
              } else if (hasPick && idxVal === pickedIdx) {
                b.classList.add('is-wrong');
              } else {
                b.classList.add('is-muted');
              }
            });

            solutionEl.classList.remove('hidden');
            if (revealBtn) revealBtn.classList.add('hidden');
            if (statusEl && hasPick) {
              statusEl.textContent = isRight ? '[CHÍNH XÁC]' : '[CHƯA ĐÚNG — Xem giải thích bên dưới]';
              statusEl.className = `study-example-status ${isRight ? 'is-correct' : 'is-wrong'}`;
            }

            if (hasPick && window.CTFLSound) {
              if (isRight && typeof window.CTFLSound.correct === 'function') {
                window.CTFLSound.correct(1);
              } else if (!isRight && typeof window.CTFLSound.wrong === 'function') {
                window.CTFLSound.wrong();
              }
            } else if (!hasPick && window.CTFLSound && typeof window.CTFLSound.click === 'function') {
              window.CTFLSound.click();
            }
          };

          optBtns.forEach((optBtn) => {
            optBtn.addEventListener('click', () => {
              revealSolution(Number(optBtn.getAttribute('data-ex-opt')));
            });
          });
          if (revealBtn) {
            revealBtn.addEventListener('click', () => revealSolution(null));
          }
        });

        // Bind "AI Tạo Câu Hỏi Mới Cho Mục Này"
        listEl.querySelectorAll('[data-study-ai-sec]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            if (window.CTFLSound) window.CTFLSound.click();
            const secCode = btn.getAttribute('data-study-ai-sec');
            const safeSec = String(secCode || '').replace(/[^a-zA-Z0-9_-]/g, '_');
            const outBox = safeEl(`study-ai-box-${safeSec}`);
            const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
            if (!ai || !outBox) return;

            outBox.classList.remove('hidden');
            outBox.innerHTML = `<span style="color:var(--cyan-bright);">AI đang soạn bài cho Mục ${escapeHtml(secCode)}...</span>`;
            try {
              const cfg = ai.getConfig ? ai.getConfig() : {};
              let newQs = [];
              if (cfg.apiKeys && cfg.apiKeys.length > 0) {
                const aiRes = await ai.generateQuestionsFromSyllabus({ chapterId: ch.id, sectionCode: secCode, count: 2, kLevel: 'mixed' });
                newQs = Array.isArray(aiRes) ? aiRes : (aiRes && Array.isArray(aiRes.questions) ? aiRes.questions : []);
                this._loadDataPools();
              } else if (ch.id === 4 || ch.id === 5) {
                newQs = ai.generateDynamicK3Questions(2, ch.id);
              } else {
                newQs = shuffleArray(chQuestions).slice(0, 2);
              }
              const permuted = newQs.map(_permuteQuestionOptions);
              const q0 = permuted[0];
              if (!q0) {
                outBox.innerHTML = '<span class="text-muted">Không tạo được câu hỏi mới.</span>';
                return;
              }
              outBox.innerHTML = `
                <div style="font-weight:700; color:var(--emerald-bright); margin-bottom:0.4rem;">[AI] Câu Hỏi Mới Cho Mục ${escapeHtml(secCode)} (${escapeHtml(q0.kLevel)}):</div>
                <p style="margin-bottom:0.5rem; color:var(--text-primary);">${escapeHtml(q0.scenario)}</p>
                <div style="display:flex; flex-direction:column; gap:0.35rem;">
                  ${q0.options.map((opt, oIdx) => `
                    <button type="button" class="option-btn" data-study-ai-opt="${oIdx}">${escapeHtml(opt)}</button>
                  `).join('')}
                </div>
                <div class="study-ai-exp hidden" style="margin-top:0.5rem; color:var(--amber-bright);"></div>
              `;
              outBox.querySelectorAll('[data-study-ai-opt]').forEach((optBtn) => {
                optBtn.addEventListener('click', () => {
                  const picked = Number(optBtn.getAttribute('data-study-ai-opt'));
                  const isOk = picked === q0.correct;
                  outBox.querySelectorAll('[data-study-ai-opt]').forEach((b) => {
                    b.disabled = true;
                    const idx2 = Number(b.getAttribute('data-study-ai-opt'));
                    if (idx2 === q0.correct) b.classList.add('correct');
                    else if (idx2 === picked && !isOk) b.classList.add('wrong');
                  });
                  const expEl = outBox.querySelector('.study-ai-exp');
                  if (expEl) {
                    expEl.classList.remove('hidden');
                    expEl.innerHTML = `${isOk ? '[CHÍNH XÁC] +20 XP' : '[SAI] Chưa đúng!'} — ${escapeHtml(q0.explanation || '')}`;
                  }
                  if (isOk) {
                    if (window.CTFLSound) window.CTFLSound.correct(1);
                    this.addXP(20);
                  } else if (window.CTFLSound) {
                    window.CTFLSound.wrong();
                  }
                });
              });
            } catch (err) {
              outBox.innerHTML = `<span style="color:var(--rose-bright);">[LỖI] ${escapeHtml(err.message || 'Lỗi kết nối AI. Mở tab AI Soạn Bài → Cài đặt kết nối AI để kiểm tra key.')}</span>`;
            }
          });
        });

        // Bind "Hỏi Gia Sư AI Về Mục Này"
        listEl.querySelectorAll('[data-study-tutor-sec]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            if (window.CTFLSound) window.CTFLSound.click();
            const secCode = btn.getAttribute('data-study-tutor-sec');
            const safeSec = String(secCode || '').replace(/[^a-zA-Z0-9_-]/g, '_');
            const outBox = safeEl(`study-ai-box-${safeSec}`);
            const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
            if (!ai || !outBox) return;

            outBox.classList.remove('hidden');
            outBox.innerHTML = `<span style="color:var(--cyan-bright);">[AI] Gia Sư AI đang phân tích Mục ${escapeHtml(secCode)}...</span>`;
            try {
              const reply = await ai.askSyllabusTutor({
                chapterId: ch.id,
                sectionCode: secCode,
                questionText: `Hãy giải thích ngắn gọn, dễ hiểu những điểm cốt lõi và bẫy thường gặp trong đề thi ISTQB CTFL v4.0.1 của Mục ${secCode}.`
              });
              const answerText = (reply && typeof reply === 'object')
                ? (reply.answer || reply.message || '')
                : String(reply || '');
              outBox.innerHTML = `
                <div style="font-weight:700; color:var(--cyan-bright); margin-bottom:0.35rem;">[AI] Gia Sư — Giải Thích Mục ${escapeHtml(secCode)}:</div>
                <div style="white-space:pre-wrap; color:var(--text-primary); line-height:1.55;">${escapeHtml(answerText)}</div>
              `;
            } catch (err) {
              outBox.innerHTML = `<span style="color:var(--rose-bright);">[LỖI] ${escapeHtml(err.message || 'Chưa có API Key AI. Mở mục AI Soạn Bài → Cài đặt kết nối AI để thêm key.')}</span>`;
            }
          });
        });

        listEl.querySelectorAll('[data-mark-studied]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-mark-studied');
            if (!key) return;
            this.state.studiedSections = this.state.studiedSections || {};
            if (!this.state.studiedSections[key]) {
              this.state.studiedSections[key] = true;
              if (window.CTFLSound) window.CTFLSound.correct(1);
              this.addXP(25);
              this._showToast('[HOÀN THÀNH] Đã hoàn thành bài học! +25 XP');
            } else {
              if (window.CTFLSound) window.CTFLSound.click();
            }
            this.saveState();
            this.renderStudyView();
          });
        });

        if (typeof window !== 'undefined' && window.CTFLMobileStudyStage && typeof window.CTFLMobileStudyStage.enhanceStudyView === 'function') {
          window.CTFLMobileStudyStage.enhanceStudyView(this);
        }
      }
    }

    // =========================================================================
    // 1. CHIẾN DỊCH SĂN TRÙM & ĐẤU TRƯỜNG 3D (#view-campaign & #view-arena)
    // =========================================================================
    renderCampaignView() {
      this.updateHUD();
      const dqBox = safeEl('daily-quest-box');
      if (dqBox) {
        const dq = this.state.dailyQuest;
        const pct = Math.min(100, Math.round((dq.progress / dq.target) * 100));
        const titleEl = dqBox.querySelector('#daily-quest-title');
        const descEl = dqBox.querySelector('#daily-quest-desc');
        const statusEl = dqBox.querySelector('#daily-quest-status');
        const progEl = dqBox.querySelector('#daily-quest-progress');
        const barEl = dqBox.querySelector('#daily-quest-bar');
        const rewardEl = dqBox.querySelector('#daily-quest-reward');
        if (titleEl && dq.title) titleEl.textContent = dq.title;
        if (descEl && dq.desc) descEl.textContent = dq.desc;
        if (statusEl) {
          statusEl.textContent = dq.claimed ? '[HOÀN THÀNH] Đã xong nhiệm vụ hôm nay!' : 'Tiến độ nhiệm vụ hàng ngày';
        }
        if (progEl) {
          progEl.textContent = `${dq.progress} / ${dq.target}`;
        }
        if (barEl) {
          barEl.style.width = `${pct}%`;
        }
        if (rewardEl) {
          rewardEl.textContent = dq.claimed ? 'ĐÃ NHẬN +150 XP' : '+150 XP';
        }
      }

      const grid = safeEl('chapter-grid');
      if (grid) {
        const filteredChapters = this.chapters.filter((ch) => {
          if (this.campaignFilter === 'core') return ch.id <= 3;
          if (this.campaignFilter === 'advanced') return ch.id >= 4;
          return true;
        });

        const chapterCardsHtml = filteredChapters.map((ch) => {
          const mastery = this.getChapterMastery(ch.id);
          const clearedStage = this.getChapterClearedStage(ch.id);
          const unlockedStage = this.getChapterUnlockedStage(ch.id);
          const allCleared = clearedStage >= 3;
          const defeated = clearedStage >= 1 || !!this.state.bossDefeated[ch.id];
          const chQuestions = this.questions.filter((q) => q.chapter === ch.id);
          const kBadges = (ch.kLevels || []).map((k) => `<span class="meta-badge ${k === 'K3' ? 'badge-amber' : 'badge-cyan'}">${escapeHtml(k)}</span>`).join(' ');
          const fullSyl = typeof window !== 'undefined' ? window.CTFL_FULL_SYLLABUS_VI : null;
          const fCh = fullSyl && typeof fullSyl.getChapter === 'function' ? fullSyl.getChapter(ch.id) : null;
          const sectionCodes = (fCh && Array.isArray(fCh.sections) && fCh.sections.length > 0)
            ? fCh.sections.map((s) => s.code)
            : (Array.isArray(ch.cheatSheet) ? ch.cheatSheet.map((s) => s.section) : []);
          const studiedCount = sectionCodes.filter((code) => this.state.studiedSections && this.state.studiedSections[`${ch.id}_${code}`]).length;
          const stageBadge = allCleared
            ? '<span class="badge-pill badge-emerald" style="margin-left:0.35rem;">★ CHINH PHỤC 3/3</span>'
            : `<span class="badge-pill ${clearedStage > 0 ? 'badge-amber' : 'badge-slate'}" style="margin-left:0.35rem;">Ải ${clearedStage}/3</span>`;
          const stagePillsHtml = BOSS_STAGE_TIERS.map((tier) => {
            const isCleared = tier.stage <= clearedStage;
            const isCurrent = tier.stage === unlockedStage && !allCleared;
            const isLocked = tier.stage > unlockedStage;
            const cls = isCleared ? 'is-cleared' : (isCurrent ? 'is-current' : 'is-locked');
            const prefix = isCleared ? '✓' : (isLocked ? '🔒' : '▶');
            return `<button type="button" class="boss-stage-pill ${cls}" data-raid-chapter="${ch.id}" data-raid-stage="${tier.stage}" title="${escapeHtml(tier.name)} • ${tier.questionCount} câu • ${tier.bossMaxHp} HP">${prefix} Ải ${tier.stage} (${tier.bossMaxHp}HP)</button>`;
          }).join('');
          const raidCta = allCleared
            ? 'BƯỚC 2: TÁI ĐẤU ẢI 3 (★)'
            : `BƯỚC 2: ĐÁNH TRÙM — ẢI ${unlockedStage}`;

          return `
            <article class="chapter-card ${defeated ? 'defeated' : ''}" role="listitem" data-chapter-id="${ch.id}">
              <div>
                <div class="chapter-card-top">
                  <div>
                    <span class="meta-badge badge-cyan">${escapeHtml(ch.code)} • ${ch.examWeight} Câu thi</span>
                    <h3 class="chapter-title">${escapeHtml(ch.title)}</h3>
                  </div>
                  <div class="chapter-boss-icon" title="${escapeHtml(ch.bossName)}">${ch.bossIcon || 'B-00'}</div>
                </div>
                <div class="boss-name-tag" style="margin: 0.5rem 0;">
                  Đại Trùm: ${escapeHtml(ch.bossName)} — <em>${escapeHtml(ch.bossTitle)}</em>
                  ${stageBadge}
                </div>
                <p class="chapter-summary">${escapeHtml(ch.summary)}</p>
                <div class="boss-stage-strip" role="group" aria-label="Chọn ải đánh Trùm Chương ${ch.id}">
                  ${stagePillsHtml}
                </div>
              </div>
              <div>
                <div class="chapter-meta-row" style="margin-bottom:0.4rem;">
                  <span>Mức độ: ${kBadges} • Đã học: <strong>${studiedCount}/${sectionCodes.length} mục</strong></span>
                  <span>Thông thạo: <strong class="text-cyan">${mastery}%</strong> (${chQuestions.length} câu)</span>
                </div>
                <div class="progress-track" style="margin-bottom:0.85rem;">
                  <div class="progress-fill ${mastery >= 70 ? 'fill-emerald' : 'fill-cyan'}" style="width:${mastery}%"></div>
                </div>
                <div class="chapter-actions" style="display:flex; flex-wrap:wrap; gap:0.5rem;">
                  <button type="button" class="btn btn-secondary btn-sm" data-study-chapter="${ch.id}">
                    BƯỚC 1: HỌC LÝ THUYẾT &amp; VÍ DỤ MẪU
                  </button>
                  <button type="button" class="btn btn-primary btn-sm" data-raid-chapter="${ch.id}">
                    ${raidCta}
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join('');

        grid.innerHTML = chapterCardsHtml;

        grid.querySelectorAll('[data-study-chapter]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            const chId = Number(btn.getAttribute('data-study-chapter'));
            this.openStudyChapter(chId);
          });
        });

        grid.querySelectorAll('[data-raid-chapter]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            const chId = Number(btn.getAttribute('data-raid-chapter'));
            const stageAttr = btn.getAttribute('data-raid-stage');
            this.startChapterRaid(chId, stageAttr ? Number(stageAttr) : null);
          });
        });

        grid.querySelectorAll('[data-codex-chapter]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            const chId = Number(btn.getAttribute('data-codex-chapter'));
            this.codexState.chapter = chId;
            this.switchView('codex');
          });
        });
      }
    }

    getChapterClearedStage(chapterId) {
      const chId = Number(chapterId) || 1;
      const prog = this.state && this.state.chapterStageProgress;
      const raw = prog && typeof prog === 'object' ? Math.floor(safeNonNegNum(prog[chId], 0)) : 0;
      if (raw >= 1) return Math.min(3, raw);
      if (this.state && this.state.bossDefeated && this.state.bossDefeated[chId]) return 1;
      return 0;
    }

    getChapterUnlockedStage(chapterId) {
      return Math.min(3, this.getChapterClearedStage(chapterId) + 1);
    }

    _pickChapterStageQuestions(chapterId, stageNum) {
      const chId = Number(chapterId) || 1;
      const tier = BOSS_STAGE_TIERS[Math.max(0, Math.min(2, (Number(stageNum) || 1) - 1))];
      const seen = new Set();
      const chPool = [];
      this.questions.forEach((q) => {
        if (q && Number(q.chapter) === chId && q.id && !seen.has(q.id)) {
          seen.add(q.id);
          chPool.push(q);
        }
      });
      const easy = shuffleArray(chPool.filter((q) => q.difficulty === 'easy'));
      const normal = shuffleArray(chPool.filter((q) => q.difficulty !== 'easy' && q.difficulty !== 'hard'));
      const hard = shuffleArray(chPool.filter((q) => q.difficulty === 'hard'));
      const hardOrK3 = shuffleArray(chPool.filter((q) => q.difficulty === 'hard' || q.kLevel === 'K3'));
      const officialOrNormal = shuffleArray(chPool.filter((q) => (q.source && q.source.includes('ISTQB')) || q.difficulty === 'normal'));
      const picked = [];
      const pickedIds = new Set();
      const pushUnique = (list, limit) => {
        for (let i = 0; i < list.length && picked.length < tier.questionCount && limit > 0; i++) {
          const item = list[i];
          if (!pickedIds.has(item.id)) {
            pickedIds.add(item.id);
            picked.push(item);
            limit--;
          }
        }
      };

      if (tier.stage === 1) {
        pushUnique(easy, tier.questionCount);
        pushUnique(normal, tier.questionCount);
        pushUnique(hard, tier.questionCount);
      } else if (tier.stage === 2) {
        pushUnique(officialOrNormal, 5);
        pushUnique(hardOrK3, 5);
        pushUnique(normal, tier.questionCount);
        pushUnique(hard, tier.questionCount);
        pushUnique(easy, tier.questionCount);
      } else {
        pushUnique(hardOrK3, tier.questionCount);
        pushUnique(hard, tier.questionCount);
        pushUnique(normal, tier.questionCount);
        pushUnique(easy, tier.questionCount);
      }
      return shuffleArray(picked);
    }

    startChapterRaid(chapterId, stageNum = null) {
      const chId = Number(chapterId) || 1;
      const unlocked = this.getChapterUnlockedStage(chId);
      let target = unlocked;
      if (stageNum !== null && stageNum !== undefined) {
        target = Math.max(1, Math.min(3, Number(stageNum) || 1));
        if (target > unlocked) {
          this._showToast(`[KHÓA ẢI] Hãy hạ Ải ${target - 1} của Chương ${chId} trước để mở khóa Ải ${target}!`);
          return false;
        }
      }
      this.startArenaSession('chapter', chId, null, '', { stageNum: target });
      return true;
    }

    startMistakeRaid() {
      this.startArenaSession('mistake', null);
    }

    startArenaSession(mode, chapterId, customPool = null, customTitle = '', opts = {}) {
      if (this.arena && this.arena.timerInterval) {
        clearInterval(this.arena.timerInterval);
        this.arena.timerInterval = null;
      }
      let pool = [];
      let title = '';
      let stageNum = 1;
      let stageTier = DEFAULT_STAGE_TIER;
      let boss = {
        icon: 'B-00',
        name: 'Đại Ma Vương Lỗi Hệ Thống',
        title: 'Trùm Khiếm Khuyết Phần Mềm'
      };

      if (Array.isArray(customPool) && customPool.length > 0) {
        pool = customPool.slice();
        const ch = chapterId ? this.chapters.find((c) => c.id === Number(chapterId)) : null;
        title = customTitle || (ch ? `[AI] Đột Kích Chương ${ch.id}: ${ch.title}` : '[AI] Luyện Đề Mới');
        if (ch) {
          boss = {
            icon: ch.bossIcon || 'B-00',
            name: ch.bossName,
            title: ch.bossTitle
          };
        }
      } else if (mode === 'chapter' && chapterId) {
        const ch = this.chapters.find((c) => c.id === Number(chapterId)) || this.chapters[0];
        stageNum = Math.max(1, Math.min(3, Number(opts && opts.stageNum) || this.getChapterUnlockedStage(chapterId)));
        stageTier = BOSS_STAGE_TIERS[stageNum - 1] || BOSS_STAGE_TIERS[0];
        pool = this._pickChapterStageQuestions(chapterId, stageNum);
        title = `Chương ${ch ? ch.id : chapterId} — ${stageTier.name}: ${ch ? ch.title : 'Đột Kích Đại Trùm'}`;
        if (ch) {
          boss = {
            icon: ch.bossIcon || 'B-00',
            name: `[${stageTier.bossPrefix}] ${ch.bossName}`,
            title: `${stageTier.shortLabel} • ${ch.bossTitle}`
          };
        }
      } else if (mode === 'k3') {
        const dynamicK3 = (typeof window !== 'undefined' && window.CTFLAIProvider && typeof window.CTFLAIProvider.generateDynamicK3Questions === 'function')
          ? window.CTFLAIProvider.generateDynamicK3Questions(4)
          : [];
        const baseK3 = shuffleArray(this.questions.filter((q) => q.kLevel === 'K3')).slice(0, 6);
        pool = shuffleArray(baseK3.concat(dynamicK3)).slice(0, 10);
        if (pool.length === 0) pool = shuffleArray(this.questions).slice(0, 10);
        title = '[K3] Phòng Lab Thực Chiến (Phân Vùng, Giá Trị Biên, Bảng Quyết Định, 3 Điểm)';
        boss = {
          icon: 'K3',
          name: 'Rồng 3 Đầu Giá Trị Biên K3',
          title: 'Đại Trùm Bài Toán Thiết Kế Kiểm Thử & Ước Lượng K3'
        };
      } else if (mode === 'mistake') {
        const mistakeSet = new Set(this.state.mistakes);
        pool = shuffleArray(this.questions.filter((q) => mistakeSet.has(q.id)));
        if (pool.length === 0) {
          pool = shuffleArray(this.questions.filter((q) => q.difficulty === 'hard' || q.kLevel === 'K3')).slice(0, 10);
          title = 'Sổ Thù Vặt (Đang trống — Luyện Câu Hỏi Khó & Bẫy)';
        } else {
          title = `Đột Kích Sổ Thù Vặt (${pool.length} lỗi cần phục thù)`;
        }
        boss = {
          icon: 'REG',
          name: 'Bóng Ma Lỗi Hồi Quy',
          title: 'Bóng Ma Lỗi Cũ Tái Phát (Trả lời đúng 2 lần để xóa sổ)'
        };
      } else {
        pool = shuffleArray(this.questions).slice(0, 12);
        title = 'Tuần Tra Tổng Hợp (Tất Cả 6 Chương ISTQB)';
        boss = {
          icon: 'CMD',
          name: 'Tổng Tư Lệnh Đấu Trường 3D',
          title: 'Hộ Vệ Tối Cao Giáo Trình ISTQB CTFL v4.0.1'
        };
      }

      if (pool.length === 0) return;

      // Chống học thuộc lòng: đảo ngẫu nhiên vị trí 4 phương án A, B, C, D
      pool = pool.map(_permuteQuestionOptions);

      const currentChapterId = Number(chapterId) || (pool[0] && pool[0].chapter) || 1;
      const maxBossHp = stageTier.bossMaxHp || 100;
      const locked5050 = Boolean(stageTier.lock5050);

      this.arena = {
        mode: mode,
        chapterId: currentChapterId,
        stageNum: stageNum,
        stageTier: stageTier,
        title: title,
        boss: boss,
        questions: pool,
        index: 0,
        playerHp: 100,
        bossHp: maxBossHp,
        maxBossHp: maxBossHp,
        enraged: false,
        combo: 0,
        maxCombo: 0,
        fury: 0,
        shieldGuardActive: false,
        ultUsed: false,
        lastStageActionAt: 0,
        stageChipDmgOnQ: 0,
        weakpointXpClaimedOnQ: false,
        correctCount: 0,
        xpEarned: 0,
        answered: false,
        timeElapsed: 0,
        questionTimeLeft: stageTier.timeLimitPerQ || 0,
        timeFrozen: false,
        freezeBonusActive: false,
        timerInterval: null,
        locked5050: locked5050,
        lastWrongDmg: 0,
        victoryNextStage: null,
        powerups: {
          '5050': locked5050,
          freeze: false,
          peek: false,
          shield: false
        }
      };

      this.switchView('arena');
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('world3d-freeroam');
        document.body.classList.add('arena-3d-battle');
        this._updateFreeroamToggleText();
      }
      if (typeof window !== 'undefined' && window.CTFLWorld3D && typeof window.CTFLWorld3D.enterBattle === 'function') {
        window.CTFLWorld3D.enterBattle(currentChapterId);
      }
      if (typeof window !== 'undefined' && window.CTFLBattleStage) {
        if (typeof window.CTFLBattleStage.init === 'function') {
          window.CTFLBattleStage.init('battle-stage-canvas', {
            onStageAction: (action) => this._handleStageAction(action)
          });
        }
        if (typeof window.CTFLBattleStage.setCombatants === 'function') {
          window.CTFLBattleStage.setCombatants({
            chapterId: currentChapterId,
            bossName: boss.name,
            bossTitle: boss.title,
            bossIcon: boss.icon,
            playerHp: 100,
            heroHp: 100,
            bossHp: maxBossHp,
            maxBossHp: maxBossHp,
            combo: 0,
            fury: 0
          });
        }
      }
      this._startArenaTimer();
      this.renderArenaState();
    }

    _startArenaTimer() {
      if (this.arena.timerInterval) clearInterval(this.arena.timerInterval);
      const elTimer = safeEl('arena-timer');
      const limit = (this.arena.stageTier && this.arena.stageTier.timeLimitPerQ) || 0;
      if (elTimer) {
        elTimer.classList.remove('text-rose');
        elTimer.textContent = limit > 0 ? formatTimeMMSS(this.arena.questionTimeLeft || limit) : '00:00';
      }

      this.arena.timerInterval = setInterval(() => {
        if (!this.arena || this.arena.answered || this.arena.timeFrozen) return;
        this.arena.timeElapsed++;
        const qLimit = (this.arena.stageTier && this.arena.stageTier.timeLimitPerQ) || 0;
        if (qLimit > 0) {
          this.arena.questionTimeLeft = Math.max(0, (this.arena.questionTimeLeft || 0) - 1);
          if (elTimer) {
            elTimer.textContent = formatTimeMMSS(this.arena.questionTimeLeft);
            elTimer.classList.toggle('text-rose', this.arena.questionTimeLeft <= 10);
          }
          if (this.arena.questionTimeLeft <= 0) {
            this._handleArenaQuestionTimeout();
          }
        } else if (elTimer) {
          elTimer.textContent = formatTimeMMSS(this.arena.timeElapsed);
        }
      }, 1000);
    }

    _handleArenaQuestionTimeout() {
      if (!this.arena || this.arena.answered) return;
      const a = this.arena;
      const q = a.questions[a.index];
      if (!q) return;

      a.answered = true;
      a.timeFrozen = false;
      a.combo = 0;
      a.freezeBonusActive = false;
      const shielded = !!a.shieldGuardActive;
      const dmgTaken = shielded ? 5 : 18;
      a.shieldGuardActive = false;
      a.lastWrongDmg = dmgTaken;
      a.playerHp = Math.max(0, a.playerHp - dmgTaken);
      this.state.totalAnswered++;
      if (!this.state.chapterStats[q.chapter]) {
        this.state.chapterStats[q.chapter] = { correct: 0, attempts: 0 };
      }
      this.state.chapterStats[q.chapter].attempts++;
      if (isPersistableQuestionId(q.id)) {
        if (!this.state.mistakes.includes(q.id)) this.state.mistakes.push(q.id);
        this.state.mistakeRecovery[q.id] = 0;
      }
      if (window.CTFLSound) window.CTFLSound.wrong();
      if (window.CTFLWorld3D && typeof window.CTFLWorld3D.bossAttack === 'function') window.CTFLWorld3D.bossAttack();
      if (window.CTFLBattleStage && typeof window.CTFLBattleStage.bossAttack === 'function') window.CTFLBattleStage.bossAttack();
      const elPhpBar = safeEl('player-hp-bar');
      if (elPhpBar) this._spawnFloatingDamage(elPhpBar, `-${dmgTaken} HP HẾT GIỜ!`, '');
      this.saveState();
      this.updateHUD();
      this._updateArenaCombatHUD();

      const elOptions = safeEl('q-options-list');
      if (elOptions) {
        elOptions.querySelectorAll('.option-btn').forEach((btn) => {
          const idx = Number(btn.getAttribute('data-opt-index'));
          btn.disabled = true;
          if (idx === q.correct) btn.classList.add('correct');
        });
      }
      const elFeedback = safeEl('q-feedback-panel');
      const elFbTitle = safeEl('q-feedback-title');
      const elExp = safeEl('q-explanation-text');
      const elMnem = safeEl('q-mnemonic-text');
      const btnNext = safeEl('btn-next-question');
      if (elFbTitle) {
        elFbTitle.textContent = `[HẾT GIỜ] Quá ${a.stageTier.timeLimitPerQ} giây! Trùm phản công (-${dmgTaken} HP)`;
        elFbTitle.className = 'feedback-title text-rose';
      }
      if (elExp) elExp.textContent = q.explanation || '';
      if (elMnem) elMnem.textContent = q.mnemonic || '';
      if (btnNext) {
        const isOver = a.playerHp <= 0 || a.bossHp <= 0 || a.index >= a.questions.length - 1;
        btnNext.innerHTML = isOver
          ? 'Xem Báo Cáo Chiến Dịch <kbd class="kbd-inline">Enter</kbd>'
          : 'Câu Tiếp Theo <span aria-hidden="true">→</span> <kbd class="kbd-inline">Enter</kbd>';
      }
      if (elFeedback) {
        elFeedback.classList.remove('hidden', 'feedback-correct', 'feedback-wrong');
        elFeedback.classList.add('feedback-wrong');
      }
    }

    renderArenaState() {
      if (!this.arena) return;
      const a = this.arena;
      a.stageChipDmgOnQ = 0;
      a.weakpointXpClaimedOnQ = false;
      const qLimit = (a.stageTier && a.stageTier.timeLimitPerQ) || 0;
      if (qLimit > 0) {
        a.questionTimeLeft = qLimit;
      }
      const elTimer = safeEl('arena-timer');
      if (elTimer) {
        elTimer.classList.remove('text-rose');
        if (qLimit > 0) elTimer.textContent = formatTimeMMSS(qLimit);
      }
      const q = a.questions[a.index];
      if (!q) return;

      const elTitle = safeEl('arena-mode-title');
      if (elTitle) elTitle.textContent = a.title;

      const elProgText = safeEl('arena-progress-text');
      if (elProgText) elProgText.textContent = `Câu ${a.index + 1} / ${a.questions.length}`;

      const elProgBar = safeEl('arena-progress-bar');
      if (elProgBar) {
        const pct = Math.round(((a.index + 1) / a.questions.length) * 100);
        elProgBar.style.width = pct + '%';
      }

      this._updateArenaCombatHUD();

      const elBossAvatar = safeEl('boss-avatar');
      if (elBossAvatar) elBossAvatar.textContent = a.boss.icon;

      const elBossName = safeEl('boss-name');
      if (elBossName) elBossName.textContent = a.boss.name;

      const elBossTitle = safeEl('boss-title');
      if (elBossTitle) {
        elBossTitle.textContent = a.enraged ? `[CUỒNG NỘ] ${a.boss.title}` : a.boss.title;
      }

      const elBossDialogue = safeEl('boss-dialogue');
      if (elBossDialogue) {
        const introQuote = BOSS_QUOTES.intro[a.index % BOSS_QUOTES.intro.length];
        elBossDialogue.textContent = `"${introQuote}"`;
      }

      // Powerup buttons state
      const mapIds = {
        '5050': 'powerup-5050',
        freeze: 'powerup-freeze',
        peek: 'powerup-peek',
        shield: 'powerup-shield'
      };
      Object.keys(mapIds).forEach((key) => {
        const btn = safeEl(mapIds[key]);
        if (btn) {
          if (key === 'peek') {
            btn.disabled = false;
            btn.classList.remove('used');
            const countBadge = btn.querySelector('.pu-count');
            if (countBadge) countBadge.textContent = '∞';
          } else if (key === '5050' && a.locked5050) {
            btn.disabled = true;
            btn.classList.add('used');
            const countBadge = btn.querySelector('.pu-count');
            if (countBadge) countBadge.textContent = 'KHÓA';
          } else {
            const used = !!a.powerups[key];
            btn.disabled = used;
            btn.classList.toggle('used', used);
            const countBadge = btn.querySelector('.pu-count');
            if (countBadge) countBadge.textContent = used ? '0' : '1';
          }
        }
      });

      // Question Badges
      const elChBadge = safeEl('q-chapter-badge');
      if (elChBadge) elChBadge.textContent = `CHƯƠNG ${q.chapter}`;

      const elSecBadge = safeEl('q-section-badge');
      if (elSecBadge) {
        elSecBadge.textContent = q.lo ? `Mục ${q.section || q.chapter} • ${q.lo}` : `Mục ${q.section || q.chapter}`;
      }

      const elKBadge = safeEl('q-klevel-badge');
      if (elKBadge) {
        elKBadge.textContent = q.kLevel || 'K2';
        elKBadge.className = `meta-badge ${q.kLevel === 'K3' ? 'badge-rose' : q.kLevel === 'K2' ? 'badge-amber' : 'badge-cyan'}`;
      }

      const elDiffBadge = safeEl('q-difficulty-badge');
      if (elDiffBadge) {
        const diffLabels = { easy: 'Cơ bản (Dễ)', normal: 'Chuẩn thi (Vừa)', hard: 'Nâng cao / Bẫy (Khó)' };
        elDiffBadge.textContent = diffLabels[q.difficulty] || 'Chuẩn thi (Vừa)';
      }

      const elScenario = safeEl('q-scenario-text');
      if (elScenario) elScenario.textContent = q.scenario;

      const elPeek = safeEl('q-peek-box');
      if (elPeek) {
        elPeek.classList.add('hidden');
        elPeek.innerHTML = '';
      }

      const elFeedback = safeEl('q-feedback-panel');
      if (elFeedback) {
        elFeedback.classList.add('hidden');
        elFeedback.classList.remove('feedback-correct', 'feedback-wrong');
      }

      const elOptions = safeEl('q-options-list');
      if (elOptions) {
        const keys = ['A', 'B', 'C', 'D'];
        elOptions.innerHTML = q.options.map((optText, idx) => `
          <button type="button" class="option-btn" data-opt-index="${idx}">
            <span class="option-key">${keys[idx] || idx + 1}</span>
            <span class="option-text">${escapeHtml(stripOptionPrefix(optText))}</span>
          </button>
        `).join('');

        elOptions.querySelectorAll('.option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-opt-index'));
            this.answerArenaQuestion(idx);
          });
        });
      }
    }

    _updateArenaCombatHUD() {
      if (!this.arena) return;
      const a = this.arena;

      const elPhpBar = safeEl('player-hp-bar');
      if (elPhpBar) elPhpBar.style.width = Math.max(0, a.playerHp) + '%';

      const elPhpText = safeEl('player-hp-text');
      if (elPhpText) elPhpText.textContent = `${Math.max(0, a.playerHp)} / 100`;

      const elCombo = safeEl('player-combo-badge');
      if (elCombo) {
        elCombo.textContent = a.combo > 0 ? `LIÊN KÍCH x${a.combo}` : 'LIÊN KÍCH x0';
      }

      const maxBossHp = a.maxBossHp || 100;
      const bossPct = Math.round((Math.max(0, a.bossHp) / maxBossHp) * 100);
      const elBhpBar = safeEl('boss-hp-bar');
      if (elBhpBar) elBhpBar.style.width = bossPct + '%';

      const elBhpText = safeEl('boss-hp-text');
      if (elBhpText) elBhpText.textContent = `${Math.max(0, a.bossHp)} / ${maxBossHp}`;

      const elBossCard = safeEl('boss-combat-card');
      if (elBossCard) elBossCard.classList.toggle('boss-enraged', !!a.enraged);

      const furyVal = Math.min(100, Math.max(0, a.fury || 0));
      const elFuryPct = safeEl('stage-fury-pct');
      if (elFuryPct) elFuryPct.textContent = `${furyVal}%`;

      const btnUlt = safeEl('btn-stage-ult');
      if (btnUlt) {
        const canUlt = furyVal >= 100;
        btnUlt.disabled = !canUlt;
        btnUlt.classList.toggle('btn-primary', canUlt);
        btnUlt.classList.toggle('btn-secondary', !canUlt);
      }

      const btnShield = safeEl('btn-stage-shield');
      if (btnShield) {
        btnShield.classList.toggle('active', !!a.shieldGuardActive);
      }

      if (typeof window !== 'undefined' && window.CTFLBattleStage && typeof window.CTFLBattleStage.updateState === 'function') {
        window.CTFLBattleStage.updateState({
          heroHp: a.playerHp,
          bossHp: a.bossHp,
          maxBossHp: maxBossHp,
          combo: a.combo,
          fury: furyVal,
          shieldActive: !!a.shieldGuardActive
        });
      }
    }

    _bindBattleStageEvents() {
      if (typeof document === 'undefined') return;
      const btnSlash = safeEl('btn-stage-slash');
      if (btnSlash) {
        btnSlash.addEventListener('click', () => this._handleStageAction('slash'));
      }
      const btnShoot = safeEl('btn-stage-shoot');
      if (btnShoot) {
        btnShoot.addEventListener('click', () => this._handleStageAction('shoot'));
      }
      const btnShield = safeEl('btn-stage-shield');
      if (btnShield) {
        btnShield.addEventListener('click', () => this._handleStageAction('shield'));
      }
      const btnUlt = safeEl('btn-stage-ult');
      if (btnUlt) {
        btnUlt.addEventListener('click', () => this._handleStageAction('ultimate'));
      }
      const btnArenaAi = safeEl('btn-arena-ai-gen');
      if (btnArenaAi) {
        btnArenaAi.addEventListener('click', () => this._generateNewQuestionsForCurrentBoss());
      }
    }

    _handleStageAction(action) {
      if (!this.arena || this.arena.answered) return;
      const a = this.arena;
      const q = a.questions[a.index];
      const act = (action && typeof action === 'object') ? action.type : action;
      const now = Date.now();
      const applyChipDamage = (rawDmg) => {
        const remCap = Math.max(0, 6 - (a.stageChipDmgOnQ || 0));
        const dmg = Math.min(rawDmg, remCap);
        if (dmg > 0) {
          a.stageChipDmgOnQ = (a.stageChipDmgOnQ || 0) + dmg;
          a.bossHp = Math.max(1, a.bossHp - dmg);
        }
        return dmg;
      };

      if (act === 'slash' || act === 'shoot' || act === 'weakpoint_hit' || act === 'weakpoint') {
        if (a.lastStageActionAt && (now - a.lastStageActionAt) < 500) return;
        a.lastStageActionAt = now;
      }

      if (act === 'slash') {
        if (window.CTFLSound) window.CTFLSound.click();
        if (window.CTFLBattleStage && typeof window.CTFLBattleStage.heroAttack === 'function' && typeof action !== 'object') {
          window.CTFLBattleStage.heroAttack(false);
        }
        const dmg = applyChipDamage(2);
        a.fury = Math.min(100, (a.fury || 0) + 10);
        const elBossAvatar = safeEl('boss-avatar');
        if (elBossAvatar) this._spawnFloatingDamage(elBossAvatar, dmg > 0 ? `-${dmg} HP CHÉM KIẾM!` : 'CHÉM KIẾM!', '');
        this._updateArenaCombatHUD();
      } else if (act === 'weakpoint_hit' || act === 'weakpoint') {
        if (window.CTFLSound) window.CTFLSound.criticalHit();
        if (window.CTFLBattleStage && typeof window.CTFLBattleStage.heroAttack === 'function' && typeof action !== 'object') {
          window.CTFLBattleStage.heroAttack(true);
        }
        const dmg = applyChipDamage(3);
        a.fury = Math.min(100, (a.fury || 0) + 15);
        if (!a.weakpointXpClaimedOnQ) {
          a.weakpointXpClaimedOnQ = true;
          this.addXP(5);
        }
        const elBossAvatar = safeEl('boss-avatar');
        if (elBossAvatar) this._spawnFloatingDamage(elBossAvatar, dmg > 0 ? `-${dmg} HP ĐIỂM YẾU!` : 'ĐIỂM YẾU!', 'dmg-crit');
        this._updateArenaCombatHUD();
      } else if (act === 'shoot') {
        if (window.CTFLSound) window.CTFLSound.select();
        if (window.CTFLBattleStage && typeof window.CTFLBattleStage.heroShoot === 'function' && typeof action !== 'object') {
          window.CTFLBattleStage.heroShoot();
        }
        const dmg = applyChipDamage(2);
        a.fury = Math.min(100, (a.fury || 0) + 10);
        const elBossAvatar = safeEl('boss-avatar');
        if (elBossAvatar) this._spawnFloatingDamage(elBossAvatar, dmg > 0 ? `-${dmg} HP LASER!` : 'LASER!', '');
        this._updateArenaCombatHUD();
      } else if (act === 'shield') {
        if (window.CTFLSound) window.CTFLSound.powerup();
        if (window.CTFLBattleStage && typeof window.CTFLBattleStage.heroShieldBlock === 'function' && typeof action !== 'object') {
          window.CTFLBattleStage.heroShieldBlock();
        }
        a.shieldGuardActive = true;
        this._updateArenaCombatHUD();
        this._showToast('[KHIÊN] Khiên Năng Lượng đã bật! Giảm 75% sát thương nếu trả lời sai câu này.');
      } else if (act === 'ultimate' || act === 'ult') {
        if ((a.fury || 0) < 100) {
          this._showToast('Cần tích đủ 100% Nộ để tung Tuyệt Kỹ!');
          return;
        }
        if (window.CTFLSound) window.CTFLSound.criticalHit();
        a.fury = 0;
        a.ultUsed = true;
        if (window.CTFLBattleStage && typeof window.CTFLBattleStage.heroUltimate === 'function') {
          window.CTFLBattleStage.heroUltimate();
        }
        a.bossHp = Math.max(1, a.bossHp - 15);
        const elBossAvatar = safeEl('boss-avatar');
        if (elBossAvatar) this._spawnFloatingDamage(elBossAvatar, '-15 HP TUYỆT KỸ!', 'dmg-crit');

        // Tự động loại bỏ 1 đáp án sai trên bảng câu hỏi
        if (q) {
          const elOptions = safeEl('q-options-list');
          if (elOptions) {
            const wrongBtns = Array.from(elOptions.querySelectorAll('.option-btn')).filter((b) => {
              const idx = Number(b.getAttribute('data-opt-index'));
              return idx !== q.correct && !b.disabled;
            });
            if (wrongBtns.length > 0) {
              const victim = wrongBtns[Math.floor(Math.random() * wrongBtns.length)];
              victim.disabled = true;
              victim.classList.add('eliminated');
            }
          }
        }
        this._updateArenaCombatHUD();
        this._showToast('[TUYỆT KỸ] Orbital Laser! Trùm mất 15 HP & loại bỏ 1 phương án sai!');
      }
    }

    async _generateNewQuestionsForCurrentBoss() {
      if (!this.arena) return;
      const a = this.arena;
      const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
      if (!ai) return;

      const btn = safeEl('btn-arena-ai-gen');
      if (btn) btn.disabled = true;
      try {
        const cfg = ai.getConfig ? ai.getConfig() : {};
        const hasKeys = Array.isArray(cfg.apiKeys) && cfg.apiKeys.length > 0;
        let newQs = [];
        if (hasKeys) {
          this._showToast(`[AI] Đang soạn bộ đề mới cho Trùm Chương ${a.chapterId}...`);
          const aiRes = await ai.generateQuestionsFromSyllabus({ chapterId: a.chapterId, count: 6, kLevel: 'mixed' });
          newQs = Array.isArray(aiRes) ? aiRes : (aiRes && Array.isArray(aiRes.questions) ? aiRes.questions : []);
          this._loadDataPools();
        } else {
          newQs = ai.generateDynamicK3Questions(6, a.chapterId);
          this._showToast(`[K3] Chưa có API Key — Đã sinh 6 câu biến thể K3 số liệu mới cho Trùm!`);
        }
        if (Array.isArray(newQs) && newQs.length > 0) {
          a.questions = newQs.map(_permuteQuestionOptions);
          a.index = 0;
          a.answered = false;
          this.renderArenaState();
          this._showToast(`[HOÀN THÀNH] Đã nạp ${a.questions.length} câu hỏi mới tinh chống học thuộc lòng!`);
        }
      } catch (err) {
        const fallbackQs = ai.generateDynamicK3Questions(6, a.chapterId);
        a.questions = fallbackQs.map(_permuteQuestionOptions);
        a.index = 0;
        a.answered = false;
        this.renderArenaState();
        this._showToast(`[CẢNH BÁO] AI bận (${err.message || 'lỗi mạng'}). Đã nạp 6 câu biến thể K3 mới!`);
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    usePowerup(type) {
      if (!this.arena || this.arena.answered) return;
      if (type === '5050' && this.arena.locked5050) {
        this._showToast('[KHÓA 50/50] Ải 3 Ác Mộng vô hiệu hóa kỹ năng Loại 2 Đáp Án Sai!');
        return;
      }
      if (type !== 'peek' && this.arena.powerups[type]) return;
      const a = this.arena;
      const q = a.questions[a.index];
      if (!q) return;

      if (type === 'shield' && a.playerHp >= 100) {
        this._showToast('Máu của bạn đang đầy (100/100 HP)!');
        return;
      }

      if (type === '5050') {
        const elOptionsPre = safeEl('q-options-list');
        const activeWrong = [0, 1, 2, 3].filter((i) => {
          if (i === q.correct) return false;
          if (!elOptionsPre) return true;
          const b = elOptionsPre.querySelector(`[data-opt-index="${i}"]`);
          return b ? !b.disabled : false;
        });
        if (activeWrong.length <= 1) {
          this._showToast('Không còn đủ phương án sai để dùng 50/50!');
          return;
        }
      }

      if (window.CTFLSound) window.CTFLSound.powerup();
      if (type !== 'peek') {
        a.powerups[type] = true;
      }

      const btnIdMap = {
        '5050': 'powerup-5050',
        freeze: 'powerup-freeze',
        peek: 'powerup-peek',
        shield: 'powerup-shield'
      };
      const btn = safeEl(btnIdMap[type]);
      if (btn && type !== 'peek') {
        btn.disabled = true;
        btn.classList.add('used');
        const countBadge = btn.querySelector('.pu-count');
        if (countBadge) countBadge.textContent = '0';
      }

      if (type === '5050') {
        const elOptions = safeEl('q-options-list');
        const wrongIndices = [0, 1, 2, 3].filter((i) => {
          if (i === q.correct) return false;
          if (!elOptions) return true;
          const b = elOptions.querySelector(`[data-opt-index="${i}"]`);
          return b ? !b.disabled : false;
        });
        const maxElim = Math.max(0, wrongIndices.length - 1);
        const toDisable = shuffleArray(wrongIndices).slice(0, Math.min(2, maxElim));
        if (elOptions) {
          toDisable.forEach((idx) => {
            const optBtn = elOptions.querySelector(`[data-opt-index="${idx}"]`);
            if (optBtn) {
              optBtn.disabled = true;
              optBtn.classList.add('eliminated');
            }
          });
        }
      } else if (type === 'freeze') {
        a.timeFrozen = true;
        a.freezeBonusActive = true;
        const elTimer = safeEl('arena-timer');
        if (elTimer) elTimer.textContent = 'ĐÓNG BĂNG';
      } else if (type === 'peek') {
        const elPeek = safeEl('q-peek-box');
        if (elPeek) {
          if (!elPeek.classList.contains('hidden')) {
            elPeek.classList.add('hidden');
            return;
          }
          const ch = this.chapters.find((c) => c.id === q.chapter);
          const keySyllabus = typeof window !== 'undefined' ? window.CTFL_SYLLABUS_KEY_VI : null;
          let snippet = '';

          if (keySyllabus && typeof keySyllabus.getSection === 'function') {
            const secStr = String(q.section || '');
            const prefix2 = secStr.split('.').slice(0, 2).join('.');
            const keySec = keySyllabus.getSection(secStr) || keySyllabus.getSection(prefix2) || (keySyllabus.getChapterSections(q.chapter)[0] || null);
            if (keySec) {
              const targetFl = `FL-${secStr}`;
              const matchedCards = (keySec.cards || []).filter((c) => c.fl === targetFl);
              snippet = `
                <div style="margin-top:0.55rem;">
                  <div style="font-weight:700; color:var(--cyan-bright); margin-bottom:0.35rem;">
                    Key Mục ${escapeHtml(keySec.code)} — ${escapeHtml(keySec.title)}:
                  </div>
                  ${this._renderKeySectionHtml(keySec, matchedCards.length > 0 ? matchedCards : null)}
                </div>
              `;
            }
          }

          if (!snippet && ch && Array.isArray(ch.cheatSheet) && ch.cheatSheet.length > 0) {
            const matchSec = ch.cheatSheet.find((s) => q.section && (q.section.startsWith(s.section) || s.section.startsWith(q.section))) || ch.cheatSheet[0];
            snippet = `
              <div style="margin-top:0.5rem;">
                <div style="font-weight:700; color:var(--cyan-bright); margin-bottom:0.25rem;">
                  Bài học Mục ${escapeHtml(matchSec.section)} — ${escapeHtml(matchSec.title)}:
                </div>
                <ul style="padding-left:1.15rem; margin:0; display:flex; flex-direction:column; gap:0.25rem;">
                  ${(matchSec.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
              </div>
            `;
          }
          elPeek.innerHTML = `
            <div><strong>KIẾN THỨC LÝ THUYẾT &amp; GỢI Ý GIẢI NHANH (MIỄN PHÍ):</strong></div>
            <div style="margin-top:0.3rem; color:var(--amber-bright);"><strong>Mẹo nhớ nhanh:</strong> ${escapeHtml(q.mnemonic || 'Đọc kỹ từ khóa phủ định hoặc điều kiện biên trong câu hỏi.')}</div>
            ${snippet}
          `;
          elPeek.classList.remove('hidden');
        }
      } else if (type === 'shield') {
        const healAmt = (a.stageTier && a.stageTier.healAmount) || 30;
        a.playerHp = Math.min(100, a.playerHp + healAmt);
        this._updateArenaCombatHUD();
        const elPhpBar = safeEl('player-hp-bar');
        if (elPhpBar) {
          this._spawnFloatingDamage(elPhpBar, `+${healAmt} HP HỒI MÁU`, 'dmg-heal');
        }
      }
    }

    handleArenaAnswer(selectedIndex) {
      return this.answerArenaQuestion(selectedIndex);
    }

    answerArenaQuestion(selectedIndex) {
      if (!this.arena || this.arena.answered) return;
      const a = this.arena;
      const q = a.questions[a.index];
      if (!q) return;

      const elOptions = safeEl('q-options-list');
      if (elOptions) {
        const targetBtn = elOptions.querySelector(`[data-opt-index="${selectedIndex}"]`);
        if (targetBtn && targetBtn.disabled) return;
      }

      a.answered = true;
      a.timeFrozen = false;
      const isCorrect = selectedIndex === q.correct;

      // Update global stats
      this.state.totalAnswered++;
      if (!this.state.chapterStats[q.chapter]) {
        this.state.chapterStats[q.chapter] = { correct: 0, attempts: 0 };
      }
      this.state.chapterStats[q.chapter].attempts++;

      const elBossAvatar = safeEl('boss-avatar');
      const elBossDialogue = safeEl('boss-dialogue');

      if (isCorrect) {
        a.combo++;
        if (a.combo > a.maxCombo) a.maxCombo = a.combo;
        a.correctCount++;
        this.state.bugsSmashed++;
        this.state.quizCorrect = safeNonNegNum(this.state.quizCorrect, 0) + 1;
        this._syncProfileState();
        this.state.chapterStats[q.chapter].correct++;
        this.state.answeredRightMap[q.id] = (this.state.answeredRightMap[q.id] || 0) + 1;

        // Daily quest progress
        if (this.state.dailyQuest.progress < this.state.dailyQuest.target) {
          this.state.dailyQuest.progress++;
          if (this.state.dailyQuest.progress >= this.state.dailyQuest.target && !this.state.dailyQuest.claimed) {
            this.state.dailyQuest.claimed = true;
            a.xpEarned += 150;
            this.addXP(150);
          }
        }

        // Damage scaled by Stage Tier + K-level + Combo
        const tier = a.stageTier || DEFAULT_STAGE_TIER;
        const baseDmgMap = tier.dmgMap || { K1: 12, K2: 15, K3: 20 };
        const baseDmg = baseDmgMap[q.kLevel] || baseDmgMap.K2 || 15;
        const comboBonus = Math.min((a.combo - 1) * 3, tier.maxComboBonus || 18);
        const totalDmg = baseDmg + comboBonus;
        a.bossHp = Math.max(0, a.bossHp - totalDmg);

        if (tier.enrageBonus > 0 && !a.enraged && a.bossHp > 0 && a.bossHp <= (a.maxBossHp || 100) * 0.5) {
          a.enraged = true;
          const elBossTitle = safeEl('boss-title');
          if (elBossTitle) elBossTitle.textContent = `[CUỒNG NỘ] ${a.boss.title}`;
          this._showToast(`[CUỒNG NỘ] ${a.boss.name} nổi điên dưới 50% HP! Phản đòn tăng +${tier.enrageBonus} HP!`);
        }

        const isCritical = q.kLevel === 'K3' || a.combo >= 3;
        a.fury = Math.min(100, (a.fury || 0) + 25);
        a.shieldGuardActive = false;

        // Trigger 3D Hero Attack animation & 2.5D Battle Stage animation
        if (typeof window !== 'undefined' && window.CTFLWorld3D) {
          if (typeof window.CTFLWorld3D.heroAttack === 'function') {
            window.CTFLWorld3D.heroAttack(isCritical);
          }
          if (a.bossHp <= 0 && typeof window.CTFLWorld3D.bossDefeat === 'function') {
            window.CTFLWorld3D.bossDefeat();
          }
        }
        if (typeof window !== 'undefined' && window.CTFLBattleStage) {
          if (typeof window.CTFLBattleStage.heroAttack === 'function') {
            window.CTFLBattleStage.heroAttack(isCritical);
          }
          if (a.bossHp <= 0 && typeof window.CTFLBattleStage.bossDefeat === 'function') {
            window.CTFLBattleStage.bossDefeat();
          }
        }

        // XP reward
        const xpGain = (q.kLevel === 'K3' ? 30 : q.kLevel === 'K2' ? 20 : 15)
          + Math.min(a.combo * 3, 25)
          + (a.freezeBonusActive ? 15 : 0);
        a.freezeBonusActive = false;
        a.xpEarned += xpGain;
        this.addXP(xpGain);

        // Mistake recovery tracking (cleared when answered right twice in Mistake Raid)
        if (a.mode === 'mistake' && this.state.mistakes.includes(q.id)) {
          const prevRec = this.state.mistakeRecovery[q.id] || 0;
          const nextRec = prevRec + 1;
          this.state.mistakeRecovery[q.id] = nextRec;
          if (nextRec >= 2) {
            this.state.mistakes = this.state.mistakes.filter((id) => id !== q.id);
            delete this.state.mistakeRecovery[q.id];
            this.state.mistakesClearedCount = (this.state.mistakesClearedCount || 0) + 1;
          }
        }

        if (a.combo >= 5) this.unlockAchievement('combo_5');
        if (a.combo >= 10) this.unlockAchievement('combo_10');

        if (window.CTFLSound) {
          if (isCritical) {
            window.CTFLSound.criticalHit();
          } else {
            window.CTFLSound.correct(a.combo);
          }
        }
        if (window.CTFLParticles) {
          window.CTFLParticles.comboBurst(a.combo);
        }

        if (elBossAvatar) {
          const bossCard = elBossAvatar.closest('.combatant-card') || elBossAvatar;
          bossCard.classList.remove('boss-hit', 'hit-shake');
          void bossCard.offsetWidth;
          bossCard.classList.add('boss-hit', 'hit-shake');
          setTimeout(() => bossCard.classList.remove('boss-hit', 'hit-shake'), 500);
          this._spawnFloatingDamage(elBossAvatar, `-${totalDmg} HP ${isCritical ? 'CHÍ MẠNG!' : ''}`, isCritical ? 'dmg-crit' : '');
        }
        if (elBossDialogue) {
          elBossDialogue.textContent = `"${BOSS_QUOTES.hit[a.index % BOSS_QUOTES.hit.length]}"`;
        }
      } else {
        a.combo = 0;
        a.freezeBonusActive = false;
        const shielded = !!a.shieldGuardActive;
        const tier = a.stageTier || DEFAULT_STAGE_TIER;
        const baseWrong = shielded ? (tier.shieldDamage || 5) : (tier.wrongDamage || 20);
        const enrageExtra = a.enraged
          ? (shielded ? Math.ceil((tier.enrageBonus || 0) / 3) : (tier.enrageBonus || 0))
          : 0;
        const dmgTaken = baseWrong + enrageExtra;
        a.shieldGuardActive = false;
        a.lastWrongDmg = dmgTaken;
        a.playerHp = Math.max(0, a.playerHp - dmgTaken);

        // Trigger 3D Boss Attack & 2.5D Battle Stage animation
        if (typeof window !== 'undefined' && window.CTFLWorld3D && typeof window.CTFLWorld3D.bossAttack === 'function') {
          window.CTFLWorld3D.bossAttack();
        }
        if (typeof window !== 'undefined' && window.CTFLBattleStage) {
          if (shielded && typeof window.CTFLBattleStage.heroShieldBlock === 'function') {
            window.CTFLBattleStage.heroShieldBlock();
          } else if (typeof window.CTFLBattleStage.bossAttack === 'function') {
            window.CTFLBattleStage.bossAttack();
          }
        }

        if (isPersistableQuestionId(q.id)) {
          if (!this.state.mistakes.includes(q.id)) {
            this.state.mistakes.push(q.id);
          }
          this.state.mistakeRecovery[q.id] = 0;
        }

        if (window.CTFLSound) window.CTFLSound.wrong();
        if (elBossDialogue) {
          elBossDialogue.textContent = shielded
            ? '"Hừ! Khiên Năng Lượng của ngươi đã đỡ được phần lớn sát thương!"'
            : (a.enraged
              ? '"CUỒNG NỘ! Đòn phản công tăng sát thương đã giáng xuống!"'
              : `"${BOSS_QUOTES.miss[a.index % BOSS_QUOTES.miss.length]}"`);
        }
        const elPhpBar = safeEl('player-hp-bar');
        if (elPhpBar) {
          const playerCard = elPhpBar.closest('.combatant-card') || elPhpBar;
          playerCard.classList.remove('player-hit', 'hit-shake');
          void playerCard.offsetWidth;
          playerCard.classList.add('player-hit', 'hit-shake');
          setTimeout(() => playerCard.classList.remove('player-hit', 'hit-shake'), 500);
          this._spawnFloatingDamage(elPhpBar, shielded ? `-${dmgTaken} HP KHIÊN ĐỠ!` : `-${dmgTaken} HP TRÚNG ĐÒN!`, '');
        }
      }

      this.checkAchievements();
      this.saveState();
      this.updateHUD();
      this._updateArenaCombatHUD();

      // Highlight options
      if (elOptions) {
        elOptions.querySelectorAll('.option-btn').forEach((btn) => {
          const idx = Number(btn.getAttribute('data-opt-index'));
          btn.disabled = true;
          if (idx === q.correct) {
            btn.classList.add('correct');
          } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.add('wrong');
          }
        });
      }

      // Show explanation panel
      const elFeedback = safeEl('q-feedback-panel');
      const elFbTitle = safeEl('q-feedback-title');
      const elExp = safeEl('q-explanation-text');
      const elMnem = safeEl('q-mnemonic-text');
      const btnNext = safeEl('btn-next-question');

      if (elFbTitle) {
        let extraMsg = '';
        if (isCorrect && a.mode === 'mistake') {
          const rec = this.state.mistakeRecovery[q.id];
          extraMsg = rec === 1 ? ' • Đã đúng 1/2 lần để xóa khỏi Sổ Thù Vặt' : ' • [HOÀN THÀNH] Đã xóa vĩnh viễn khỏi Sổ Thù Vặt!';
        }
        elFbTitle.textContent = isCorrect
          ? `[CHÍ MẠNG] CHÍNH XÁC! (Chuẩn ${q.kLevel})${extraMsg}`
          : `[PHẢN ĐÒN] SAI RỒI! (-${a.lastWrongDmg || 20} HP${isPersistableQuestionId(q.id) ? ' • Đã ghi vào Sổ Thù Vặt' : ''})`;
        elFbTitle.className = isCorrect ? 'feedback-title text-emerald' : 'feedback-title text-rose';
      }
      if (elExp) elExp.textContent = q.explanation || '';
      if (elMnem) elMnem.textContent = q.mnemonic || '';
      if (btnNext) {
        const isOver = a.playerHp <= 0 || a.bossHp <= 0 || a.index >= a.questions.length - 1;
        btnNext.innerHTML = isOver
          ? 'Xem Báo Cáo Chiến Dịch <kbd class="kbd-inline">Enter</kbd>'
          : 'Câu Tiếp Theo <span aria-hidden="true">→</span> <kbd class="kbd-inline">Enter</kbd>';
      }
      if (elFeedback) {
        elFeedback.classList.remove('hidden', 'feedback-correct', 'feedback-wrong');
        elFeedback.classList.add(isCorrect ? 'feedback-correct' : 'feedback-wrong');
      }
    }

    _spawnFloatingDamage(anchorEl, text, extraClass) {
      if (typeof document === 'undefined' || !anchorEl) return;
      const card = (typeof anchorEl.closest === 'function' ? anchorEl.closest('.combatant-card') : null) || anchorEl.parentElement;
      if (!card) return;
      const floater = document.createElement('div');
      floater.className = 'floating-dmg' + (extraClass ? ' ' + extraClass : '');
      floater.textContent = text;
      card.appendChild(floater);
      setTimeout(() => {
        if (floater.parentNode) floater.parentNode.removeChild(floater);
      }, 950);
    }

    nextArenaQuestion() {
      if (!this.arena) return;
      const a = this.arena;

      if (a.playerHp <= 0 || a.bossHp <= 0 || a.index >= a.questions.length - 1) {
        this.finishArenaSession();
        return;
      }

      a.index++;
      a.answered = false;
      this.renderArenaState();
    }

    finishArenaSession() {
      if (!this.arena) return;
      const a = this.arena;
      if (a.timerInterval) {
        clearInterval(a.timerInterval);
        a.timerInterval = null;
      }

      const answeredTotal = a.index + 1;
      const accuracy = answeredTotal > 0 ? Math.round((a.correctCount / answeredTotal) * 100) : 0;
      const tier = a.stageTier || DEFAULT_STAGE_TIER;
      const passAcc = tier.passAcc || 65;
      const victory = a.playerHp > 0 && a.correctCount > 0 && (a.bossHp <= 0 || accuracy >= passAcc);
      a.victoryNextStage = null;

      if (victory) {
        if (a.mode === 'chapter' && a.chapterId) {
          this.state.bossDefeated[a.chapterId] = true;
          this.state.chapterStageProgress = this.state.chapterStageProgress || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
          const prevCleared = this.getChapterClearedStage(a.chapterId);
          this.state.chapterStageProgress[a.chapterId] = Math.max(prevCleared, a.stageNum || 1);
          a.victoryNextStage = (a.stageNum || 1) < 3 ? (a.stageNum || 1) + 1 : null;
        }
        if (a.mode === 'k3') {
          this.unlockAchievement('k3_architect');
        }
        const bonusXp = tier.bonusXp || 60;
        this.addXP(bonusXp);
        a.xpEarned += bonusXp;
        if (typeof window !== 'undefined' && window.CTFLWorld3D && typeof window.CTFLWorld3D.bossDefeat === 'function') {
          window.CTFLWorld3D.bossDefeat();
        }
        if (window.CTFLSound) window.CTFLSound.bossDefeat();
        if (window.CTFLParticles) window.CTFLParticles.bossExplosion();
      } else {
        if (window.CTFLSound) window.CTFLSound.examFinish(false);
      }

      this.checkAchievements();
      this.saveState();
      this.updateHUD();

      const btnResRetry = safeEl('btn-result-retry');
      if (btnResRetry) {
        if (victory && a.mode === 'chapter' && a.victoryNextStage) {
          const nextTier = BOSS_STAGE_TIERS[a.victoryNextStage - 1];
          btnResRetry.textContent = `Lên Ải ${a.victoryNextStage} (${nextTier.shortLabel}) →`;
        } else {
          btnResRetry.textContent = 'Đánh Lại Trận Này';
        }
      }

      const modal = safeEl('modal-result');
      const rTitle = safeEl('result-title');
      const rSub = safeEl('result-subtitle');
      const rStats = safeEl('result-stats');

      if (rTitle) {
        rTitle.textContent = victory ? '[CHIẾN THẮNG] ĐẠI TRÙM ĐÃ BỊ TIÊU DIỆT' : '[THẤT BẠI] CẦN CỦNG CỐ KIẾN THỨC';
      }
      if (rSub) {
        rSub.textContent = victory
          ? `Bạn đã khuất phục ${a.boss.name} với độ chính xác ${accuracy}%!`
          : `${a.boss.name} đã áp đảo hệ thống của bạn. Hãy ôn lại Sổ Thù Vặt & Bí Kíp Toàn Thư!`;
      }
      if (rStats) {
        rStats.innerHTML = `
          <div class="spec-stat-box">
            <span class="spec-label">SỐ CÂU ĐÚNG</span>
            <span class="spec-value mono-text">${a.correctCount}/${answeredTotal}</span>
            <span class="spec-note">Chính xác ${accuracy}%</span>
          </div>
          <div class="spec-stat-box">
            <span class="spec-label">LIÊN KÍCH ĐỈNH NHẤT</span>
            <span class="spec-value mono-text text-amber">x${a.maxCombo}</span>
            <span class="spec-note">Chuỗi đúng liên tiếp</span>
          </div>
          <div class="spec-stat-box">
            <span class="spec-label">THƯỞNG KINH NGHIỆM</span>
            <span class="spec-value mono-text text-emerald">+${a.xpEarned} XP</span>
            <span class="spec-note">Thời gian: ${formatTimeMMSS(a.timeElapsed)}</span>
          </div>
        `;
      }
      if (modal) {
        modal.classList.remove('hidden');
      }
    }

    closeResultModal() {
      const modal = safeEl('modal-result');
      if (modal) {
        modal.classList.add('hidden');
      }
    }

    // =========================================================================
    // 2. THI THỬ QUỐC TẾ ISTQB CTFL v4.0.1 (#view-exam)
    // =========================================================================
    renderExamIntro() {
      const intro = safeEl('exam-intro-card');
      const workspace = safeEl('exam-workspace');
      const result = safeEl('exam-result-panel');
      if (intro) intro.classList.remove('hidden');
      if (workspace) workspace.classList.add('hidden');
      if (result) result.classList.add('hidden');

      this._renderExamSetsGrid();

      if (intro) {
        const historyBox = intro.querySelector('#exam-history-box');
        if (historyBox) {
          if (this.state.examHistory.length === 0) {
            historyBox.innerHTML = '';
          } else {
            historyBox.innerHTML = `
              <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border-subtle);">
                <h4 class="table-caption">Lịch Sử Thi Thử Gần Đây</h4>
                <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
                  ${this.state.examHistory.slice(0, 6).map((h) => `
                    <span class="badge-pill ${h.passed ? 'badge-emerald' : 'badge-rose'}">
                      ${escapeHtml(h.examTitle || 'Đề Chuẩn')} • ${escapeHtml(h.date)}: ${h.score}/${h.total} (${h.pct}%) — ${h.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
                    </span>
                  `).join('')}
                </div>
              </div>
            `;
          }
        }
      }
    }

    _renderExamSetsGrid() {
      const practiceGrid = safeEl('exam-sets-grid');
      const officialGrid = safeEl('official-exam-sets-grid');
      if (!practiceGrid && !officialGrid) return;
      const helper = typeof window !== 'undefined' ? window.CTFLMockExamsHelper : null;
      const allExams = (helper && typeof helper.getAllExams === 'function')
        ? helper.getAllExams()
        : (Array.isArray(this.mockExams) ? this.mockExams : []);

      if (!allExams.length) {
        if (practiceGrid) practiceGrid.innerHTML = '';
        if (officialGrid) officialGrid.innerHTML = '';
        return;
      }

      const buildCard = (ex) => {
        const isOfficial = ex.category === 'official';
        const stats = (helper && typeof helper.getExamStats === 'function')
          ? helper.getExamStats(ex.id, this.questions)
          : { total: (ex.questionIds || []).length, hardCount: 0, k3Count: 0 };
        const attempts = (this.state.examHistory || []).filter((h) => h && h.examId === ex.id);
        const best = attempts.reduce((m, h) => (h.score > (m ? m.score : -1) ? h : m), null);
        const tierPct = isOfficial ? 100 : Math.min(100, Math.round(((Number(ex.difficultyLevel) || 1) / 6) * 100));
        const bestBadge = best
          ? `<span class="meta-badge ${best.passed ? 'badge-emerald' : 'badge-rose'}">Kỷ lục: ${best.score}/${best.total} (${best.pct}%)</span>`
          : '<span class="meta-badge badge-slate">Chưa thi</span>';
        const topLeftBadge = isOfficial
          ? `<span class="official-badge">CHÍNH THỨC • ${escapeHtml(ex.code)}</span>`
          : `<span class="meta-badge badge-cyan">${escapeHtml(ex.code || ex.year)}</span>`;
        const btnCls = isOfficial ? 'btn-primary' : (ex.difficultyLevel >= 5 ? 'btn-danger-outline' : 'btn-primary');
        return `
          <article class="exam-set-card ${isOfficial ? 'is-official' : ''} ${escapeHtml(ex.tierClass || 'tier-1')}" role="listitem">
            <div class="exam-set-top">
              ${topLeftBadge}
              <span class="exam-tier-pill ${escapeHtml(ex.tierClass || 'tier-1')}">${escapeHtml(ex.difficultyLabel || '')}</span>
            </div>
            <h4 class="exam-set-title">${escapeHtml(ex.title)}</h4>
            <p class="exam-set-desc">${escapeHtml(ex.description || ex.subtitle || '')}</p>
            <div class="exam-tier-bar" aria-label="${isOfficial ? 'Bộ đề mẫu chính thức ISTQB.ORG' : `Độ khó ${Number(ex.difficultyLevel) || 1} trên 6`}">
              <div class="exam-tier-fill ${escapeHtml(ex.tierClass || 'tier-1')}" style="width:${tierPct}%;"></div>
            </div>
            <div class="exam-set-meta">
              <span><strong>${stats.total}</strong> câu • <strong>${stats.hardCount}</strong> khó • <strong>${stats.k3Count}</strong> K3</span>
              ${bestBadge}
            </div>
            <div class="exam-set-trap">${isOfficial ? 'Nguồn:' : 'Mức bẫy:'} <strong>${escapeHtml(isOfficial ? (ex.subtitle || 'istqb.org') : (ex.trapLevel || ''))}</strong></div>
            <button type="button" class="btn btn-sm ${btnCls} exam-set-btn" data-exam-id="${escapeHtml(ex.id)}">
              ${isOfficial ? 'Thi Đề Chính Thức (60 Phút)' : 'Vào Thi Đề Này (60 Phút)'}
            </button>
          </article>
        `;
      };

      const bindClicks = (container) => {
        if (!container) return;
        container.querySelectorAll('[data-exam-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            const id = btn.getAttribute('data-exam-id');
            if (id) this.startMockExamById(id);
          });
        });
      };

      if (officialGrid && practiceGrid) {
        const officialExams = allExams.filter((e) => e.category === 'official');
        const practiceExams = allExams.filter((e) => e.category !== 'official');
        officialGrid.innerHTML = officialExams.map(buildCard).join('');
        practiceGrid.innerHTML = practiceExams.map(buildCard).join('');
        bindClicks(officialGrid);
        bindClicks(practiceGrid);
      } else if (practiceGrid) {
        practiceGrid.innerHTML = allExams.map(buildCard).join('');
        bindClicks(practiceGrid);
      }
    }

    _launchExamSession(qs, meta = {}) {
      if (this.exam && this.exam.timerInterval) {
        clearInterval(this.exam.timerInterval);
      }

      const finalQs = qs.map(_permuteQuestionOptions);
      this.exam = {
        questions: finalQs,
        answers: new Array(finalQs.length).fill(null),
        flagged: new Array(finalQs.length).fill(false),
        currentIndex: 0,
        remainingSeconds: 60 * 60,
        submitted: false,
        useAiMode: Boolean(meta.useAiMode),
        hardMode: Boolean(meta.hardMode),
        examId: meta.examId || null,
        examTitle: meta.examTitle || 'Đề Chuẩn ISTQB (40 Câu)',
        timerInterval: null
      };

      const titleBadge = safeEl('exam-title-badge');
      if (titleBadge) {
        titleBadge.textContent = this.exam.examTitle;
      }

      const intro = safeEl('exam-intro-card');
      const workspace = safeEl('exam-workspace');
      const result = safeEl('exam-result-panel');

      if (intro) intro.classList.add('hidden');
      if (result) result.classList.add('hidden');
      if (workspace) workspace.classList.remove('hidden');

      this._startExamTimer();
      this.renderExamQuestion();
    }

    startMockExamById(examId) {
      const helper = typeof window !== 'undefined' ? window.CTFLMockExamsHelper : null;
      const meta = helper && typeof helper.getExamById === 'function' ? helper.getExamById(examId) : null;
      const resolved = helper && typeof helper.resolveExamQuestions === 'function'
        ? helper.resolveExamQuestions(examId, this.questions)
        : [];
      if (!meta || resolved.length < 40) {
        this._showToast('[CẢNH BÁO] Không đủ 40 câu cho đề đã chọn — chuyển sang đề ngẫu nhiên chuẩn!');
        this.startMockExam(false);
        return;
      }
      this._showToast(`[THI THỬ] Đã mở ${meta.title} (${meta.difficultyLabel}) — Đã đảo ngẫu nhiên A/B/C/D!`);
      this._launchExamSession(shuffleArray(resolved), {
        examId: meta.id,
        examTitle: `${meta.code} • ${meta.difficultyLabel}`,
        hardMode: meta.difficultyLevel >= 4,
        useAiMode: false
      });
    }

    startHardMockExam() {
      let qs = [];
      Object.keys(EXAM_WEIGHTS).forEach((chStr) => {
        const chId = Number(chStr);
        const needed = EXAM_WEIGHTS[chId];
        const chPool = this.questions.filter((q) => Number(q.chapter) === chId);
        const hardOnes = shuffleArray(chPool.filter((q) => q.difficulty === 'hard'));
        const normalOnes = shuffleArray(chPool.filter((q) => q.difficulty === 'normal'));
        const easyOnes = shuffleArray(chPool.filter((q) => q.difficulty === 'easy'));
        qs = qs.concat(hardOnes.concat(normalOnes, easyOnes).slice(0, needed));
      });
      const hardCount = qs.filter((q) => q.difficulty === 'hard').length;
      this._showToast(`[SIÊU KHÓ] Đã trộn đề ngẫu nhiên chuẩn ma trận (${hardCount}/40 câu Khó & Bẫy)!`);
      this._launchExamSession(shuffleArray(qs), {
        examId: null,
        examTitle: `Đề Ngẫu Nhiên Khó (${hardCount}/40 Khó)`,
        hardMode: true,
        useAiMode: false
      });
    }

    _generateWeightedExamQuestions() {
      let examQs = [];
      const usedIds = new Set();

      Object.keys(EXAM_WEIGHTS).forEach((chStr) => {
        const chId = Number(chStr);
        const count = EXAM_WEIGHTS[chId];
        const chPool = shuffleArray(this.questions.filter((q) => q.chapter === chId));
        const picked = chPool.slice(0, count);
        picked.forEach((q) => {
          usedIds.add(q.id);
          examQs.push(q);
        });
      });

      if (examQs.length < 40) {
        const remaining = shuffleArray(this.questions.filter((q) => !usedIds.has(q.id)));
        examQs = examQs.concat(remaining.slice(0, 40 - examQs.length));
      }

      return examQs;
    }

    startMockExam(useAiOrDynamic = false, customQuestions = null, options = {}) {
      let qs = [];
      let examTitle = options.examTitle || (useAiOrDynamic ? 'Đề AI Chuẩn Ma Trận (40 Câu)' : 'Đề Ngẫu Nhiên Chuẩn (40 Câu)');

      if (Array.isArray(customQuestions) && customQuestions.length > 0) {
        if (options.enforceMatrix === false) {
          qs = customQuestions.slice(0, 40);
          if (qs.length < 40) {
            const usedIds = new Set(qs.map((q) => q.id));
            const targetCh = Number(qs[0] && qs[0].chapter) || 1;
            const sameChFill = shuffleArray(this.questions.filter((q) => Number(q.chapter) === targetCh && !usedIds.has(q.id)));
            qs = qs.concat(sameChFill).slice(0, 40);
          }
        } else {
          const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
          if (ai && typeof ai.rebalanceQuestionsToPlan === 'function') {
            const rb = ai.rebalanceQuestionsToPlan(customQuestions, EXAM_WEIGHTS, this.questions, {
              preferredDifficulty: options.difficulty
            });
            qs = shuffleArray(rb.questions);
            this._showToast(`[MA TRẬN 40 CÂU] Đã cân bằng đúng 8/6/4/11/9/2 (${rb.aiCount} câu AI/K3 + ${rb.fallbackCount} câu chuẩn)!`);
          } else {
            const usedIds = new Set();
            Object.keys(EXAM_WEIGHTS).forEach((chStr) => {
              const chId = Number(chStr);
              const needed = EXAM_WEIGHTS[chId];
              const fromCustom = customQuestions.filter((q) => Number(q.chapter) === chId && !usedIds.has(q.id)).slice(0, needed);
              fromCustom.forEach((q) => { usedIds.add(q.id); qs.push(q); });
              const rem = needed - fromCustom.length;
              if (rem > 0) {
                shuffleArray(this.questions.filter((q) => Number(q.chapter) === chId && !usedIds.has(q.id))).slice(0, rem).forEach((q) => {
                  usedIds.add(q.id);
                  qs.push(q);
                });
              }
            });
            qs = shuffleArray(qs);
          }
        }
      } else if (useAiOrDynamic && typeof window !== 'undefined' && window.CTFLAIProvider) {
        const ai = window.CTFLAIProvider;
        const aiStored = typeof ai.getGeneratedQuestions === 'function' ? ai.getGeneratedQuestions() : [];
        const dynK3Ch4 = typeof ai.generateDynamicK3Questions === 'function' ? ai.generateDynamicK3Questions(6, 4) : [];
        const dynK3Ch5 = typeof ai.generateDynamicK3Questions === 'function' ? ai.generateDynamicK3Questions(4, 5) : [];
        const aiCandidates = shuffleArray(aiStored).concat(dynK3Ch4, dynK3Ch5);
        if (typeof ai.rebalanceQuestionsToPlan === 'function') {
          const rb = ai.rebalanceQuestionsToPlan(aiCandidates, EXAM_WEIGHTS, this.questions, {
            preferredDifficulty: options.difficulty || 'hard'
          });
          qs = shuffleArray(rb.questions);
          this._showToast(`[AI] Đã tạo đề thi chuẩn ma trận 40 câu (${rb.aiCount} câu AI/Biến thể K3 & đảo vị trí A/B/C/D)!`);
        } else {
          qs = this._generateWeightedExamQuestions();
        }
      } else {
        qs = this._generateWeightedExamQuestions();
      }

      this._launchExamSession(qs, {
        examId: options.examId || null,
        examTitle,
        useAiMode: Boolean(useAiOrDynamic),
        hardMode: options.difficulty === 'hard' || options.difficulty === 'hardcore'
      });
    }

    _startExamTimer() {
      if (!this.exam || this.exam.submitted) return;
      if (this.exam.timerInterval) clearInterval(this.exam.timerInterval);
      const elTimer = safeEl('exam-timer');
      if (elTimer) elTimer.textContent = formatTimeMMSS(this.exam.remainingSeconds);

      this.exam.timerInterval = setInterval(() => {
        if (!this.exam || this.exam.submitted) return;
        this.exam.remainingSeconds--;
        if (elTimer) {
          elTimer.textContent = formatTimeMMSS(this.exam.remainingSeconds);
        }
        if (this.exam.remainingSeconds <= 0) {
          this.submitMockExam();
        }
      }, 1000);
    }

    renderExamQuestion() {
      if (!this.exam) return;
      const ex = this.exam;
      const q = ex.questions[ex.currentIndex];
      if (!q) return;

      const elCounter = safeEl('exam-q-counter');
      if (elCounter) {
        const answeredCount = ex.answers.filter((a) => a !== null).length;
        elCounter.textContent = `Câu ${ex.currentIndex + 1} / ${ex.questions.length} (Đã chọn: ${answeredCount}/${ex.questions.length})`;
      }

      const btnFlag = safeEl('btn-exam-flag');
      if (btnFlag) {
        const isFlagged = ex.flagged[ex.currentIndex];
        btnFlag.innerHTML = isFlagged
          ? 'Đã cắm cờ (Bỏ cờ)'
          : 'Đánh dấu xem lại';
      }

      const elQCard = safeEl('exam-q-card');
      if (elQCard) {
        const diffLabelMap = { easy: 'Dễ', normal: 'Chuẩn thi', hard: 'Khó • Bẫy' };
        const diffBadgeCls = q.difficulty === 'hard' ? 'badge-rose' : (q.difficulty === 'easy' ? 'badge-emerald' : 'badge-outline');
        elQCard.innerHTML = `
          <div class="q-meta-header">
            <div class="q-badges-left">
              <span class="meta-badge badge-cyan">CHƯƠNG ${q.chapter}</span>
              <span class="meta-badge badge-slate">Mục ${escapeHtml(q.section || q.chapter)}</span>
              ${q.lo ? `<span class="meta-badge badge-emerald">${escapeHtml(q.lo)}</span>` : ''}
              <span class="meta-badge badge-amber">${escapeHtml(q.kLevel)}</span>
              <span class="meta-badge ${diffBadgeCls}">${diffLabelMap[q.difficulty] || 'Chuẩn thi'}</span>
            </div>
            <span class="mono-label">CÂU HỎI #${ex.currentIndex + 1}</span>
          </div>
          <div class="q-scenario-body" style="margin-bottom:0;">
            <p class="q-scenario-text">${escapeHtml(q.scenario)}</p>
          </div>
        `;
      }

      const elOpts = safeEl('exam-options-list');
      if (elOpts) {
        const keys = ['A', 'B', 'C', 'D'];
        elOpts.innerHTML = q.options.map((opt, idx) => {
          const selected = ex.answers[ex.currentIndex] === idx;
          return `
            <button type="button" class="option-btn ${selected ? 'selected' : ''}" data-exam-opt="${idx}">
              <span class="option-key">${keys[idx] || idx + 1}</span>
              <span class="option-text">${escapeHtml(stripOptionPrefix(opt))}</span>
            </button>
          `;
        }).join('');

        elOpts.querySelectorAll('[data-exam-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.select();
            const picked = Number(btn.getAttribute('data-exam-opt'));
            ex.answers[ex.currentIndex] = picked;
            this.renderExamQuestion();
          });
        });
      }

      const btnPrev = safeEl('btn-exam-prev');
      if (btnPrev) btnPrev.disabled = ex.currentIndex <= 0;

      const btnNext = safeEl('btn-exam-next');
      if (btnNext) btnNext.disabled = ex.currentIndex >= ex.questions.length - 1;

      const elGrid = safeEl('exam-nav-grid');
      if (elGrid) {
        elGrid.innerHTML = ex.questions.map((_, idx) => {
          const classes = ['exam-nav-btn'];
          if (idx === ex.currentIndex) classes.push('current');
          if (ex.answers[idx] !== null) classes.push('answered');
          if (ex.flagged[idx]) classes.push('flagged');
          return `<button type="button" class="${classes.join(' ')}" data-exam-jump="${idx}">${idx + 1}</button>`;
        }).join('');

        elGrid.querySelectorAll('[data-exam-jump]').forEach((pill) => {
          pill.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            ex.currentIndex = Number(pill.getAttribute('data-exam-jump'));
            this.renderExamQuestion();
          });
        });
      }
    }

    toggleExamFlag() {
      if (!this.exam) return;
      const idx = this.exam.currentIndex;
      this.exam.flagged[idx] = !this.exam.flagged[idx];
      this.renderExamQuestion();
    }

    navigateExam(delta) {
      if (!this.exam) return;
      const next = this.exam.currentIndex + delta;
      if (next >= 0 && next < this.exam.questions.length) {
        this.exam.currentIndex = next;
        this.renderExamQuestion();
      }
    }

    submitMockExam() {
      if (!this.exam || this.exam.submitted) return;
      const ex = this.exam;
      ex.submitted = true;
      if (ex.timerInterval) {
        clearInterval(ex.timerInterval);
        ex.timerInterval = null;
      }

      const total = ex.questions.length;
      let score = 0;
      const chapterBreakdown = {
        1: { correct: 0, total: 0 },
        2: { correct: 0, total: 0 },
        3: { correct: 0, total: 0 },
        4: { correct: 0, total: 0 },
        5: { correct: 0, total: 0 },
        6: { correct: 0, total: 0 }
      };

      ex.questions.forEach((q, idx) => {
        const picked = ex.answers[idx];
        const isRight = picked === q.correct;
        if (!chapterBreakdown[q.chapter]) {
          chapterBreakdown[q.chapter] = { correct: 0, total: 0 };
        }
        chapterBreakdown[q.chapter].total++;
        this.state.totalAnswered++;

        if (isRight) {
          score++;
          chapterBreakdown[q.chapter].correct++;
          this.state.bugsSmashed++;
          this.state.quizCorrect = safeNonNegNum(this.state.quizCorrect, 0) + 1;
          this.state.answeredRightMap[q.id] = (this.state.answeredRightMap[q.id] || 0) + 1;
        } else {
          if (isPersistableQuestionId(q.id)) {
            if (!this.state.mistakes.includes(q.id)) {
              this.state.mistakes.push(q.id);
            }
            this.state.mistakeRecovery[q.id] = 0;
          }
        }
      });

      this._syncProfileState();
      const pct = total > 0 ? Math.round((score / total) * 100) : 0;
      const passed = score >= Math.ceil(total * 0.65);
      const timeTaken = 3600 - ex.remainingSeconds;

      this.state.examHistory.unshift({
        date: getTodayString(),
        examId: ex.examId || null,
        examTitle: ex.examTitle || 'Đề Chuẩn ISTQB',
        score: score,
        total: total,
        pct: pct,
        passed: passed,
        timeTaken: timeTaken
      });
      this.state.examHistory = this.state.examHistory.slice(0, 15);

      if (passed) {
        this.unlockAchievement('exam_certified');
        if (score >= 34) this.unlockAchievement('exam_distinction');
        this.addXP(250);
        if (window.CTFLParticles) window.CTFLParticles.bossExplosion();
      } else {
        this.addXP(75);
      }

      if (window.CTFLSound) window.CTFLSound.examFinish(passed);
      this.checkAchievements();
      this.saveState();
      this.updateHUD();

      const workspace = safeEl('exam-workspace');
      const result = safeEl('exam-result-panel');
      if (workspace) workspace.classList.add('hidden');
      if (result) result.classList.remove('hidden');

      const elScoreBig = safeEl('exam-score-big');
      if (elScoreBig) elScoreBig.textContent = `${score} / ${total} (${pct}%)`;

      const elPassBadge = safeEl('exam-pass-badge');
      if (elPassBadge) {
        elPassBadge.textContent = passed
          ? '[ĐẠT CHUẨN] ISTQB PASS — >= 65%'
          : '[CHƯA ĐẠT] CẦN ÔN THÊM — Cần tối thiểu 26/40 (65%)';
        elPassBadge.className = passed ? 'badge-pill badge-emerald' : 'badge-pill badge-rose';
      }

      const elTimeTaken = safeEl('exam-time-taken');
      if (elTimeTaken) elTimeTaken.textContent = formatTimeMMSS(timeTaken);

      const elBreakdown = safeEl('exam-chapter-breakdown');
      if (elBreakdown) {
        elBreakdown.innerHTML = [1, 2, 3, 4, 5, 6].map((chId) => {
          const b = chapterBreakdown[chId] || { correct: 0, total: 0 };
          const chPct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
          const chObj = this.chapters.find((c) => c.id === chId);
          return `
            <div>
              <div class="dq-progress-meta">
                <span><strong>Chương ${chId}:</strong> ${escapeHtml(chObj ? chObj.title : '')}</span>
                <span class="mono-text">${b.correct}/${b.total} (${chPct}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${chPct >= 65 ? 'fill-emerald' : 'fill-rose'}" style="width:${chPct}%"></div>
              </div>
            </div>
          `;
        }).join('');
      }

      const elReview = safeEl('exam-review-list');
      if (elReview) {
        elReview.innerHTML = ex.questions.map((q, idx) => {
          const picked = ex.answers[idx];
          const isRight = picked === q.correct;
          const pickedText = picked !== null && q.options[picked] ? q.options[picked] : 'Chưa trả lời';
          const correctText = q.options[q.correct] || '';
          return `
            <div class="review-item">
              <div class="q-meta-header" style="margin-bottom:0.65rem; padding-bottom:0.5rem;">
                <div class="q-badges-left">
                  <span class="meta-badge badge-cyan">Câu ${idx + 1}</span>
                  <span class="meta-badge badge-slate">Chương ${q.chapter} (${escapeHtml(q.section || '')})</span>
                  ${q.lo ? `<span class="meta-badge badge-emerald">${escapeHtml(q.lo)}</span>` : ''}
                  <span class="meta-badge badge-amber">${escapeHtml(q.kLevel)}</span>
                </div>
                <span class="badge-pill ${isRight ? 'badge-emerald' : 'badge-rose'}">
                  ${isRight ? 'Chính xác' : (isPersistableQuestionId(q.id) ? 'Sai (Đã thêm vào Sổ Thù Vặt)' : 'Sai')}
                </span>
              </div>
              <p class="q-scenario-text" style="font-size:0.96rem; margin-bottom:0.65rem;">${escapeHtml(q.scenario)}</p>
              <div style="font-size:0.88rem; margin-bottom:0.65rem; display:flex; flex-direction:column; gap:0.25rem;">
                <div><strong>Lựa chọn của bạn:</strong> <span class="${isRight ? 'text-emerald' : 'text-rose'}">${escapeHtml(pickedText)}</span></div>
                ${!isRight ? `<div><strong>Đáp án đúng chuẩn ISTQB:</strong> <span class="text-emerald">${escapeHtml(correctText)}</span></div>` : ''}
              </div>
              <div class="explanation-text" style="font-size:0.86rem; border-top:1px solid var(--border-subtle); padding-top:0.5rem;">
                <strong>Giải thích chi tiết:</strong> ${escapeHtml(q.explanation)}
                ${q.mnemonic ? `<div class="text-amber" style="margin-top:0.25rem;"><strong>Mẹo nhớ nhanh:</strong> ${escapeHtml(q.mnemonic)}</div>` : ''}
                ${q.source ? `<div class="exam-source-note">Nguồn: ${escapeHtml(q.source)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // =========================================================================
    // 3. ĐẬP BUG TỐC ĐỘ 60 GIÂY (#view-blitz)
    // =========================================================================
    renderBlitzIntro() {
      const intro = safeEl('blitz-intro');
      const ws = safeEl('blitz-workspace');
      const res = safeEl('blitz-result');
      if (intro) intro.classList.remove('hidden');
      if (ws) ws.classList.add('hidden');
      if (res) res.classList.add('hidden');
    }

    startBlitzMode() {
      if (this.blitz && this.blitz.timerInterval) {
        clearInterval(this.blitz.timerInterval);
      }

      this.blitz = {
        active: true,
        pool: shuffleArray(this.questions).map(_permuteQuestionOptions),
        index: 0,
        timeLeft: 60,
        score: 0,
        streak: 0,
        maxStreak: 0,
        multiplier: 1,
        correctCount: 0,
        totalCount: 0,
        timerInterval: null
      };

      const intro = safeEl('blitz-intro');
      const ws = safeEl('blitz-workspace');
      const res = safeEl('blitz-result');
      if (intro) intro.classList.add('hidden');
      if (res) res.classList.add('hidden');
      if (ws) ws.classList.remove('hidden');

      this._updateBlitzHUD();
      this.renderBlitzQuestion();

      this.blitz.timerInterval = setInterval(() => {
        if (!this.blitz || !this.blitz.active) return;
        this.blitz.timeLeft--;
        if (this.blitz.timeLeft <= 10 && this.blitz.timeLeft > 0 && window.CTFLSound) {
          window.CTFLSound.tick();
        }
        this._updateBlitzHUD();
        if (this.blitz.timeLeft <= 0) {
          this.finishBlitzMode();
        }
      }, 1000);
    }

    _updateBlitzHUD() {
      if (!this.blitz) return;
      const elTimer = safeEl('blitz-timer');
      if (elTimer) elTimer.textContent = `${Math.max(0, this.blitz.timeLeft)}s`;

      const elScore = safeEl('blitz-score');
      if (elScore) elScore.textContent = String(this.blitz.score);

      const elMult = safeEl('blitz-multiplier');
      if (elMult) elMult.textContent = `x${this.blitz.multiplier} (Chuỗi ${this.blitz.streak})`;
    }

    renderBlitzQuestion() {
      if (!this.blitz || !this.blitz.active) return;
      const b = this.blitz;
      if (b.index >= b.pool.length) {
        b.pool = shuffleArray(this.questions).map(_permuteQuestionOptions);
        b.index = 0;
      }
      const q = b.pool[b.index];
      const box = safeEl('blitz-q-box');
      if (!box || !q) return;

      const keys = ['A', 'B', 'C', 'D'];
      box.innerHTML = `
        <div class="q-meta-header">
          <div class="q-badges-left">
            <span class="meta-badge badge-cyan">CHƯƠNG ${q.chapter}</span>
            <span class="meta-badge badge-amber">${escapeHtml(q.kLevel)}</span>
          </div>
          <span class="q-shortcut-hint">Nhấn phím <kbd>1</kbd>-<kbd>4</kbd> hoặc <kbd>A</kbd>-<kbd>D</kbd></span>
        </div>
        <div class="q-scenario-body">
          <p class="q-scenario-text">${escapeHtml(q.scenario)}</p>
        </div>
        <div class="q-options-grid">
          ${q.options.map((opt, idx) => `
            <button type="button" class="option-btn" data-blitz-opt="${idx}">
              <span class="option-key">${keys[idx] || idx + 1}</span>
              <span class="option-text">${escapeHtml(stripOptionPrefix(opt))}</span>
            </button>
          `).join('')}
        </div>
      `;

      box.querySelectorAll('[data-blitz-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.getAttribute('data-blitz-opt'));
          this.answerBlitzQuestion(picked);
        });
      });
    }

    answerBlitzQuestion(pickedIndex) {
      if (!this.blitz || !this.blitz.active) return;
      const b = this.blitz;
      const q = b.pool[b.index];
      if (!q) return;

      b.totalCount++;
      this.state.totalAnswered++;

      if (pickedIndex === q.correct) {
        b.correctCount++;
        b.streak++;
        if (b.streak > b.maxStreak) b.maxStreak = b.streak;
        b.multiplier = Math.min(5, 1 + Math.floor(b.streak / 2));
        const pts = 100 * b.multiplier;
        b.score += pts;
        this.state.bugsSmashed++;
        this.state.quizCorrect = safeNonNegNum(this.state.quizCorrect, 0) + 1;
        this._syncProfileState();

        if (b.streak % 5 === 0) {
          b.timeLeft = Math.min(60, b.timeLeft + 2); // Thưởng +2 giây mỗi chuỗi 5 câu đúng (tối đa 60s)
          if (window.CTFLParticles) window.CTFLParticles.comboBurst(b.multiplier);
        }
        if (window.CTFLSound) window.CTFLSound.correct(b.multiplier);
      } else {
        b.streak = 0;
        b.multiplier = 1;
        if (isPersistableQuestionId(q.id)) {
          if (!this.state.mistakes.includes(q.id)) {
            this.state.mistakes.push(q.id);
          }
          this.state.mistakeRecovery[q.id] = 0;
        }
        if (window.CTFLSound) window.CTFLSound.wrong();
      }

      this.saveState();
      this.updateHUD();
      b.index++;
      this._updateBlitzHUD();
      this.renderBlitzQuestion();
    }

    finishBlitzMode() {
      if (!this.blitz) return;
      const b = this.blitz;
      b.active = false;
      if (b.timerInterval) {
        clearInterval(b.timerInterval);
        b.timerInterval = null;
      }

      if (b.score > (this.state.blitzHighScore || 0)) {
        this.state.blitzHighScore = b.score;
      }
      if (b.maxStreak > (this.state.blitzBestStreak || 0)) {
        this.state.blitzBestStreak = b.maxStreak;
      }

      const xpEarned = Math.max(20, Math.round(b.score / 15));
      this.addXP(xpEarned);
      this.checkAchievements();
      this.saveState();
      this.updateHUD();

      if (window.CTFLSound) window.CTFLSound.bossDefeat();

      const ws = safeEl('blitz-workspace');
      const res = safeEl('blitz-result');
      if (ws) ws.classList.add('hidden');
      if (res) {
        res.classList.remove('hidden');
        res.innerHTML = `
          <span class="status-badge badge-amber">BÁO CÁO ĐẬP BUG 60 GIÂY</span>
          <h3 class="exam-main-title">KẾT QUẢ ĐẬP BUG TỐC ĐỘ 60 GIÂY</h3>
          <div class="score-big mono-text" style="margin:0.5rem 0;">${b.score} ĐIỂM</div>
          <p class="exam-intro-desc" style="margin-bottom:1.25rem;">
            Kỷ lục điểm cao nhất: <strong class="text-cyan">${this.state.blitzHighScore} ĐIỂM</strong>
          </p>
          <div class="exam-specs-grid">
            <div class="spec-stat-box">
              <span class="spec-label">SỐ BUG TIÊU DIỆT</span>
              <span class="spec-value mono-text">${b.correctCount} / ${b.totalCount}</span>
            </div>
            <div class="spec-stat-box">
              <span class="spec-label">CHUỖI LIÊN KÍCH ĐỈNH</span>
              <span class="spec-value mono-text text-amber">x${b.maxStreak}</span>
            </div>
            <div class="spec-stat-box">
              <span class="spec-label">THƯỞNG KINH NGHIỆM</span>
              <span class="spec-value mono-text text-emerald">+${xpEarned} XP</span>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-lg btn-blitz-again">Chơi Lại Đập Bug 60 Giây!</button>
        `;
        const btnAgain = res.querySelector('.btn-blitz-again');
        if (btnAgain) {
          btnAgain.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            this.startBlitzMode();
          });
        }
      }
    }

    // =========================================================================
    // 4. THẺ NHỚ 3D & ÔN TẬP NGẮT QUÃNG (#view-flashcards)
    // =========================================================================
    initFlashcardsView() {
      this.setFlashcardFilter('all');
    }

    setFlashcardFilter(filterVal) {
      this.fcState.filter = String(filterVal || 'all');
      this.fcState.index = 0;
      this.fcState.flipped = false;

      if (this.fcState.filter === 'all') {
        this.fcState.deck = this.flashcards.slice();
      } else if (this.fcState.filter === 'review') {
        const knownSet = new Set(this.state.knownFlashcards);
        this.fcState.deck = this.flashcards.filter((fc) => !knownSet.has(fc.id));
      } else {
        const chNum = Number(this.fcState.filter);
        this.fcState.deck = this.flashcards.filter((fc) => fc.chapter === chNum);
      }

      this.renderFlashcard();
    }

    renderFlashcard() {
      const deck = this.fcState.deck;
      const actionIds = ['btn-fc-flip', 'btn-fc-prev', 'btn-fc-next', 'btn-fc-know', 'btn-fc-review'];
      if (!deck || deck.length === 0) {
        const elCounter = safeEl('fc-counter');
        if (elCounter) {
          elCounter.textContent = `Hoàn thành 0 / 0 (Đã thuộc: ${this.state.knownFlashcards.length}/${this.flashcards.length})`;
        }
        const elFrontTerm = safeEl('fc-front-term');
        if (elFrontTerm) elFrontTerm.textContent = 'Bạn đã thuộc toàn bộ thẻ nhớ!';
        const elFrontMeta = safeEl('fc-front-meta');
        if (elFrontMeta) elFrontMeta.textContent = `Đã thuộc lòng ${this.state.knownFlashcards.length}/${this.flashcards.length} thẻ ISTQB`;
        const elBackDef = safeEl('fc-back-def');
        if (elBackDef) elBackDef.textContent = 'Hãy chuyển bộ lọc về "Tất cả" để ôn lại.';
        const elBackHook = safeEl('fc-back-hook');
        if (elBackHook) elBackHook.textContent = '';
        actionIds.forEach((id) => {
          const b = safeEl(id);
          if (b) b.disabled = true;
        });
        return;
      }
      actionIds.forEach((id) => {
        const b = safeEl(id);
        if (b) b.disabled = false;
      });
      if (this.fcState.index >= deck.length) this.fcState.index = 0;
      if (this.fcState.index < 0) this.fcState.index = deck.length - 1;

      const card = deck[this.fcState.index];
      const isKnown = this.state.knownFlashcards.includes(card.id);

      const elCounter = safeEl('fc-counter');
      if (elCounter) {
        elCounter.textContent = `Thẻ ${this.fcState.index + 1} / ${deck.length} (Đã thuộc: ${this.state.knownFlashcards.length}/${this.flashcards.length})`;
      }

      const elCard = safeEl('fc-card');
      if (elCard) {
        elCard.classList.toggle('flipped', this.fcState.flipped);
        elCard.classList.toggle('is-flipped', this.fcState.flipped);
      }

      const elFrontTerm = safeEl('fc-front-term');
      if (elFrontTerm) elFrontTerm.textContent = card.term;

      const elFrontMeta = safeEl('fc-front-meta');
      if (elFrontMeta) {
        elFrontMeta.textContent = `Chương ${card.chapter} • Mục ${card.section} ${isKnown ? '• Đã thuộc lòng' : ''}`;
      }

      const elBackDef = safeEl('fc-back-def');
      if (elBackDef) elBackDef.textContent = card.definition;

      const elBackHook = safeEl('fc-back-hook');
      if (elBackHook) elBackHook.textContent = card.memoryHook || '';
    }

    flipFlashcard() {
      if (window.CTFLSound) window.CTFLSound.click();
      this.fcState.flipped = !this.fcState.flipped;
      this.renderFlashcard();
    }

    stepFlashcard(delta) {
      if (window.CTFLSound) window.CTFLSound.click();
      const deck = this.fcState.deck;
      if (!deck || deck.length === 0) return;
      this.fcState.index = (this.fcState.index + delta + deck.length) % deck.length;
      this.fcState.flipped = false;
      this.renderFlashcard();
    }

    markFlashcardKnown(known) {
      const deck = this.fcState.deck;
      if (!deck || deck.length === 0) return;
      const card = deck[this.fcState.index];
      if (!card) return;

      if (known) {
        if (!this.state.knownFlashcards.includes(card.id)) {
          this.state.knownFlashcards.push(card.id);
          this.addXP(10);
        }
        if (window.CTFLSound) window.CTFLSound.correct(1);
      } else {
        this.state.knownFlashcards = this.state.knownFlashcards.filter((id) => id !== card.id);
        if (window.CTFLSound) window.CTFLSound.select();
      }

      this.checkAchievements();
      this.saveState();
      if (this.fcState.filter === 'review') {
        const knownSet = new Set(this.state.knownFlashcards);
        this.fcState.deck = this.flashcards.filter((fc) => !knownSet.has(fc.id));
        if (this.fcState.index >= this.fcState.deck.length) this.fcState.index = 0;
        this.fcState.flipped = false;
        this.renderFlashcard();
        return;
      }
      this.stepFlashcard(1);
    }

    // =========================================================================
    // 5. BÍ KÍP TOÀN THƯ & BẢNG PHÂN TÍCH ĐỘ THÔNG THẠO (#view-codex)
    // =========================================================================
    renderCodexView() {
      const tabsEl = safeEl('codex-chapter-tabs');
      if (tabsEl) {
        const tabs = [{ id: 'all', label: 'Tất cả 6 Chương' }].concat(
          this.chapters.map((c) => ({ id: c.id, label: `Chương ${c.id}: ${c.title.split('(')[0].trim()}` }))
        );
        tabsEl.innerHTML = tabs.map((t) => `
          <button type="button" class="filter-pill ${String(this.codexState.chapter) === String(t.id) ? 'active' : ''}" data-codex-tab="${t.id}">
            ${escapeHtml(t.label)}
          </button>
        `).join('');

        tabsEl.querySelectorAll('[data-codex-tab]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (window.CTFLSound) window.CTFLSound.click();
            const val = btn.getAttribute('data-codex-tab');
            this.codexState.chapter = val === 'all' ? 'all' : Number(val);
            this.renderCodexView();
          });
        });
      }

      this.renderCodexContent();
      this.renderMasteryChart();
      this.renderAchievementsGrid();
    }

    renderCodexContent() {
      const contentEl = safeEl('codex-content');
      if (!contentEl) return;

      const query = (this.codexState.search || '').trim().toLowerCase();
      const targetChapters = this.codexState.chapter === 'all'
        ? this.chapters
        : this.chapters.filter((c) => c.id === Number(this.codexState.chapter));
      const keySyllabus = typeof window !== 'undefined' ? window.CTFL_SYLLABUS_KEY_VI : null;

      const cards = [];

      targetChapters.forEach((ch) => {
        const keySections = keySyllabus && typeof keySyllabus.getChapterSections === 'function'
          ? keySyllabus.getChapterSections(ch.id)
          : [];

        if (keySections.length > 0) {
          keySections.forEach((keySec) => {
            if (query) {
              const hay = keySyllabus.getSearchText(keySec.code);
              if (!hay.includes(query)) return;
            }
            cards.push(`
              <article class="codex-card">
                <div class="q-meta-header" style="margin-bottom:0.65rem; padding-bottom:0.5rem;">
                  <div class="q-badges-left">
                    <span class="meta-badge">Chương ${ch.id}</span>
                    <span class="meta-badge">Mục ${escapeHtml(keySec.code)}</span>
                    <span class="meta-badge">${(keySec.cards || []).length} Key FL</span>
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm" data-codex-raid="${ch.id}">Đột Kích Chương ${ch.id}</button>
                </div>
                <h4 style="font-size:1rem; font-weight:700; margin-bottom:0.6rem; color:var(--text-primary);">
                  ${escapeHtml(keySec.code)} — ${escapeHtml(keySec.title)}
                </h4>
                ${this._renderKeySectionHtml(keySec)}
              </article>
            `);
          });
          return;
        }

        (ch.cheatSheet || []).forEach((sec) => {
          if (query) {
            const inTitle = (sec.title || '').toLowerCase().includes(query) || (sec.section || '').toLowerCase().includes(query);
            const inPoints = (sec.points || []).some((p) => p.toLowerCase().includes(query));
            if (!inTitle && !inPoints) return;
          }

          cards.push(`
            <article class="codex-card">
              <div class="q-meta-header" style="margin-bottom:0.65rem; padding-bottom:0.5rem;">
                <div class="q-badges-left">
                  <span class="meta-badge">Chương ${ch.id}</span>
                  <span class="meta-badge">Mục ${escapeHtml(sec.section)}</span>
                </div>
                <button type="button" class="btn btn-ghost btn-sm" data-codex-raid="${ch.id}">Đột Kích Chương ${ch.id}</button>
              </div>
              <h4 style="font-size:1rem; font-weight:700; margin-bottom:0.6rem; color:var(--text-primary);">
                ${escapeHtml(sec.title)}
              </h4>
              <ul style="padding-left:1.15rem; display:flex; flex-direction:column; gap:0.4rem; font-size:0.88rem; color:var(--text-secondary);">
                ${(sec.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
              </ul>
            </article>
          `);
        });
      });

      contentEl.innerHTML = cards.length > 0
        ? cards.join('')
        : '<div class="codex-card">Không tìm thấy nội dung Bí Kíp Syllabus phù hợp với từ khóa tìm kiếm.</div>';

      contentEl.querySelectorAll('[data-codex-raid]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          const chId = Number(btn.getAttribute('data-codex-raid'));
          this.startChapterRaid(chId);
        });
      });
    }

    renderMasteryChart() {
      const chartEl = safeEl('mastery-chart');
      if (!chartEl) return;

      chartEl.innerHTML = this.chapters.map((ch) => {
        const mastery = this.getChapterMastery(ch.id);
        const st = this.state.chapterStats[ch.id] || { correct: 0, attempts: 0 };
        const acc = st.attempts > 0 ? Math.round((st.correct / st.attempts) * 100) : 0;
        return `
          <div>
            <div class="dq-progress-meta">
              <span><strong>Chương ${ch.id}:</strong> ${escapeHtml(ch.title)}</span>
              <span class="mono-text">Thông thạo: ${mastery}% • Chính xác: ${acc}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${mastery >= 70 ? 'fill-emerald' : 'fill-cyan'}" style="width:${mastery}%"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    renderAchievementsGrid() {
      const gridEl = safeEl('achievements-grid');
      if (!gridEl) return;

      gridEl.innerHTML = ACHIEVEMENTS_CATALOG.map((ach) => {
        const unlocked = this.state.unlockedAchievements.includes(ach.id);
        return `
          <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
            <div style="font-size:1.5rem;">${ach.icon}</div>
            <div>
              <div style="font-size:0.82rem; font-weight:700; color:var(--text-primary);">
                ${escapeHtml(ach.title)} ${unlocked ? '[ĐÃ ĐẠT]' : '[CHƯA MỞ]'}
              </div>
              <div style="font-size:0.74rem; color:var(--text-muted);">
                ${escapeHtml(ach.desc)}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // =========================================================================
    // 6. TRUNG TÂM AI OPENROUTER & BỘ SINH ĐỀ CHỐNG HỌC VẸT (#view-ai)
    // =========================================================================
    _readAIFormConfig() {
      const providerEl = safeEl('ai-provider-select');
      const modelEl = safeEl('ai-model-select');
      const filterEl = safeEl('ai-filter-free');
      const rotEl = safeEl('ai-rotation-select');
      const keysEl = safeEl('ai-keys-textarea');
      const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;

      const rawKeys = keysEl ? keysEl.value : '';
      const parsedKeys = ai && typeof ai.parseApiKeys === 'function'
        ? ai.parseApiKeys(rawKeys)
        : rawKeys.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean);

      return {
        provider: providerEl ? providerEl.value : 'openrouter',
        model: modelEl && modelEl.value ? modelEl.value : 'openrouter/free',
        filterFreeOnly: filterEl ? !!filterEl.checked : true,
        rotationStrategy: rotEl ? rotEl.value : 'failover',
        apiKeys: parsedKeys
      };
    }

    _renderAIKeysTable(keys) {
      const tbody = safeEl('ai-keys-table-body');
      if (!tbody) return;
      const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
      const cfg = ai && typeof ai.getConfig === 'function' ? ai.getConfig() : {};
      const providerLabel = (cfg.provider && cfg.provider !== 'openrouter') ? String(cfg.provider).toUpperCase() : 'AI KEY';
      const list = Array.isArray(keys) ? keys : [];

      if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-muted" style="text-align:center;">Chưa có API Key nào trong bể khóa.</td></tr>';
        return;
      }

      tbody.innerHTML = list.map((k, idx) => {
        const masked = ai && typeof ai.maskApiKey === 'function' ? ai.maskApiKey(k) : (k.slice(0, 8) + '••••' + k.slice(-4));
        return `
          <tr>
            <td data-label="#">#${idx + 1}</td>
            <td data-label="Loại"><span class="meta-badge badge-cyan">${escapeHtml(providerLabel)}</span></td>
            <td class="mono-text" data-label="Mã Key">${escapeHtml(masked)}</td>
            <td data-label="Trạng thái"><span class="meta-badge badge-emerald">Sẵn sàng</span></td>
            <td data-label="Thao tác"><button type="button" class="btn btn-sm btn-secondary" data-ai-remove-key="${idx}">Xóa</button></td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('[data-ai-remove-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const removeIdx = Number(btn.getAttribute('data-ai-remove-key'));
          if (!ai || typeof ai.getConfig !== 'function' || typeof ai.saveConfig !== 'function') return;
          const cfg = ai.getConfig();
          const nextKeys = (cfg.apiKeys || []).filter((_, i) => i !== removeIdx);
          ai.saveConfig(Object.assign({}, cfg, { apiKeys: nextKeys }));
          this.renderAIView();
          this._showToast('Đã xóa khóa khỏi bể xoay vòng.');
        });
      });
    }

    _renderAIGeneratedPreview(questionsArg = null) {
      const previewEl = safeEl('ai-generated-preview');
      if (!previewEl) return;
      const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
      const list = Array.isArray(questionsArg)
        ? questionsArg
        : (ai && typeof ai.getGeneratedQuestions === 'function' ? ai.getGeneratedQuestions() : []);

      if (!list || list.length === 0) {
        previewEl.innerHTML = '<p class="text-muted">Chưa có bộ đề AI nào được tạo trong phiên này. Bấm một trong hai nút ở trên để tạo đề mới!</p>';
        return;
      }

      const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
      list.forEach((q) => {
        const ch = Number(q && q.chapter);
        if (ch >= 1 && ch <= 6) dist[ch] = (dist[ch] || 0) + 1;
      });
      const distBadges = [1, 2, 3, 4, 5, 6]
        .filter((ch) => dist[ch] > 0)
        .map((ch) => `<span class="meta-badge badge-slate">Ch${ch}: ${dist[ch]}</span>`)
        .join('');

      const recent = list.slice(0, 8);
      previewEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.55rem;">
          <span class="meta-badge badge-emerald">Đang hiển thị ${list.length} câu hỏi AI / Biến thể mới</span>
          <button type="button" class="btn btn-sm btn-primary" id="btn-ai-launch-preview-arena">Đấu Trùm Với Bộ Câu Hỏi Này Ngay</button>
        </div>
        <div class="ai-dist-strip" aria-label="Phân bố số câu theo từng chương">
          <span class="mono-label">Phân bố chương:</span>
          ${distBadges}
        </div>
        <div style="display:flex; flex-direction:column; gap:0.65rem;">
          ${recent.map((q, idx) => `
            <div style="padding:0.75rem 0.9rem; background:var(--bg-slate-elevated); border:1px solid var(--border-subtle); border-radius:8px; font-size:0.86rem;">
              <div style="display:flex; gap:0.4rem; margin-bottom:0.35rem; flex-wrap:wrap;">
                <span class="meta-badge badge-cyan">Câu ${idx + 1} • Chương ${q.chapter || 1}</span>
                <span class="meta-badge badge-amber">${escapeHtml(q.kLevel || 'K2')}</span>
                <span class="meta-badge ${q.difficulty === 'hard' ? 'badge-rose' : 'badge-outline'}">${escapeHtml(q.difficulty === 'hard' ? 'Khó' : (q.difficulty === 'easy' ? 'Dễ' : 'Vừa'))}</span>
              </div>
              <div style="font-weight:600; color:var(--text-primary); margin-bottom:0.3rem;">${escapeHtml(q.scenario)}</div>
              <div style="color:var(--emerald-bright); font-size:0.82rem;">Đáp án: ${escapeHtml((q.options && q.options[q.correct]) || '')}</div>
            </div>
          `).join('')}
        </div>
      `;

      const launchBtn = safeEl('btn-ai-launch-preview-arena');
      if (launchBtn) {
        launchBtn.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          const chId = Number(recent[0] && recent[0].chapter) || 1;
          this.startArenaSession('chapter', chId, recent, `[AI] Đấu Trùm Bộ Đề Mới (${recent.length} câu)`);
        });
      }
    }

    renderAIView() {
      const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;
      if (!ai || typeof ai.getConfig !== 'function') return;

      const cfg = ai.getConfig();
      const providerEl = safeEl('ai-provider-select');
      const modelEl = safeEl('ai-model-select');
      const filterEl = safeEl('ai-filter-free');
      const rotEl = safeEl('ai-rotation-select');
      const keysEl = safeEl('ai-keys-textarea');

      if (providerEl) providerEl.value = cfg.provider || 'openrouter';
      if (filterEl) filterEl.checked = cfg.filterFreeOnly !== false;
      if (rotEl) rotEl.value = cfg.rotationStrategy || 'failover';
      // Keep textarea write-only so stored secret API keys are never displayed in plain text
      if (keysEl) keysEl.value = '';

      if (modelEl) {
        const curModel = cfg.model || 'openrouter/free';
        const hasOpt = Array.from(modelEl.options || []).some((o) => o.value === curModel);
        if (!hasOpt && typeof document !== 'undefined') {
          const opt = document.createElement('option');
          opt.value = curModel;
          opt.textContent = curModel;
          modelEl.appendChild(opt);
        }
        modelEl.value = curModel;
      }

      this._renderAIKeysTable(cfg.apiKeys || []);
      this._renderAIGeneratedPreview();
    }

    _bindAIEvents() {
      if (typeof document === 'undefined') return;
      const ai = typeof window !== 'undefined' ? window.CTFLAIProvider : null;

      const btnAddKey = safeEl('btn-ai-add-key');
      if (btnAddKey) {
        btnAddKey.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (!ai) return;
          const curCfg = ai.getConfig();
          const formCfg = this._readAIFormConfig();
          const mergedKeys = Array.from(new Set((curCfg.apiKeys || []).concat(formCfg.apiKeys || [])));
          const nextCfg = Object.assign({}, curCfg, formCfg, { apiKeys: mergedKeys });
          ai.saveConfig(nextCfg);
          const keysEl = safeEl('ai-keys-textarea');
          if (keysEl) keysEl.value = '';
          this._renderAIKeysTable(mergedKeys);
          this._showToast(`Đã cập nhật Bể Khóa (${mergedKeys.length} key)!`);
        });
      }

      const btnSave = safeEl('btn-ai-save-config');
      if (btnSave) {
        btnSave.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (!ai) return;
          const curCfg = ai.getConfig();
          const formCfg = this._readAIFormConfig();
          const mergedKeys = (formCfg.apiKeys && formCfg.apiKeys.length > 0)
            ? Array.from(new Set((curCfg.apiKeys || []).concat(formCfg.apiKeys)))
            : (curCfg.apiKeys || []);
          const nextCfg = Object.assign({}, curCfg, formCfg, { apiKeys: mergedKeys });
          ai.saveConfig(nextCfg);
          const keysEl = safeEl('ai-keys-textarea');
          if (keysEl) keysEl.value = '';
          this._renderAIKeysTable(mergedKeys);
          this._showToast('Đã lưu cài đặt AI!');
        });
      }

      const btnRefreshModels = safeEl('btn-ai-refresh-models');
      if (btnRefreshModels) {
        btnRefreshModels.addEventListener('click', async () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (!ai || typeof ai.fetchModels !== 'function') return;
          const formCfg = this._readAIFormConfig();
          const curCfg = ai.getConfig();
          const mergedKeys = (formCfg.apiKeys && formCfg.apiKeys.length > 0)
            ? Array.from(new Set((curCfg.apiKeys || []).concat(formCfg.apiKeys)))
            : (curCfg.apiKeys || []);
          ai.saveConfig(Object.assign({}, curCfg, formCfg, { apiKeys: mergedKeys }));
          btnRefreshModels.disabled = true;
          const statusEl = safeEl('ai-gen-status');
          if (statusEl) statusEl.textContent = '[ĐANG TẢI] Đang tải danh sách model từ ' + formCfg.provider + '...';
          try {
            const res = await ai.fetchModels(formCfg.provider, formCfg.filterFreeOnly);
            const models = Array.isArray(res) ? res : (res && Array.isArray(res.models) ? res.models : []);
            const modelEl = safeEl('ai-model-select');
            if (modelEl && models.length > 0) {
              modelEl.innerHTML = models.map((m) => `
                <option value="${escapeHtml(m.id)}">${m.isFree ? '[FREE] ' : ''}${escapeHtml(m.name || m.id)}</option>
              `).join('');
              if (models.some((m) => m.id === formCfg.model)) {
                modelEl.value = formCfg.model;
              }
            }
            if (res && res.fromFallback) {
              if (statusEl) statusEl.textContent = `[CẢNH BÁO] ${res.message || 'Đang dùng danh sách model dự phòng offline.'}`;
              this._showToast(`Mất kết nối — Đang dùng ${models.length} model dự phòng!`);
            } else {
              if (statusEl) statusEl.textContent = (res && res.message) ? `[HOÀN THÀNH] ${res.message}` : `[HOÀN THÀNH] Đã tải ${models.length} model từ ${formCfg.provider}!`;
              this._showToast(`Đã cập nhật ${models.length} model!`);
            }
          } catch (err) {
            if (statusEl) statusEl.textContent = `[CẢNH BÁO] Không tải được danh sách model: ${err.message || err}`;
          } finally {
            btnRefreshModels.disabled = false;
          }
        });
      }

      const btnTestKeys = safeEl('btn-ai-test-keys');
      if (btnTestKeys) {
        btnTestKeys.addEventListener('click', async () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (!ai || typeof ai.testAllKeys !== 'function') return;
          const formCfg = this._readAIFormConfig();
          const curCfg = ai.getConfig();
          const mergedKeys = (formCfg.apiKeys && formCfg.apiKeys.length > 0)
            ? Array.from(new Set((curCfg.apiKeys || []).concat(formCfg.apiKeys)))
            : (curCfg.apiKeys || []);
          const runCfg = Object.assign({}, curCfg, formCfg, { apiKeys: mergedKeys });
          ai.saveConfig(runCfg);
          const resultBox = safeEl('ai-test-result-box');
          if (resultBox) {
            resultBox.classList.remove('hidden');
            resultBox.innerHTML = '<span style="color:var(--cyan-bright);">[PING] Đang kiểm tra toàn bộ API Key trong bể...</span>';
          }
          btnTestKeys.disabled = true;
          try {
            const res = await ai.testAllKeys(runCfg);
            if (resultBox) {
              const detailsHtml = (res.details || []).map((d) => `
                <tr>
                  <td data-label="#">#${Number(d.index) + 1}</td>
                  <td class="mono-text" data-label="Khóa">${escapeHtml(d.key_masked || '')}</td>
                  <td data-label="Trạng thái"><span class="meta-badge ${d.status === 'active' || d.status === 'ok' ? 'badge-emerald' : 'badge-rose'}">${escapeHtml(d.status)}</span></td>
                  <td class="mono-text" data-label="Độ trễ">${d.duration_ms || 0} ms</td>
                  <td data-label="Chi tiết">${escapeHtml(d.message || '')}</td>
                </tr>
              `).join('');
              resultBox.innerHTML = `
                <div style="font-weight:700; margin-bottom:0.5rem; color:${res.success ? 'var(--emerald-bright)' : 'var(--rose-bright)'};">
                  ${escapeHtml(res.message || '')} (${res.active_keys || 0}/${res.total_keys || 0} key hoạt động)
                </div>
                <div class="ai-keys-table-wrap">
                  <table class="tactical-table ai-keys-table" style="width:100%; font-size:0.82rem;">
                    <thead><tr><th>#</th><th>Khóa</th><th>Trạng thái</th><th>Độ trễ</th><th>Chi tiết</th></tr></thead>
                    <tbody>${detailsHtml}</tbody>
                  </table>
                </div>
              `;
            }
          } catch (err) {
            if (resultBox) {
              resultBox.innerHTML = `<span style="color:var(--rose-bright);">[LỖI] Lỗi kiểm tra kết nối: ${escapeHtml(err.message || err)}</span>`;
            }
          } finally {
            btnTestKeys.disabled = false;
          }
        });
      }

      const btnGenNow = safeEl('btn-ai-generate-now');
      if (btnGenNow) {
        btnGenNow.addEventListener('click', async () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (!ai || typeof ai.generateQuestionsFromSyllabus !== 'function') return;
          const formCfg = this._readAIFormConfig();
          const curCfg = ai.getConfig();
          const mergedKeys = (formCfg.apiKeys && formCfg.apiKeys.length > 0)
            ? Array.from(new Set((curCfg.apiKeys || []).concat(formCfg.apiKeys)))
            : (curCfg.apiKeys || []);
          ai.saveConfig(Object.assign({}, curCfg, formCfg, { apiKeys: mergedKeys }));

          const chVal = (safeEl('ai-gen-chapter') && safeEl('ai-gen-chapter').value) || 'all';
          const chapterId = chVal === 'all' ? 'all' : Number(chVal);
          const kLevel = (safeEl('ai-gen-klevel') && safeEl('ai-gen-klevel').value) || 'mixed';
          const difficulty = (safeEl('ai-gen-difficulty') && safeEl('ai-gen-difficulty').value) || 'hard';
          const count = Number((safeEl('ai-gen-count') && safeEl('ai-gen-count').value) || 10);
          const statusEl = safeEl('ai-gen-status');

          btnGenNow.disabled = true;
          if (statusEl) statusEl.textContent = `[AI] (${formCfg.model}) đang đọc Giáo trình ISTQB Tiếng Việt và soạn ${count} câu hỏi (${difficulty})...`;

          try {
            const aiRes = await ai.generateQuestionsFromSyllabus({ chapterId, count, kLevel, difficulty });
            const generated = Array.isArray(aiRes) ? aiRes : (aiRes && Array.isArray(aiRes.questions) ? aiRes.questions : []);
            this._loadDataPools();
            if (statusEl) statusEl.textContent = (aiRes && aiRes.message) ? `[HOÀN THÀNH] ${aiRes.message}` : `[HOÀN THÀNH] Đã soạn xong ${generated.length} câu hỏi mới tinh từ Giáo trình!`;
            this._renderAIGeneratedPreview(generated);
            this._showToast(`[HOÀN THÀNH] AI đã soạn xong ${generated.length} câu hỏi đúng chương!`);

            if (count >= 40) {
              this.switchView('exam');
              this.startMockExam(true, generated, {
                enforceMatrix: chapterId === 'all',
                difficulty,
                examTitle: chapterId === 'all'
                  ? 'Đề AI Chuẩn Ma Trận (40 Câu)'
                  : `Đề AI Chuyên Đề Chương ${chapterId} (${generated.length} Câu)`
              });
            } else if (generated.length > 0) {
              const targetCh = chapterId === 'all' ? (generated[0].chapter || 1) : chapterId;
              this.startArenaSession('chapter', targetCh, generated, `[AI] Đấu Trùm Đề Mới (${generated.length} câu)`);
            }
          } catch (err) {
            const plan = typeof ai.computeChapterPlan === 'function' ? ai.computeChapterPlan(count, chapterId) : null;
            let offlineQs = [];
            if (plan && typeof ai.rebalanceQuestionsToPlan === 'function') {
              const seed = (chapterId === 'all' || chapterId === 4 || chapterId === 5)
                ? ai.generateDynamicK3Questions(Math.min(20, count), chapterId === 'all' ? null : chapterId)
                : [];
              offlineQs = ai.rebalanceQuestionsToPlan(seed, plan, this.questions, { preferredDifficulty: difficulty }).questions;
            } else {
              offlineQs = shuffleArray(this.questions.filter((q) => chapterId === 'all' || q.chapter === chapterId)).slice(0, count).map(_permuteQuestionOptions);
            }
            if (statusEl) statusEl.textContent = `[CẢNH BÁO] ${err.message || 'Lỗi gọi AI'}. Đã chuyển sang bộ câu hỏi Offline đúng phân bố chương!`;
            this._renderAIGeneratedPreview(offlineQs);
          } finally {
            btnGenNow.disabled = false;
          }
        });
      }

      const btnDynK3 = safeEl('btn-dynamic-k3-now');
      if (btnDynK3) {
        btnDynK3.addEventListener('click', () => {
          if (window.CTFLSound) window.CTFLSound.click();
          if (!ai || typeof ai.generateDynamicK3Questions !== 'function') return;
          const chVal = (safeEl('ai-gen-chapter') && safeEl('ai-gen-chapter').value) || 'all';
          const chapterFilter = chVal === 'all' ? null : Number(chVal);
          const difficulty = (safeEl('ai-gen-difficulty') && safeEl('ai-gen-difficulty').value) || 'hard';
          const count = Number((safeEl('ai-gen-count') && safeEl('ai-gen-count').value) || 10);
          const dynQs = ai.generateDynamicK3Questions(Math.min(30, count), chapterFilter);

          if (count >= 40) {
            const k3Ch4 = ai.generateDynamicK3Questions(8, 4);
            const k3Ch5 = ai.generateDynamicK3Questions(5, 5);
            const seed = k3Ch4.concat(k3Ch5);
            const statusEl = safeEl('ai-gen-status');
            if (statusEl) statusEl.textContent = `[K3 + MA TRẬN] Đã ghép biến thể toán K3 Ch4/Ch5 vào đề thi 40 câu chuẩn 8/6/4/11/9/2!`;
            this._renderAIGeneratedPreview(seed);
            this.switchView('exam');
            this.startMockExam(true, seed, {
              enforceMatrix: true,
              difficulty,
              examTitle: 'Đề Chuẩn Ma Trận + Biến Thể K3'
            });
          } else {
            const statusEl = safeEl('ai-gen-status');
            if (statusEl) statusEl.textContent = `[K3] Đã tạo tức thì ${dynQs.length} câu hỏi toán K3 số liệu mới tinh (đảo cả A/B/C/D)!`;
            this._renderAIGeneratedPreview(dynQs);
            this.startArenaSession('k3', chapterFilter || 4, dynQs, `[K3] Đấu Trùm Biến Thể Toán (${dynQs.length} câu mới)`);
          }
        });
      }
    }
  }

  function bootstrap() {
    const app = new CTFLGameApp();
    if (typeof window !== 'undefined') {
      window.CTFLApp = app;
      window.CTFL_RANKS = RANKS;
      window.CTFL_ACHIEVEMENTS = ACHIEVEMENTS;
      window.CTFL_DAILY_QUESTS = DAILY_QUESTS;
    }
    app.init();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
      bootstrap();
    }
  }
})();
