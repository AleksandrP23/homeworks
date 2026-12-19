import BurgerMenu from "./burger.js";
import { productSlider } from "./product-slider.js";
import tabs from "./tabs.js";

try {
  new BurgerMenu(
    {
      BURGER: "burger",
      BURGER_OPEN: "burger--open",
      HEADER_MENU: "header__menu",
      HEADER_MENU_OPEN: "header__menu--open",
      lABEL: {
        OPEN: "Открыть меню",
        CLOSE: "Закрыть меню",
      },
      PAGE_BODY: "page__body",
      PAGE_BODY_NO_SCROLL: "page__body--no-scroll",
      MENU_LINK: "menu__link",
      BREAKPOINT: 992,
    },
  );
  productSlider();
  tabs();
} catch (error) {
  console.error(error);
}
