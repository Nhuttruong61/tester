/**
 * CTFL Bug Hunter 3D — Full-Screen Game Study Focus Stage & Quest Map
 * Exports: window.CTFLMobileStudyStage
 */
(function () {
  'use strict';

  function el(id) {
    return (typeof document !== 'undefined' && document.getElementById) ? document.getElementById(id) : null;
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

  function permuteOptions(q) {
    if (!q || !Array.isArray(q.options) || q.options.length < 2) return q;
    if (typeof window !== 'undefined' && window.CTFLAIProvider && typeof window.CTFLAIProvider.shuffleQuestionOptions === 'function') {
      return window.CTFLAIProvider.shuffleQuestionOptions(q);
    }
    return q;
  }

  function wrapTablesForScroll(html) {
    if (!html || typeof html !== 'string') return '';
    return html
      .replace(/<table\b/gi, '<div class="sfs-table-scroll"><table')
      .replace(/<\/table>/gi, '</table></div>');
  }

  function splitFullHtmlIntoSteps(html, secCode, secTitle) {
    if (!html) return [];
    const cleaned = wrapTablesForScroll(html);
    const parts = cleaned.split(/(?=<h4\b[^>]*>)/i).map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1) {
      return [{
        kind: 'full',
        label: `Bản Full ${secCode}`,
        title: secTitle,
        html: cleaned
      }];
    }
    return parts.map((chunk, idx) => {
      const m = chunk.match(/<h4\b[^>]*>([\s\S]*?)<\/h4>/i);
      const heading = m ? m[1].replace(/<[^>]+>/g, '').trim() : `Phần ${idx + 1}`;
      return {
        kind: 'full',
        label: `Full ${idx + 1}/${parts.length}`,
        title: heading,
        html: chunk
      };
    });
  }

  const stage = {
    isOpen: false,
    chapterId: 1,
    sectionCode: '',
    sectionTitle: '',
    textMode: 'key',   // 'key' | 'full'
    layoutMode: 'card', // 'card' | 'scroll'
    steps: [],
    stepIndex: 0,
    aiDrawerOpen: false,
    miniBattleHandle: null,
    _bound: false,
    _touchStartX: 0,
    _touchStartY: 0,
    _touchIgnored: false,

    _getApp() {
      return (typeof window !== 'undefined' && window.CTFLApp) ? window.CTFLApp : null;
    },

    _destroyMiniBattle() {
      if (this.miniBattleHandle && typeof this.miniBattleHandle.destroy === 'function') {
        try {
          this.miniBattleHandle.destroy();
        } catch (_) {}
      }
      this.miniBattleHandle = null;
    },

    _getChapterSections(chapterId) {
      const app = this._getApp();
      const chId = Number(chapterId) || 1;
      const fullSyl = (typeof window !== 'undefined') ? window.CTFL_FULL_SYLLABUS_VI : null;
      const fullCh = fullSyl && typeof fullSyl.getChapter === 'function' ? fullSyl.getChapter(chId) : null;
      if (fullCh && Array.isArray(fullCh.sections) && fullCh.sections.length > 0) {
        return fullCh.sections.map((s) => ({ code: s.code, title: s.title || '' }));
      }
      const ch = app && Array.isArray(app.chapters) ? app.chapters.find((c) => c.id === chId) : null;
      return (ch && Array.isArray(ch.cheatSheet))
        ? ch.cheatSheet.map((s) => ({ code: s.section, title: s.title || '' }))
        : [];
    },

    _resolveSectionData(chapterId, sectionCode) {
      const app = this._getApp();
      const chId = Number(chapterId) || 1;
      const ch = app && Array.isArray(app.chapters) ? app.chapters.find((c) => c.id === chId) : null;
      const fullSyl = (typeof window !== 'undefined') ? window.CTFL_FULL_SYLLABUS_VI : null;
      const keySyl = (typeof window !== 'undefined') ? window.CTFL_SYLLABUS_KEY_VI : null;

      const fs = fullSyl && typeof fullSyl.getSection === 'function' ? fullSyl.getSection(chId, sectionCode) : null;
      const kd = keySyl && typeof keySyl.getSection === 'function' ? keySyl.getSection(sectionCode) : null;
      const cs = ch && Array.isArray(ch.cheatSheet) ? ch.cheatSheet.find((c) => c.section === sectionCode) : null;

      const chQuestions = app && Array.isArray(app.questions) ? app.questions.filter((q) => q.chapter === chId) : [];
      const chFlashcards = app && Array.isArray(app.flashcards) ? app.flashcards.filter((f) => f.chapter === chId) : [];

      const matchQs = chQuestions.filter((q) => q.section && (q.section === sectionCode || q.section.startsWith(sectionCode) || sectionCode.startsWith(q.section)));
      const matchFc = chFlashcards.find((f) => f.section && (f.section === sectionCode || f.section.startsWith(sectionCode) || sectionCode.startsWith(f.section))) || chFlashcards[0] || null;
      const picked = (app && typeof app.pickStudySectionQuestions === 'function')
        ? app.pickStudySectionQuestions(chId, sectionCode)
        : null;
      const primaryQ = (picked && picked.sampleQ) ? picked.sampleQ : (matchQs[0] || chQuestions[0] || null);
      const battleQs = (picked && Array.isArray(picked.battleQs) && picked.battleQs.length > 0)
        ? picked.battleQs
        : (matchQs.length > 0 ? matchQs : (primaryQ ? [primaryQ] : [])).slice(0, 3).map(permuteOptions);

      return {
        ch,
        code: sectionCode,
        title: (fs && fs.title) || (kd && kd.title) || (cs && cs.title) || `Mục ${sectionCode}`,
        html: (fs && fs.html) || '',
        keyData: kd,
        points: (cs && Array.isArray(cs.points)) ? cs.points : [],
        matchFc,
        primaryQ,
        battleQs
      };
    },

    _renderFlCardHtml(card) {
      if (!card) return '';
      const kClass = String(card.kLevel || 'K1').toLowerCase();
      const keysHtml = Array.isArray(card.keys) && card.keys.length > 0
        ? `<ul class="key-list">${card.keys.map((item) => `<li><span class="key-term">${escapeHtml(item.term)}:</span> <span class="key-desc">${escapeHtml(item.desc)}</span></li>`).join('')}</ul>`
        : '';
      const isPairTable = card.table && Array.isArray(card.table.headers) && card.table.headers.length === 2 && /lợi ích|benefits/i.test(String(card.table.headers[0] || ''));
      const tableHtml = card.table && Array.isArray(card.table.headers) && Array.isArray(card.table.rows)
        ? `<div class="key-table-wrap"><table class="key-table" data-cols="${card.table.headers.length}" data-mobile-layout="${isPairTable ? 'pair-list' : 'keyed-list'}"><thead><tr>${card.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${card.table.rows.map((row) => `<tr>${row.map((cell, cIdx) => `<td data-label="${escapeHtml(card.table.headers[cIdx] || '')}">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
        : '';
      const formulaHtml = card.formula
        ? `<div class="key-formula-box"><strong>CÔNG THỨC &amp; QUY TẮC:</strong>\n${escapeHtml(card.formula)}</div>`
        : '';
      const trapHtml = Array.isArray(card.traps) && card.traps.length > 0
        ? `<div class="key-trap-box">${card.traps.map((t) => `<div><span class="key-trap-badge">BẪY ĐỀ THI</span> ${escapeHtml(t)}</div>`).join('')}</div>`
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
    },

    _buildSteps(data) {
      const steps = [];
      const hasKeyCards = data.keyData && Array.isArray(data.keyData.cards) && data.keyData.cards.length > 0;

      if (this.textMode === 'full' && data.html) {
        const fullSteps = splitFullHtmlIntoSteps(data.html, data.code, data.title);
        fullSteps.forEach((s) => steps.push(s));
      } else if (hasKeyCards) {
        data.keyData.cards.forEach((card, idx) => {
          steps.push({
            kind: 'key',
            label: card.fl || `Key ${idx + 1}`,
            title: card.title,
            oneLiner: idx === 0 ? (data.keyData.oneLiner || '') : '',
            card,
            fullHtml: idx === data.keyData.cards.length - 1 ? data.html : ''
          });
        });
      } else if (data.html) {
        const fullSteps = splitFullHtmlIntoSteps(data.html, data.code, data.title);
        fullSteps.forEach((s) => steps.push(s));
      } else if (data.points.length > 0) {
        steps.push({
          kind: 'summary',
          label: `Tóm tắt ${data.code}`,
          title: data.title,
          points: data.points
        });
      }

      if (data.matchFc || data.primaryQ) {
        steps.push({
          kind: 'practice',
          label: 'Ví dụ & Mẹo',
          title: 'Khẩu Quyết & Bài Tập Mẫu',
          fc: data.matchFc,
          question: data.primaryQ ? permuteOptions(data.primaryQ) : null
        });
      }

      steps.push({
        kind: 'battle',
        label: 'Đấu Quái',
        title: `Vượt Ải Mục ${data.code}`,
        battleQs: data.battleQs
      });

      return steps;
    },

    _bindChromeEvents() {
      if (this._bound || typeof document === 'undefined') return;
      this._bound = true;

      const btnBack = el('sfs-btn-back');
      if (btnBack) btnBack.addEventListener('click', () => this.close());

      const btnPrev = el('sfs-btn-prev');
      if (btnPrev) btnPrev.addEventListener('click', () => this.prevStep());

      const btnNext = el('sfs-btn-next');
      if (btnNext) btnNext.addEventListener('click', () => this.nextStep());

      const btnText = el('sfs-btn-textmode');
      if (btnText) {
        btnText.addEventListener('click', () => {
          if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
          this.textMode = this.textMode === 'key' ? 'full' : 'key';
          const data = this._resolveSectionData(this.chapterId, this.sectionCode);
          this.steps = this._buildSteps(data);
          this.stepIndex = 0;
          this.render();
        });
      }

      const btnLayout = el('sfs-btn-layout');
      if (btnLayout) {
        btnLayout.addEventListener('click', () => {
          if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
          this.layoutMode = this.layoutMode === 'card' ? 'scroll' : 'card';
          this.render();
        });
      }

      const btnAi = el('sfs-btn-ai');
      if (btnAi) {
        btnAi.addEventListener('click', () => {
          if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
          this.aiDrawerOpen = !this.aiDrawerOpen;
          this.render();
        });
      }

      // Swipe navigation inside #sfs-body (skipped when interacting with scrollable tables)
      const bodyEl = el('sfs-body');
      if (bodyEl && typeof bodyEl.addEventListener === 'function') {
        bodyEl.addEventListener('touchstart', (e) => {
          if (!this.isOpen || this.layoutMode !== 'card' || !e.touches || !e.touches[0]) return;
          const t = e.target;
          if (t && typeof t.closest === 'function' && t.closest('.key-table-wrap, .sfs-table-scroll, table, .mini-battle-canvas, input, select, textarea, button.mini-q-opt')) {
            this._touchIgnored = true;
            return;
          }
          this._touchIgnored = false;
          this._touchStartX = e.touches[0].clientX;
          this._touchStartY = e.touches[0].clientY;
        }, { passive: true });

        bodyEl.addEventListener('touchend', (e) => {
          if (!this.isOpen || this.layoutMode !== 'card' || this._touchIgnored || !e.changedTouches || !e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - this._touchStartX;
          const dy = e.changedTouches[0].clientY - this._touchStartY;
          if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
            if (dx < 0 && this.stepIndex < this.steps.length - 1) {
              this.nextStep();
            } else if (dx > 0 && this.stepIndex > 0) {
              this.prevStep();
            }
          }
        }, { passive: true });
      }

      // Arrow keys inside focus stage
      document.addEventListener('keydown', (e) => {
        if (!this.isOpen || !e) return;
        const tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        if (e.key === 'ArrowRight' && this.layoutMode === 'card') {
          if (this.stepIndex < this.steps.length - 1) this.nextStep();
        } else if (e.key === 'ArrowLeft' && this.layoutMode === 'card') {
          if (this.stepIndex > 0) this.prevStep();
        }
      });
    },

    openSection(chapterId, sectionCode, initialTextMode = null) {
      this._bindChromeEvents();
      const app = this._getApp();
      this.chapterId = Number(chapterId) || (app ? Number(app.studyChapter) : 1) || 1;
      this.sectionCode = String(sectionCode || '');
      if (initialTextMode === 'key' || initialTextMode === 'full') {
        this.textMode = initialTextMode;
      } else if (app && app.studyTextMode === 'full') {
        this.textMode = 'full';
      } else {
        this.textMode = 'key';
      }
      this.layoutMode = 'card';
      this.aiDrawerOpen = false;
      this.stepIndex = 0;

      const data = this._resolveSectionData(this.chapterId, this.sectionCode);
      this.sectionTitle = data.title;
      this.steps = this._buildSteps(data);
      this.isOpen = true;

      const root = el('study-focus-stage');
      if (root && root.classList) root.classList.remove('hidden');
      if (typeof document !== 'undefined' && document.body && document.body.classList) {
        document.body.classList.add('mobile-focus-mode');
      }
      this.render();
      if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
    },

    close() {
      this._destroyMiniBattle();
      this.isOpen = false;
      this.aiDrawerOpen = false;
      const root = el('study-focus-stage');
      if (root && root.classList) root.classList.add('hidden');
      if (typeof document !== 'undefined' && document.body && document.body.classList) {
        document.body.classList.remove('mobile-focus-mode');
      }
      const app = this._getApp();
      if (app && typeof app.renderStudyView === 'function') {
        app.renderStudyView();
      }
    },

    prevStep() {
      if (this.stepIndex > 0) {
        this.stepIndex--;
        if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
        this.render();
      }
    },

    nextStep() {
      if (this.layoutMode === 'scroll' || this.stepIndex >= this.steps.length - 1) {
        this.completeCurrentSection();
        return;
      }
      this.stepIndex++;
      if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
      this.render();
    },

    completeCurrentSection() {
      const app = this._getApp();
      const secKey = `${this.chapterId}_${this.sectionCode}`;
      let newlyEarned = false;
      if (app && app.state) {
        app.state.studiedSections = app.state.studiedSections || {};
        if (!app.state.studiedSections[secKey]) {
          app.state.studiedSections[secKey] = true;
          newlyEarned = true;
          if (typeof app.addXP === 'function') app.addXP(25);
          if (typeof window !== 'undefined' && window.CTFLParticles && typeof window.CTFLParticles.comboBurst === 'function') {
            window.CTFLParticles.comboBurst(2);
          }
          if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.correct(2);
          if (typeof app._showToast === 'function') {
            app._showToast(`[HOÀN THÀNH ẢI] Mục ${this.sectionCode} • +25 XP!`);
          }
        } else if (typeof window !== 'undefined' && window.CTFLSound) {
          window.CTFLSound.click();
        }
        if (typeof app.saveState === 'function') app.saveState();
        if (typeof app.updateHUD === 'function') app.updateHUD();
      }

      const list = this._getChapterSections(this.chapterId);
      const curIdx = list.findIndex((s) => s.code === this.sectionCode);
      const nextSec = curIdx >= 0 && curIdx < list.length - 1 ? list[curIdx + 1] : null;
      this.renderCompleteState(nextSec, newlyEarned);
    },

    renderCompleteState(nextSec, newlyEarned) {
      this._destroyMiniBattle();
      const bodyEl = el('sfs-body');
      if (!bodyEl) return;
      const app = this._getApp();
      const chId = this.chapterId;

      bodyEl.innerHTML = `
        <div class="sfs-stage-inner">
          <div class="sfs-complete-banner">
            <span class="sfs-step-tag">${newlyEarned ? '+25 XP MỚI' : 'ĐÃ HOÀN THÀNH'}</span>
            <h3 style="margin:0.2rem 0;font-family:var(--font-display);font-size:1.3rem;">Đã chinh phục Mục ${escapeHtml(this.sectionCode)}!</h3>
            <p class="section-hint" style="margin:0;">${escapeHtml(this.sectionTitle)}</p>
            <div class="sfs-complete-actions" style="margin-top:0.65rem;">
              ${nextSec
                ? `<button id="sfs-go-next-sec" type="button" class="btn btn-primary">Sang Ải ${escapeHtml(nextSec.code)} →</button>`
                : `<button id="sfs-go-boss" type="button" class="btn btn-primary">Đánh Trùm Chương ${chId}</button>`}
              <button id="sfs-go-map" type="button" class="btn btn-secondary">Về Bản Đồ Chương</button>
            </div>
          </div>
        </div>
      `;

      const nextBtn = el('sfs-go-next-sec');
      if (nextBtn && nextSec) {
        nextBtn.addEventListener('click', () => this.openSection(chId, nextSec.code, this.textMode));
      }
      const bossBtn = el('sfs-go-boss');
      if (bossBtn && app && typeof app.startChapterRaid === 'function') {
        bossBtn.addEventListener('click', () => {
          this.close();
          app.startChapterRaid(chId);
        });
      }
      const mapBtn = el('sfs-go-map');
      if (mapBtn) mapBtn.addEventListener('click', () => this.close());
    },

    _renderAiDrawerHtml() {
      if (!this.aiDrawerOpen) return '';
      return `
        <div class="sfs-ai-drawer">
          <div class="sfs-ai-drawer-head">
            <strong style="font-size:0.86rem;color:var(--cyan-bright);">Trợ Lý AI — Mục ${escapeHtml(this.sectionCode)}</strong>
            <button id="sfs-ai-close" type="button" class="btn btn-ghost btn-sm">✕</button>
          </div>
          <div class="sfs-ai-actions">
            <button id="sfs-ai-tutor" type="button" class="btn btn-secondary btn-sm">Hỏi Gia Sư AI</button>
            <button id="sfs-ai-quiz" type="button" class="btn btn-primary btn-sm">Tạo Câu Hỏi Mới</button>
          </div>
          <div id="sfs-ai-output" style="font-size:0.86rem;line-height:1.55;color:var(--text-secondary);"></div>
        </div>
      `;
    },

    _bindAiDrawer() {
      const closeBtn = el('sfs-ai-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          this.aiDrawerOpen = false;
          this.render();
        });
      }
      const outEl = el('sfs-ai-output');
      const ai = (typeof window !== 'undefined') ? window.CTFLAIProvider : null;
      const app = this._getApp();

      const tutorBtn = el('sfs-ai-tutor');
      if (tutorBtn && outEl && ai) {
        tutorBtn.addEventListener('click', async () => {
          outEl.innerHTML = '<span style="color:var(--cyan-bright);">Đang phân tích mục này...</span>';
          try {
            const reply = await ai.askSyllabusTutor({
              chapterId: this.chapterId,
              sectionCode: this.sectionCode,
              questionText: `Tóm tắt trọng tâm dễ hiểu và bẫy đề thi của Mục ${this.sectionCode} (${this.sectionTitle}).`
            });
            const text = (reply && typeof reply === 'object') ? (reply.answer || reply.message || '') : String(reply || '');
            outEl.innerHTML = `<div style="white-space:pre-wrap;color:var(--text-primary);">${escapeHtml(text)}</div>`;
          } catch (err) {
            outEl.innerHTML = `<span style="color:var(--rose-bright);">${escapeHtml(err.message || 'Chưa có API Key AI.')}</span>`;
          }
        });
      }

      const quizBtn = el('sfs-ai-quiz');
      if (quizBtn && outEl && ai) {
        quizBtn.addEventListener('click', async () => {
          outEl.innerHTML = '<span style="color:var(--cyan-bright);">Đang tạo câu hỏi mới...</span>';
          try {
            const cfg = typeof ai.getConfig === 'function' ? ai.getConfig() : {};
            let qs = [];
            if (Array.isArray(cfg.apiKeys) && cfg.apiKeys.length > 0) {
              const res = await ai.generateQuestionsFromSyllabus({ chapterId: this.chapterId, sectionCode: this.sectionCode, count: 2, kLevel: 'mixed' });
              qs = Array.isArray(res) ? res : (res && Array.isArray(res.questions) ? res.questions : []);
            } else {
              qs = ai.generateDynamicK3Questions(2, this.chapterId);
            }
            const q0 = qs[0] ? permuteOptions(qs[0]) : null;
            if (!q0) {
              outEl.textContent = 'Không tạo được câu hỏi mới.';
              return;
            }
            outEl.innerHTML = `
              <div style="font-weight:700;color:var(--text-primary);margin-bottom:0.4rem;">${escapeHtml(q0.scenario)}</div>
              <div style="display:flex;flex-direction:column;gap:0.35rem;">
                ${q0.options.map((opt, i) => `<button type="button" class="option-btn" data-sfs-ai-opt="${i}">${escapeHtml(opt)}</button>`).join('')}
              </div>
              <div id="sfs-ai-exp" class="hidden" style="margin-top:0.45rem;color:var(--amber-bright);"></div>
            `;
            outEl.querySelectorAll('[data-sfs-ai-opt]').forEach((b) => {
              b.addEventListener('click', () => {
                const pick = Number(b.getAttribute('data-sfs-ai-opt'));
                const ok = pick === q0.correct;
                outEl.querySelectorAll('[data-sfs-ai-opt]').forEach((x) => {
                  x.disabled = true;
                  const idx = Number(x.getAttribute('data-sfs-ai-opt'));
                  if (idx === q0.correct) x.classList.add('correct');
                  else if (idx === pick && !ok) x.classList.add('wrong');
                });
                const exp = el('sfs-ai-exp');
                if (exp) {
                  exp.classList.remove('hidden');
                  exp.textContent = `${ok ? '[CHÍNH XÁC] +20 XP' : '[SAI]'} — ${q0.explanation || ''}`;
                }
                if (ok && app && typeof app.addXP === 'function') app.addXP(20);
                if (typeof window !== 'undefined' && window.CTFLSound) {
                  ok ? window.CTFLSound.correct(1) : window.CTFLSound.wrong();
                }
              });
            });
          } catch (err) {
            outEl.innerHTML = `<span style="color:var(--rose-bright);">${escapeHtml(err.message || 'Lỗi tạo câu hỏi AI.')}</span>`;
          }
        });
      }
    },

    _renderPracticeStepHtml(step) {
      const hookHtml = step.fc ? `
        <div class="study-note-box">
          <strong style="color:var(--text-primary);">Khẩu quyết nhớ nhanh (${escapeHtml(step.fc.term)}):</strong>
          <div style="color:var(--text-secondary);margin-top:0.25rem;line-height:1.55;">${escapeHtml(step.fc.memoryHook)}</div>
        </div>` : '';
      const q = step.question;
      if (!q) return hookHtml;
      const letters = ['A', 'B', 'C', 'D'];
      return `
        ${hookHtml}
        <div class="study-example-box" id="sfs-example-box" style="margin-top:0.25rem;">
          <div style="font-family:var(--font-mono);font-size:0.74rem;font-weight:700;color:var(--cyan-bright);margin-bottom:0.35rem;">
            BÀI TẬP MẪU (${escapeHtml(q.kLevel || 'K2')}${q.difficulty === 'hard' ? ' • Khó/Bẫy' : (q.difficulty === 'easy' ? ' • Cơ bản' : ' • Chuẩn ISTQB')}${q.lo ? ` • ${escapeHtml(q.lo)}` : ''})
          </div>
          <p style="font-size:0.95rem;font-weight:600;color:var(--text-primary);margin-bottom:0.5rem;line-height:1.5;white-space:pre-line;">
            ${escapeHtml(q.scenario)}
          </p>
          <div class="study-example-options" data-ex-correct="${Number(q.correct) || 0}">
            ${(q.options || []).map((opt, idx) => `
              <button type="button" class="mini-q-opt" data-sfs-ex-opt="${idx}">
                <span class="mini-q-letter">${letters[idx] || idx + 1}</span>
                <span class="mini-q-text">${escapeHtml(String(opt || '').replace(/^[A-Da-d][\.\)\:]\s*/, ''))}</span>
              </button>
            `).join('')}
          </div>
          <div id="sfs-ex-sol" class="study-example-solution hidden">
            <div style="color:var(--emerald-bright);font-weight:700;font-size:0.86rem;margin-bottom:0.25rem;">
              Đáp án đúng: ${escapeHtml((q.options && q.options[q.correct]) || '')}
            </div>
            <div style="font-size:0.86rem;color:var(--text-secondary);line-height:1.55;">${escapeHtml(q.explanation || '')}</div>
            ${q.source ? `<div class="exam-source-note">Nguồn: ${escapeHtml(q.source)}</div>` : ''}
          </div>
        </div>
      `;
    },

    _bindPracticeStep(container) {
      if (!container) return;
      const box = container.querySelector('#sfs-example-box');
      if (!box) return;
      const optsWrap = box.querySelector('.study-example-options');
      const sol = box.querySelector('#sfs-ex-sol');
      if (!optsWrap || !sol) return;
      const correct = Number(optsWrap.getAttribute('data-ex-correct'));
      const btns = box.querySelectorAll('[data-sfs-ex-opt]');
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const pick = Number(btn.getAttribute('data-sfs-ex-opt'));
          const ok = pick === correct;
          btns.forEach((b) => {
            b.disabled = true;
            const i = Number(b.getAttribute('data-sfs-ex-opt'));
            if (i === pick) b.classList.add('is-selected');
            if (i === correct) b.classList.add('is-correct');
            else if (i === pick) b.classList.add('is-wrong');
            else b.classList.add('is-muted');
          });
          sol.classList.remove('hidden');
          if (typeof window !== 'undefined' && window.CTFLSound) {
            ok ? window.CTFLSound.correct(1) : window.CTFLSound.wrong();
          }
        });
      });
    },

    _mountBattleStep(container, step) {
      const mount = container.querySelector('#sfs-mini-battle-mount');
      if (!mount) return;
      const app = this._getApp();
      const secKey = `${this.chapterId}_${this.sectionCode}`;
      if (typeof window !== 'undefined' && window.CTFLBattleStage && typeof window.CTFLBattleStage.renderMiniLessonBattle === 'function') {
        const launch = (qsList) => {
          this._destroyMiniBattle();
          this.miniBattleHandle = window.CTFLBattleStage.renderMiniLessonBattle(mount, {
            chapterId: this.chapterId,
            sectionCode: this.sectionCode,
            sectionTitle: this.sectionTitle,
            questions: qsList,
            onComplete: () => {
              if (app && app.state) {
                app.state.studiedSections = app.state.studiedSections || {};
                if (!app.state.studiedSections[secKey]) {
                  app.state.studiedSections[secKey] = true;
                  if (typeof app.addXP === 'function') app.addXP(35);
                  if (typeof app.saveState === 'function') app.saveState();
                  if (typeof app.updateHUD === 'function') app.updateHUD();
                  if (typeof app._showToast === 'function') {
                    app._showToast(`[CHIẾN THẮNG] Vượt Ải Mục ${this.sectionCode}! +35 XP`);
                  }
                }
              }
            },
            onReplay: () => {
              const fresh = (app && typeof app.pickStudySectionQuestions === 'function')
                ? app.pickStudySectionQuestions(this.chapterId, this.sectionCode).battleQs
                : qsList;
              launch(fresh);
            }
          });
        };
        launch(step.battleQs);
      }
    },

    render() {
      this._destroyMiniBattle();
      const badgeEl = el('sfs-badge');
      const titleEl = el('sfs-title');
      const btnText = el('sfs-btn-textmode');
      const btnLayout = el('sfs-btn-layout');
      const btnAi = el('sfs-btn-ai');
      const stepBarEl = el('sfs-step-bar');
      const bodyEl = el('sfs-body');
      const btnPrev = el('sfs-btn-prev');
      const btnNext = el('sfs-btn-next');
      const counterEl = el('sfs-step-counter');

      if (badgeEl) badgeEl.textContent = `CHƯƠNG ${this.chapterId} • MỤC ${this.sectionCode}`;
      if (titleEl) titleEl.textContent = this.sectionTitle;
      if (btnText) {
        btnText.textContent = this.textMode === 'full' ? 'Full' : 'Key';
        if (btnText.classList) btnText.classList.toggle('is-active', this.textMode === 'full');
      }
      if (btnLayout) {
        btnLayout.textContent = this.layoutMode === 'scroll' ? 'Liền' : 'Thẻ';
        if (btnLayout.classList) btnLayout.classList.toggle('is-active', this.layoutMode === 'scroll');
      }
      if (btnAi && btnAi.classList) btnAi.classList.toggle('is-active', this.aiDrawerOpen);

      const total = Math.max(1, this.steps.length);
      const curIdx = Math.min(Math.max(0, this.stepIndex), total - 1);
      this.stepIndex = curIdx;

      if (stepBarEl) {
        stepBarEl.innerHTML = this.layoutMode === 'card'
          ? this.steps.map((s, idx) => {
            const cls = idx < curIdx ? 'sfs-seg is-done' : (idx === curIdx ? 'sfs-seg is-current' : 'sfs-seg');
            return `<button type="button" class="${cls}" data-sfs-jump="${idx}" aria-label="Thẻ ${idx + 1}: ${escapeHtml(s.label)}"></button>`;
          }).join('')
          : `<button type="button" class="sfs-seg is-current" aria-label="Chế độ đọc liền mạch"></button>`;
        if (typeof stepBarEl.querySelectorAll === 'function') {
          stepBarEl.querySelectorAll('[data-sfs-jump]').forEach((seg) => {
            seg.addEventListener('click', () => {
              this.stepIndex = Number(seg.getAttribute('data-sfs-jump')) || 0;
              this.render();
            });
          });
        }
      }

      if (bodyEl) {
        const aiHtml = this._renderAiDrawerHtml();
        if (this.layoutMode === 'scroll') {
          const allHtml = this.steps.map((s) => {
            if (s.kind === 'key') {
              return (s.oneLiner ? `<div class="key-oneliner"><strong>Chốt nhanh:</strong> ${escapeHtml(s.oneLiner)}</div>` : '') + this._renderFlCardHtml(s.card);
            }
            if (s.kind === 'full') return `<div class="syllabus-full-section">${s.html}</div>`;
            if (s.kind === 'summary') return `<div class="key-fl-card"><ul class="key-list">${s.points.map((p) => `<li><span class="key-desc">${escapeHtml(p)}</span></li>`).join('')}</ul></div>`;
            if (s.kind === 'practice') return this._renderPracticeStepHtml(s);
            if (s.kind === 'battle') return `<div id="sfs-mini-battle-mount"></div>`;
            return '';
          }).join('');
          bodyEl.innerHTML = `<div class="sfs-stage-inner">${aiHtml}${allHtml}</div>`;
          this._bindPracticeStep(bodyEl);
          const battleStep = this.steps.find((s) => s.kind === 'battle');
          if (battleStep) this._mountBattleStep(bodyEl, battleStep);
        } else {
          const step = this.steps[curIdx];
          let cardHtml = '';
          let tagCls = 'sfs-step-tag';
          if (step.kind === 'key') {
            cardHtml = (step.oneLiner ? `<div class="key-oneliner"><strong>Chốt nhanh 1 câu:</strong> ${escapeHtml(step.oneLiner)}</div>` : '') +
              this._renderFlCardHtml(step.card) +
              (step.fullHtml ? `<details class="study-full-toggle"><summary>Mở nguyên văn Giáo trình Full Mục ${escapeHtml(this.sectionCode)}</summary><div class="syllabus-full-section">${wrapTablesForScroll(step.fullHtml)}</div></details>` : '');
          } else if (step.kind === 'full') {
            cardHtml = `<div class="syllabus-full-section">${step.html}</div>`;
          } else if (step.kind === 'summary') {
            cardHtml = `<div class="key-fl-card"><h3 class="key-fl-title" style="margin-bottom:0.6rem;">${escapeHtml(step.title)}</h3><ul class="key-list">${step.points.map((p) => `<li><span class="key-desc">${escapeHtml(p)}</span></li>`).join('')}</ul></div>`;
          } else if (step.kind === 'practice') {
            tagCls += ' is-practice';
            cardHtml = this._renderPracticeStepHtml(step);
          } else if (step.kind === 'battle') {
            tagCls += ' is-battle';
            cardHtml = `<div id="sfs-mini-battle-mount"></div>`;
          }

          bodyEl.innerHTML = `
            <div class="sfs-stage-inner">
              ${aiHtml}
              <div class="sfs-card-eyebrow">
                <span class="${tagCls}">${escapeHtml(step.label)}</span>
                <span class="mono-text" style="font-size:0.74rem;color:var(--text-muted);">Thẻ ${curIdx + 1} / ${total}</span>
              </div>
              ${cardHtml}
              ${total > 1 ? '<div class="sfs-swipe-hint">Vuốt trái / phải hoặc bấm Tiếp Theo để qua thẻ</div>' : ''}
            </div>
          `;
          if (step.kind === 'practice') this._bindPracticeStep(bodyEl);
          if (step.kind === 'battle') this._mountBattleStep(bodyEl, step);
        }
        if (this.aiDrawerOpen) this._bindAiDrawer();
        bodyEl.scrollTop = 0;
      }

      const app = this._getApp();
      const isStudied = !!(app && app.state && app.state.studiedSections && app.state.studiedSections[`${this.chapterId}_${this.sectionCode}`]);
      const isLast = this.layoutMode === 'scroll' || curIdx >= total - 1;

      if (btnPrev) btnPrev.disabled = this.layoutMode === 'scroll' || curIdx <= 0;
      if (counterEl) counterEl.textContent = this.layoutMode === 'scroll' ? 'Đọc liền' : `${curIdx + 1} / ${total}`;
      if (btnNext) {
        btnNext.textContent = isLast
          ? (isStudied ? '✓ Hoàn Tất Ải →' : '✓ Hoàn Thành (+25 XP)')
          : 'Tiếp Theo →';
      }
    },

    enhanceStudyView(app) {
      if (typeof document === 'undefined') return;
      const listEl = el('study-lessons-list');
      if (!listEl || typeof listEl.querySelectorAll !== 'function') return;

      const chId = Number(app && app.studyChapter) || 1;
      const keySyl = (typeof window !== 'undefined') ? window.CTFL_SYLLABUS_KEY_VI : null;
      const articles = listEl.querySelectorAll('article.codex-card');

      articles.forEach((article) => {
        if (!article || !article.getAttribute) return;
        const secCode = article.getAttribute('data-study-sec-code');
        const secTitle = article.getAttribute('data-study-sec-title') || `Mục ${secCode}`;
        if (!secCode) return;

        const isStudied = !!(app && app.state && app.state.studiedSections && app.state.studiedSections[`${chId}_${secCode}`]);
        const keySec = keySyl && typeof keySyl.getSection === 'function' ? keySyl.getSection(secCode) : null;
        const flCount = keySec && Array.isArray(keySec.cards) ? keySec.cards.length : 0;
        const oneLiner = (keySec && keySec.oneLiner) ? keySec.oneLiner : 'Bấm để mở ải học toàn màn hình tối ưu cho điện thoại.';

        // 1. Add Focus Mode button to desktop header toolbar inside card
        const desktopHeader = typeof article.querySelector === 'function' ? article.querySelector('.q-meta-header > div:last-child') : null;
        if (desktopHeader && typeof document.createElement === 'function' && !article.querySelector('[data-open-focus-stage]')) {
          const launchBtn = document.createElement('button');
          launchBtn.type = 'button';
          launchBtn.className = 'btn btn-sm btn-primary sfs-launch-btn';
          launchBtn.setAttribute('data-open-focus-stage', secCode);
          launchBtn.textContent = 'Vào Ải Học';
          launchBtn.addEventListener('click', () => this.openSection(chId, secCode));
          desktopHeader.prepend(launchBtn);
        }

        // 2. Prepend compact Game Quest Node card (shown automatically on mobile <= 768px via CSS)
        if (typeof document.createElement === 'function' && !article.querySelector('.study-quest-node')) {
          const node = document.createElement('button');
          node.type = 'button';
          node.className = `study-quest-node${isStudied ? ' is-studied' : ''}`;
          node.setAttribute('data-quest-open', secCode);
          node.innerHTML = `
            <span class="sqn-badge">${isStudied ? '✓' : ''}${escapeHtml(secCode)}</span>
            <span class="sqn-main">
              <span class="sqn-title">${escapeHtml(secTitle)}</span>
              <span class="sqn-preview">${escapeHtml(oneLiner)}</span>
              <span class="sqn-meta">
                ${flCount > 0 ? `<span class="sqn-chip">${flCount} Key FL</span>` : ''}
                <span class="sqn-chip ${isStudied ? '' : 'is-xp'}">${isStudied ? 'Đã hoàn thành' : '+25 XP'}</span>
              </span>
            </span>
            <span class="sqn-cta">${isStudied ? 'Ôn lại' : 'Học →'}</span>
          `;
          node.addEventListener('click', () => this.openSection(chId, secCode));
          article.classList.add('has-quest-node');
          article.prepend(node);
        }
      });

      // Scroll active chapter tab smoothly into view on mobile ribbon
      const tabsEl = el('study-chapter-tabs');
      if (tabsEl && typeof tabsEl.querySelector === 'function') {
        const activeTab = tabsEl.querySelector('.filter-pill.active');
        if (activeTab && typeof activeTab.scrollIntoView === 'function') {
          try {
            activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          } catch (_) {}
        }
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.CTFLMobileStudyStage = stage;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = stage;
  }
})();
