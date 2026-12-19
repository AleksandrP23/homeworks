export default function tabs() {
  (function() {
    const block = document.querySelector('.advantage');
    if (!block) return;

    const tabs = Array.from(block.querySelectorAll('.advantage__btn'));
    const panels = Array.from(block.querySelectorAll('.advantage__panel'));

    /**
     * Возвращает индекс таба по его id
     */
    function getTabIndexById(id) {
      return tabs.findIndex(tab => tab.id === id);
    }

    /**
     * Снимает активное состояние со всех табов
     */
    function deactivateAllTabs() {
      tabs.forEach(tab => {
        tab.classList.remove('advantage__btn_active');
        tab.setAttribute('aria-selected', 'false');
        tab.setAttribute('tabindex', '-1');
      });
    }

    /**
     * Снимает активное состояние со всех панелей
     */
    function deactivateAllPanels() {
      panels.forEach(panel => {
        panel.classList.remove('advantage__panel_active');
        panel.setAttribute('aria-hidden', 'true');
      });
    }

    /**
     * Активирует один таб
     */
    function activateTab(tab) {
      tab.classList.add('advantage__btn_active');
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
    }

    /**
     * Активирует панель по id, связанному с табом
     */
    function activatePanel(panelId) {
      const panel = block.querySelector(`#${panelId}`);
      if (!panel) return;
      panel.classList.add('advantage__panel_active');
      panel.setAttribute('aria-hidden', 'false');
    }

    /**
     * Переключает таб: деактивирует всё и активирует выбранный
     */
    function switchTab(targetTab) {
      deactivateAllTabs();
      deactivateAllPanels();
      activateTab(targetTab);
      activatePanel(targetTab.getAttribute('aria-controls'));
    }

    /**
     * Обработка клика по табу
     */
    function handleTabClick(event) {
      const tab = event.currentTarget;
      switchTab(tab);
    }

    /**
     * Обработка клавиатуры для навигации по табам
     * Поддерживает: ArrowLeft/Right/Up/Down, Home, End
     */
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

    /**
     * Инициализация: навешиваем обработчики
     */
    function init() {
      tabs.forEach(tab => {
        tab.addEventListener('click', handleTabClick);
        tab.addEventListener('keydown', handleTabKeydown);
      });
    }

    init();
  })();
}