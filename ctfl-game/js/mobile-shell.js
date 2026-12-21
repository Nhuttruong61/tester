/**
 * CTFL Bug Hunter 3D — Global Mobile Shell, Bottom Dock, Sheets & 3D Touch Joystick
 * Exports: window.CTFLMobileShell
 */
(function () {
  'use strict';

  function el(id) {
    return (typeof document !== 'undefined' && document.getElementById) ? document.getElementById(id) : null;
  }

  const MORE_VIEWS = new Set(['blitz', 'flashcards', 'codex', 'ai']);

  const shell = {
    _initialized: false,
    _joyPointerId: null,

    init() {
      if (this._initialized || typeof document === 'undefined') return;
      this._initialized = true;

      this._bindHudDrawer();
      this._bindBottomDock();
      this._bindMoreSheet();
      this._bindExamNavDrawer();
      this._bindFlashcardSwipe();
      this._bind3DJoystickAndSkills();
      this.syncState('campaign');
    },

    _getApp() {
      return (typeof window !== 'undefined' && window.CTFLApp) ? window.CTFLApp : null;
    },

    _bindHudDrawer() {
      const btn = el('btn-mobile-hud-drawer');
      const header = typeof document.querySelector === 'function' ? document.querySelector('.hud-header') : null;
      if (!btn || !header) return;

      btn.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        const isOpen = header.classList.toggle('mobile-drawer-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', (e) => {
        if (!header.classList.contains('mobile-drawer-open')) return;
        const target = e && e.target;
        if (target && typeof header.contains === 'function' && !header.contains(target)) {
          header.classList.remove('mobile-drawer-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });

      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('scroll', () => {
          if (header.classList.contains('mobile-drawer-open') && (window.scrollY || 0) > 24) {
            header.classList.remove('mobile-drawer-open');
            btn.setAttribute('aria-expanded', 'false');
          }
        }, { passive: true });
      }
    },

    _bindBottomDock() {
      const dock = el('mobile-bottom-dock');
      if (!dock || typeof dock.querySelectorAll !== 'function') return;

      dock.querySelectorAll('[data-mobile-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetView = btn.getAttribute('data-mobile-view');
          this.closeMoreSheet();
          this._closeHudDrawer();
          const app = this._getApp();
          if (app && typeof app.switchView === 'function' && targetView) {
            if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
            app.switchView(targetView);
            if (targetView !== 'world3d' && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
              window.scrollTo(0, 0);
            }
          }
        });
      });

      const moreBtn = el('btn-mobile-more');
      if (moreBtn) {
        moreBtn.addEventListener('click', () => {
          if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
          const sheet = el('mobile-more-sheet');
          if (sheet && sheet.classList && sheet.classList.contains('hidden')) {
            this.openMoreSheet();
          } else {
            this.closeMoreSheet();
          }
        });
      }
    },

    _bindMoreSheet() {
      const sheet = el('mobile-more-sheet');
      if (!sheet) return;

      sheet.addEventListener('click', (e) => {
        if (e && e.target === sheet) this.closeMoreSheet();
      });

      const closeBtn = el('btn-mobile-more-close');
      if (closeBtn) closeBtn.addEventListener('click', () => this.closeMoreSheet());

      if (typeof sheet.querySelectorAll === 'function') {
        sheet.querySelectorAll('[data-mobile-view]').forEach((tile) => {
          tile.addEventListener('click', () => {
            const view = tile.getAttribute('data-mobile-view');
            this.closeMoreSheet();
            const app = this._getApp();
            if (app && typeof app.switchView === 'function' && view) {
              if (typeof window !== 'undefined' && window.CTFLSound) window.CTFLSound.click();
              app.switchView(view);
              if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
                window.scrollTo(0, 0);
              }
            }
          });
        });
      }

      const soundBtn = el('btn-sheet-sound');
      if (soundBtn) {
        soundBtn.addEventListener('click', () => {
          const desktopBtn = el('btn-sound-toggle');
          if (desktopBtn && typeof desktopBtn.click === 'function') desktopBtn.click();
          this._syncSheetUtilLabels();
        });
      }

      const themeBtn = el('btn-sheet-theme');
      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          const desktopBtn = el('btn-theme-toggle');
          if (desktopBtn && typeof desktopBtn.click === 'function') desktopBtn.click();
          this._syncSheetUtilLabels();
        });
      }

      const resetBtn = el('btn-sheet-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          this.closeMoreSheet();
          const desktopBtn = el('btn-reset-progress');
          if (desktopBtn && typeof desktopBtn.click === 'function') desktopBtn.click();
        });
      }
    },

    _syncSheetUtilLabels() {
      const soundBtn = el('btn-sheet-sound');
      if (soundBtn && typeof window !== 'undefined' && window.CTFLSound) {
        soundBtn.textContent = `SFX: ${window.CTFLSound.enabled ? 'BẬT' : 'TẮT'}`;
      }
      const themeBtn = el('btn-sheet-theme');
      if (themeBtn && typeof document !== 'undefined' && document.documentElement) {
        const theme = document.documentElement.getAttribute('data-theme') || 'dark';
        themeBtn.textContent = `Giao diện: ${theme === 'light' ? 'SÁNG' : 'TỐI'}`;
      }
    },

    openMoreSheet() {
      const sheet = el('mobile-more-sheet');
      const moreBtn = el('btn-mobile-more');
      if (sheet && sheet.classList) sheet.classList.remove('hidden');
      if (moreBtn) moreBtn.setAttribute('aria-expanded', 'true');
      this._syncSheetUtilLabels();
    },

    closeMoreSheet() {
      const sheet = el('mobile-more-sheet');
      const moreBtn = el('btn-mobile-more');
      if (sheet && sheet.classList) sheet.classList.add('hidden');
      if (moreBtn) moreBtn.setAttribute('aria-expanded', 'false');
    },

    _closeHudDrawer() {
      const header = typeof document.querySelector === 'function' ? document.querySelector('.hud-header') : null;
      const btn = el('btn-mobile-hud-drawer');
      if (header && header.classList) header.classList.remove('mobile-drawer-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    },

    _bindExamNavDrawer() {
      const openBtn = el('btn-exam-nav-drawer');
      const closeBtn = el('btn-exam-nav-close');
      const drawer = el('exam-sidebar-drawer');
      const grid = el('exam-nav-grid');
      if (!drawer) return;

      const setOpen = (open) => {
        if (drawer.classList) drawer.classList.toggle('mobile-open', open);
        if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
      };

      if (openBtn) {
        openBtn.addEventListener('click', () => {
          const next = !drawer.classList.contains('mobile-open');
          setOpen(next);
        });
      }
      if (closeBtn) {
        closeBtn.addEventListener('click', () => setOpen(false));
      }
      if (grid) {
        grid.addEventListener('click', (e) => {
          if (e && e.target && typeof e.target.closest === 'function' && e.target.closest('[data-exam-jump]')) {
            setOpen(false);
          }
        });
      }
    },

    _bindFlashcardSwipe() {
      const card = el('fc-card');
      if (!card || typeof card.addEventListener !== 'function') return;

      let startX = 0;
      let startY = 0;
      card.addEventListener('touchstart', (e) => {
        if (!e.touches || !e.touches[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });

      card.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        const app = this._getApp();
        if (!app || app.currentView !== 'flashcards') return;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) app.stepFlashcard(1);
          else app.stepFlashcard(-1);
        }
      }, { passive: true });
    },

    _bind3DJoystickAndSkills() {
      const exitBtn = el('btn-mobile-3d-exit');
      if (exitBtn) {
        exitBtn.addEventListener('click', () => {
          const app = this._getApp();
          if (app && typeof app.toggleWorld3DFreeroam === 'function') {
            app.toggleWorld3DFreeroam(false);
          }
        });
      }

      const zone = el('w3d-joystick-zone');
      const knob = el('w3d-joystick-knob');
      if (zone && knob && typeof zone.addEventListener === 'function') {
        const MAX_RADIUS = 34;

        const updateFromEvent = (e) => {
          if (!zone.getBoundingClientRect) return;
          const rect = zone.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          let dx = (e.clientX || 0) - cx;
          let dy = (e.clientY || 0) - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > MAX_RADIUS) {
            dx = (dx / dist) * MAX_RADIUS;
            dy = (dy / dist) * MAX_RADIUS;
          }
          knob.style.transform = `translate(${dx}px, ${dy}px)`;
          const nx = dx / MAX_RADIUS;
          const ny = dy / MAX_RADIUS;
          const w3d = (typeof window !== 'undefined') ? window.CTFLWorld3D : null;
          if (w3d) {
            if (typeof w3d.setAnalogMove === 'function') {
              w3d.setAnalogMove(nx, ny);
            } else if (typeof w3d.setControlAction === 'function') {
              w3d.setControlAction('up', ny < -0.25);
              w3d.setControlAction('down', ny > 0.25);
              w3d.setControlAction('left', nx < -0.25);
              w3d.setControlAction('right', nx > 0.25);
            }
          }
        };

        const resetStick = () => {
          this._joyPointerId = null;
          knob.style.transform = 'translate(0px, 0px)';
          const w3d = (typeof window !== 'undefined') ? window.CTFLWorld3D : null;
          if (w3d) {
            if (typeof w3d.setAnalogMove === 'function') {
              w3d.setAnalogMove(0, 0);
            } else if (typeof w3d.setControlAction === 'function') {
              w3d.setControlAction('up', false);
              w3d.setControlAction('down', false);
              w3d.setControlAction('left', false);
              w3d.setControlAction('right', false);
            }
          }
        };

        zone.addEventListener('pointerdown', (e) => {
          if (e && typeof e.preventDefault === 'function') e.preventDefault();
          if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
          this._joyPointerId = e.pointerId;
          if (typeof zone.setPointerCapture === 'function' && e.pointerId !== undefined) {
            try { zone.setPointerCapture(e.pointerId); } catch (_) {}
          }
          updateFromEvent(e);
        });

        zone.addEventListener('pointermove', (e) => {
          if (this._joyPointerId === null || e.pointerId !== this._joyPointerId) return;
          updateFromEvent(e);
        });

        zone.addEventListener('pointerup', (e) => {
          if (this._joyPointerId === null || e.pointerId !== this._joyPointerId) return;
          resetStick();
        });
        zone.addEventListener('pointercancel', resetStick);
        zone.addEventListener('lostpointercapture', resetStick);
      }

      const controls = el('world3d-mobile-controls');
      if (controls && typeof controls.querySelectorAll === 'function') {
        controls.querySelectorAll('[data-w3d-action]').forEach((btn) => {
          const action = btn.getAttribute('data-w3d-action');
          const fire = (e) => {
            if (e && typeof e.preventDefault === 'function') e.preventDefault();
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            if (btn.classList) btn.classList.add('is-pressed');
            const w3d = (typeof window !== 'undefined') ? window.CTFLWorld3D : null;
            if (w3d && typeof w3d.setControlAction === 'function') {
              w3d.setControlAction(action, true);
            }
          };
          const release = () => {
            if (btn.classList) btn.classList.remove('is-pressed');
          };
          btn.addEventListener('pointerdown', fire);
          btn.addEventListener('pointerup', release);
          btn.addEventListener('pointercancel', release);
          btn.addEventListener('click', (e) => {
            if (e && typeof e.preventDefault === 'function') e.preventDefault();
          });
        });
      }
    },

    syncState(viewName) {
      if (typeof document === 'undefined') return;
      const isFreeroam = !!(document.body && document.body.classList && document.body.classList.contains('world3d-freeroam'));
      const active = isFreeroam ? 'world3d' : (viewName === 'arena' ? 'campaign' : viewName);

      const dock = el('mobile-bottom-dock');
      if (dock && typeof dock.querySelectorAll === 'function') {
        dock.querySelectorAll('[data-mobile-view]').forEach((btn) => {
          if (btn.classList) btn.classList.toggle('active', btn.getAttribute('data-mobile-view') === active);
        });
      }
      const moreBtn = el('btn-mobile-more');
      if (moreBtn && moreBtn.classList) {
        moreBtn.classList.toggle('active', !isFreeroam && MORE_VIEWS.has(active));
      }

      const sheet = el('mobile-more-sheet');
      if (sheet && typeof sheet.querySelectorAll === 'function') {
        sheet.querySelectorAll('[data-mobile-view]').forEach((tile) => {
          if (tile.classList) tile.classList.toggle('is-active', !isFreeroam && tile.getAttribute('data-mobile-view') === active);
        });
      }
      this._syncSheetUtilLabels();
    }
  };

  if (typeof window !== 'undefined') {
    window.CTFLMobileShell = shell;
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => shell.init());
    } else {
      shell.init();
    }
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = shell;
  }
})();
