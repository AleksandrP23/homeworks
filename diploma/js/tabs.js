export default function tabs() {
  /**
   * Инициализация табов для одного блока.
   * @param {Object} cfg
   * @param {string} cfg.root         — селектор контейнера
   * @param {string} cfg.btn          — селектор кнопок-табов
   * @param {string} cfg.btnActive    — класс активной кнопки
   * @param {string} cfg.panel        — селектор панелей
   * @param {string} cfg.panelActive  — класс активной панели
   */
  function initTabs({ root, btn, btnActive, panel, panelActive }) {
    const block = document.querySelector(root);
    if (!block) return;

    const tabs = Array.from(block.querySelectorAll(btn));
    const panels = Array.from(block.querySelectorAll(panel));

    if (!tabs.length || !panels.length) return;

    function deactivateAllTabs() {
      tabs.forEach(tab => {
        tab.classList.remove(btnActive);
        tab.setAttribute('aria-selected', 'false');
        tab.setAttribute('tabindex', '-1');
      });
    }

    function deactivateAllPanels() {
      panels.forEach(p => {
        p.classList.remove(panelActive);
        p.setAttribute('aria-hidden', 'true');
      });
    }

    function activateTab(tab) {
      tab.classList.add(btnActive);
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
    }

    function activatePanel(panelId) {
      const p = block.querySelector(`#${panelId}`);
      if (!p) return;
      p.classList.add(panelActive);
      p.setAttribute('aria-hidden', 'false');
    }

    function switchTab(targetTab) {
      deactivateAllTabs();
      deactivateAllPanels();
      activateTab(targetTab);
      activatePanel(targetTab.getAttribute('aria-controls'));
    }

    function handleTabClick(event) {
      switchTab(event.currentTarget);
    }

    function handleTabKeydown(event) {
      const currentIndex = tabs.indexOf(event.currentTarget);
      let nextIndex = null;

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          nextIndex = (currentIndex + 1) % tabs.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      const nextTab = tabs[nextIndex];
      switchTab(nextTab);
      nextTab.focus();
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', handleTabClick);
      tab.addEventListener('keydown', handleTabKeydown);
    });
  }

  // ===== Запуск для всех блоков с табами =====

  // блок «Преимущества»
  initTabs({
    root: '.advantage',
    btn: '.advantage__btn',
    btnActive: 'advantage__btn_active',
    panel: '.advantage__panel',
    panelActive: 'advantage__panel-active',
  });

  // блок «Расписание»
  initTabs({
    root: '.timetable',
    btn: '.timetable__btn',
    btnActive: 'timetable__btn-active', 
    panel: '.timetable__panel',
    panelActive: 'timetable__panel-active',
  });
}