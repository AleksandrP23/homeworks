export const productSlider = () => {
  new Swiper(".about__slider", {
    slidesPerView: "auto",
    centeredSlides: true,
    loop: true,
    direction: 'horizontal',
    mousewheel: {
      enabled: true,
      forceToAxis: true,
    },
    pagination: {
      el: '.about__pagination',
      clickable: true, 
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + '</span>';
      },
    },
    breakpoints: {
      1300: {
        direction: 'vertical',
      }
    }
  });
};